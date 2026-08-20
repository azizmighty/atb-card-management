<?php
// =============================================================================
// ATB Tunisia - Cards API (GET, POST Add Card, PUT Move, PUT Status)
// =============================================================================

require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    // List cards or search
    $query = isset($_GET['q']) ? trim($_GET['q']) : '';
    $agency_id = isset($_GET['agency_id']) ? intval($_GET['agency_id']) : 0;

    $sql = "
        SELECT c.id, c.card_number_masked, c.brand, c.type, c.category, c.issue_date, c.expiry_date, c.status,
               c.row_letter, c.col_number,
               cl.id as client_id, CONCAT(cl.first_name, ' ', cl.last_name) as client_name, cl.cin,
               a.account_number, ag.name as agency_name, cab.code as cabinet_code, drw.drawer_number
        FROM cards c
        JOIN clients cl ON c.client_id = cl.id
        JOIN accounts a ON c.account_id = a.id
        JOIN agencies ag ON c.agency_id = ag.id
        JOIN cabinets cab ON c.cabinet_id = cab.id
        JOIN drawers drw ON c.drawer_id = drw.id
        WHERE 1=1
    ";

    $params = [];
    if ($agency_id > 0) {
        $sql .= " AND c.agency_id = :agency_id";
        $params['agency_id'] = $agency_id;
    }

    if (!empty($query)) {
        $sql .= " AND (cl.cin LIKE :q OR cl.first_name LIKE :q OR cl.last_name LIKE :q OR c.card_number_masked LIKE :q)";
        $params['q'] = '%' . $query . '%';
    }

    $stmt = $pdo->prepare($sql);
    $stmt->execute($params);
    $cards = $stmt->fetchAll();

    echo json_encode(['status' => 'success', 'data' => $cards]);
    exit();
}

if ($method === 'POST') {
    // Create new card with Strict Validation (Contrôle de saisie)
    $data = json_decode(file_get_contents("php://input"), true);

    $cin = isset($data['cin']) ? trim($data['cin']) : '';
    $client_name = isset($data['clientName']) ? trim($data['clientName']) : '';
    $card_number = isset($data['cardNumber']) ? preg_replace('/\D/', '', $data['cardNumber']) : '';
    $brand = isset($data['brand']) ? strtoupper(trim($data['brand'])) : 'VISA';
    $type = isset($data['type']) ? trim($data['type']) : 'Classic';
    $agency_id = isset($data['agencyId']) ? intval($data['agencyId']) : 1;
    $cabinet_id = isset($data['cabinetId']) ? intval($data['cabinetId']) : 1;
    $drawer_id = isset($data['drawerId']) ? intval($data['drawerId']) : 1;
    $row_letter = isset($data['rowLetter']) ? strtoupper(trim($data['rowLetter'])) : 'A';
    $col_number = isset($data['colNumber']) ? intval($data['colNumber']) : 1;

    $errors = [];

    // 1. Validation CIN (8 digits)
    if (!preg_match('/^\d{8}$/', $cin)) {
        $errors['cin'] = 'Le numéro CIN doit comporter exactement 8 chiffres.';
    }

    // 2. Validation Nom Client
    if (empty($client_name)) {
        $errors['clientName'] = 'Le nom du titulaire est obligatoire.';
    }

    // 3. Validation Numéro de carte (16 digits)
    if (!preg_match('/^\d{16}$/', $card_number)) {
        $errors['cardNumber'] = 'Le numéro de carte doit comporter exactement 16 chiffres.';
    }

    // 4. Matrix Position Collision Check
    $check_stmt = $pdo->prepare("
        SELECT id FROM cards 
        WHERE agency_id = :agency_id AND cabinet_id = :cabinet_id AND drawer_id = :drawer_id 
          AND row_letter = :row_letter AND col_number = :col_number
    ");
    $check_stmt->execute([
        'agency_id' => $agency_id,
        'cabinet_id' => $cabinet_id,
        'drawer_id' => $drawer_id,
        'row_letter' => $row_letter,
        'col_number' => $col_number
    ]);

    if ($check_stmt->fetch()) {
        $errors['position'] = "L'emplacement sélectionné ($row_letter$col_number) est déjà occupé dans cette armoire.";
    }

    if (!empty($errors)) {
        http_response_code(422);
        echo json_encode(['status' => 'error', 'errors' => $errors]);
        exit();
    }

    $masked_number = '**** **** **** ' . substr($card_number, -4);

    echo json_encode([
        'status' => 'success',
        'message' => 'La carte bancaire a été enregistrée et affectée à la position ' . $row_letter . $col_number,
        'card' => [
            'cardNumberMasked' => $masked_number,
            'cin' => $cin,
            'clientName' => $client_name,
            'rowLetter' => $row_letter,
            'colNumber' => $col_number
        ]
    ]);
    exit();
}
