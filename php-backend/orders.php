<?php
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        try {
            // Check if user filtered or get all for admin panel
            $userId = isset($_GET['userId']) ? $_GET['userId'] : null;
            
            if ($userId) {
                // Return orders of specific customer
                $stmt = $pdo->prepare("SELECT * FROM orders WHERE user_id = :user_id ORDER BY created_at DESC");
                $stmt->execute([':user_id' => $userId]);
            } else {
                // Return all orders for Administration Panel
                $stmt = $pdo->query("SELECT * FROM orders ORDER BY created_at DESC");
            }
            
            $orders = $stmt->fetchAll();

            // Decode JSON array columns for order outputs
            foreach ($orders as &$ord) {
                if (isset($ord['items'])) {
                    $ord['items'] = json_decode($ord['items'], true);
                }
                if (isset($ord['shipping_address'])) {
                    $ord['shipping_address'] = json_decode($ord['shipping_address'], true);
                }
                $ord['total'] = (float)$ord['total'];
            }

            echo json_encode($orders);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(["error" => "Failed to fetch orders: " . $e->getMessage()]);
        }
        break;

    case 'POST':
        $data = json_decode(file_get_contents("php://input"), true);

        if (empty($data['total']) || empty($data['items']) || empty($data['shippingAddress'])) {
            http_response_code(400);
            echo json_encode(["error" => "Missing required order fields (total, items, shippingAddress)"]);
            break;
        }

        try {
            $id = isset($data['id']) ? $data['id'] : 'ORD-' . round(microtime(true) * 1000);
            $userId = isset($data['userId']) ? $data['userId'] : 'guest-user';
            $total = (float)$data['total'];
            $status = isset($data['status']) ? $data['status'] : 'Pending';
            
            // Encode arrays to JSON string
            $items = json_encode($data['items']);
            $shippingAddress = json_encode($data['shippingAddress']);

            $sql = "INSERT INTO orders (id, user_id, total, status, items, shipping_address) 
                    VALUES (:id, :user_id, :total, :status, :items, :shipping_addr)";
            
            $stmt = $pdo->prepare($sql);
            $stmt->execute([
                ':id' => $id,
                ':user_id' => $userId,
                ':total' => $total,
                ':status' => $status,
                ':items' => $items,
                ':shipping_addr' => $shippingAddress
            ]);

            echo json_encode([
                "id" => $id,
                "userId" => $userId,
                "total" => $total,
                "status" => $status,
                "items" => json_decode($items, true),
                "shippingAddress" => json_decode($shippingAddress, true),
                "createdAt" => date('Y-m-d H:i:s')
            ]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(["error" => "Failed to create order: " . $e->getMessage()]);
        }
        break;

    case 'PATCH':
        // Handle PATCH update order status
        $data = json_decode(file_get_contents("php://input"), true);
        $id = isset($_GET['id']) ? $_GET['id'] : null;

        if (empty($id)) {
            $pathInfo = isset($_SERVER['PATH_INFO']) ? $_SERVER['PATH_INFO'] : '';
            $id = trim($pathInfo, '/');
        }

        if (empty($id) || empty($data['status'])) {
            http_response_code(400);
            echo json_encode(["error" => "Order ID and status are required for patch update"]);
            break;
        }

        try {
            $status = $data['status'];
            $stmt = $pdo->prepare("UPDATE orders SET status = :status WHERE id = :id");
            $stmt->execute([
                ':status' => $status,
                ':id' => $id
            ]);

            // Query updated order
            $getStmt = $pdo->prepare("SELECT * FROM orders WHERE id = :id");
            $getStmt->execute([':id' => $id]);
            $order = $getStmt->fetch();

            if ($order) {
                $order['items'] = json_decode($order['items'], true);
                $order['shipping_address'] = json_decode($order['shipping_address'], true);
                $order['total'] = (float)$order['total'];
                echo json_encode($order);
            } else {
                http_response_code(404);
                echo json_encode(["error" => "Order not found"]);
            }
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(["error" => "Failed to update order status: " . $e->getMessage()]);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(["error" => "Method not allowed"]);
        break;
}
