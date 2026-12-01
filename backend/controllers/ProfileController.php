<?php
namespace App\Controllers;

use App\Config\Database;
use App\Middleware\AuthMiddleware;
use App\Utils\Response;
use PDO;

class ProfileController {
    public function getProfile(): void {
        $pdo = Database::getConnection();
        $stmt = $pdo->query("SELECT * FROM profile WHERE is_active = 1 LIMIT 1");
        $profile = $stmt->fetch();

        if (!$profile) {
            $stmt = $pdo->query("SELECT * FROM profile LIMIT 1");
            $profile = $stmt->fetch();
        }

        Response::json($profile, 200, 'Profile fetched successfully');
    }

    public function updateProfile(): void {
        AuthMiddleware::authenticate();
        $input = json_decode(file_get_contents('php://input'), true) ?: $_POST;

        $pdo = Database::getConnection();
        $fields = [
            'full_name' => trim($input['full_name'] ?? 'Dr. Krishnan Sampath'),
            'honorific_title' => trim($input['honorific_title'] ?? 'Prof. (Dr.)'),
            'professional_title' => trim($input['professional_title'] ?? ''),
            'hero_kicker' => trim($input['hero_kicker'] ?? 'HELLO, I\'M'),
            'short_bio' => trim($input['short_bio'] ?? ''),
            'full_bio' => trim($input['full_bio'] ?? ''),
            'portrait_url' => trim($input['portrait_url'] ?? ''),
            'resume_url' => trim($input['resume_url'] ?? ''),
            'phone' => trim($input['phone'] ?? ''),
            'email' => trim($input['email'] ?? ''),
            'address' => trim($input['address'] ?? ''),
            'experience_years' => trim($input['experience_years'] ?? '40+ Years'),
            'procurement_scale' => trim($input['procurement_scale'] ?? '₹9,000+ Cr'),
            'credentials_summary' => trim($input['credentials_summary'] ?? 'IAF Veteran & Ph.D | IIM-C Alumnus')
        ];

        $stmt = $pdo->prepare("
            UPDATE profile SET 
                full_name = :full_name,
                honorific_title = :honorific_title,
                professional_title = :professional_title,
                hero_kicker = :hero_kicker,
                short_bio = :short_bio,
                full_bio = :full_bio,
                portrait_url = :portrait_url,
                resume_url = :resume_url,
                phone = :phone,
                email = :email,
                address = :address,
                experience_years = :experience_years,
                procurement_scale = :procurement_scale,
                credentials_summary = :credentials_summary,
                updated_at = CURRENT_TIMESTAMP
            WHERE id = 1
        ");

        $stmt->execute($fields);

        // Keep site_settings contact info synchronized
        if (!empty($fields['phone'])) {
            $pdo->prepare("UPDATE site_settings SET setting_value = ? WHERE setting_key = 'contact_phone'")->execute([$fields['phone']]);
        }
        if (!empty($fields['email'])) {
            $pdo->prepare("UPDATE site_settings SET setting_value = ? WHERE setting_key = 'contact_email'")->execute([$fields['email']]);
        }
        if (!empty($fields['address'])) {
            $pdo->prepare("UPDATE site_settings SET setting_value = ? WHERE setting_key = 'contact_address'")->execute([$fields['address']]);
        }

        // Also fetch updated profile
        $updated = $pdo->query("SELECT * FROM profile WHERE id = 1")->fetch();
        Response::json($updated, 200, 'Profile updated successfully');
    }
}

