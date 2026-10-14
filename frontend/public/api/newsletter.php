<?php
declare(strict_types=1);

// Support the live sibling backend folder and the local repository layout.
$backend = getenv('TECNODEVISER_PHP_BACKEND') ?: dirname(__DIR__) . '/backend/php';

if (!getenv('TECNODEVISER_PHP_BACKEND') && !is_file($backend . '/newsletter.php')) {
    $backend = dirname(__DIR__, 3) . '/backend/php';
}
if (!is_file($backend . '/newsletter.php')) {
    http_response_code(503);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['success' => false, 'message' => 'Newsletter service is not configured.']);
    exit;
}
require $backend . '/newsletter.php';
