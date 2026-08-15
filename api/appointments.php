<?php
require_once 'config.php';

$user_email = isset($_GET['email']) ? $_GET['email'] : null;

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (empty($user_email)) {
        http_response_code(400);
        echo json_encode(["success" => false, "message" => "Email is required."]);
        exit();
    }

    try {
        $query = "SELECT * FROM appointments WHERE user_email = :email ORDER BY date DESC, time DESC";
        $stmt = $conn->prepare($query);
        $stmt->execute([':email' => $user_email]);
        $appointments = $stmt->fetchAll();

        http_response_code(200);
        echo json_encode([
            "success" => true,
            "appointments" => $appointments
        ]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["success" => false, "message" => "Database error: " . $e->getMessage()]);
    }
} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_GET['action']) && $_GET['action'] === 'delete') {
        $id = isset($_GET['id']) ? intval($_GET['id']) : null;
        if (empty($id)) {
            http_response_code(400);
            echo json_encode(["success" => false, "message" => "ID is required for cancellation."]);
            exit();
        }
        try {
            $query = "DELETE FROM appointments WHERE id = :id";
            $stmt = $conn->prepare($query);
            $result = $stmt->execute([':id' => $id]);
            if ($result) {
                http_response_code(200);
                echo json_encode(["success" => true, "message" => "Appointment cancelled successfully."]);
            } else {
                http_response_code(500);
                echo json_encode(["success" => false, "message" => "Unable to cancel appointment."]);
            }
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode(["success" => false, "message" => "Database error: " . $e->getMessage()]);
        }
        exit();
    }

    $data = json_decode(file_get_contents("php://input"));

    if (empty($data->email) || empty($data->docName) || empty($data->specialty) || empty($data->time) || empty($data->date)) {
        http_response_code(400);
        echo json_encode(["success" => false, "message" => "Incomplete data. Required: email, docName, specialty, time, date."]);
        exit();
    }

    try {
        $query = "INSERT INTO appointments (user_email, docName, specialty, time, date) VALUES (:email, :docName, :specialty, :time, :date)";
        $stmt = $conn->prepare($query);
        $result = $stmt->execute([
            ':email' => $data->email,
            ':docName' => $data->docName,
            ':specialty' => $data->specialty,
            ':time' => $data->time,
            ':date' => $data->date
        ]);

        if ($result) {
            http_response_code(201);
            echo json_encode(["success" => true, "message" => "Appointment scheduled successfully."]);
        } else {
            http_response_code(500);
            echo json_encode(["success" => false, "message" => "Unable to schedule appointment."]);
        }
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["success" => false, "message" => "Database error: " . $e->getMessage()]);
    }
}
?>
