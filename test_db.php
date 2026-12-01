<?php
// Dr. Krishnan Sampath Portfolio - Live Database & Admin Diagnostics
header('Content-Type: text/html; charset=UTF-8');

require_once __DIR__ . '/backend/config/Database.php';
require_once __DIR__ . '/backend/utils/Response.php';

use App\Config\Database;

$action = $_GET['action'] ?? '';
$actionResult = null;

if ($action === 'setup') {
    try {
        $pdo = Database::getConnection();
        $success = Database::initializeMysqlSchema($pdo);
        $actionResult = $success ? 'Database schema & admin tables initialized successfully!' : 'Schema initialization returned false, check logs.';
    } catch (\Throwable $e) {
        $actionResult = 'Setup Error: ' . $e->getMessage();
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Dr. Krishnan Sampath - Database & Admin Diagnostics</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: #0f172a; color: #f8fafc; padding: 30px; }
    .card { background: #1e293b; border-radius: 12px; padding: 24px; max-width: 800px; margin: 0 auto 20px; box-shadow: 0 4px 20px rgba(0,0,0,0.3); border: 1px solid #334155; }
    h1 { color: #f97316; margin-top: 0; font-size: 24px; }
    h2 { color: #38bdf8; font-size: 18px; margin-top: 20px; border-bottom: 1px solid #334155; padding-bottom: 8px; }
    .badge { display: inline-block; padding: 4px 10px; border-radius: 999px; font-weight: bold; font-size: 13px; }
    .badge-ok { background: #166534; color: #86efac; }
    .badge-err { background: #991b1b; color: #fca5a5; }
    .badge-warn { background: #854d0e; color: #fef08a; }
    pre { background: #0b1120; padding: 12px; border-radius: 8px; overflow-x: auto; color: #94a3b8; font-size: 13px; }
    .btn { display: inline-block; background: #f97316; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: bold; margin-top: 10px; border: none; cursor: pointer; }
    .btn:hover { background: #ea580c; }
    table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 14px; }
    th, td { text-align: left; padding: 8px 12px; border-bottom: 1px solid #334155; }
    th { color: #94a3b8; }
  </style>
</head>
<body>
  <div class="card">
    <h1>System & Database Diagnostics</h1>
    <p style="color: #94a3b8; font-size: 14px;">Use this diagnostic utility to check live database connectivity and admin user readiness on Hostinger.</p>

    <?php if ($actionResult): ?>
      <div style="background: #14532d; color: #bbf7d0; padding: 12px 16px; border-radius: 8px; margin-bottom: 16px;">
        <strong>Result:</strong> <?php echo htmlspecialchars($actionResult); ?>
      </div>
    <?php endif; ?>

    <h2>1. PHP Environment</h2>
    <table>
      <tr><td>PHP Version</td><td><strong><?php echo PHP_VERSION; ?></strong></td></tr>
      <tr><td>Server Software</td><td><?php echo $_SERVER['SERVER_SOFTWARE'] ?? 'Unknown'; ?></td></tr>
      <tr><td>PDO Drivers Loaded</td><td><?php echo implode(', ', PDO::getAvailableDrivers()); ?></td></tr>
      <tr><td>PDO MySQL Extension</td><td><?php echo extension_loaded('pdo_mysql') ? '<span class="badge badge-ok">Loaded</span>' : '<span class="badge badge-err">Missing</span>'; ?></td></tr>
      <tr><td>JSON Extension</td><td><?php echo extension_loaded('json') ? '<span class="badge badge-ok">Loaded</span>' : '<span class="badge badge-err">Missing</span>'; ?></td></tr>
    </table>

    <h2>2. Database Connection Test</h2>
    <?php
    $dbOk = false;
    $dbDriver = 'unknown';
    $tableCount = 0;
    $adminExists = false;
    $pdo = null;

    try {
        $pdo = Database::getConnection();
        $dbDriver = Database::getDriver();
        $dbOk = true;
    } catch (\Throwable $e) {
        $dbError = $e->getMessage();
    }
    ?>

    <table>
      <tr>
        <td>Database Status</td>
        <td>
          <?php if ($dbOk): ?>
            <span class="badge badge-ok">Connected (<?php echo htmlspecialchars($dbDriver); ?>)</span>
          <?php else: ?>
            <span class="badge badge-err">Connection Failed</span>
          <?php endif; ?>
        </td>
      </tr>
      <?php if (!$dbOk): ?>
        <tr><td>Error Detail</td><td style="color: #fca5a5;"><?php echo htmlspecialchars($dbError ?? 'Unknown error'); ?></td></tr>
      <?php else: ?>
        <?php
          try {
              $tables = $pdo->query("SHOW TABLES")->fetchAll(PDO::FETCH_COLUMN);
              $tableCount = count($tables);
          } catch (\Throwable $e) {
              // Try SQLite table listing
              try {
                  $tables = $pdo->query("SELECT name FROM sqlite_master WHERE type='table'")->fetchAll(PDO::FETCH_COLUMN);
                  $tableCount = count($tables);
              } catch (\Throwable $e2) {
                  $tables = [];
              }
          }
        ?>
        <tr><td>Tables in Database</td><td><strong><?php echo $tableCount; ?></strong> tables found</td></tr>
        <tr><td>Existing Tables</td><td style="font-size: 12px; color: #94a3b8;"><?php echo !empty($tables) ? implode(', ', $tables) : 'None'; ?></td></tr>
      <?php endif; ?>
    </table>

    <h2>3. Admin User Verification</h2>
    <?php if ($dbOk): ?>
      <?php
      try {
          $stmt = $pdo->query("SELECT id, username, email, full_name, role, password_hash FROM admin_users WHERE username = 'admin' LIMIT 1");
          $adminUser = $stmt ? $stmt->fetch() : null;
          if ($adminUser) {
              $adminExists = true;
              $pwdOk = password_verify('admin123', $adminUser['password_hash']);
          }
      } catch (\Throwable $e) {
          $adminUserError = $e->getMessage();
      }
      ?>
      <table>
        <tr>
          <td>Admin User 'admin'</td>
          <td>
            <?php if ($adminExists): ?>
              <span class="badge badge-ok">Ready</span> (<?php echo htmlspecialchars($adminUser['email']); ?>)
            <?php else: ?>
              <span class="badge badge-err">Not Found</span>
              <?php if (isset($adminUserError)): ?>
                <div style="color: #fca5a5; font-size: 12px;"><?php echo htmlspecialchars($adminUserError); ?></div>
              <?php endif; ?>
            <?php endif; ?>
          </td>
        </tr>
        <?php if ($adminExists): ?>
          <tr>
            <td>Default Password ('admin123')</td>
            <td>
              <?php if ($pwdOk): ?>
                <span class="badge badge-ok">Matches Verified</span>
              <?php else: ?>
                <span class="badge badge-warn">Password Changed</span>
              <?php endif; ?>
            </td>
          </tr>
        <?php endif; ?>
      </table>

      <?php if (!$adminExists || $tableCount < 5): ?>
        <div style="margin-top: 20px; padding: 16px; background: #3b2010; border: 1px solid #78350f; border-radius: 8px;">
          <p style="margin: 0 0 10px; color: #fdba74; font-size: 14px;"><strong>Action Required:</strong> Database tables or admin user are missing. Click below to automatically create all tables and initialize the default admin user.</p>
          <a href="?action=setup" class="btn">Initialize All Tables &amp; Admin User</a>
        </div>
      <?php else: ?>
        <p style="color: #86efac; margin-top: 15px; font-size: 14px;">Everything is fully configured and ready! You can log in at <a href="/admin/login" style="color: #f97316;">/admin/login</a> with credentials: <strong>admin</strong> / <strong>admin123</strong>.</p>
      <?php endif; ?>
    <?php endif; ?>

    <h2>4. Quick Links</h2>
    <p>
      <a href="/admin/login" class="btn" style="margin-right: 10px;">Go to Admin Login</a>
      <a href="/backend/api/health" class="btn" style="background: #334155;">Check Health API</a>
      <a href="/" class="btn" style="background: #334155;">View Website</a>
    </p>
  </div>
</body>
</html>
