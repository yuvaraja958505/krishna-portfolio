<?php
// Dr. Krishnan Sampath Portfolio REST API
declare(strict_types=1);

// Enable error logging for production diagnostics
error_reporting(E_ALL);
ini_set('display_errors', '0');

// CORS Headers
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Global Fatal Error Shutdown Handler: ensures JSON response is ALWAYS returned on fatal errors
register_shutdown_function(function () {
    $error = error_get_last();
    if ($error && in_array($error['type'], [E_ERROR, E_PARSE, E_CORE_ERROR, E_COMPILE_ERROR])) {
        if (!headers_sent()) {
            http_response_code(500);
            header('Content-Type: application/json; charset=UTF-8');
            header('Access-Control-Allow-Origin: *');
        }
        echo json_encode([
            'success' => false,
            'status' => 500,
            'message' => 'PHP Fatal Error: ' . $error['message'] . ' in ' . basename($error['file']) . ' line ' . $error['line'],
            'errors' => $error
        ], JSON_UNESCAPED_SLASHES);
    }
});

// Autoloader: Linux-safe & case-insensitive directory resolver
spl_autoload_register(function ($class) {
    $prefix = 'App\\';
    $baseDir = dirname(__DIR__) . '/';

    $len = strlen($prefix);
    if (strncmp($prefix, $class, $len) !== 0) {
        return;
    }

    $relativeClass = substr($class, $len);
    $parts = explode('\\', $relativeClass);
    $className = array_pop($parts);

    // Option 1: Direct path (e.g. Controllers/AuthController.php)
    $candidate1 = $baseDir . str_replace('\\', '/', $relativeClass) . '.php';
    if (file_exists($candidate1)) {
        require_once $candidate1;
        return;
    }

    // Option 2: Lowercase directory names on Linux (e.g. controllers/AuthController.php)
    $lowerDirs = array_map('strtolower', $parts);
    $candidate2 = $baseDir . (!empty($lowerDirs) ? implode('/', $lowerDirs) . '/' : '') . $className . '.php';
    if (file_exists($candidate2)) {
        require_once $candidate2;
        return;
    }

    // Option 3: All lowercase
    $candidate3 = strtolower($candidate1);
    if (file_exists($candidate3)) {
        require_once $candidate3;
        return;
    }
});

use App\Controllers\AuthController;
use App\Controllers\ProfileController;
use App\Controllers\ServicesController;
use App\Controllers\CoachingController;
use App\Controllers\ConsultingController;
use App\Controllers\MentoringController;
use App\Controllers\AchievementsController;
use App\Controllers\TestimonialsController;
use App\Controllers\KeynotesController;
use App\Controllers\ExperienceController;
use App\Controllers\BlogController;
use App\Controllers\ContactController;
use App\Controllers\SettingsController;
use App\Controllers\DashboardController;
use App\Controllers\UploadController;
use App\Utils\Response;

// Parse Request URI and Route
$uri = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH) ?? '';
$method = $_SERVER['REQUEST_METHOD'];

// Handle query string fallback, e.g., ?route=/profile
if (isset($_GET['route'])) {
    $route = '/' . ltrim($_GET['route'], '/');
} else {
    // Strip script path or prefix
    $scriptDir = dirname($_SERVER['SCRIPT_NAME']);
    $route = substr($uri, strlen($scriptDir));
    $route = '/' . ltrim($route, '/');
    // Also remove index.php if in route
    $route = preg_replace('#^/index\.php#', '', $route);
    $route = '/' . ltrim($route, '/');
}

// Router dispatch
try {
    // 0. HEALTH & DIAGNOSTICS ROUTE
    if (($route === '/health' || $route === '/status') && $method === 'GET') {
        $pdo = \App\Config\Database::getConnection();
        $driver = \App\Config\Database::getDriver();
        $adminStmt = $pdo->query("SELECT id, username, email FROM admin_users WHERE username = 'admin' LIMIT 1");
        $admin = $adminStmt ? $adminStmt->fetch() : null;
        Response::json([
            'status' => 'healthy',
            'driver' => $driver,
            'php_version' => PHP_VERSION,
            'admin_ready' => (bool) $admin,
            'timestamp' => date('Y-m-d H:i:s')
        ], 200, 'System and database are operational.');
    }

    // 1. PUBLIC ROUTES
    elseif ($route === '/profile' && $method === 'GET') {
        (new ProfileController())->getProfile();
    } elseif ($route === '/settings' && $method === 'GET') {
        (new SettingsController())->getSettings();
    } elseif ($route === '/services' && $method === 'GET') {
        (new ServicesController())->getAll();
    } elseif ($route === '/coaching' && $method === 'GET') {
        (new CoachingController())->getAll();
    } elseif ($route === '/consulting' && $method === 'GET') {
        (new ConsultingController())->getAll();
    } elseif ($route === '/mentoring' && $method === 'GET') {
        (new MentoringController())->getAll();
    } elseif ($route === '/achievements' && $method === 'GET') {
        (new AchievementsController())->getAll();
    } elseif ($route === '/testimonials' && $method === 'GET') {
        (new TestimonialsController())->getAll();
    } elseif ($route === '/keynotes' && $method === 'GET') {
        (new KeynotesController())->getAll();
    } elseif ($route === '/experience' && $method === 'GET') {
        (new ExperienceController())->getAll();
    } elseif ($route === '/blog/categories' && $method === 'GET') {
        (new BlogController())->getCategories();
    } elseif ($route === '/blog' && $method === 'GET') {
        (new BlogController())->getAll();
    } elseif (preg_match('#^/blog/([a-zA-Z0-9_-]+)$#', $route, $matches) && $method === 'GET') {
        (new BlogController())->getBySlug($matches[1]);
    } elseif ($route === '/contact' && $method === 'POST') {
        (new ContactController())->submit();
    }

    // 2. ADMIN AUTH ROUTES
    elseif ($route === '/admin/login' && $method === 'POST') {
        (new AuthController())->login();
    } elseif ($route === '/admin/logout' && $method === 'POST') {
        (new AuthController())->logout();
    } elseif ($route === '/admin/me' && $method === 'GET') {
        (new AuthController())->me();
    } elseif ($route === '/admin/dashboard' && $method === 'GET') {
        (new DashboardController())->getStats();
    }

    // 3. ADMIN PROFILE & SETTINGS
    elseif ($route === '/admin/profile' && ($method === 'POST' || $method === 'PUT')) {
        (new ProfileController())->updateProfile();
    } elseif ($route === '/admin/settings' && ($method === 'POST' || $method === 'PUT')) {
        (new SettingsController())->updateSettings();
    }

    // 4. ADMIN SERVICES CRUD
    elseif ($route === '/admin/services' && $method === 'GET') {
        (new ServicesController())->getAllAdmin();
    } elseif ($route === '/admin/services' && $method === 'POST') {
        (new ServicesController())->create();
    } elseif (preg_match('#^/admin/services/(\d+)$#', $route, $matches)) {
        $id = (int) $matches[1];
        if ($method === 'PUT' || $method === 'POST')
            (new ServicesController())->update($id);
        elseif ($method === 'DELETE')
            (new ServicesController())->delete($id);
    }

    // 5. ADMIN COACHING CRUD
    elseif ($route === '/admin/coaching' && $method === 'GET') {
        (new CoachingController())->getAllAdmin();
    } elseif ($route === '/admin/coaching' && $method === 'POST') {
        (new CoachingController())->create();
    } elseif (preg_match('#^/admin/coaching/(\d+)$#', $route, $matches)) {
        $id = (int) $matches[1];
        if ($method === 'PUT' || $method === 'POST')
            (new CoachingController())->update($id);
        elseif ($method === 'DELETE')
            (new CoachingController())->delete($id);
    }

    // 6. ADMIN CONSULTING CRUD
    elseif ($route === '/admin/consulting' && $method === 'GET') {
        (new ConsultingController())->getAllAdmin();
    } elseif ($route === '/admin/consulting' && $method === 'POST') {
        (new ConsultingController())->create();
    } elseif (preg_match('#^/admin/consulting/(\d+)$#', $route, $matches)) {
        $id = (int) $matches[1];
        if ($method === 'PUT' || $method === 'POST')
            (new ConsultingController())->update($id);
        elseif ($method === 'DELETE')
            (new ConsultingController())->delete($id);
    }

    // 7. ADMIN MENTORING CRUD
    elseif ($route === '/admin/mentoring' && $method === 'GET') {
        (new MentoringController())->getAllAdmin();
    } elseif ($route === '/admin/mentoring' && $method === 'POST') {
        (new MentoringController())->create();
    } elseif (preg_match('#^/admin/mentoring/(\d+)$#', $route, $matches)) {
        $id = (int) $matches[1];
        if ($method === 'PUT' || $method === 'POST')
            (new MentoringController())->update($id);
        elseif ($method === 'DELETE')
            (new MentoringController())->delete($id);
    }

    // 8. ADMIN ACHIEVEMENTS CRUD
    elseif ($route === '/admin/achievements' && $method === 'GET') {
        (new AchievementsController())->getAllAdmin();
    } elseif ($route === '/admin/achievements' && $method === 'POST') {
        (new AchievementsController())->create();
    } elseif (preg_match('#^/admin/achievements/(\d+)$#', $route, $matches)) {
        $id = (int) $matches[1];
        if ($method === 'PUT' || $method === 'POST')
            (new AchievementsController())->update($id);
        elseif ($method === 'DELETE')
            (new AchievementsController())->delete($id);
    }

    // 9. ADMIN TESTIMONIALS CRUD
    elseif ($route === '/admin/testimonials' && $method === 'GET') {
        (new TestimonialsController())->getAllAdmin();
    } elseif ($route === '/admin/testimonials' && $method === 'POST') {
        (new TestimonialsController())->create();
    } elseif (preg_match('#^/admin/testimonials/(\d+)$#', $route, $matches)) {
        $id = (int) $matches[1];
        if ($method === 'PUT' || $method === 'POST')
            (new TestimonialsController())->update($id);
        elseif ($method === 'DELETE')
            (new TestimonialsController())->delete($id);
    }

    // 9b. ADMIN KEYNOTES CRUD
    elseif ($route === '/admin/keynotes' && $method === 'GET') {
        (new KeynotesController())->getAllAdmin();
    } elseif ($route === '/admin/keynotes' && $method === 'POST') {
        (new KeynotesController())->create();
    } elseif (preg_match('#^/admin/keynotes/(\d+)$#', $route, $matches)) {
        $id = (int) $matches[1];
        if ($method === 'PUT' || $method === 'POST')
            (new KeynotesController())->update($id);
        elseif ($method === 'DELETE')
            (new KeynotesController())->delete($id);
    }

    // 10. ADMIN EXPERIENCE & QUALIFICATIONS CRUD
    elseif ($route === '/admin/experience' && $method === 'POST') {
        (new ExperienceController())->createExperience();
    } elseif (preg_match('#^/admin/experience/(\d+)$#', $route, $matches)) {
        $id = (int) $matches[1];
        if ($method === 'PUT' || $method === 'POST')
            (new ExperienceController())->updateExperience($id);
        elseif ($method === 'DELETE')
            (new ExperienceController())->deleteExperience($id);
    } elseif ($route === '/admin/qualifications' && $method === 'POST') {
        (new ExperienceController())->createQualification();
    } elseif (preg_match('#^/admin/qualifications/(\d+)$#', $route, $matches)) {
        $id = (int) $matches[1];
        if ($method === 'PUT' || $method === 'POST')
            (new ExperienceController())->updateQualification($id);
        elseif ($method === 'DELETE')
            (new ExperienceController())->deleteQualification($id);
    }

    // 11. ADMIN BLOG CRUD
    elseif ($route === '/admin/blog' && $method === 'GET') {
        (new BlogController())->getAllAdmin();
    } elseif ($route === '/admin/blog' && $method === 'POST') {
        (new BlogController())->create();
    } elseif (preg_match('#^/admin/blog/(\d+)$#', $route, $matches)) {
        $id = (int) $matches[1];
        if ($method === 'PUT' || $method === 'POST')
            (new BlogController())->update($id);
        elseif ($method === 'DELETE')
            (new BlogController())->delete($id);
    }

    // 12. ADMIN CONTACT MESSAGES
    elseif ($route === '/admin/contact' && $method === 'GET') {
        (new ContactController())->getAllAdmin();
    } elseif ($route === '/admin/contact/export' && $method === 'GET') {
        (new ContactController())->exportCsv();
    } elseif (preg_match('#^/admin/contact/(\d+)/read$#', $route, $matches) && ($method === 'PUT' || $method === 'POST')) {
        (new ContactController())->markAsRead((int) $matches[1]);
    } elseif (preg_match('#^/admin/contact/(\d+)$#', $route, $matches) && $method === 'DELETE') {
        (new ContactController())->delete((int) $matches[1]);
    }

    // 13. ADMIN MEDIA & UPLOAD
    elseif ($route === '/admin/upload' && $method === 'POST') {
        (new UploadController())->upload();
    } elseif ($route === '/admin/media' && $method === 'GET') {
        (new UploadController())->getMedia();
    }

    // 404 NOT FOUND
    else {
        Response::error("Endpoint '{$route}' [{$method}] not found.", 404);
    }

} catch (\Throwable $e) {
    Response::error('Server exception: ' . $e->getMessage(), 500);
}

