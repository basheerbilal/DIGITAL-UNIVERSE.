<?php
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        try {
            $productId = isset($_GET['productId']) ? $_GET['productId'] : null;

            if ($productId) {
                $stmt = $pdo->prepare("SELECT * FROM reviews WHERE product_id = :prod_id ORDER BY created_at DESC");
                $stmt->execute([':prod_id' => $productId]);
            } else {
                $stmt = $pdo->query("SELECT * FROM reviews ORDER BY created_at DESC");
            }
            
            $reviews = $stmt->fetchAll();
            
            // Format output types
            foreach ($reviews as &$rev) {
                $rev['rating'] = (int)$rev['rating'];
            }
            
            echo json_encode($reviews);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(["error" => "Failed to fetch reviews: " . $e->getMessage()]);
        }
        break;

    case 'POST':
        $data = json_decode(file_get_contents("php://input"), true);

        if (empty($data['productId']) || empty($data['rating']) || empty($data['comment'])) {
            http_response_code(400);
            echo json_encode(["error" => "Missing required review fields (productId, rating, comment)"]);
            break;
        }

        try {
            $id = 'rev-' . round(microtime(true) * 1000);
            $productId = $data['productId'];
            $rating = (int)$data['rating'];
            $comment = $data['comment'];
            $userName = isset($data['userName']) ? $data['userName'] : 'Anonymous Contributor';
            $userId = isset($data['userId']) ? $data['userId'] : 'guest-user';

            // Insert review row
            $sql = "INSERT INTO reviews (id, product_id, user_id, user_name, rating, comment) 
                    VALUES (:id, :prod_id, :user_id, :user_name, :rating, :comment)";
            
            $stmt = $pdo->prepare($sql);
            $stmt->execute([
                ':id' => $id,
                ':prod_id' => $productId,
                ':user_id' => $userId,
                ':user_name' => $userName,
                ':rating' => $rating,
                ':comment' => $comment
            ]);

            // Recalculate average rating for the product
            $avgStmt = $pdo->prepare("SELECT rating FROM reviews WHERE product_id = :prod_id");
            $avgStmt->execute([':prod_id' => $productId]);
            $allProductReviews = $avgStmt->fetchAll();

            if (count($allProductReviews) > 0) {
                $totalRating = 0;
                foreach ($allProductReviews as $r) {
                    $totalRating += (int)$r['rating'];
                }
                $avgRating = round($totalRating / count($allProductReviews), 1);
                $reviewsCount = count($allProductReviews);

                // Update product stats
                $updateStmt = $pdo->prepare("UPDATE products SET rating = :rating, reviews = :reviews WHERE id = :prod_id");
                $updateStmt->execute([
                    ':rating' => $avgRating,
                    ':reviews' => $reviewsCount,
                    ':prod_id' => $productId
                ]);
            }

            echo json_encode([
                "id" => $id,
                "productId" => $productId,
                "userId" => $userId,
                "userName" => $userName,
                "rating" => $rating,
                "comment" => $comment,
                "createdAt" => date('Y-m-d H:i:s')
            ]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(["error" => "Failed to save review: " . $e->getMessage()]);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(["error" => "Method not allowed"]);
        break;
}
