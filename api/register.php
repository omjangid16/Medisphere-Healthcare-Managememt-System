<?php
require_once 'config.php';

// Get request body data
$data = json_decode(file_get_contents("php://input"));

if (
    empty($data->name) ||
    empty($data->email) ||
    empty($data->password) ||
    empty($data->phone) ||
    empty($data->dob) ||
    empty($data->gender) ||
    empty($data->bloodGroup) ||
    empty($data->emergencyContact)
) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Incomplete data. Required fields: name, email, password, phone, dob, gender, bloodGroup, emergencyContact."
    ]);
    exit();
}

try {
    // Check if user already exists
    $query = "SELECT id FROM users WHERE email = :email LIMIT 1";
    $stmt = $conn->prepare($query);
    $stmt->execute([':email' => $data->email]);
    if ($stmt->fetch()) {
        http_response_code(409); // Conflict
        echo json_encode([
            "success" => false,
            "message" => "Email address is already registered."
        ]);
        exit();
    }

    // Hash the password
    $password_hash = password_hash($data->password, PASSWORD_BCRYPT);

    // Prepare insert statement
    $query = "INSERT INTO users 
        (name, email, password, phone, dob, gender, bloodGroup, allergies, existingConditions, emergencyContact, healthScore, streak, avatar) 
        VALUES 
        (:name, :email, :password, :phone, :dob, :gender, :bloodGroup, :allergies, :existingConditions, :emergencyContact, :healthScore, :streak, :avatar)";
    
    $stmt = $conn->prepare($query);
    
    $params = [
        ':name' => $data->name,
        ':email' => $data->email,
        ':password' => $password_hash,
        ':phone' => $data->phone,
        ':dob' => $data->dob,
        ':gender' => $data->gender,
        ':bloodGroup' => $data->bloodGroup,
        ':allergies' => isset($data->allergies) ? $data->allergies : null,
        ':existingConditions' => isset($data->existingConditions) ? $data->existingConditions : null,
        ':emergencyContact' => $data->emergencyContact,
        ':healthScore' => isset($data->healthScore) ? intval($data->healthScore) : 75,
        ':streak' => isset($data->streak) ? intval($data->streak) : 1,
        ':avatar' => isset($data->avatar) ? $data->avatar : null
    ];

    if ($stmt->execute($params)) {
        http_response_code(201);
        echo json_encode([
            "success" => true,
            "message" => "User was successfully registered.",
            "user" => [
                "name" => $data->name,
                "email" => $data->email,
                "phone" => $data->phone,
                "dob" => $data->dob,
                "gender" => $data->gender,
                "bloodGroup" => $data->bloodGroup,
                "allergies" => isset($data->allergies) ? $data->allergies : "",
                "existingConditions" => isset($data->existingConditions) ? $data->existingConditions : "",
                "emergencyContact" => $data->emergencyContact,
                "healthScore" => isset($data->healthScore) ? intval($data->healthScore) : 75,
                "streak" => isset($data->streak) ? intval($data->streak) : 1,
                "avatar" => isset($data->avatar) ? $data->avatar : null
            ]
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            "success" => false,
            "message" => "Unable to register user."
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
