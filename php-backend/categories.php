<?php
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        try {
            $stmt = $pdo->query("SELECT * FROM categories ORDER BY name ASC");
            $categories = $stmt->fetchAll();
            echo json_encode($categories);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(["error" => "Failed to fetch categories: " . $e->getMessage()]);
        }
        break;

    case 'POST':
        // Accept and parse JSON input raw body
        $data = json_decode(file_get_contents("php://input"), true);

        if (empty($data['id']) || empty($data['name']) || empty($data['image'])) {
            http_response_code(400);
            echo json_encode(["error" => "Missing required fields (id, name, image)"]);
            break;
        }

        try {
            // PHP syntax for INSERT ... ON DUPLICATE KEY UPDATE in MySQL
            $sql = "INSERT INTO categories (id, name, image) 
                    VALUES (:id, :name, :image) 
                    ON DUPLICATE KEY UPDATE name = :name_update, image = :image_update";
            
            $stmt = $pdo->prepare($sql);
            $stmt->execute([
                ':id' => $data['id'],
                ':name' => $data['name'],
                ':image' => $data['image'],
                ':name_update' => $data['name'],
                ':image_update' => $data['image']
            ]);

            // Return the created/updated item
            echo json_encode([
                "id" => $data['id'],
                "name" => $data['name'],
                "image" => $data['image']
            ]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(["error" => "Failed to save category: " . $e->getMessage()]);
        }
        break;

    case 'DELETE':
        // Handle path parameter or query string
        $id = isset($_GET['id']) ? $_GET['id'] : null;

        if (empty($id)) {
            // Try matching route suffix /categories.php/id
            $pathInfo = isset($_SERVER['PATH_INFO']) ? $_SERVER['PATH_INFO'] : '';
            $id = trim($pathInfo, '/');
        }

        if (empty($id)) {
            http_response_code(400);
            echo json_encode(["error" => "Category ID is required for deletion"]);
            break;
        }

        try {
            $stmt = $pdo->prepare("DELETE FROM categories WHERE id = :id");
            $stmt->execute([':id' => $id]);
            echo json_encode(["success" => true, "deleted_id" => $id]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(["error" => "Failed to delete category: " . $e->getMessage()]);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(["error" => "Method not allowed"]);
        break;
}
