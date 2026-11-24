<?php
// Isolated validation/persistence tests using WP stand-ins. No live submissions.
define('ABSPATH', __DIR__ . '/');
define('MINUTE_IN_SECONDS', 60);
class WP_Error {
    public $message;
    public $data;
    public function __construct($code, $message, $data) { $this->message = $message; $this->data = $data; }
}
class WP_REST_Response {
    public $data;
    public $status;
    public function __construct($data, $status) { $this->data = $data; $this->status = $status; }
    public function header($name, $value) {}
}
class WP_REST_Request {
    public $fields;
    public function __construct($fields) { $this->fields = $fields; }
    public function get_body_params() { return $this->fields; }
    public function get_file_params() { return array(); }
}
function add_action($hook, $callback, $priority = 10) { $GLOBALS['hooks'][$hook] = $callback; }
function remove_action($hook, $callback, $priority = 10) { unset($GLOBALS['hooks'][$hook]); }
function admin_url($path) { return 'https://example.com/blog/wp-admin/' . $path; }
class TestMailer {
    public $attachment;
    public $CharSet, $AltBody, $html;
    public function isHTML($enabled) { $this->html = $enabled; }
    public $Host, $Port, $SMTPAuth, $Username, $Password, $SMTPSecure, $Timeout, $sender, $transport;
    public function isSMTP() { $this->transport = 'smtp'; }
    public function setFrom($email, $name) { $this->sender = array($email, $name); }
    public function addStringAttachment(...$args) { $this->attachment = $args; }
}
function wp_mail($to, $subject, $body, $headers) {
    $mailer = new TestMailer();
    $GLOBALS['hooks']['phpmailer_init']($mailer);
    $GLOBALS['mail_calls'][] = compact('to', 'subject', 'body', 'headers', 'mailer');
    if (!empty($GLOBALS['mail_throws'])) throw new RuntimeException('SMTP failure');
    return $GLOBALS['mail_result'] ?? true;
}
function is_email($email) { return filter_var($email, FILTER_VALIDATE_EMAIL); }
function wp_parse_url($url) { return parse_url($url); }
function is_wp_error($value) { return $value instanceof WP_Error; }
function sanitize_file_name($name) { return basename($name); }
function get_option($name) { return '2'; }
function wp_json_encode($value) { return json_encode($value); }
function wp_strip_all_tags($value) { return strip_tags($value); }
function wp_salt($scheme) { return 'test-salt'; }
function get_transient($key) { return $GLOBALS['attempts'] ?? 0; }
function set_transient($key, $value, $ttl) { $GLOBALS['attempts'] = $value; }
function current_time($type, $utc) { return '2026-11-24 12:00:00'; }
function current_user_can($capability) { return $GLOBALS['authorized'] ?? false; }
function wp_die($message, $title = '', $args = array()) { throw new RuntimeException('access-denied'); }
function absint($value) { return abs((int) $value); }
function check_admin_referer($action) { throw new RuntimeException('invalid-nonce'); }
function get_post($id) {
    if (!empty($GLOBALS['post_throws'])) throw new RuntimeException('Simulated runtime failure');
    return $GLOBALS['job'];
}
function get_post_meta($id, $key, $single) { return $GLOBALS['active']; }
function check($condition, $message) { if (!$condition) throw new RuntimeException($message); }

class TestApplicationDB {
    public $prefix = 'wp_';
    public $rows = array();
    public $insert_id = 0;
    public $fail = false;
    public function prepare($query, ...$args) { return array($query, $args); }
    public function get_row($prepared) { return $this->rows[$prepared[1][0]] ?? null; }
    public function insert($table, $row, $formats) {
        check($table === 'wp_job_applications', 'Use the current WordPress prefix');
        check(count($row) === count($formats), 'All inserted fields must have parameter formats');
        if ($this->fail) return false;
        $this->insert_id++;
        $this->rows[$row['request_key']] = (object) array_merge($row, array('id' => $this->insert_id));
        return 1;
    }
    public function update($table, $data, $where, $formats, $where_formats) {
        foreach ($this->rows as $row) if ($row->id === $where['id']) $row->mail_status = $data['mail_status'];
        return 1;
    }
}

require dirname(__DIR__) . '/careers-applications.php';
try { Careers_Applications::download(); throw new RuntimeException('Unauthenticated download was allowed'); }
catch (RuntimeException $error) { check($error->getMessage() === 'access-denied', 'CV downloads require administrator capability'); }
try { Careers_Applications::admin_page(); throw new RuntimeException('Unauthenticated list was allowed'); }
catch (RuntimeException $error) { check($error->getMessage() === 'access-denied', 'Application list requires administrator capability'); }
$authorized = true;
try { Careers_Applications::download(); throw new RuntimeException('Download without nonce was allowed'); }
catch (RuntimeException $error) { check($error->getMessage() === 'invalid-nonce', 'Authorized downloads still require a valid nonce'); }
$input = array('name' => 'Jane Smith', 'email' => 'jane@example.com', 'portfolio' => 'https://example.com/jane', 'jobId' => '1103', 'requestKey' => '12345678-1234-4123-8123-123456789abc');
$fields = Careers_Applications::validate_fields($input);
check(!is_wp_error($fields), 'Valid fields should pass');
$post_throws = true;
$runtime_failure = Careers_Applications::submit(new WP_REST_Request($input));
check(is_wp_error($runtime_failure) && $runtime_failure->data['status'] === 503, 'Return a structured REST error for unexpected runtime failures');
$post_throws = false;
foreach (array('name' => 'Jane123', 'email' => 'bad email', 'portfolio' => 'javascript:alert(1)', 'jobId' => '-1', 'requestKey' => 'invalid') as $key => $value) {
    check(is_wp_error(Careers_Applications::validate_fields(array_merge($input, array($key => $value)))), 'Reject invalid ' . $key);
}
check(is_wp_error(Careers_Applications::validate_fields(array_merge($input, array('portfolio' => 'https://user:pass@example.com')))), 'Reject embedded URL credentials');
check(is_wp_error(Careers_Applications::validate_fields(array_merge($input, array('name' => array('unexpected'))))), 'Reject array field values');

$directory = sys_get_temp_dir() . '/careers-validation-' . bin2hex(random_bytes(6));
mkdir($directory);
try {
    $pdf = $directory . '/cv.pdf';
    file_put_contents($pdf, "%PDF-1.4\n1 0 obj\n<< /Type /Catalog >>\nendobj\n%%EOF");
    $upload = array('error' => UPLOAD_ERR_OK, 'name' => 'resume.pdf', 'tmp_name' => $pdf);
    $cv = Careers_Applications::read_cv($upload);
    check(!is_wp_error($cv) && $cv['mime'] === 'application/pdf', 'Accept PDF content');
    check(is_wp_error(Careers_Applications::read_cv(array_merge($upload, array('name' => 'resume.exe')))), 'Reject prohibited extension');
    check(is_wp_error(Careers_Applications::read_cv(array_merge($upload, array('error' => UPLOAD_ERR_INI_SIZE)))), 'Reject upload errors');
    $fake = $directory . '/fake.pdf';
    file_put_contents($fake, '<?php echo "not a CV";');
    check(is_wp_error(Careers_Applications::read_cv(array_merge($upload, array('tmp_name' => $fake)))), 'Reject a script renamed PDF');
    file_put_contents($fake, '%PDF-1.4 invalid truncated file');
    check(is_wp_error(Careers_Applications::read_cv(array_merge($upload, array('tmp_name' => $fake)))), 'Reject PDF without an end marker');
    check(is_wp_error(Careers_Applications::read_cv(array_merge($upload, array('name' => 'resume.doc')))), 'Reject PDF renamed DOC');
    if (!class_exists('finfo')) {
        $doc = $directory . '/cv.doc';
        file_put_contents($doc, "\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1" . str_repeat("\0", 504));
        check(is_wp_error(Careers_Applications::read_cv(array('error' => 0, 'name' => 'resume.doc', 'tmp_name' => $doc))), 'Reject OLE content without a Word document stream');
        file_put_contents($doc, "W\0o\0r\0d\0D\0o\0c\0u\0m\0e\0n\0t\0", FILE_APPEND);
        check(!is_wp_error(Careers_Applications::read_cv(array('error' => 0, 'name' => 'resume.doc', 'tmp_name' => $doc))), 'Accept Word container signature without Fileinfo');
    }
    $oversized = $directory . '/large.pdf';
    file_put_contents($oversized, str_repeat('x', Careers_Applications::MAX_CV_BYTES + 1));
    check(is_wp_error(Careers_Applications::read_cv(array_merge($upload, array('tmp_name' => $oversized)))), 'Reject oversized content using real file size');

    if (class_exists('ZipArchive')) {
        $docx = $directory . '/cv.docx';
        $zip = new ZipArchive();
        $zip->open($docx, ZipArchive::CREATE);
        $zip->addFromString('[Content_Types].xml', '<Types/>');
        $zip->addFromString('word/document.xml', '<document/>');
        $zip->close();
        check(!is_wp_error(Careers_Applications::read_cv(array('error' => 0, 'name' => 'resume.docx', 'tmp_name' => $docx))), 'Accept Word document package');
        $zip->open($docx);
        $zip->addFromString('word/vbaProject.bin', 'macro');
        $zip->close();
        check(is_wp_error(Careers_Applications::read_cv(array('error' => 0, 'name' => 'resume.docx', 'tmp_name' => $docx))), 'Reject macro-bearing DOCX');
    } else {
        $unsupported = Careers_Applications::read_cv(array_merge($upload, array('name' => 'resume.docx')));
        check(is_wp_error($unsupported) && strpos($unsupported->message, 'PDF or DOC') !== false, 'Explain the alternative when Zip is missing');
    }

    $job = (object) array('ID' => 1103, 'post_type' => 'job_opening', 'post_status' => 'publish', 'post_password' => '', 'post_title' => 'PPC Executive');
    $active = 'false';
    $closed = Careers_Applications::submit(new WP_REST_Request($input));
    check(is_wp_error($closed) && $closed->data['status'] === 409, 'Reject inactive jobs before accepting a file');
    $active = 'true';
    $job->post_status = 'draft';
    check(is_wp_error(Careers_Applications::submit(new WP_REST_Request($input))), 'Reject unpublished jobs');
    $job->post_status = 'publish';
    check(is_wp_error(Careers_Applications::submit(new WP_REST_Request($input))), 'Reject missing HTTP upload');

    $wpdb = new TestApplicationDB();
    putenv('MAIL_TO=hr@example.com, hiring@example.com');
    putenv('SMTP_HOST=smtp.example.com');
    putenv('SMTP_USER=website@example.com');
    putenv('SMTP_PASS=test-only-password');
    putenv('SMTP_PORT=465');
    putenv('SMTP_SECURE=true');
    $result = Careers_Applications::save_application($fields, $job, $cv);
    check($result->status === 201 && $result->data['success'], 'Return success after persistence');
    check($wpdb->rows[$fields['request_key']]->cv_content === file_get_contents($pdf), 'Store CV bytes with the applicant record');
    check($wpdb->rows[$fields['request_key']]->job_title === 'PPC Executive', 'Use the server job title');
    check($wpdb->rows[$fields['request_key']]->mail_status === 'sent', 'Record mail acceptance');
    check($mail_calls[0]['to'] === array('hr@example.com', 'hiring@example.com'), 'Send to every MAIL_TO recipient');
    check(strpos($mail_calls[0]['subject'], 'PPC Executive [APP-000001]') !== false, 'Identify job and reference in the email');
    check(in_array('Reply-To: jane@example.com', $mail_calls[0]['headers'], true), 'Allow replies to the applicant');
    check(in_array('Content-Type: text/html; charset=UTF-8', $mail_calls[0]['headers'], true) && $mail_calls[0]['mailer']->html, 'Send formatted HTML email');
    check(strpos($mail_calls[0]['body'], '<strong>Name:</strong> Jane Smith</p>') !== false, 'Display labeled details in separate paragraphs');
    check(strpos($mail_calls[0]['body'], 'href="mailto:jane@example.com"') !== false, 'Make applicant email clickable');
    check(strpos($mail_calls[0]['mailer']->AltBody, "Name: Jane Smith\nEmail: jane@example.com") !== false, 'Provide a readable plain-text alternative');
    check($mail_calls[0]['mailer']->attachment[0] === $cv['content'] && $mail_calls[0]['mailer']->attachment[1] === 'resume.pdf', 'Attach validated CV bytes with its filename');
    check($mail_calls[0]['mailer']->transport === 'smtp' && $mail_calls[0]['mailer']->Host === 'smtp.example.com' && $mail_calls[0]['mailer']->Port === 465 && $mail_calls[0]['mailer']->SMTPSecure === 'ssl', 'Use configured SMTP transport and encryption');
    check($mail_calls[0]['mailer']->sender[0] === 'website@example.com' && $mail_calls[0]['mailer']->Username === 'website@example.com' && $mail_calls[0]['mailer']->Password === 'test-only-password', 'Use SMTP credentials and authenticated sender');
    check(!isset($hooks['phpmailer_init']), 'Remove message-specific mail configuration');
    $retry = Careers_Applications::save_application($fields, $job, $cv);
    check($retry->status === 200 && count($wpdb->rows) === 1, 'Retries must not create duplicate records');
    check(count($mail_calls) === 1, 'Retries must not send duplicate email');
    $changed = $fields;
    $changed['email'] = 'someoneelse@example.com';
    check(is_wp_error(Careers_Applications::save_application($changed, $job, $cv)), 'Reject reuse of key with different content');
    $fields['request_key'] = '22345678-1234-4123-8123-123456789abc';
    $wpdb->fail = true;
    $failure = Careers_Applications::save_application($fields, $job, $cv);
    check(is_wp_error($failure) && $failure->data['status'] === 503, 'Never report success when the insert fails');
    $wpdb->fail = false;
    check(count($mail_calls) === 1, 'Do not email failed database inserts');
    $mail_result = false;
    putenv('SMTP_PORT=587');
    putenv('SMTP_SECURE=false');
    $attempts = 0;
    $result = Careers_Applications::save_application($fields, $job, $cv);
    check($result->status === 201 && $wpdb->rows[$fields['request_key']]->mail_status === 'failed', 'Email rejection must preserve the saved application');
    check($mail_calls[1]['mailer']->Port === 587 && $mail_calls[1]['mailer']->SMTPSecure === 'tls', 'Support STARTTLS configuration');
    $fields['request_key'] = '32345678-1234-4123-8123-123456789abc';
    $mail_throws = true;
    $result = Careers_Applications::save_application($fields, $job, $cv);
    check($result->status === 201 && !isset($hooks['phpmailer_init']), 'Email exceptions must preserve applications and clean up hooks');
    $mail_throws = false;
    $fields['request_key'] = '42345678-1234-4123-8123-123456789abc';
    putenv('MAIL_TO=bad-address');
    $calls = count($mail_calls);
    $result = Careers_Applications::save_application($fields, $job, $cv);
    check($result->status === 201 && $wpdb->rows[$fields['request_key']]->mail_status === 'not_configured' && count($mail_calls) === $calls, 'Missing or invalid recipients must not lose applications or send email');
    $fields['request_key'] = '52345678-1234-4123-8123-123456789abc';
    $attempts = 5;
    $limited = Careers_Applications::save_application($fields, $job, $cv);
    check(is_wp_error($limited) && $limited->data['status'] === 429, 'Limit repeated applications');
    echo "Application validation, uploads, persistence, email notifications, retry protection, and rate limit tests passed.\n";
} finally {
    foreach (glob($directory . '/*') as $file) unlink($file);
    rmdir($directory);
}
