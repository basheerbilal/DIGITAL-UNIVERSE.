<?php
/**
 * PHP & MySQL Configuration File
 * For Digital Universe - Tech Ecosystem Localhost Development
 */

// Allow cross-origin requests (CORS Headers)
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Handle preflight OPTIONS requests
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Database Credentials
define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', ''); // Standard for XAMPP
define('DB_NAME', 'digital_universe');

try {
    // Connect to MySQL database using PDO
    $pdo = new PDO(
        "mysql:host=" . DB_HOST . ";dbname=" . DB_NAME . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ]
    );
} catch (PDOException $e) {
    // If database connection fails, return 500 error
    http_response_code(500);
    echo json_encode([
        "error" => "Database Connection Failed: " . $e->getMessage(),
        "instruction" => "Please make sure MySQL is running in XAMPP/WAMP and the schema.sql script has been imported into database '" . DB_NAME . "'."
    ]);
    exit();
}
