<?php
/**
 * Plugin Name: Careers Applications
 * Description: Saves job applications and private CVs in the WordPress database.
 * Version: 1.1.3
 */

defined('ABSPATH') || exit;

final class Careers_Applications {
    const MAX_CV_BYTES = 5242880; // 5 MiB.

    public static function boot() {
        add_action('rest_api_init', function () {
            register_rest_route('careers/v1', '/applications', array(
                'methods' => 'POST',
                'permission_callback' => '__return_true',
                'callback' => array(__CLASS__, 'submit'),
            ));
        });
        add_action('admin_menu', function () {
            add_submenu_page('edit.php?post_type=job_opening', 'Job Applications', 'Applications', 'manage_options', 'careers-applications', array(__CLASS__, 'admin_page'));
        });
        add_action('admin_post_careers_download_cv', array(__CLASS__, 'download'));
    }

    public static function table() {
        global $wpdb;
        return $wpdb->prefix . 'job_applications';
    }

    public static function install() {
        global $wpdb;
        if (get_option('careers_applications_schema') === '2') return true;
        require_once ABSPATH . 'wp-admin/includes/upgrade.php';
        $table = self::table();
        $charset = $wpdb->get_charset_collate();
        dbDelta("CREATE TABLE $table (
            id bigint(20) unsigned NOT NULL AUTO_INCREMENT,
            request_key varchar(36) NOT NULL,
            payload_hash char(64) NOT NULL,
            job_id bigint(20) unsigned NOT NULL,
            job_title varchar(255) NOT NULL,
            applicant_name varchar(100) NOT NULL,
            email varchar(254) NOT NULL,
            portfolio_url varchar(2048) NOT NULL,
            cv_filename varchar(255) NOT NULL,
            cv_mime varchar(100) NOT NULL,
            cv_size int(10) unsigned NOT NULL,
            cv_content longblob NOT NULL,
            mail_status varchar(20) NOT NULL DEFAULT 'pending',
            created_at datetime NOT NULL,
            PRIMARY KEY  (id),
            UNIQUE KEY request_key (request_key),
            KEY job_id (job_id),
            KEY created_at (created_at)
        ) $charset;");
        if ($wpdb->get_var($wpdb->prepare('SHOW TABLES LIKE %s', $wpdb->esc_like($table))) !== $table) return false;
        if (!$wpdb->get_var("SHOW COLUMNS FROM $table LIKE 'mail_status'")) return false;
        update_option('careers_applications_schema', '2', false);
        return true;
    }

    private static function error($message, $status = 400, $fields = array()) {
        return new WP_Error('career_application_error', $message, array('status' => $status, 'fields' => $fields));
    }

    public static function validate_fields($params) {
        $value = static function ($key) use ($params) {
            return isset($params[$key]) && is_string($params[$key]) ? trim($params[$key]) : '';
        };
        $name = preg_replace('/\s+/u', ' ', $value('name'));
        $email = $value('email');
        $portfolio = $value('portfolio');
        $key = strtolower($value('requestKey'));
        $job_id = filter_var($value('jobId'), FILTER_VALIDATE_INT, array('options' => array('min_range' => 1)));
        $errors = array();
        $name_length = function_exists('mb_strlen') ? mb_strlen($name ?? '', 'UTF-8') : strlen($name ?? '');
        if (!$name || $name_length > 100 || !preg_match('/^[\p{L}\p{M}][\p{L}\p{M} \'’.-]*[\p{L}\p{M}]$/u', $name) || preg_match('/[’.-]{2,}/u', $name)) {
            $errors['name'] = 'Enter a valid name with at least two letters (maximum 100 characters).';
        }
        if (strlen($email) > 254 || !is_email($email)) $errors['email'] = 'Please enter a valid email address.';
        $url = wp_parse_url($portfolio);
        if (strlen($portfolio) > 2048 || !filter_var($portfolio, FILTER_VALIDATE_URL) || !$url || !in_array(strtolower($url['scheme'] ?? ''), array('http', 'https'), true) || empty($url['host']) || isset($url['user']) || isset($url['pass'])) {
            $errors['portfolio'] = 'Enter a complete LinkedIn or portfolio URL starting with https:// or http://.';
        }
        if (!$job_id) return self::error('Please select a valid job opening.');
        if (!preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/', $key)) return self::error('Please refresh the page and submit again.');
        if ($errors) return self::error('Please check the highlighted fields.', 422, $errors);
        return array('name' => $name, 'email' => $email, 'portfolio' => $portfolio, 'job_id' => $job_id, 'request_key' => $key);
    }

    public static function read_cv($file) {
        if (!is_array($file) || !isset($file['error']) || $file['error'] !== UPLOAD_ERR_OK) {
            return self::error('Please attach a PDF, DOC, or DOCX CV (maximum 5 MB).', 422, array('cvFile' => 'Please attach a PDF, DOC, or DOCX CV (maximum 5 MB).'));
        }
        $path = $file['tmp_name'] ?? '';
        if (!is_string($path) || !is_file($path)) return self::error('The CV upload could not be read.', 422);
        $size = filesize($path);
        if (!$size || $size > self::MAX_CV_BYTES) return self::error('The CV must be between 1 byte and 5 MB.', 422, array('cvFile' => 'The CV must not exceed 5 MB.'));
        $filename = sanitize_file_name(is_string($file['name'] ?? null) ? $file['name'] : '');
        $extension = strtolower(pathinfo($filename, PATHINFO_EXTENSION));
        $content = file_get_contents($path);
        if ($content === false) return self::error('The CV upload could not be read.', 422);
        // Fileinfo is an additional check when available, not a hosting requirement.
        // Never trust the MIME type supplied by the browser.
        $detected_mime = class_exists('finfo') ? (new finfo(FILEINFO_MIME_TYPE))->file($path) : null;
        $prefix = substr($content, 0, 8);
        $mime = '';
        $valid = false;
        if ($extension === 'pdf') {
            $valid = ($detected_mime === null || $detected_mime === 'application/pdf')
                && preg_match('/^%PDF-[12]\\.[0-9]/', $prefix)
                && strpos(substr($content, -1024), '%%EOF') !== false;
            $mime = 'application/pdf';
        } elseif ($extension === 'doc') {
            $valid = ($detected_mime === null || in_array($detected_mime, array('application/msword', 'application/x-ole-storage', 'application/CDFV2'), true))
                && $prefix === "\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1"
                && strpos($content, "W\0o\0r\0d\0D\0o\0c\0u\0m\0e\0n\0t\0") !== false;
            $mime = 'application/msword';
        } elseif ($extension === 'docx' && !class_exists('ZipArchive')) {
            return self::error('DOCX uploads are unavailable on this server. Please attach your CV as a PDF or DOC.', 422, array('cvFile' => 'Please use PDF or DOC; this server does not support DOCX validation.'));
        } elseif ($extension === 'docx') {
            $zip = new ZipArchive();
            if ($zip->open($path, ZipArchive::RDONLY) === true) {
                $valid = $zip->locateName('[Content_Types].xml') !== false && $zip->locateName('word/document.xml') !== false && $zip->locateName('word/vbaProject.bin') === false;
                $zip->close();
            }
            $mime = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
        }
        if (!$valid) return self::error('Upload a valid PDF, DOC, or DOCX document.', 422, array('cvFile' => 'The selected file is not a valid PDF, DOC, or DOCX document.'));
        $stem = pathinfo($filename, PATHINFO_FILENAME);
        $stem = function_exists('mb_strcut') ? mb_strcut($stem, 0, 240, 'UTF-8') : preg_replace('/[^a-zA-Z0-9_-]/', '', substr($stem, 0, 240));
        return array('name' => ($stem ?: 'cv') . '.' . $extension, 'mime' => $mime, 'size' => $size, 'content' => $content);
    }

    private static function success($id, $created = false) {
        $response = new WP_REST_Response(array('success' => true, 'reference' => 'APP-' . str_pad((string) $id, 6, '0', STR_PAD_LEFT), 'message' => 'Thank you! Your application has been submitted successfully.'), $created ? 201 : 200);
        $response->header('Cache-Control', 'no-store');
        return $response;
    }

    public static function submit(WP_REST_Request $request) {
        try {
            return self::process_submission($request);
        } catch (Throwable $error) {
            // Keep unexpected runtime failures in the private server log, not an HTML REST response.
            error_log('Careers application submission error: ' . get_class($error) . ' in ' . basename($error->getFile()) . ':' . $error->getLine());
            return self::error('Applications are temporarily unavailable. Please contact the website administrator.', 503);
        }
    }

    private static function process_submission(WP_REST_Request $request) {
        global $wpdb;
        $fields = self::validate_fields($request->get_body_params());
        if (is_wp_error($fields)) return $fields;
        $job = get_post($fields['job_id']);
        if (!$job || $job->post_type !== 'job_opening' || $job->post_status !== 'publish' || $job->post_password !== '' || get_post_meta($job->ID, '_job_active', true) !== 'true') {
            return self::error('This position is no longer accepting applications.', 409);
        }
        $files = $request->get_file_params();
        $file = $files['cvFile'] ?? null;
        if (!is_array($file) || !is_string($file['tmp_name'] ?? null) || !is_uploaded_file($file['tmp_name'])) return self::error('Please attach your CV (PDF, DOC, or DOCX; maximum 5 MB).', 422, array('cvFile' => 'Please attach your CV (maximum 5 MB).'));
        $cv = self::read_cv($file);
        if (is_wp_error($cv)) return $cv;
        return self::save_application($fields, $job, $cv);
    }

    public static function save_application($fields, $job, $cv) {
        global $wpdb;
        if (!self::install()) return self::error('Applications are temporarily unavailable. Please try again later.', 503);
        $table = self::table();
        $hash = hash('sha256', wp_json_encode(array($fields['name'], $fields['email'], $fields['portfolio'], $fields['job_id'], hash('sha256', $cv['content']))));
        $existing = $wpdb->get_row($wpdb->prepare("SELECT id, payload_hash FROM $table WHERE request_key = %s", $fields['request_key']));
        if ($existing) return hash_equals($existing->payload_hash, $hash) ? self::success($existing->id) : self::error('Please refresh the page before submitting another application.', 409);

        $rate_key = 'careers_apply_' . hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? 'unknown', wp_salt('auth'));
        $attempts = (int) get_transient($rate_key);
        if ($attempts >= 5) return self::error('Too many applications. Please try again in 15 minutes.', 429);
        set_transient($rate_key, $attempts + 1, 15 * MINUTE_IN_SECONDS);
        $saved = $wpdb->insert($table, array(
            'request_key' => $fields['request_key'], 'payload_hash' => $hash,
            'job_id' => $job->ID, 'job_title' => wp_strip_all_tags($job->post_title),
            'applicant_name' => $fields['name'], 'email' => $fields['email'], 'portfolio_url' => $fields['portfolio'],
            'cv_filename' => $cv['name'], 'cv_mime' => $cv['mime'], 'cv_size' => $cv['size'], 'cv_content' => $cv['content'],
            'created_at' => current_time('mysql', true),
        ), array('%s', '%s', '%d', '%s', '%s', '%s', '%s', '%s', '%s', '%d', '%s', '%s'));
        if ($saved === false) {
            // A simultaneous retry may already have inserted this unique request.
            $existing = $wpdb->get_row($wpdb->prepare("SELECT id, payload_hash FROM $table WHERE request_key = %s", $fields['request_key']));
            if ($existing && hash_equals($existing->payload_hash, $hash)) return self::success($existing->id);
            error_log('Careers application database insert failed.');
            return self::error('We could not save your application. Please try again.', 503);
        }
        // Capture the ID before mail hooks run; other plugins may write to the database.
        $id = $wpdb->insert_id;
        $status = self::notify($id, $fields, $job, $cv);
        $wpdb->update($table, array('mail_status' => $status), array('id' => $id), array('%s'), array('%d'));
        return self::success($id, true);
    }

    private static function mail_config() {
        // Same private backend/.env used by the contact and course handlers.
        $backend = getenv('TECNODEVISER_PHP_BACKEND') ?: dirname(rtrim(ABSPATH, '/\\')) . '/backend/php';
        if (is_file($backend . '/vendor/autoload.php')) {
            require_once $backend . '/vendor/autoload.php';
            if (class_exists('Dotenv\\Dotenv')) \Dotenv\Dotenv::createImmutable(dirname($backend))->safeLoad();
        }
        $config = array();
        foreach (array('MAIL_TO', 'SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'SMTP_PORT', 'SMTP_SECURE') as $key) {
            $value = getenv($key);
            $config[$key] = defined($key) ? (string) constant($key) : ($value !== false ? $value : (string) ($_ENV[$key] ?? ''));
        }
        return $config;
    }

    private static function notify($id, $fields, $job, $cv) {
        $configure = null;
        try {
            $config = self::mail_config();
            $recipients = array_values(array_filter(array_map('trim', explode(',', $config['MAIL_TO']))));
            if (!$recipients || count(array_filter($recipients, 'is_email')) !== count($recipients)) {
                error_log('Careers application email not sent: configure valid MAIL_TO recipients.');
                return 'not_configured';
            }
            if ($config['SMTP_HOST'] !== '' && ($config['SMTP_USER'] === '' || $config['SMTP_PASS'] === '')) {
                error_log('Careers application email not sent: incomplete SMTP configuration.');
                return 'not_configured';
            }
            $reference = 'APP-' . str_pad((string) $id, 6, '0', STR_PAD_LEFT);
            $title = str_replace(array("\r", "\n"), ' ', wp_strip_all_tags($job->post_title));
            $admin_link = admin_url('edit.php?post_type=job_opening&page=careers-applications');
            $escape = static function ($value) {
                return htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
            };
            $details = array(
                'Reference' => $reference,
                'Position' => $title,
                'Name' => $fields['name'],
                'Email' => $fields['email'],
                'Portfolio' => $fields['portfolio'],
                'CV' => $cv['name'] . ' (attached)',
            );
            $body = '<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#222">'
                . '<h2 style="font-size:20px;margin:0 0 20px">New Job Application Submission</h2>';
            $plain = "New Job Application Submission\n\n";
            foreach ($details as $label => $value) {
                $display = $escape($value);
                if ($label === 'Email') $display = '<a href="mailto:' . $escape($value) . '">' . $display . '</a>';
                if ($label === 'Portfolio') $display = '<a href="' . $escape($value) . '">' . $display . '</a>';
                $body .= '<p style="margin:0 0 14px"><strong>' . $escape($label) . ':</strong> ' . $display . '</p>';
                $plain .= $label . ': ' . $value . "\n";
            }
            $body .= '<p style="margin:0"><a href="' . $escape($admin_link) . '">View saved applications</a></p></div>';
            $plain .= "\nView saved applications: " . $admin_link;
            // Scope SMTP settings, HTML formatting and attachment to this message only.
            $configure = static function ($mailer) use ($config, $cv, $plain) {
                if ($config['SMTP_HOST'] !== '') {
                    $mailer->isSMTP();
                    $mailer->Host = $config['SMTP_HOST'];
                    $mailer->Port = (int) ($config['SMTP_PORT'] ?: '465');
                    $mailer->SMTPAuth = true;
                    $mailer->Username = $config['SMTP_USER'];
                    $mailer->Password = $config['SMTP_PASS'];
                    $mailer->SMTPSecure = in_array(strtolower($config['SMTP_SECURE']), array('', 'true', 'ssl', 'smtps'), true) ? 'ssl' : 'tls';
                    $mailer->setFrom($config['SMTP_USER'], 'Techno Deviser Careers');
                }
                $mailer->Timeout = 15;
                $mailer->CharSet = 'UTF-8';
                $mailer->isHTML(true);
                $mailer->AltBody = $plain;
                $mailer->addStringAttachment($cv['content'], $cv['name'], 'base64', $cv['mime']);
            };
            add_action('phpmailer_init', $configure, PHP_INT_MAX);
            $sent = wp_mail($recipients, 'New job application: ' . $title . ' [' . $reference . ']', $body, array(
                'Content-Type: text/html; charset=UTF-8',
                'Reply-To: ' . $fields['email'],
            ));
            if (!$sent) error_log('Careers application notification failed for ' . $reference . '; the application remains saved.');
            return $sent ? 'sent' : 'failed';
        } catch (Throwable $error) {
            // Never expose SMTP credentials or lose a saved application on email failure.
            error_log('Careers application notification failed for application ' . $id . '; check mail configuration.');
            return 'failed';
        } finally {
            if ($configure !== null) remove_action('phpmailer_init', $configure, PHP_INT_MAX);
        }
    }

    public static function admin_page() {
        if (!current_user_can('manage_options')) wp_die('You do not have permission to view applications.', '', array('response' => 403));
        if (!self::install()) { echo '<div class="notice notice-error"><p>Unable to create the applications table. Check WordPress database permissions.</p></div>'; return; }
        global $wpdb;
        $table = self::table();
        $page = max(1, absint($_GET['paged'] ?? 1));
        $total = (int) $wpdb->get_var("SELECT COUNT(*) FROM $table");
        // Never load CV blobs for the list view.
        $rows = $wpdb->get_results($wpdb->prepare("SELECT id, job_title, applicant_name, email, portfolio_url, cv_filename, mail_status, created_at FROM $table ORDER BY id DESC LIMIT %d OFFSET %d", 25, ($page - 1) * 25));
        echo '<div class="wrap"><h1>Job Applications</h1><p>Submitted applications and private CV downloads. Dates are shown in UTC. Email status: sent means accepted by the mail transport, not confirmed inbox delivery. Pending includes older applications; these are not emailed automatically.</p><table class="widefat striped"><thead><tr><th>Reference</th><th>Job</th><th>Name</th><th>Email</th><th>Portfolio</th><th>CV</th><th>Notification</th><th>Submitted (UTC)</th></tr></thead><tbody>';
        foreach ($rows as $row) {
            $download = wp_nonce_url(admin_url('admin-post.php?action=careers_download_cv&id=' . $row->id), 'careers_cv_' . $row->id);
            printf('<tr><td>%s</td><td>%s</td><td>%s</td><td><a href="%s">%s</a></td><td><a href="%s" target="_blank" rel="noopener noreferrer">Open portfolio</a></td><td><a href="%s">%s</a></td><td>%s</td><td>%s</td></tr>',
                esc_html('APP-' . str_pad($row->id, 6, '0', STR_PAD_LEFT)), esc_html($row->job_title), esc_html($row->applicant_name),
                esc_attr('mailto:' . $row->email), esc_html($row->email), esc_url($row->portfolio_url), esc_url($download), esc_html($row->cv_filename), esc_html(ucfirst(str_replace('_', ' ', $row->mail_status))), esc_html($row->created_at));
        }
        if (!$rows) echo '<tr><td colspan="8">No applications yet.</td></tr>';
        echo '</tbody></table>';
        echo wp_kses_post(paginate_links(array('base' => add_query_arg('paged', '%#%'), 'format' => '', 'current' => $page, 'total' => max(1, (int) ceil($total / 25)))) ?: '');
        echo '</div>';
    }

    public static function download() {
        if (!current_user_can('manage_options')) wp_die('Access denied.', '', array('response' => 403));
        $id = absint($_GET['id'] ?? 0);
        check_admin_referer('careers_cv_' . $id);
        global $wpdb;
        $table = self::table();
        $row = $wpdb->get_row($wpdb->prepare("SELECT cv_filename, cv_mime, cv_content FROM $table WHERE id = %d", $id));
        if (!$row) wp_die('Application not found.', '', array('response' => 404));
        nocache_headers();
        header('Cache-Control: private, no-store');
        header('Content-Type: ' . $row->cv_mime);
        header('X-Content-Type-Options: nosniff');
        header("Content-Security-Policy: sandbox");
        header('Content-Disposition: attachment; filename="cv-' . $id . '.' . pathinfo($row->cv_filename, PATHINFO_EXTENSION) . '"; filename*=UTF-8\'\'' . rawurlencode($row->cv_filename));
        header('Content-Length: ' . strlen($row->cv_content));
        echo $row->cv_content;
        exit;
    }
}

Careers_Applications::boot();
