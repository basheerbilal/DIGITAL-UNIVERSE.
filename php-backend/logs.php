<?php
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        try {
            $stmt = $pdo->query("SELECT * FROM activity_logs ORDER BY id DESC");
            $logs = $stmt->fetchAll();
            echo json_encode($logs);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(["error" => "Failed to fetch activity logs: " . $e->getMessage()]);
        }
        break;

    case 'POST':
        $data = json_decode(file_get_contents("php://input"), true);

        if (empty($data['action'])) {
            http_response_code(400);
            echo json_encode(["error" => "Log action field is required"]);
            break;
        }

        try {
            $action = $data['action'];
            $details = isset($data['details']) ? $data['details'] : null;
            $userId = isset($data['userId']) ? $data['userId'] : null;
            $userName = isset($data['userName']) ? $data['userName'] : null;

            $sql = "INSERT INTO activity_logs (action, details, user_id, user_name) 
                    VALUES (:action, :details, :user_id, :user_name)";
            
            $stmt = $pdo->prepare($sql);
            $stmt->execute([
                ':action' => $action,
                ':details' => $details,
                ':user_id' => $userId,
                ':user_name' => $userName
            ]);

            $newId = $pdo->lastInsertId();

            echo json_encode([
                "id" => $newId,
                "action" => $action,
                "details" => $details,
                "userId" => $userId,
                "userName" => $userName,
                "createdAt" => date('Y-m-d H:i:s')
            ]);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(["error" => "Failed to write activity log: " . $e->getMessage()]);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(["error" => "Method not allowed"]);
        break;
}
