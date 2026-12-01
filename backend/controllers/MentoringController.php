<?php
namespace App\Controllers;

use App\Config\Database;
use App\Middleware\AuthMiddleware;
use App\Utils\Response;
use PDO;

class MentoringController {
    public function getAll(): void {
        $pdo = Database::getConnection();
        $stmt = $pdo->query("SELECT * FROM mentoring WHERE is_active = 1 ORDER BY sort_order ASC, id ASC");
        Response::json($stmt->fetchAll(), 200, 'Mentoring programs retrieved');
    }

    public function getAllAdmin(): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $stmt = $pdo->query("SELECT * FROM mentoring ORDER BY sort_order ASC, id ASC");
        Response::json($stmt->fetchAll(), 200, 'All mentoring programs retrieved');
    }

    public function create(): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $title = trim($input['title'] ?? '');
        $category = trim($input['category'] ?? 'Corporate Mentorship');
        $desc = trim($input['description'] ?? '');
        $focusAreas = trim($input['focus_areas'] ?? '');
        $sessionFormat = trim($input['session_format'] ?? 'Bi-weekly Sessions');
        $badge = trim($input['badge'] ?? 'Mentorship');
        $sortOrder = (int)($input['sort_order'] ?? 0);
        $isActive = isset($input['is_active']) ? (int)$input['is_active'] : 1;

        if (empty($title) || empty($desc)) {
            Response::error('Title and description are required.', 422);
            return;
        }

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("INSERT INTO mentoring (title, category, description, focus_areas, session_format, badge, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([$title, $category, $desc, $focusAreas, $sessionFormat, $badge, $sortOrder, $isActive]);

        $newId = (int)$pdo->lastInsertId();
        $stmt = $pdo->prepare("SELECT * FROM mentoring WHERE id = ?");
        $stmt->execute([$newId]);
        Response::json($stmt->fetch(), 201, 'Mentoring program created');
    }

    public function update(int $id): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $title = trim($input['title'] ?? '');
        $category = trim($input['category'] ?? 'Corporate Mentorship');
        $desc = trim($input['description'] ?? '');
        $focusAreas = trim($input['focus_areas'] ?? '');
        $sessionFormat = trim($input['session_format'] ?? 'Bi-weekly Sessions');
        $badge = trim($input['badge'] ?? 'Mentorship');
        $sortOrder = (int)($input['sort_order'] ?? 0);
        $isActive = isset($input['is_active']) ? (int)$input['is_active'] : 1;

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("UPDATE mentoring SET title = ?, category = ?, description = ?, focus_areas = ?, session_format = ?, badge = ?, sort_order = ?, is_active = ? WHERE id = ?");
        $stmt->execute([$title, $category, $desc, $focusAreas, $sessionFormat, $badge, $sortOrder, $isActive, $id]);

        $stmt = $pdo->prepare("SELECT * FROM mentoring WHERE id = ?");
        $stmt->execute([$id]);
        Response::json($stmt->fetch(), 200, 'Mentoring program updated');
    }

    public function delete(int $id): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("DELETE FROM mentoring WHERE id = ?");
        $stmt->execute([$id]);
        Response::json(['deleted_id' => $id], 200, 'Mentoring program deleted');
    }
}

