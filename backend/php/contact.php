<?php
declare(strict_types=1);

use Dotenv\Dotenv;
use PHPMailer\PHPMailer\PHPMailer;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
ini_set('display_errors', '0');

function respond(int $status, bool $success, string $message, array $extra = []): never
{
    http_response_code($status);
    echo json_encode(array_merge(['success' => $success, 'message' => $message], $extra));
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, false, 'Use POST to submit the contact form.');
}

$raw = file_get_contents('php://input', false, null, 0, 65537);
if ($raw === false || strlen($raw) > 65536) {
    respond(413, false, 'Your submission is too large.');
}
try {
    $data = json_decode($raw, true, 32, JSON_THROW_ON_ERROR);
} catch (JsonException $error) {
    respond(400, false, 'Please send valid JSON.');
}
if (!is_array($data)) {
    respond(400, false, 'Please send a contact form object.');
}

$courseTitle = null;
if (($courseEnquiry ?? false) === true) {
    $courseTitle = is_string($data['course'] ?? null) ? trim($data['course']) : '';
    if ($courseTitle === '' || strlen($courseTitle) > 200 || preg_match('/[\r\n]/', $courseTitle)) {
        respond(400, false, 'Please select a valid course.');
    }
    $data['interests'] = [$courseTitle];
    // Keep older deployed forms working while accepting the new query field.
    if (array_key_exists('message', $data)) {
        $query = is_string($data['message']) ? trim($data['message']) : '';
        $query = preg_replace('/\s+/u', ' ', $query) ?? $query;
        if (strlen($query) < 10 || (function_exists('mb_strlen') ? mb_strlen($query, 'UTF-8') : strlen($query)) > 255) {
            respond(400, false, 'Please enter a course query between 10 and 255 characters.');
        }
        $data['message'] = 'Course enquiry: ' . $courseTitle . "\n\n" . $query;
    } else {
        $data['message'] = 'Course enquiry: I would like more information about ' . $courseTitle . '.';
    }
}

$interests = $data['interests'] ?? null;
if (!is_array($interests) || !array_is_list($interests)) {
    respond(400, false, 'Please select at least one service.');
}
$interests = array_values(array_unique(array_filter(array_map(
    static fn($value) => is_string($value) ? trim($value) : '',
    $interests
), static fn($value) => $value !== '')));
if (!$interests) {
    respond(400, false, 'Please select at least one service.');
}
$fields = [];
foreach (['name', 'email', 'phone', 'message'] as $key) {
    $fields[$key] = is_string($data[$key] ?? null) ? trim($data[$key]) : '';
    if ($key === 'name' || $key === 'message') {
        $fields[$key] = preg_replace('/\s+/u', ' ', $fields[$key]) ?? $fields[$key];
    }
    if ($fields[$key] === '') {
        respond(400, false, 'Name, email, phone and message are required.');
    }
}
if (!filter_var($fields['email'], FILTER_VALIDATE_EMAIL)) {
    respond(400, false, 'Please enter a valid email address.');
}
$validPhone = preg_match('/^\+[1-9][0-9]{6,14}$/', $fields['phone'])
    || ($courseTitle === null && preg_match('/^[0-9+\-\s()]{7,15}$/', $fields['phone']));
if (!$validPhone) {
    respond(400, false, 'Please enter a valid phone number.');
}
if (strlen($fields['message']) < 10) {
    respond(400, false, 'Message must contain at least 10 characters.');
}

try {
    if (!is_file(__DIR__ . '/vendor/autoload.php')) {
        respond(503, false, 'Contact service is not configured.');
    }
    require __DIR__ . '/vendor/autoload.php';
    Dotenv::createImmutable(dirname(__DIR__))->safeLoad();
    $env = static function (string $key, string $default = ''): string {
        $value = getenv($key);
        return $value !== false ? $value : (string) ($_ENV[$key] ?? $default);
    };
    foreach (['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'MAIL_TO'] as $key) {
        if ($env($key) === '') {
            respond(503, false, 'Contact service is not configured.');
        }
    }

    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host = $env('SMTP_HOST');
    $mail->Port = (int) $env('SMTP_PORT', '465');
    $mail->SMTPAuth = true;
    $mail->Username = $env('SMTP_USER');
    $mail->Password = $env('SMTP_PASS');
    $mail->SMTPSecure = $env('SMTP_SECURE', 'true') === 'true'
        ? PHPMailer::ENCRYPTION_SMTPS : PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Timeout = 15;
    $mail->CharSet = 'UTF-8';
    $mail->setFrom($env('SMTP_USER'), 'TechnoDeviser Website');
    foreach (explode(',', $env('MAIL_TO')) as $recipient) {
        $mail->addAddress(trim($recipient));
    }
    $mail->addReplyTo($fields['email'], $fields['name']);
    $mail->Subject = $courseTitle !== null
        ? 'Course enquiry: ' . $courseTitle
        : 'New website inquiry from ' . str_replace(["\r", "\n"], ' ', $fields['name']);

    $labels = [
        'websites' => 'Websites', 'mobile-app' => 'Mobile App',
        'branding' => 'Branding', 'ui-ux-design' => 'UI/UX Design',
        'ai-solutions' => 'AI Solutions', 'marketing' => 'Marketing',
    ];
    $services = array_map(static fn($interest) => $labels[$interest] ?? $interest, $interests);
    $escape = static fn($value) => htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $mail->isHTML(true);
    $mail->Body = '<h2>New Contact Form Submission</h2>';
    foreach ($fields as $key => $value) {
        $mail->Body .= '<p><strong>' . ucfirst($key) . ':</strong> ' . nl2br($escape($value)) . '</p>';
    }
    $mail->Body .= '<p><strong>Services:</strong> ' . $escape(implode(', ', $services)) . '</p>';
    $mail->AltBody = implode("\n", array_map(
        static fn($key, $value) => ucfirst($key) . ': ' . $value,
        array_keys($fields), array_values($fields)
    )) . "\nServices: " . implode(', ', $services);

    try {
        $mail->send();
    } catch (Throwable $error) {
        $detail = $mail->ErrorInfo ?: $error->getMessage();
        $password = $env('SMTP_PASS');
        if ($password !== '') {
            $detail = str_replace([$password, base64_encode($password)], '[redacted]', $detail);
        }
        error_log('PHP contact: email delivery failed: ' . $detail);
        $debug = filter_var($env('CONTACT_MAIL_DEBUG', 'false'), FILTER_VALIDATE_BOOLEAN);
        respond(502, false, 'Unable to send your message. Please try again later.',
            $debug ? ['error' => $detail] : []);
    }
    respond(200, true, 'Your message has been sent successfully.');
} catch (Throwable $error) {
    error_log('PHP contact submission failed (' . get_class($error) . ').');
    respond(500, false, 'Something went wrong. Please try again.');
}
