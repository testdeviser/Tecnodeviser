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

$customPlan = true;
$courseTitle = null;
if ($customPlan) {
    $fields = [];
    foreach (['name', 'email', 'company', 'website', 'websites', 'budget', 'message'] as $key) {
        if (isset($data[$key]) && !is_string($data[$key])) respond(400, false, 'Please check your form details.');
        $fields[$key] = trim($data[$key] ?? '');
        if (strlen($fields[$key]) > ($key === 'message' ? 5000 : 255)) respond(400, false, 'A field is too long.');
    }
    if ($fields['name'] === '' || preg_match('/[\r\n]/', $fields['name'])) respond(400, false, 'Please enter a valid name.');
    if (!filter_var($fields['email'], FILTER_VALIDATE_EMAIL)) respond(400, false, 'Please enter a valid email address.');
    if ($fields['website'] !== '' && (!filter_var($fields['website'], FILTER_VALIDATE_URL) || !in_array(strtolower((string) parse_url($fields['website'], PHP_URL_SCHEME)), ['http', 'https'], true))) respond(400, false, 'Please enter a valid website URL starting with http:// or https://.');
    $websiteCounts = ['11 – 25', '26 – 50', '51 – 100', '100+', 'Not sure yet'];
    $budgets = ['Under $1,000', '$1,000 – $5,000', '$5,000 – $10,000', '$10,000+', 'Not sure yet'];
    $allowedNeeds = ['Custom integrations', 'Custom 3D models', 'Setup & onboarding', 'Priority support', 'Something else'];
    if (!in_array($fields['websites'], $websiteCounts, true)) respond(400, false, 'Please select the number of websites.');
    if ($fields['budget'] !== '' && !in_array($fields['budget'], $budgets, true) && !preg_match('/^(?:Under \x{20B9}[0-9,]+|\x{20B9}[0-9,]+ \x{2013} \x{20B9}[0-9,]+|\x{20B9}[0-9,]+\+)$/u', $fields['budget'])) respond(400, false, 'Please select a valid budget.');
    $interests = $data['needs'] ?? [];
    if (!is_array($interests) || !array_is_list($interests) || count($interests) > count($allowedNeeds)) respond(400, false, 'Please check your requirements.');
    foreach ($interests as $interest) {
        if (!is_string($interest) || !in_array($interest, $allowedNeeds, true)) respond(400, false, 'Please check your requirements.');
    }
    $interests = array_values(array_unique($interests));
    if (strlen($fields['message']) < 10) respond(400, false, 'Project details must contain at least 10 characters.');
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
    $mail->Subject = $customPlan ? 'Custom plan quote request' : ($courseTitle !== null
        ? 'Course enquiry: ' . $courseTitle
        : 'New website inquiry from ' . str_replace(["\r", "\n"], ' ', $fields['name']));

    $labels = [
        'websites' => 'Websites', 'mobile-app' => 'Mobile App',
        'branding' => 'Branding', 'ui-ux-design' => 'UI/UX Design',
        'ai-solutions' => 'AI Solutions', 'marketing' => 'Marketing',
    ];
    $services = array_map(static fn($interest) => $labels[$interest] ?? $interest, $interests);
    $escape = static fn($value) => htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $mail->isHTML(true);
    $mail->Body = $customPlan ? '<h2>Custom Plan Quote Request</h2>' : '<h2>New Contact Form Submission</h2>';
    $textLines = [];
    foreach ($fields as $key => $value) {
        if ($value === '') continue;
        $label = ucfirst($key);
        $mail->Body .= '<p><strong>' . $label . ':</strong> ' . nl2br($escape($value)) . '</p>';
        $textLines[] = $label . ': ' . $value;
    }
    if ($services) {
        $label = $customPlan ? 'Requirements' : 'Services';
        $mail->Body .= '<p><strong>' . $label . ':</strong> ' . $escape(implode(', ', $services)) . '</p>';
        $textLines[] = $label . ': ' . implode(', ', $services);
    }
    $mail->AltBody = implode("\n", $textLines);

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
