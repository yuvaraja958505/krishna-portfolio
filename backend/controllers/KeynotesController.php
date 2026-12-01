<?php
namespace App\Controllers;

use App\Config\Database;
use App\Middleware\AuthMiddleware;
use App\Utils\Response;
use PDO;

class KeynotesController {

    private function extractYoutubeId(string $urlOrId): string {
        $trimmed = trim($urlOrId);
        if (empty($trimmed)) {
            return 'dQw4w9WgXcQ';
        }
        // Match standard youtube.com/watch?v=ID or youtu.be/ID
        if (preg_match('%(?:youtube(?:-nocookie)?\.com/(?:[^/]+/.+/|(?:v|e(?:mbed)?)/|.*[?&]v=)|youtu\.be/)([^"&?/ ]{11})%i', $trimmed, $match)) {
            return $match[1];
        }
        // If already an 11-char ID
        if (preg_match('/^[a-zA-Z0-9_-]{11}$/', $trimmed)) {
            return $trimmed;
        }
        return $trimmed;
    }

    private function ensureTable(PDO $pdo): void {
        $driver = Database::getDriver();
        if ($driver === 'sqlite') {
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS keynotes (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    title TEXT NOT NULL,
                    category TEXT DEFAULT 'Keynote Address',
                    duration TEXT DEFAULT 'Executive Masterclass',
                    event_date TEXT DEFAULT 'National Conclave',
                    description TEXT NOT NULL,
                    youtube_url TEXT DEFAULT '',
                    youtube_id TEXT DEFAULT 'dQw4w9WgXcQ',
                    channel_url TEXT DEFAULT 'https://www.youtube.com',
                    sort_order INTEGER DEFAULT 0,
                    is_active INTEGER DEFAULT 1,
                    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
                    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
                );
            ");
        } else {
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS `keynotes` (
                    `id` INT AUTO_INCREMENT PRIMARY KEY,
                    `title` VARCHAR(255) NOT NULL,
                    `category` VARCHAR(100) DEFAULT 'Keynote Address',
                    `duration` VARCHAR(50) DEFAULT 'Executive Masterclass',
                    `event_date` VARCHAR(100) DEFAULT 'National Conclave',
                    `description` TEXT NOT NULL,
                    `youtube_url` VARCHAR(255) DEFAULT '',
                    `youtube_id` VARCHAR(100) DEFAULT 'dQw4w9WgXcQ',
                    `channel_url` VARCHAR(255) DEFAULT 'https://www.youtube.com',
                    `sort_order` INT DEFAULT 0,
                    `is_active` TINYINT(1) DEFAULT 1,
                    `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
                ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
            ");
        }
    }

    public function getAll(): void {
        $pdo = Database::getConnection();
        $this->ensureTable($pdo);
        $stmt = $pdo->query("SELECT * FROM keynotes WHERE is_active = 1 ORDER BY sort_order ASC, id ASC");
        $results = $stmt ? $stmt->fetchAll() : [];

        // Seed default keynotes if table is empty
        if (empty($results)) {
            $this->seedDefaults($pdo);
            $stmt = $pdo->query("SELECT * FROM keynotes WHERE is_active = 1 ORDER BY sort_order ASC, id ASC");
            $results = $stmt ? $stmt->fetchAll() : [];
        }

        Response::json($results, 200, 'Keynotes and talks retrieved');
    }

    public function getAllAdmin(): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $this->ensureTable($pdo);
        $stmt = $pdo->query("SELECT * FROM keynotes ORDER BY sort_order ASC, id ASC");
        $results = $stmt ? $stmt->fetchAll() : [];

        if (empty($results)) {
            $this->seedDefaults($pdo);
            $stmt = $pdo->query("SELECT * FROM keynotes ORDER BY sort_order ASC, id ASC");
            $results = $stmt ? $stmt->fetchAll() : [];
        }

        Response::json($results, 200, 'All keynotes retrieved');
    }

    private function seedDefaults(PDO $pdo): void {
        $defaults = [
            [
                'Strategic Supply Chain Realignment & SCM Leadership',
                'Keynote Address',
                'Executive Masterclass',
                'National SCM Conclave',
                'Addressing national industry leaders and enterprise founders on optimizing capital budgets, responsive vendor matrices, and mitigating supply disruption.',
                'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                'dQw4w9WgXcQ',
                'https://www.youtube.com',
                1,
                1
            ],
            [
                'The Business Doctor: Resolving Operational Logjams in SMEs',
                'Panel Conclave',
                '45 Mins',
                'Enterprise Growth Summit',
                'Distilling four decades of corporate and military execution into tactical roadmaps for family business succession and enterprise scaling.',
                'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                'dQw4w9WgXcQ',
                'https://www.youtube.com',
                2,
                1
            ],
            [
                '16 Years in IAF to Executive Boardrooms: The Discipline Framework',
                'Leadership Lecture',
                '35 Mins',
                'IIM Alumni Leadership Series',
                'Translating combat-grade defense inventory discipline and critical procurement into boardroom governance and sustained enterprise profitability.',
                'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
                'dQw4w9WgXcQ',
                'https://www.youtube.com',
                3,
                1
            ]
        ];

        $stmt = $pdo->prepare("INSERT INTO keynotes (title, category, duration, event_date, description, youtube_url, youtube_id, channel_url, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        foreach ($defaults as $row) {
            $stmt->execute($row);
        }
    }

    public function create(): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $this->ensureTable($pdo);

        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $title = trim($input['title'] ?? '');
        $category = trim($input['category'] ?? 'Keynote Address');
        $duration = trim($input['duration'] ?? 'Executive Masterclass');
        $eventDate = trim($input['event_date'] ?? 'Industry Conclave');
        $description = trim($input['description'] ?? '');
        $youtubeUrl = trim($input['youtube_url'] ?? '');
        $youtubeId = $this->extractYoutubeId($input['youtube_id'] ?? $youtubeUrl);
        $channelUrl = trim($input['channel_url'] ?? 'https://www.youtube.com');
        $sortOrder = (int)($input['sort_order'] ?? 0);
        $isActive = isset($input['is_active']) ? (int)$input['is_active'] : 1;

        if (empty($title) || empty($description)) {
            Response::error('Title and description are required.', 422);
            return;
        }

        $stmt = $pdo->prepare("INSERT INTO keynotes (title, category, duration, event_date, description, youtube_url, youtube_id, channel_url, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([$title, $category, $duration, $eventDate, $description, $youtubeUrl, $youtubeId, $channelUrl, $sortOrder, $isActive]);

        $newId = (int)$pdo->lastInsertId();
        $stmt = $pdo->prepare("SELECT * FROM keynotes WHERE id = ?");
        $stmt->execute([$newId]);
        Response::json($stmt->fetch(), 201, 'Keynote created successfully');
    }

    public function update(int $id): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $this->ensureTable($pdo);

        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $title = trim($input['title'] ?? '');
        $category = trim($input['category'] ?? 'Keynote Address');
        $duration = trim($input['duration'] ?? 'Executive Masterclass');
        $eventDate = trim($input['event_date'] ?? 'Industry Conclave');
        $description = trim($input['description'] ?? '');
        $youtubeUrl = trim($input['youtube_url'] ?? '');
        $youtubeId = $this->extractYoutubeId($input['youtube_id'] ?? $youtubeUrl);
        $channelUrl = trim($input['channel_url'] ?? 'https://www.youtube.com');
        $sortOrder = (int)($input['sort_order'] ?? 0);
        $isActive = isset($input['is_active']) ? (int)$input['is_active'] : 1;

        if (empty($title) || empty($description)) {
            Response::error('Title and description are required.', 422);
            return;
        }

        $stmt = $pdo->prepare("UPDATE keynotes SET title = ?, category = ?, duration = ?, event_date = ?, description = ?, youtube_url = ?, youtube_id = ?, channel_url = ?, sort_order = ?, is_active = ? WHERE id = ?");
        $stmt->execute([$title, $category, $duration, $eventDate, $description, $youtubeUrl, $youtubeId, $channelUrl, $sortOrder, $isActive, $id]);

        $stmt = $pdo->prepare("SELECT * FROM keynotes WHERE id = ?");
        $stmt->execute([$id]);
        Response::json($stmt->fetch(), 200, 'Keynote updated successfully');
    }

    public function delete(int $id): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $this->ensureTable($pdo);

        $stmt = $pdo->prepare("DELETE FROM keynotes WHERE id = ?");
        $stmt->execute([$id]);
        Response::json(['deleted_id' => $id], 200, 'Keynote deleted successfully');
    }
}
