<?php
try {
    $pdo = new PDO('mysql:host=127.0.0.1', 'root', '');
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    $pdo->exec('CREATE DATABASE IF NOT EXISTS atb_card_management CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');
    echo "Database created successfully\n";
    
    // Now import the schema
    $pdo->exec('USE atb_card_management');
    
    $sql = file_get_contents('schema.sql');
    $pdo->exec($sql);
    echo "Schema imported successfully\n";
    
} catch (PDOException $e) {
    echo "Error: " . $e->getMessage() . "\n";
}
