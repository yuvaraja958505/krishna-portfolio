<?php
require_once __DIR__ . '/../config/Database.php';

use App\Config\Database;

$pdo = Database::getConnection();
$stmt = $pdo->prepare("UPDATE profile SET portrait_url = ? WHERE id = 1");
$stmt->execute(['/assets/dr-krishnan-sampath.webp']);

echo "Updated profile portrait_url to /assets/dr-krishnan-sampath.webp\n";
