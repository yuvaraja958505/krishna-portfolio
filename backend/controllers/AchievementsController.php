<?php
namespace App\Controllers;

use App\Config\Database;
use App\Middleware\AuthMiddleware;
use App\Utils\Response;
use PDO;

class AchievementsController {
    public function getAll(): void {
        $pdo = Database::getConnection();
        $stmt = $pdo->query("SELECT * FROM achievements WHERE is_featured = 1 ORDER BY sort_order ASC, id ASC");
        Response::json($stmt->fetchAll(), 200, 'Achievements retrieved');
    }

    public function getAllAdmin(): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $stmt = $pdo->query("SELECT * FROM achievements ORDER BY sort_order ASC, id ASC");
        Response::json($stmt->fetchAll(), 200, 'All achievements retrieved');
    }

    public function create(): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $title = trim($input['title'] ?? '');
        $subtitle = trim($input['subtitle'] ?? '');
        $metricValue = trim($input['metric_value'] ?? '');
        $metricLabel = trim($input['metric_label'] ?? '');
        $description = trim($input['description'] ?? '');
        $iconName = trim($input['icon_name'] ?? 'Award');
        $year = trim($input['year'] ?? '');
        $isFeatured = isset($input['is_featured']) ? (int)$input['is_featured'] : 1;
        $sortOrder = (int)($input['sort_order'] ?? 0);

        if (empty($title) || empty($metricValue)) {
            Response::error('Title and metric value are required.', 422);
            return;
        }

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("INSERT INTO achievements (title, subtitle, metric_value, metric_label, description, icon_name, year, is_featured, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([$title, $subtitle, $metricValue, $metricLabel, $description, $iconName, $year, $isFeatured, $sortOrder]);

        $newId = (int)$pdo->lastInsertId();
        $stmt = $pdo->prepare("SELECT * FROM achievements WHERE id = ?");
        $stmt->execute([$newId]);
        Response::json($stmt->fetch(), 201, 'Achievement created');
    }

    public function update(int $id): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $title = trim($input['title'] ?? '');
        $subtitle = trim($input['subtitle'] ?? '');
        $metricValue = trim($input['metric_value'] ?? '');
        $metricLabel = trim($input['metric_label'] ?? '');
        $description = trim($input['description'] ?? '');
        $iconName = trim($input['icon_name'] ?? 'Award');
        $year = trim($input['year'] ?? '');
        $isFeatured = isset($input['is_featured']) ? (int)$input['is_featured'] : 1;
        $sortOrder = (int)($input['sort_order'] ?? 0);

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("UPDATE achievements SET title = ?, subtitle = ?, metric_value = ?, metric_label = ?, description = ?, icon_name = ?, year = ?, is_featured = ?, sort_order = ? WHERE id = ?");
        $stmt->execute([$title, $subtitle, $metricValue, $metricLabel, $description, $iconName, $year, $isFeatured, $sortOrder, $id]);

        $stmt = $pdo->prepare("SELECT * FROM achievements WHERE id = ?");
        $stmt->execute([$id]);
        Response::json($stmt->fetch(), 200, 'Achievement updated');
    }

    public function delete(int $id): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("DELETE FROM achievements WHERE id = ?");
        $stmt->execute([$id]);
        Response::json(['deleted_id' => $id], 200, 'Achievement deleted');
    }
}

