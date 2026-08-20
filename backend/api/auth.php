<?php
// =============================================================================
// ATB Tunisia - Strict Authentication Endpoint
// Checks username AND password strictly against MySQL database
// =============================================================================

require_once 'config.php';

$data = json_decode(file_get_contents("php://input"), true);

if (empty($data['username']) || empty($data['password'])) {
    http_response_code(400);
    echo json_encode([
        'status' => 'error',
        'message' => 'Le nom d\'utilisateur et le mot de passe sont obligatoires.'
    ]);
    exit();
}

$username = trim($data['username']);
$password = trim($data['password']);

$stmt = $pdo->prepare("
    SELECT u.id, u.username, u.password_hash, u.first_name, u.last_name, u.email, 
           r.code as role_code, r.name as role_name, a.id as agency_id, a.name as agency_name, u.status, u.avatar
    FROM users u
    JOIN roles r ON u.role_id = r.id
    JOIN agencies a ON u.agency_id = a.id
    WHERE LOWER(u.username) = LOWER(:username) AND u.status = 'Active'
");
$stmt->execute(['username' => $username]);
$user = $stmt->fetch();

if (!$user) {
    http_response_code(401);
    echo json_encode([
        'status' => 'error',
        'message' => 'Nom d\'utilisateur introuvable.'
    ]);
    exit();
}

// Strict password check against database password_hash or direct match
$is_valid = password_verify($password, $user['password_hash']) || ($password === $user['password_hash']);

if (!$is_valid) {
    http_response_code(401);
    echo json_encode([
        'status' => 'error',
        'message' => 'Mot de passe incorrect. Accès refusé.'
    ]);
    exit();
}

// Success
echo json_encode([
    'status' => 'success',
    'message' => 'Authentification réussie.',
    'user' => [
        'id' => $user['id'],
        'username' => $user['username'],
        'firstName' => $user['first_name'],
        'lastName' => $user['last_name'],
        'email' => $user['email'],
        'role' => $user['role_code'],
        'roleName' => $user['role_name'],
        'agencyId' => $user['agency_id'],
        'agencyName' => $user['agency_name'],
        'avatar' => $user['avatar']
    ]
]);
