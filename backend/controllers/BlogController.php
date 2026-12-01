<?php
namespace App\Controllers;

use App\Config\Database;
use App\Middleware\AuthMiddleware;
use App\Utils\Response;
use PDO;

class BlogController {
    public function getCategories(): void {
        $pdo = Database::getConnection();
        $cats = $pdo->query("SELECT * FROM blog_categories ORDER BY name ASC")->fetchAll();
        Response::json($cats, 200, 'Blog categories retrieved');
    }

    public function getAll(): void {
        $pdo = Database::getConnection();
        $categoryId = isset($_GET['category']) ? (int)$_GET['category'] : 0;
        $search = trim($_GET['search'] ?? '');

        $sql = "
            SELECT p.*, c.name as category_name, c.slug as category_slug 
            FROM blog_posts p
            LEFT JOIN blog_categories c ON p.category_id = c.id
            WHERE p.is_published = 1
        ";
        $params = [];

        if ($categoryId > 0) {
            $sql .= " AND p.category_id = ?";
            $params[] = $categoryId;
        }

        if (!empty($search)) {
            $sql .= " AND (p.title LIKE ? OR p.excerpt LIKE ? OR p.content LIKE ?)";
            $params[] = "%{$search}%";
            $params[] = "%{$search}%";
            $params[] = "%{$search}%";
        }

        $sql .= " ORDER BY p.published_at DESC, p.id DESC";

        $stmt = $pdo->prepare($sql);
        $stmt->execute($params);
        $posts = $stmt->fetchAll();

        Response::json($posts, 200, 'Published blog posts retrieved');
    }

    public function getAllAdmin(): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $sql = "
            SELECT p.*, c.name as category_name 
            FROM blog_posts p
            LEFT JOIN blog_categories c ON p.category_id = c.id
            ORDER BY p.id DESC
        ";
        $posts = $pdo->query($sql)->fetchAll();
        Response::json($posts, 200, 'All blog posts retrieved for admin');
    }

    public function getBySlug(string $slug): void {
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("
            SELECT p.*, c.name as category_name, c.slug as category_slug 
            FROM blog_posts p
            LEFT JOIN blog_categories c ON p.category_id = c.id
            WHERE p.slug = ?
        ");
        $stmt->execute([$slug]);
        $post = $stmt->fetch();

        if (!$post) {
            Response::error('Article not found', 404);
            return;
        }

        // Increment views
        $upStmt = $pdo->prepare("UPDATE blog_posts SET views = views + 1 WHERE id = ?");
        $upStmt->execute([$post['id']]);

        Response::json($post, 200, 'Article retrieved');
    }

    public function create(): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $title = trim($input['title'] ?? '');
        $catId = (int)($input['category_id'] ?? 1);
        $slug = trim($input['slug'] ?? '');
        if (empty($slug)) {
            $slug = strtolower(trim(preg_replace('/[^A-Za-z0-9-]+/', '-', $title), '-'));
        }
        $excerpt = trim($input['excerpt'] ?? '');
        $content = trim($input['content'] ?? '');
        $cover = trim($input['cover_image'] ?? '');
        $author = trim($input['author'] ?? 'Prof. (Dr.) Krishnan Sampath');
        $pubDate = trim($input['published_at'] ?? date('Y-m-d'));
        $isPub = isset($input['is_published']) ? (int)$input['is_published'] : 1;

        if (empty($title) || empty($content)) {
            Response::error('Title and content are required.', 422);
            return;
        }

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("INSERT INTO blog_posts (category_id, title, slug, excerpt, content, cover_image, author, published_at, is_published, views) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0)");
        $stmt->execute([$catId, $title, $slug, $excerpt, $content, $cover, $author, $pubDate, $isPub]);

        $newId = (int)$pdo->lastInsertId();
        $stmt = $pdo->prepare("SELECT * FROM blog_posts WHERE id = ?");
        $stmt->execute([$newId]);
        Response::json($stmt->fetch(), 201, 'Blog post created');
    }

    public function update(int $id): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $title = trim($input['title'] ?? '');
        $catId = (int)($input['category_id'] ?? 1);
        $slug = trim($input['slug'] ?? '');
        $excerpt = trim($input['excerpt'] ?? '');
        $content = trim($input['content'] ?? '');
        $cover = trim($input['cover_image'] ?? '');
        $author = trim($input['author'] ?? 'Prof. (Dr.) Krishnan Sampath');
        $pubDate = trim($input['published_at'] ?? date('Y-m-d'));
        $isPub = isset($input['is_published']) ? (int)$input['is_published'] : 1;

        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("UPDATE blog_posts SET category_id = ?, title = ?, slug = ?, excerpt = ?, content = ?, cover_image = ?, author = ?, published_at = ?, is_published = ? WHERE id = ?");
        $stmt->execute([$catId, $title, $slug, $excerpt, $content, $cover, $author, $pubDate, $isPub, $id]);

        $stmt = $pdo->prepare("SELECT * FROM blog_posts WHERE id = ?");
        $stmt->execute([$id]);
        Response::json($stmt->fetch(), 200, 'Blog post updated');
    }

    public function delete(int $id): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("DELETE FROM blog_posts WHERE id = ?");
        $stmt->execute([$id]);
        Response::json(['deleted_id' => $id], 200, 'Blog post deleted');
    }
}

