<?php
namespace App\Controllers;

use App\Config\Database;
use App\Middleware\AuthMiddleware;
use App\Utils\Response;
use PDO;

class ExperienceController {
    public function getAll(): void {
        $pdo = Database::getConnection();
        $experiences = $pdo->query("SELECT * FROM experience ORDER BY sort_order ASC, id ASC")->fetchAll();
        $qualifications = $pdo->query("SELECT * FROM qualifications ORDER BY sort_order ASC, id ASC")->fetchAll();
        $publications = $pdo->query("SELECT * FROM publications ORDER BY sort_order ASC, id ASC")->fetchAll();

        Response::json([
            'experience' => $experiences,
            'qualifications' => $qualifications,
            'publications' => $publications
        ], 200, 'Career data retrieved');
    }

    // Experience CRUD
    public function createExperience(): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $role = trim($input['role'] ?? '');
        $org = trim($input['organization'] ?? '');
        $duration = trim($input['duration'] ?? '');
        $desc = trim($input['description'] ?? '');
        $highlights = trim($input['highlights'] ?? '');
        $sortOrder = (int)($input['sort_order'] ?? 0);

        if (empty($role) || empty($org)) {
            Response::error('Role and organization are required.', 422);
            return;
        }

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("INSERT INTO experience (role, organization, duration, description, highlights, sort_order) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute([$role, $org, $duration, $desc, $highlights, $sortOrder]);

        $newId = (int)$pdo->lastInsertId();
        $stmt = $pdo->prepare("SELECT * FROM experience WHERE id = ?");
        $stmt->execute([$newId]);
        Response::json($stmt->fetch(), 201, 'Experience record added');
    }

    public function updateExperience(int $id): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $role = trim($input['role'] ?? '');
        $org = trim($input['organization'] ?? '');
        $duration = trim($input['duration'] ?? '');
        $desc = trim($input['description'] ?? '');
        $highlights = trim($input['highlights'] ?? '');
        $sortOrder = (int)($input['sort_order'] ?? 0);

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("UPDATE experience SET role = ?, organization = ?, duration = ?, description = ?, highlights = ?, sort_order = ? WHERE id = ?");
        $stmt->execute([$role, $org, $duration, $desc, $highlights, $sortOrder, $id]);

        $stmt = $pdo->prepare("SELECT * FROM experience WHERE id = ?");
        $stmt->execute([$id]);
        Response::json($stmt->fetch(), 200, 'Experience record updated');
    }

    public function deleteExperience(int $id): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("DELETE FROM experience WHERE id = ?");
        $stmt->execute([$id]);
        Response::json(['deleted_id' => $id], 200, 'Experience record deleted');
    }

    // Qualifications CRUD
    public function createQualification(): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $degree = trim($input['degree'] ?? '');
        $institution = trim($input['institution'] ?? '');
        $field = trim($input['field_of_study'] ?? '');
        $year = trim($input['year'] ?? '');
        $notes = trim($input['notes'] ?? '');
        $sortOrder = (int)($input['sort_order'] ?? 0);

        if (empty($degree) || empty($institution)) {
            Response::error('Degree and institution are required.', 422);
            return;
        }

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("INSERT INTO qualifications (degree, institution, field_of_study, year, notes, sort_order) VALUES (?, ?, ?, ?, ?, ?)");
        $stmt->execute([$degree, $institution, $field, $year, $notes, $sortOrder]);

        $newId = (int)$pdo->lastInsertId();
        $stmt = $pdo->prepare("SELECT * FROM qualifications WHERE id = ?");
        $stmt->execute([$newId]);
        Response::json($stmt->fetch(), 201, 'Qualification added');
    }

    public function updateQualification(int $id): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $degree = trim($input['degree'] ?? '');
        $institution = trim($input['institution'] ?? '');
        $field = trim($input['field_of_study'] ?? '');
        $year = trim($input['year'] ?? '');
        $notes = trim($input['notes'] ?? '');
        $sortOrder = (int)($input['sort_order'] ?? 0);

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("UPDATE qualifications SET degree = ?, institution = ?, field_of_study = ?, year = ?, notes = ?, sort_order = ? WHERE id = ?");
        $stmt->execute([$degree, $institution, $field, $year, $notes, $sortOrder, $id]);

        $stmt = $pdo->prepare("SELECT * FROM qualifications WHERE id = ?");
        $stmt->execute([$id]);
        Response::json($stmt->fetch(), 200, 'Qualification updated');
    }

    public function deleteQualification(int $id): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("DELETE FROM qualifications WHERE id = ?");
        $stmt->execute([$id]);
        Response::json(['deleted_id' => $id], 200, 'Qualification deleted');
    }
}

