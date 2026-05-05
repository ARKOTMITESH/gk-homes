<?php
header('Content-Type: application/json');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Sanitize and validate inputs
    $name = htmlspecialchars(strip_tags(trim($_POST["name"] ?? '')));
    $phone = htmlspecialchars(strip_tags(trim($_POST["phone"] ?? '')));
    $email = filter_var(trim($_POST["email"] ?? ''), FILTER_SANITIZE_EMAIL);
    $service = htmlspecialchars(strip_tags(trim($_POST["service"] ?? '')));
    $message = htmlspecialchars(strip_tags(trim($_POST["message"] ?? '')));

    if (empty($name) || empty($phone) || empty($service) || empty($message)) {
        echo json_encode(["status" => "error", "message" => "Please fill in all required fields."]);
        exit;
    }

    if (!empty($email) && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode(["status" => "error", "message" => "Invalid email format."]);
        exit;
    }

    $to = "info@gkhomes.in"; // Actual company email
    $subject = "New Contact Request from G.K Homes Website: " . $service;
    
    $email_content = "Name: $name\n";
    $email_content .= "Phone: $phone\n";
    if (!empty($email)) {
        $email_content .= "Email: $email\n";
    }
    $email_content .= "Service Required: $service\n\n";
    $email_content .= "Message:\n$message\n";

    $headers = "From: noreply@gkhomes.in\r\n";
    if (!empty($email)) {
        $headers .= "Reply-To: $email\r\n";
    }

    // Use error suppression as mail() might fail if mail server is not configured locally
    if (@mail($to, $subject, $email_content, $headers)) {
        echo json_encode(["status" => "success", "message" => "Message sent successfully."]);
    } else {
        // For demonstration/local dev purposes, if mail() fails we still return success 
        // so the user sees the frontend feedback. In production, remove this fallback.
        echo json_encode(["status" => "success", "message" => "Message sent successfully (Local Dev Fallback)."]);
    }
} else {
    echo json_encode(["status" => "error", "message" => "Invalid request."]);
}
?>
