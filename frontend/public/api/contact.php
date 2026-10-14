<?php
declare(strict_types=1);

// Keep the handler, dependencies, and credentials outside the public web root.
$backend = dirname(__DIR__) . '/backend/php';

if (!is_file($backend . '/contact.php')) {
    http_response_code(503);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['success' => false, 'message' => 'Contact service is not configured.']);
    exit;
}
require $backend . '/contact.php';
