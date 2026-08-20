<?php
// =============================================================================
// ATB Tunisia - Clients & Accounts API (GET & POST)
// Stores clients and RIB accounts in MySQL database atb_card_internal_system
// =============================================================================

require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $stmt = $pdo->prepare("
        SELECT c.id, c.cin, c.first_name, c.last_name, c.phone, c.email, c.address, c.created_at,
               a.name as agency_name, acc.account_number, acc.currency, acc.opening_date, acc.status as account_status
        FROM clients c
        JOIN agencies a ON c.agency_id = a.id
        LEFT JOIN accounts acc ON c.id = acc.client_id
        ORDER BY c.id DESC
    ");
    $stmt->execute();
    $clients = $stmt->fetchAll();

    echo json_encode(['status' => 'success', 'data' => $clients]);
    exit();
}

if ($method === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);

    $cin = isset($data['cin']) ? trim($data['cin']) : '';
    $first_name = isset($data['firstName']) ? trim($data['firstName']) : '';
    $last_name = isset($data['lastName']) ? trim($data['lastName']) : '';
    $phone = isset($data['phone']) ? trim($data['phone']) : '';
    $email = isset($data['email']) ? trim($data['email']) : '';
    $address = isset($data['address']) ? trim($data['address']) : 'Tunis';
    $agency_id = isset($data['agencyId']) ? intval($data['agencyId']) : 1;

    if (!preg_match('/^\d{8}$/', $cin)) {
        http_response_code(422);
        echo json_encode(['status' => 'error', 'message' => 'Le CIN doit comporter 8 chiffres.']);
        exit();
    }

    try {
        // Insert Client
        $stmtClient = $pdo->prepare("
            INSERT INTO clients (cin, first_name, last_name, phone, email, address, agency_id)
            VALUES (:cin, :first_name, :last_name, :phone, :email, :address, :agency_id)
        ");
        $stmtClient->execute([
            'cin' => $cin,
            'first_name' => $first_name,
            'last_name' => $last_name,
            'phone' => $phone,
            'email' => $email,
            'address' => $address,
            'agency_id' => $agency_id
        ]);
        $client_id = $pdo->lastInsertId();

        // Generate RIB Account
        $account_number = "TN59 " . rand(1000, 9999) . " " . rand(1000, 9999) . " " . rand(1000, 9999) . " " . rand(1000, 9999) . " " . rand(10, 99);

        $stmtAcc = $pdo->prepare("
            INSERT INTO accounts (client_id, account_number, currency, opening_date, status)
            VALUES (:client_id, :account_number, 'TND', CURDATE(), 'Actif')
        ");
        $stmtAcc->execute([
            'client_id' => $client_id,
            'account_number' => $account_number
        ]);

        echo json_encode([
            'status' => 'success',
            'message' => 'Client et Compte RIB enregistrés dans MySQL avec succès.',
            'client' => [
                'id' => $client_id,
                'cin' => $cin,
                'firstName' => $first_name,
                'lastName' => $last_name,
                'accountNumber' => $account_number
            ]
        ]);
    } catch (PDOException $e) {
        http_response_code(500);
        echo json_encode(['status' => 'error', 'message' => 'Erreur MySQL: ' . $e->getMessage()]);
    }
    exit();
}
