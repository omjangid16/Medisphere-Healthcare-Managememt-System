<?php
require_once 'config.php';

// Get request parameters
$user_email = isset($_GET['email']) ? $_GET['email'] : null;

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (empty($user_email)) {
        http_response_code(400);
        echo json_encode(["success" => false, "message" => "Email is required."]);
        exit();
    }

    try {
        $query = "SELECT * FROM reports WHERE user_email = :email ORDER BY date_logged DESC";
        $stmt = $conn->prepare($query);
        $stmt->execute([':email' => $user_email]);
        $reports = $stmt->fetchAll();

        http_response_code(200);
        echo json_encode([
            "success" => true,
            "reports" => $reports
        ]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["success" => false, "message" => "Database error: " . $e->getMessage()]);
    }
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"));

    if (empty($data->email) || empty($data->name) || empty($data->type)) {
        http_response_code(400);
        echo json_encode(["success" => false, "message" => "Incomplete data. Required: email, name, type."]);
        exit();
    }

    try {
        $query = "INSERT INTO reports (user_email, name, type, date_logged, file_data) VALUES (:email, :name, :type, CURDATE(), :file_data)";
        $stmt = $conn->prepare($query);
        $result = $stmt->execute([
            ':email' => $data->email,
            ':name' => $data->name,
            ':type' => $data->type,
            ':file_data' => isset($data->file_data) ? $data->file_data : null
        ]);

        if ($result) {
            http_response_code(201);
            echo json_encode(["success" => true, "message" => "Report added successfully."]);
        } else {
            http_response_code(500);
            echo json_encode(["success" => false, "message" => "Unable to add report."]);
        }
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["success" => false, "message" => "Database error: " . $e->getMessage()]);
    }
}
?>
