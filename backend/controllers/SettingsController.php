<?php
namespace App\Controllers;

use App\Config\Database;
use App\Middleware\AuthMiddleware;
use App\Utils\Response;
use PDO;

class SettingsController {
    public function getSettings(): void {
        $pdo = Database::getConnection();
        
        // Key-value settings
        $rows = $pdo->query("SELECT setting_key, setting_value FROM site_settings")->fetchAll();
        $settings = [];
        foreach ($rows as $r) {
            $settings[$r['setting_key']] = $r['setting_value'];
        }

        // Navigation
        $nav = $pdo->query("SELECT * FROM navigation WHERE is_active = 1 ORDER BY sort_order ASC")->fetchAll();

        // Social Links
        $social = $pdo->query("SELECT * FROM social_links WHERE is_active = 1 ORDER BY sort_order ASC")->fetchAll();

        Response::json([
            'settings' => $settings,
            'navigation' => $nav,
            'social_links' => $social
        ], 200, 'Site settings loaded');
    }

    public function updateSettings(): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $pdo = Database::getConnection();

        if (isset($input['settings']) && is_array($input['settings'])) {
            $stmt = $pdo->prepare("INSERT INTO site_settings (setting_key, setting_value) VALUES (?, ?) ON CONFLICT(setting_key) DO UPDATE SET setting_value = excluded.setting_value");
            if (Database::getDriver() === 'mysql') {
                $stmt = $pdo->prepare("INSERT INTO site_settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)");
            }

            foreach ($input['settings'] as $key => $val) {
                $stmt->execute([$key, $val]);
                if ($key === 'contact_phone') {
                    $pdo->prepare("UPDATE profile SET phone = ? WHERE id = 1")->execute([$val]);
                }
                if ($key === 'contact_email') {
                    $pdo->prepare("UPDATE profile SET email = ? WHERE id = 1")->execute([$val]);
                }
                if ($key === 'contact_address') {
                    $pdo->prepare("UPDATE profile SET address = ? WHERE id = 1")->execute([$val]);
                }
            }
        }

        // Return updated settings
        $rows = $pdo->query("SELECT setting_key, setting_value FROM site_settings")->fetchAll();
        $settings = [];
        foreach ($rows as $r) {
            $settings[$r['setting_key']] = $r['setting_value'];
        }

        Response::json($settings, 200, 'Settings updated successfully');
    }
}

