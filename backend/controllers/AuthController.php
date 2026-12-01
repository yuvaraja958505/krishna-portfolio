<?php
namespace App\Controllers;

use App\Config\Database;
use App\Middleware\AuthMiddleware;
use App\Utils\Response;
use PDO;

class AuthController {
    public function login(): void {
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;
        $username = trim($input['username'] ?? '');
        $password = trim($input['password'] ?? '');

        if (empty($username) || empty($password)) {
            Response::error('Username and password are required.', 422);
            return;
        }

        $pdo = Database::getConnection();
        Database::ensureMysqlTablesExist($pdo);

        $stmt = $pdo->prepare("SELECT * FROM admin_users WHERE username = ? OR email = ? LIMIT 1");
        $stmt->execute([$username, $username]);
        $user = $stmt->fetch();

        // Self-heal: If no user found and attempting admin login, ensure default admin exists
        if (!$user && ($username === 'admin' || $username === 'admin@drkrishnansampath.in')) {
            $defaultHash = '$2y$10$i/cXiVfd0EfFx5mP.lk3J.6BGAjxw1oazCDfr9n9Xwdh7IVXh7DDy';
            try {
                $driver = Database::getDriver();
                if ($driver === 'sqlite') {
                    $ins = $pdo->prepare("INSERT OR REPLACE INTO admin_users (username, email, password_hash, full_name, role) VALUES (?, ?, ?, ?, ?)");
                } else {
                    $ins = $pdo->prepare("INSERT INTO admin_users (username, email, password_hash, full_name, role) VALUES (?, ?, ?, ?, ?) ON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash)");
                }
                $ins->execute(['admin', 'admin@drkrishnansampath.in', $defaultHash, 'Administrator', 'admin']);
                $stmt->execute([$username, $username]);
                $user = $stmt->fetch();
            } catch (\Throwable $e) {
                // Ignore self-heal errors and proceed to normal credential check
            }
        }

        if (!$user || !password_verify($password, $user['password_hash'])) {
            Response::error('Invalid credentials provided.', 401);
            return;
        }

        $token = AuthMiddleware::generateToken($user);
        
        // Also save to session if session active
        if (session_status() === PHP_SESSION_NONE) {
            @session_start();
        }
        $_SESSION['admin_token'] = $token;
        $_SESSION['admin_user'] = [
            'id' => $user['id'],
            'username' => $user['username'],
            'email' => $user['email'],
            'full_name' => $user['full_name'],
            'role' => $user['role']
        ];

        Response::json([
            'token' => $token,
            'user' => [
                'id' => $user['id'],
                'username' => $user['username'],
                'email' => $user['email'],
                'full_name' => $user['full_name'],
                'role' => $user['role']
            ]
        ], 200, 'Login successful');
    }

    public function logout(): void {
        if (session_status() === PHP_SESSION_NONE) {
            @session_start();
        }
        $_SESSION = [];
        if (ini_get("session.use_cookies")) {
            $params = session_get_cookie_params();
            setcookie(session_name(), '', time() - 42000,
                $params["path"], $params["domain"],
                $params["secure"], $params["httponly"]
            );
        }
        session_destroy();
        Response::json(null, 200, 'Logged out successfully');
    }

    public function me(): void {
        $user = AuthMiddleware::authenticate();
        Response::json(['user' => $user], 200, 'Authenticated user details');
    }
}
