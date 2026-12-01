<?php
namespace App\Controllers;

use App\Config\Database;
use App\Middleware\AuthMiddleware;
use App\Utils\Response;
use PDO;

class ServicesController {
    public function getAll(): void {
        $pdo = Database::getConnection();
        $stmt = $pdo->query("SELECT * FROM services WHERE is_active = 1 ORDER BY sort_order ASC, id ASC");
        $services = $stmt->fetchAll();
        Response::json($services, 200, 'Services retrieved');
    }

    public function getAllAdmin(): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $stmt = $pdo->query("SELECT * FROM services ORDER BY sort_order ASC, id ASC");
        $services = $stmt->fetchAll();
        Response::json($services, 200, 'All services retrieved for admin');
    }

    public function getById(int $id): void {
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("SELECT * FROM services WHERE id = ?");
        $stmt->execute([$id]);
        $service = $stmt->fetch();
        if (!$service) {
            Response::error('Service not found', 404);
            return;
        }
        Response::json($service, 200, 'Service retrieved');
    }

    public function create(): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $title = trim($input['title'] ?? '');
        $category = trim($input['category'] ?? '');
        $shortDesc = trim($input['short_description'] ?? '');
        $fullDesc = trim($input['full_description'] ?? '');
        $icon = trim($input['icon_name'] ?? 'Briefcase');
        $color = trim($input['color_theme'] ?? 'orange');
        $sortOrder = (int)($input['sort_order'] ?? 0);
        $isActive = isset($input['is_active']) ? (int)$input['is_active'] : 1;

        if (empty($title) || empty($shortDesc)) {
            Response::error('Title and short description are required.', 422);
            return;
        }

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("INSERT INTO services (title, category, short_description, full_description, icon_name, color_theme, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([$title, $category, $shortDesc, $fullDesc, $icon, $color, $sortOrder, $isActive]);
        
        $newId = (int)$pdo->lastInsertId();
        $stmt = $pdo->prepare("SELECT * FROM services WHERE id = ?");
        $stmt->execute([$newId]);
        Response::json($stmt->fetch(), 201, 'Service created successfully');
    }

    public function update(int $id): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $title = trim($input['title'] ?? '');
        $category = trim($input['category'] ?? '');
        $shortDesc = trim($input['short_description'] ?? '');
        $fullDesc = trim($input['full_description'] ?? '');
        $icon = trim($input['icon_name'] ?? 'Briefcase');
        $color = trim($input['color_theme'] ?? 'orange');
        $sortOrder = (int)($input['sort_order'] ?? 0);
        $isActive = isset($input['is_active']) ? (int)$input['is_active'] : 1;

        if (empty($title) || empty($shortDesc)) {
            Response::error('Title and short description are required.', 422);
            return;
        }

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("UPDATE services SET title = ?, category = ?, short_description = ?, full_description = ?, icon_name = ?, color_theme = ?, sort_order = ?, is_active = ? WHERE id = ?");
        $stmt->execute([$title, $category, $shortDesc, $fullDesc, $icon, $color, $sortOrder, $isActive, $id]);

        $stmt = $pdo->prepare("SELECT * FROM services WHERE id = ?");
        $stmt->execute([$id]);
        Response::json($stmt->fetch(), 200, 'Service updated successfully');
    }

    public function delete(int $id): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("DELETE FROM services WHERE id = ?");
        $stmt->execute([$id]);
        Response::json(['deleted_id' => $id], 200, 'Service deleted successfully');
    }
}

