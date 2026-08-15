<?php
require_once 'config.php';

// Get request body data
$data = json_decode(file_get_contents("php://input"));

if (empty($data->email) || empty($data->password)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Incomplete credentials. Email and password are required."
    ]);
    exit();
}

try {
    // Select user by email
    $query = "SELECT * FROM users WHERE email = :email LIMIT 1";
    $stmt = $conn->prepare($query);
    $stmt->execute([':email' => $data->email]);
    $user = $stmt->fetch();

    if ($user && password_verify($data->password, $user['password'])) {
        // Remove password hash from returned user data for security
        unset($user['password']);
        
        // Cast healthScore and streak back to integers
        $user['healthScore'] = intval($user['healthScore']);
        $user['streak'] = intval($user['streak']);

        http_response_code(200);
        echo json_encode([
            "success" => true,
            "message" => "Login successful.",
            "user" => $user
        ]);
    } else {
        http_response_code(401); // Unauthorized
        echo json_encode([
            "success" => false,
            "message" => "Invalid email or password."
        ]);
    }
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Database error: " . $e->getMessage()
    ]);
}
?>
