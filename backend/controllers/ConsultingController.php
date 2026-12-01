<?php
namespace App\Controllers;

use App\Config\Database;
use App\Middleware\AuthMiddleware;
use App\Utils\Response;
use PDO;

class ConsultingController {
    public function getAll(): void {
        $pdo = Database::getConnection();
        $stmt = $pdo->query("SELECT * FROM consulting WHERE is_active = 1 ORDER BY sort_order ASC, id ASC");
        Response::json($stmt->fetchAll(), 200, 'Consulting services retrieved');
    }

    public function getAllAdmin(): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $stmt = $pdo->query("SELECT * FROM consulting ORDER BY sort_order ASC, id ASC");
        Response::json($stmt->fetchAll(), 200, 'All consulting services retrieved');
    }

    public function create(): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $title = trim($input['title'] ?? '');
        $category = trim($input['category'] ?? 'Organizational Consulting');
        $desc = trim($input['description'] ?? '');
        $methodology = trim($input['methodology'] ?? '');
        $expectedOutcomes = trim($input['expected_outcomes'] ?? '');
        $badge = trim($input['badge'] ?? 'Advisory');
        $sortOrder = (int)($input['sort_order'] ?? 0);
        $isActive = isset($input['is_active']) ? (int)$input['is_active'] : 1;

        if (empty($title) || empty($desc)) {
            Response::error('Title and description are required.', 422);
            return;
        }

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("INSERT INTO consulting (title, category, description, methodology, expected_outcomes, badge, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([$title, $category, $desc, $methodology, $expectedOutcomes, $badge, $sortOrder, $isActive]);

        $newId = (int)$pdo->lastInsertId();
        $stmt = $pdo->prepare("SELECT * FROM consulting WHERE id = ?");
        $stmt->execute([$newId]);
        Response::json($stmt->fetch(), 201, 'Consulting service created');
    }

    public function update(int $id): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $title = trim($input['title'] ?? '');
        $category = trim($input['category'] ?? 'Organizational Consulting');
        $desc = trim($input['description'] ?? '');
        $methodology = trim($input['methodology'] ?? '');
        $expectedOutcomes = trim($input['expected_outcomes'] ?? '');
        $badge = trim($input['badge'] ?? 'Advisory');
        $sortOrder = (int)($input['sort_order'] ?? 0);
        $isActive = isset($input['is_active']) ? (int)$input['is_active'] : 1;

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("UPDATE consulting SET title = ?, category = ?, description = ?, methodology = ?, expected_outcomes = ?, badge = ?, sort_order = ?, is_active = ? WHERE id = ?");
        $stmt->execute([$title, $category, $desc, $methodology, $expectedOutcomes, $badge, $sortOrder, $isActive, $id]);

        $stmt = $pdo->prepare("SELECT * FROM consulting WHERE id = ?");
        $stmt->execute([$id]);
        Response::json($stmt->fetch(), 200, 'Consulting service updated');
    }

    public function delete(int $id): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("DELETE FROM consulting WHERE id = ?");
        $stmt->execute([$id]);
        Response::json(['deleted_id' => $id], 200, 'Consulting service deleted');
    }
}

