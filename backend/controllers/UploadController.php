<?php
namespace App\Controllers;

use App\Config\Database;
use App\Middleware\AuthMiddleware;
use App\Utils\Response;
use PDO;

class UploadController {
    public function upload(): void {
        AuthMiddleware::authenticate();

        if (empty($_FILES['image']) && empty($_FILES['file'])) {
            Response::error('No file uploaded', 422);
            return;
        }

        $file = $_FILES['image'] ?? $_FILES['file'];
        if ($file['error'] !== UPLOAD_ERR_OK) {
            Response::error('File upload error code: ' . $file['error'], 400);
            return;
        }

        $maxSize = 5 * 1024 * 1024; // 5MB
        if ($file['size'] > $maxSize) {
            Response::error('File size exceeds the 5MB limit.', 422);
            return;
        }

        $allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/svg+xml'];
        $finfo = finfo_open(FILEINFO_MIME_TYPE);
        $mime = finfo_file($finfo, $file['tmp_name']);
        finfo_close($finfo);

        if (!in_array($mime, $allowedMimes)) {
            Response::error('Invalid file type. Only JPG, PNG, WEBP, GIF, and SVG images are permitted.', 422);
            return;
        }

        $ext = pathinfo($file['name'], PATHINFO_EXTENSION);
        $safeName = 'upload_' . time() . '_' . bin2hex(random_bytes(4)) . '.' . strtolower($ext);
        
        $uploadDir = dirname(__DIR__) . '/uploads/';
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0755, true);
        }

        $targetPath = $uploadDir . $safeName;
        if (!move_uploaded_file($file['tmp_name'], $targetPath)) {
            Response::error('Failed to save uploaded file to disk.', 500);
            return;
        }

        // Sync to frontend/public and web root uploads so Vite and Apache can both serve it directly
        $publicBackendUploads = dirname(dirname(__DIR__)) . '/frontend/public/backend/uploads/';
        if (!is_dir($publicBackendUploads)) {
            mkdir($publicBackendUploads, 0755, true);
        }
        @copy($targetPath, $publicBackendUploads . $safeName);

        $publicUploads = dirname(dirname(__DIR__)) . '/frontend/public/uploads/';
        if (!is_dir($publicUploads)) {
            mkdir($publicUploads, 0755, true);
        }
        @copy($targetPath, $publicUploads . $safeName);

        $rootUploads = dirname(dirname(__DIR__)) . '/uploads/';
        if (!is_dir($rootUploads)) {
            mkdir($rootUploads, 0755, true);
        }
        @copy($targetPath, $rootUploads . $safeName);

        $relativePath = '/backend/uploads/' . $safeName;

        // Save in media_library
        $pdo = Database::getConnection();
        $stmt = $pdo->prepare("INSERT INTO media_library (file_name, file_path, file_type, file_size) VALUES (?, ?, ?, ?)");
        $stmt->execute([$safeName, $relativePath, $mime, (int)$file['size']]);

        Response::json([
            'file_name' => $safeName,
            'url' => $relativePath,
            'size' => $file['size'],
            'type' => $mime
        ], 201, 'File uploaded successfully');
    }

    public function getMedia(): void {
        AuthMiddleware::authenticate();
        $pdo = Database::getConnection();
        $items = $pdo->query("SELECT * FROM media_library ORDER BY id DESC")->fetchAll();
        Response::json($items, 200, 'Media library loaded');
    }
}

