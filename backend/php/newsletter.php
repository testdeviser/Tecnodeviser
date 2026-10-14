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
    respond(405, false, 'Use POST to submit the newsletter form.');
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
    respond(400, false, 'Please send a newsletter form object.');
}

$email = is_string($data['email'] ?? null) ? trim($data['email']) : '';
if (strlen($email) > 255 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(400, false, 'Please enter a valid email address.');
}

try {
    if (!is_file(__DIR__ . '/vendor/autoload.php')) {
        respond(503, false, 'Newsletter service is not configured.');
    }
    require __DIR__ . '/vendor/autoload.php';
    Dotenv::createImmutable(dirname(__DIR__))->safeLoad();
    $env = static function (string $key, string $default = ''): string {
        $value = getenv($key);
        return $value !== false ? $value : (string) ($_ENV[$key] ?? $default);
    };
    foreach (['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'MAIL_TO'] as $key) {
        if ($env($key) === '') {
            respond(503, false, 'Newsletter service is not configured.');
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
    $mail->addReplyTo($email);
    $mail->Subject = 'New newsletter subscription';
    $safeEmail = htmlspecialchars($email, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $mail->isHTML(true);
    $mail->Body = '<h2>Newsletter subscription request</h2><p>Email: ' . $safeEmail . '</p>';
    $mail->AltBody = "Newsletter subscription request\nEmail: " . $email;

    try {
        $mail->send();
    } catch (Throwable $error) {
        $detail = $mail->ErrorInfo ?: $error->getMessage();
        $password = $env('SMTP_PASS');
        if ($password !== '') {
            $detail = str_replace([$password, base64_encode($password)], '[redacted]', $detail);
        }
        error_log('PHP newsletter: email delivery failed: ' . $detail);
        $debug = filter_var($env('CONTACT_MAIL_DEBUG', 'false'), FILTER_VALIDATE_BOOLEAN);
        respond(502, false, 'Unable to subscribe right now. Please try again later.',
            $debug ? ['error' => $detail] : []);
    }
    respond(200, true, 'Thank you! Your newsletter subscription request has been sent.');
} catch (Throwable $error) {
    error_log('PHP newsletter submission failed (' . get_class($error) . ').');
    respond(500, false, 'Something went wrong. Please try again.');
}
