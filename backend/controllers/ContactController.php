<?php
namespace App\Controllers;

use App\Config\Database;
use App\Middleware\AuthMiddleware;
use App\Utils\Response;
use PDO;

class ContactController {
    public function submit(): void {
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $name = trim($input['name'] ?? $input['full_name'] ?? '');
        $email = trim($input['email'] ?? '');
        $phone = trim($input['phone'] ?? '');
        $subject = trim($input['subject'] ?? 'General Inquiry');
        $message = trim($input['message'] ?? '');
        $ip = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';

        // Validation
        $errors = [];
        if (empty($name)) {
            $errors['name'] = 'Full name is required.';
        }
        if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
            $errors['email'] = 'A valid email address is required.';
        }
        if (empty($message) || strlen($message) < 10) {
            $errors['message'] = 'Message must be at least 10 characters.';
        }

        if (!empty($errors)) {
            Response::error('Please fill all required fields correctly.', 422, $errors);
            return;
        }

        $pdo = Database::getConnection();

        // Basic Rate Limiting: check if same IP submitted within the last 15 seconds
        $checkStmt = $pdo->prepare("SELECT count(id) FROM contact_messages WHERE ip_address = ? AND created_at > datetime('now', '-15 seconds')");
        if (Database::getDriver() === 'mysql') {
            $checkStmt = $pdo->prepare("SELECT count(id) FROM contact_messages WHERE ip_address = ? AND created_at > DATE_SUB(NOW(), INTERVAL 15 SECOND)");
        }
        try {
            $checkStmt->execute([$ip]);
            if ($checkStmt->fetchColumn() > 0) {
                Response::error('You are submitting too quickly. Please wait a moment before sending another message.', 429);
                return;
            }
        } catch (\Exception $e) {
            // Ignore rate check failure if driver syntax difference
        }

        $stmt = $pdo->prepare("INSERT INTO contact_messages (full_name, email, phone, subject, message, is_read, ip_address, created_at) VALUES (?, ?, ?, ?, ?, 0, ?, CURRENT_TIMESTAMP)");
        $stmt->execute([$name, $email, $phone, $subject, $message, $ip]);

        Response::json([
            'id' => (int)$pdo->lastInsertId(),
            'name' => $name
        ], 201, 'Thank you! Your message has been received by Dr. Krishnan Sampath\'s advisory office. We will get back to you shortly.');
    }

    public function getAllAdmin(): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $messages = $pdo->query("SELECT * FROM contact_messages ORDER BY id DESC")->fetchAll();
        Response::json($messages, 200, 'All contact messages retrieved');
    }

    public function markAsRead(int $id): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("UPDATE contact_messages SET is_read = 1 WHERE id = ?");
        $stmt->execute([$id]);
        Response::json(['id' => $id, 'is_read' => 1], 200, 'Message marked as read');
    }

    public function delete(int $id): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("DELETE FROM contact_messages WHERE id = ?");
        $stmt->execute([$id]);
        Response::json(['deleted_id' => $id], 200, 'Message deleted');
    }

    public function exportCsv(): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $messages = $pdo->query("SELECT id, full_name, email, phone, subject, message, is_read, created_at FROM contact_messages ORDER BY id DESC")->fetchAll();

        header('Content-Type: text/csv; charset=UTF-8');
        header('Content-Disposition: attachment; filename="contact_inquiries_' . date('Ymd_His') . '.csv"');

        $output = fopen('php://output', 'w');
        fputcsv($output, ['ID', 'Full Name', 'Email', 'Phone', 'Subject', 'Message', 'Is Read', 'Date']);
        foreach ($messages as $row) {
            fputcsv($output, [
                $row['id'],
                $row['full_name'],
                $row['email'],
                $row['phone'],
                $row['subject'],
                $row['message'],
                $row['is_read'] ? 'Yes' : 'No',
                $row['created_at']
            ]);
        }
        fclose($output);
        exit;
    }
}

