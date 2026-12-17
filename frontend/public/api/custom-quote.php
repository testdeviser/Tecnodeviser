<?php
declare(strict_types=1);

// Keep the handler, dependencies, and credentials outside the public web root.
$backend = getenv('TECNODEVISER_PHP_BACKEND') ?: dirname(__DIR__) . '/backend/php';
if (!getenv('TECNODEVISER_PHP_BACKEND') && !is_file($backend . '/custom-quote.php')) {
    $backend = dirname(__DIR__, 3) . '/backend/php';
}
if (!is_file($backend . '/custom-quote.php')) {
    http_response_code(503);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['success' => false, 'message' => 'Quote service is not configured.']);
    exit;
}
require $backend . '/custom-quote.php';
