<?php
require_once 'config.php';

$data = json_decode(file_get_contents("php://input"));

if (empty($data->id) || empty($data->name) || empty($data->email) || empty($data->phone)) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Incomplete data. Required: id, name, email, phone."]);
    exit();
}

try {
    // Check if new email is already taken by another user
    $query = "SELECT id FROM users WHERE email = :email AND id != :id LIMIT 1";
    $stmt = $conn->prepare($query);
    $stmt->execute([':email' => $data->email, ':id' => $data->id]);
    if ($stmt->fetch()) {
        http_response_code(409); // Conflict
        echo json_encode(["success" => false, "message" => "Email is already taken by another account."]);
        exit();
    }

    // Update profile
    $query = "UPDATE users SET name = :name, email = :email, phone = :phone WHERE id = :id";
    $stmt = $conn->prepare($query);
    $result = $stmt->execute([
        ':name' => $data->name,
        ':email' => $data->email,
        ':phone' => $data->phone,
        ':id' => $data->id
    ]);

    if ($result) {
        http_response_code(200);
        echo json_encode(["success" => true, "message" => "Profile updated successfully."]);
    } else {
        http_response_code(500);
        echo json_encode(["success" => false, "message" => "Unable to update profile."]);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Database error: " . $e->getMessage()]);
}
?>
