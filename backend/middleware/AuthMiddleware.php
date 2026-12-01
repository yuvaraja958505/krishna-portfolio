<?php
namespace App\Middleware;

use App\Config\Database;
use App\Utils\Response;
use PDO;

class AuthMiddleware
{
    private static string $secretKey = 'DrKrishnanSampathSecretKey_2026_SecureAuth!';

    public static function generateToken(array $user): string
    {
        $payload = [
            'id' => $user['id'],
            'username' => $user['username'],
            'email' => $user['email'],
            'role' => $user['role'] ?? 'admin',
            'exp' => time() + (86400 * 7) // 7 days expiration
        ];
        $base64 = base64_encode(json_encode($payload));
        $signature = hash_hmac('sha256', $base64, self::$secretKey);
        return $base64 . '.' . $signature;
    }

    public static function verifyToken(?string $token): ?array
    {
        if (!$token) {
            return null;
        }

        $parts = explode('.', $token);
        if (count($parts) !== 2) {
            return null;
        }

        [$base64, $signature] = $parts;
        $expectedSignature = hash_hmac('sha256', $base64, self::$secretKey);

        if (!hash_equals($expectedSignature, $signature)) {
            return null;
        }

        $payload = json_decode(base64_decode($base64), true);
        if (!$payload || !isset($payload['exp']) || $payload['exp'] < time()) {
            return null;
        }

        return $payload;
    }

    public static function authenticate(): array
    {
        // First check Authorization header
        $headers = getallheaders();
        $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? '';

        $token = null;
        if (preg_match('/Bearer\s(\S+)/', $authHeader, $matches)) {
            $token = $matches[1];
        }

        if (!$token && isset($_SESSION['admin_token'])) {
            $token = $_SESSION['admin_token'];
        }

        $user = self::verifyToken($token);
        if (!$user) {
            Response::error('Unauthorized access. Please login to continue.', 401);
            exit;
        }

        return $user;
    }
}

