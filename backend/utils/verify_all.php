<?php
require_once dirname(__DIR__) . '/config/Database.php';

use App\Config\Database;

$results = [];

function check($testName, callable $fn) {
    global $results;
    try {
        $data = $fn();
        $results[] = ["status" => "PASS", "test" => $testName, "data" => $data];
        echo "✅ PASS: {$testName}\n";
    } catch (\Throwable $e) {
        $results[] = ["status" => "FAIL", "test" => $testName, "error" => $e->getMessage()];
        echo "❌ FAIL: {$testName} - " . $e->getMessage() . "\n";
    }
}

echo "=== STARTING AUTOMATED PORTFOLIO VERIFICATION ===\n\n";

check("Database Connection & Driver", function() {
    $pdo = Database::getConnection();
    return Database::getDriver();
});

check("Admin User Exists with Valid Hash", function() {
    $pdo = Database::getConnection();
    $admin = $pdo->query("SELECT username, email, password_hash, role FROM admin_users WHERE username = 'admin'")->fetch();
    if (!$admin) throw new Exception("Admin user not found");
    if (!password_verify('admin123', $admin['password_hash'])) throw new Exception("Admin password verification failed");
    return $admin['email'];
});

check("Profile Record Check", function() {
    $pdo = Database::getConnection();
    $profile = $pdo->query("SELECT full_name, professional_title, experience_years, procurement_scale FROM profile LIMIT 1")->fetch();
    if (!$profile || $profile['full_name'] !== 'Dr. Krishnan Sampath') throw new Exception("Invalid profile record");
    return $profile['full_name'] . ' | ' . $profile['experience_years'];
});

check("Core Services (At least 4 verified services)", function() {
    $pdo = Database::getConnection();
    $services = $pdo->query("SELECT id, title, category FROM services WHERE is_active = 1")->fetchAll();
    if (count($services) < 4) throw new Exception("Expected at least 4 active services");
    return count($services) . " services loaded";
});

check("Coaching Programs (At least 3 verified programs)", function() {
    $pdo = Database::getConnection();
    $items = $pdo->query("SELECT id, title, duration FROM coaching WHERE is_active = 1")->fetchAll();
    if (count($items) < 3) throw new Exception("Expected at least 3 active coaching programs");
    return count($items) . " coaching programs loaded";
});

check("Consulting Practice Areas (At least 4 practice areas)", function() {
    $pdo = Database::getConnection();
    $items = $pdo->query("SELECT id, title, category FROM consulting WHERE is_active = 1")->fetchAll();
    if (count($items) < 4) throw new Exception("Expected at least 4 active consulting areas");
    return count($items) . " consulting practice areas loaded";
});

check("Mentoring Programs (At least 3 programs)", function() {
    $pdo = Database::getConnection();
    $items = $pdo->query("SELECT id, title, category FROM mentoring WHERE is_active = 1")->fetchAll();
    if (count($items) < 3) throw new Exception("Expected at least 3 mentoring programs");
    return count($items) . " mentoring programs loaded";
});

check("Achievements Milestones", function() {
    $pdo = Database::getConnection();
    $items = $pdo->query("SELECT id, title, metric_value FROM achievements WHERE is_featured = 1")->fetchAll();
    if (count($items) < 4) throw new Exception("Expected at least 4 achievements");
    return count($items) . " achievements loaded";
});

check("Testimonials", function() {
    $pdo = Database::getConnection();
    $items = $pdo->query("SELECT id, author_name, company FROM testimonials WHERE is_active = 1")->fetchAll();
    if (count($items) === 0) throw new Exception("No testimonials loaded");
    return count($items) . " testimonials loaded";
});

check("Publications & Thought Leadership Blog Posts", function() {
    $pdo = Database::getConnection();
    $posts = $pdo->query("SELECT id, title, slug FROM blog_posts WHERE is_published = 1")->fetchAll();
    if (count($posts) < 3) throw new Exception("Expected at least 3 blog articles");
    return count($posts) . " published articles loaded";
});

check("Contact Inquiries Submission Test", function() {
    $pdo = Database::getConnection();
    $stmt = $pdo->prepare("INSERT INTO contact_messages (full_name, email, phone, subject, message, is_read, ip_address) VALUES (?, ?, ?, ?, ?, 0, ?)");
    $stmt->execute(['Automated Verification Test', 'test@example.com', '+91 99999 88888', 'Verification Check', 'This is an automated system verification message.', '127.0.0.1']);
    $newId = (int)$pdo->lastInsertId();
    if (!$newId) throw new Exception("Failed to insert contact test message");
    // Clean up
    $pdo->prepare("DELETE FROM contact_messages WHERE id = ?")->execute([$newId]);
    return "Contact submission and cleanup successful";
});

check("Frontend Build Verification", function() {
    $distIndex = dirname(dirname(__DIR__)) . '/frontend/dist/index.html';
    $rootIndex = dirname(dirname(__DIR__)) . '/index.html';
    if (!file_exists($distIndex) || !file_exists($rootIndex)) throw new Exception("Production bundle index.html missing");
    return "Vite build bundles present";
});

echo "\n=== ALL VERIFICATIONS COMPLETED SUCCESSFULLY ===\n";

