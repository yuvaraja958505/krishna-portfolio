<?php
namespace App\Controllers;

use App\Config\Database;
use App\Middleware\AuthMiddleware;
use App\Utils\Response;
use PDO;

class CoachingController {
    public function getAll(): void {
        $pdo = Database::getConnection();
        $stmt = $pdo->query("SELECT * FROM coaching WHERE is_active = 1 ORDER BY sort_order ASC, id ASC");
        Response::json($stmt->fetchAll(), 200, 'Coaching programs retrieved');
    }

    public function getAllAdmin(): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $stmt = $pdo->query("SELECT * FROM coaching ORDER BY sort_order ASC, id ASC");
        Response::json($stmt->fetchAll(), 200, 'All coaching programs retrieved');
    }

    public function create(): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $title = trim($input['title'] ?? '');
        $category = trim($input['category'] ?? 'Executive Coaching');
        $desc = trim($input['description'] ?? '');
        $duration = trim($input['duration'] ?? '3 - 6 Months');
        $targetAudience = trim($input['target_audience'] ?? '');
        $deliverables = trim($input['key_deliverables'] ?? '');
        $badge = trim($input['badge'] ?? 'Strategic');
        $sortOrder = (int)($input['sort_order'] ?? 0);
        $isActive = isset($input['is_active']) ? (int)$input['is_active'] : 1;

        if (empty($title) || empty($desc)) {
            Response::error('Title and description are required.', 422);
            return;
        }

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("INSERT INTO coaching (title, category, description, duration, target_audience, key_deliverables, badge, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([$title, $category, $desc, $duration, $targetAudience, $deliverables, $badge, $sortOrder, $isActive]);

        $newId = (int)$pdo->lastInsertId();
        $stmt = $pdo->prepare("SELECT * FROM coaching WHERE id = ?");
        $stmt->execute([$newId]);
        Response::json($stmt->fetch(), 201, 'Coaching program created');
    }

    public function update(int $id): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $title = trim($input['title'] ?? '');
        $category = trim($input['category'] ?? 'Executive Coaching');
        $desc = trim($input['description'] ?? '');
        $duration = trim($input['duration'] ?? '3 - 6 Months');
        $targetAudience = trim($input['target_audience'] ?? '');
        $deliverables = trim($input['key_deliverables'] ?? '');
        $badge = trim($input['badge'] ?? 'Strategic');
        $sortOrder = (int)($input['sort_order'] ?? 0);
        $isActive = isset($input['is_active']) ? (int)$input['is_active'] : 1;

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("UPDATE coaching SET title = ?, category = ?, description = ?, duration = ?, target_audience = ?, key_deliverables = ?, badge = ?, sort_order = ?, is_active = ? WHERE id = ?");
        $stmt->execute([$title, $category, $desc, $duration, $targetAudience, $deliverables, $badge, $sortOrder, $isActive, $id]);

        $stmt = $pdo->prepare("SELECT * FROM coaching WHERE id = ?");
        $stmt->execute([$id]);
        Response::json($stmt->fetch(), 200, 'Coaching program updated');
    }

    public function delete(int $id): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("DELETE FROM coaching WHERE id = ?");
        $stmt->execute([$id]);
        Response::json(['deleted_id' => $id], 200, 'Coaching program deleted');
    }
}

