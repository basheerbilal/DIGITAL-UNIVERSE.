<?php
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        try {
            $stmt = $pdo->query("SELECT * FROM products ORDER BY id ASC");
            $products = $stmt->fetchAll();

            // Decode specs JSON column for each product so the frontend receives actual JSON objects instead of strings
            foreach ($products as &$prod) {
                if (isset($prod['specs']) && !empty($prod['specs'])) {
                    $prod['specs'] = json_decode($prod['specs'], true);
                } else {
                    $prod['specs'] = null;
                }
                // Convert type compatibility
                $prod['price'] = (float)$prod['price'];
                if ($prod['original_price'] !== null) $prod['original_price'] = (float)$prod['original_price'];
                $prod['is_flash_sale'] = (bool)$prod['is_flash_sale'];
                $prod['rating'] = (float)$prod['rating'];
                $prod['reviews'] = (int)$prod['reviews'];
            }
            echo json_encode($products);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(["error" => "Failed to fetch products: " . $e->getMessage()]);
        }
        break;

    case 'POST':
        $data = json_decode(file_get_contents("php://input"), true);

        if (empty($data['id']) || empty($data['name']) || empty($data['price']) || empty($data['image']) || empty($data['category'])) {
            http_response_code(400);
            echo json_encode(["error" => "Missing required product fields (id, name, price, image, category)"]);
            break;
        }

        try {
            // Encode specs to string if sent as object/array
            $specs = isset($data['specs']) ? json_encode($data['specs']) : null;
            $isFlashSale = isset($data['isFlashSale']) ? ($data['isFlashSale'] ? 1 : 0) : 0;
            $originalPrice = isset($data['originalPrice']) ? $data['originalPrice'] : null;
            $rating = isset($data['rating']) ? $data['rating'] : 0.0;
            $reviews = isset($data['reviews']) ? $data['reviews'] : 0;

            $sql = "INSERT INTO products (id, name, description, price, original_price, image, category, is_flash_sale, specs, rating, reviews) 
                    VALUES (:id, :name, :description, :price, :original_price, :image, :category, :is_flash, :specs, :rating, :reviews) 
                    ON DUPLICATE KEY UPDATE 
                        name = :name_up, 
                        description = :desc_up, 
                        price = :price_up, 
                        original_price = :orig_price_up, 
                        image = :img_up, 
                        category = :cat_up, 
                        is_flash_sale = :is_flash_up, 
                        specs = :specs_up";
            
            $stmt = $pdo->prepare($sql);
            $stmt->execute([
                ':id' => $data['id'],
                ':name' => $data['name'],
                ':description' => isset($data['description']) ? $data['description'] : '',
                ':price' => $data['price'],
                ':original_price' => $originalPrice,
                ':image' => $data['image'],
                ':category' => $data['category'],
                ':is_flash' => $isFlashSale,
                ':specs' => $specs,
                ':rating' => $rating,
                ':reviews' => $reviews,
                
                // Duplicate updates
                ':name_up' => $data['name'],
                ':desc_up' => isset($data['description']) ? $data['description'] : '',
                ':price_up' => $data['price'],
                ':orig_price_up' => $originalPrice,
                ':img_up' => $data['image'],
                ':cat_up' => $data['category'],
                ':is_flash_up' => $isFlashSale,
                ':specs_up' => $specs
            ]);

            // Decode specs back for clean response
            if ($specs !== null) {
                $data['specs'] = json_decode($specs, true);
            }

            echo json_encode($data);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(["error" => "Failed to save product: " . $e->getMessage()]);
        }
        break;

    case 'DELETE':
        $id = isset($_GET['id']) ? $_GET['id'] : null;

        if (empty($id)) {
            $pathInfo = isset($_SERVER['PATH_INFO']) ? $_SERVER['PATH_INFO'] : '';
            $id = trim($pathInfo, '/');
        }

        if (empty($id)) {
            http_response_code(400);
            echo json_encode(["error" => "Product ID is required for deletion"]);
            break;
        }

        try {
            $stmt = $pdo->prepare("DELETE FROM products WHERE id = :id");
            $stmt->execute([':id' => $id]);
            echo json_encode(["success" => true, "deleted_id" => $id]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(["error" => "Failed to delete product: " . $e->getMessage()]);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(["error" => "Method not allowed"]);
        break;
}
