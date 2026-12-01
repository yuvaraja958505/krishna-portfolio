<?php
namespace App\Controllers;

use App\Config\Database;
use App\Middleware\AuthMiddleware;
use App\Utils\Response;
use PDO;

class DashboardController {
    public function getStats(): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();

        $unreadMessages = (int)$pdo->query("SELECT count(id) FROM contact_messages WHERE is_read = 0")->fetchColumn();
        $totalMessages = (int)$pdo->query("SELECT count(id) FROM contact_messages")->fetchColumn();
        $totalCoaching = (int)$pdo->query("SELECT count(id) FROM coaching")->fetchColumn();
        $totalConsulting = (int)$pdo->query("SELECT count(id) FROM consulting")->fetchColumn();
        $totalMentoring = (int)$pdo->query("SELECT count(id) FROM mentoring")->fetchColumn();
        $totalServices = (int)$pdo->query("SELECT count(id) FROM services")->fetchColumn();
        $totalBlog = (int)$pdo->query("SELECT count(id) FROM blog_posts")->fetchColumn();
        $totalTestimonials = (int)$pdo->query("SELECT count(id) FROM testimonials")->fetchColumn();

        // Recent 5 contact messages
        $recentMessages = $pdo->query("SELECT id, full_name, email, subject, is_read, created_at FROM contact_messages ORDER BY id DESC LIMIT 5")->fetchAll();

        Response::json([
            'metrics' => [
                'total_messages' => $totalMessages,
                'unread_messages' => $unreadMessages,
                'total_coaching' => $totalCoaching,
                'total_consulting' => $totalConsulting,
                'total_mentoring' => $totalMentoring,
                'total_services' => $totalServices,
                'total_blog' => $totalBlog,
                'total_testimonials' => $totalTestimonials
            ],
            'recent_messages' => $recentMessages,
            'system' => [
                'php_version' => PHP_VERSION,
                'db_driver' => Database::getDriver(),
                'server_time' => date('Y-m-d H:i:s')
            ]
        ], 200, 'Dashboard statistics loaded');
    }
}

