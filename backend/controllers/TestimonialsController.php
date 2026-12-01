<?php
namespace App\Controllers;

use App\Config\Database;
use App\Middleware\AuthMiddleware;
use App\Utils\Response;
use PDO;

class TestimonialsController {
    public function getAll(): void {
        $pdo = Database::getConnection();
        $stmt = $pdo->query("SELECT * FROM testimonials WHERE is_active = 1 ORDER BY sort_order ASC, id ASC");
        Response::json($stmt->fetchAll(), 200, 'Testimonials retrieved');
    }

    public function getAllAdmin(): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $stmt = $pdo->query("SELECT * FROM testimonials ORDER BY sort_order ASC, id ASC");
        Response::json($stmt->fetchAll(), 200, 'All testimonials retrieved');
    }

    public function create(): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $name = trim($input['author_name'] ?? '');
        $designation = trim($input['designation'] ?? '');
        $company = trim($input['company'] ?? '');
        $text = trim($input['testimonial_text'] ?? '');
        $rating = (int)($input['rating'] ?? 5);
        $avatar = trim($input['avatar_url'] ?? '');
        $isActive = isset($input['is_active']) ? (int)$input['is_active'] : 1;
        $sortOrder = (int)($input['sort_order'] ?? 0);

        if (empty($name) || empty($text)) {
            Response::error('Author name and testimonial text are required.', 422);
            return;
        }

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("INSERT INTO testimonials (author_name, designation, company, testimonial_text, rating, avatar_url, is_active, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([$name, $designation, $company, $text, $rating, $avatar, $isActive, $sortOrder]);

        $newId = (int)$pdo->lastInsertId();
        $stmt = $pdo->prepare("SELECT * FROM testimonials WHERE id = ?");
        $stmt->execute([$newId]);
        Response::json($stmt->fetch(), 201, 'Testimonial created');
    }

    public function update(int $id): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $name = trim($input['author_name'] ?? '');
        $designation = trim($input['designation'] ?? '');
        $company = trim($input['company'] ?? '');
        $text = trim($input['testimonial_text'] ?? '');
        $rating = (int)($input['rating'] ?? 5);
        $avatar = trim($input['avatar_url'] ?? '');
        $isActive = isset($input['is_active']) ? (int)$input['is_active'] : 1;
        $sortOrder = (int)($input['sort_order'] ?? 0);

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("UPDATE testimonials SET author_name = ?, designation = ?, company = ?, testimonial_text = ?, rating = ?, avatar_url = ?, is_active = ?, sort_order = ? WHERE id = ?");
        $stmt->execute([$name, $designation, $company, $text, $rating, $avatar, $isActive, $sortOrder, $id]);

        $stmt = $pdo->prepare("SELECT * FROM testimonials WHERE id = ?");
        $stmt->execute([$id]);
        Response::json($stmt->fetch(), 200, 'Testimonial updated');
    }

    public function delete(int $id): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("DELETE FROM testimonials WHERE id = ?");
        $stmt->execute([$id]);
        Response::json(['deleted_id' => $id], 200, 'Testimonial deleted');
    }
}

