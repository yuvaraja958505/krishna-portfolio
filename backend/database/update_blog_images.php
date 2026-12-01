<?php
require_once __DIR__ . '/../config/Database.php';

use App\Config\Database;

$pdo = Database::getConnection();

$pdo->exec("UPDATE blog_posts SET cover_image = '/assets/blog-caas.jpg' WHERE id = 1");
$pdo->exec("UPDATE blog_posts SET cover_image = '/assets/blog-succession.jpg' WHERE id = 2");
$pdo->exec("UPDATE blog_posts SET cover_image = '/assets/blog-supply-chain.jpg' WHERE id = 3");

echo "Successfully updated 3 blog posts with cover images in the database!\n";
