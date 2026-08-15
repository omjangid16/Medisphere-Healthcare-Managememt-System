<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        $query = "SELECT * FROM doctors ORDER BY rating DESC";
        $stmt = $conn->prepare($query);
        $stmt->execute();
        $doctors = $stmt->fetchAll();

        http_response_code(200);
        echo json_encode([
            "success" => true,
            "doctors" => $doctors
        ]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(["success" => false, "message" => "Database error: " . $e->getMessage()]);
    }
}
?>
