<?php
// =============================================================================
// ATB Tunisia - Premium Client Email Notification API
// Enterprise HTML Template with Visual Card Artwork & Agency Retrait Info
// =============================================================================

require_once 'config.php';

$data = json_decode(file_get_contents("php://input"), true);

if (empty($data['clientEmail']) || empty($data['clientName'])) {
    http_response_code(400);
    echo json_encode([
        'status' => 'error',
        'message' => 'L\'adresse email et le nom du client sont obligatoires.'
    ]);
    exit();
}

$clientEmail = trim($data['clientEmail']);
$clientName = trim($data['clientName']);
$cin = $data['cin'] ?? 'Non spécifié';
$accountNumber = $data['accountNumber'] ?? 'N/A';
$cardType = $data['cardType'] ?? 'Carte Bancaire ATB';
$brand = $data['brand'] ?? 'VISA';
$cardNumberMasked = $data['cardNumberMasked'] ?? '**** **** **** ****';
$expiryDate = $data['expiryDate'] ?? '07/2029';
$agencyName = $data['agencyName'] ?? 'Tunis Centre';
$agencyAddress = $data['agencyAddress'] ?? '1, Avenue Habib Bourguiba, Tunis';
$agencyPhone = $data['agencyPhone'] ?? '+216 71 340 000';
$refCode = 'REF-ATB-' . date('Y') . '-' . rand(10000, 99999);

$subject = "ATB Tunisia — Votre carte bancaire est prête au guichet ({$refCode})";

// Determine Card Gradient Colors for HTML Email Visual
$t = strtolower($cardType);
$cardBg = '#7B001C';
$cardText = '#ffffff';
$cardBorder = '#D4AF37';

if (strpos($t, 'signature') !== false) {
    $cardBg = 'linear-gradient(135deg, #0f172a 0%, #334155 50%, #0f172a 100%)';
} else if (strpos($t, 'gold') !== false) {
    $cardBg = 'linear-gradient(135deg, #d97706 0%, #fbbf24 50%, #b45309 100%)';
    $cardText = '#0f172a';
} else if (strpos($t, 'world') !== false || strpos($t, 'black') !== false) {
    $cardBg = 'linear-gradient(135deg, #020617 0%, #1e293b 100%)';
} else if (strpos($t, 'technologique') !== false) {
    $cardBg = 'linear-gradient(135deg, #0284c7 0%, #06b6d4 100%)';
}

// Enterprise Grade Premium HTML Email Body
$htmlBody = "
<!DOCTYPE html>
<html lang='fr'>
<head>
    <meta charset='utf-8'>
    <title>Notification ATB</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f1f5f9; margin: 0; padding: 30px 10px; color: #1e293b; }
        .email-card { max-width: 620px; margin: 0 auto; background: #ffffff; border-radius: 16px; overflow: hidden; box-shadow: 0 10px 25px rgba(0,0,0,0.08); border: 1px solid #cbd5e1; }
        .top-bar { background: #7B001C; padding: 24px 30px; text-align: center; color: #ffffff; border-bottom: 3px solid #D4AF37; }
        .logo-text { font-size: 24px; font-weight: 900; letter-spacing: 2px; margin: 0; }
        .logo-sub { font-size: 11px; text-transform: uppercase; letter-spacing: 3px; color: #fef08a; margin-top: 4px; }
        .body-content { padding: 32px; }
        .greeting { font-size: 18px; font-weight: 800; color: #0f172a; margin-bottom: 8px; }
        .badge-status { display: inline-block; background: #ecfdf5; color: #047857; font-size: 12px; font-weight: 800; padding: 6px 14px; border-radius: 20px; border: 1px solid #a7f3d0; margin-bottom: 20px; }
        
        /* Visual Card Graphic Inside Email */
        .visual-card { background: {$cardBg}; color: {$cardText}; border-radius: 14px; padding: 20px; margin: 24px 0; border: 1px solid {$cardBorder}; box-shadow: 0 6px 16px rgba(0,0,0,0.15); }
        .vc-header { display: flex; justify-content: space-between; font-weight: 900; font-size: 12px; letter-spacing: 1px; }
        .vc-chip { width: 36px; h-height: 24px; height: 24px; background: #fef08a; border-radius: 4px; margin: 16px 0; border: 1px solid #d97706; }
        .vc-number { font-family: monospace; font-size: 18px; font-weight: 800; letter-spacing: 3px; color: #fef08a; margin-bottom: 12px; }
        .vc-footer { display: flex; justify-content: space-between; font-size: 11px; font-weight: 700; text-transform: uppercase; }

        .details-table { width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 13px; }
        .details-table td { padding: 10px 12px; border-bottom: 1px solid #f1f5f9; }
        .details-table td.label { font-weight: 700; color: #64748b; width: 40%; }
        .details-table td.val { font-weight: 700; color: #0f172a; font-family: monospace; }

        .agency-box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 18px; margin-top: 24px; }
        .agency-title { font-weight: 800; color: #7B001C; font-size: 14px; margin-bottom: 8px; }

        .checklist { background: #fffbeb; border: 1px solid #fde68a; border-radius: 10px; padding: 14px; font-size: 12px; color: #92400e; margin-top: 20px; }
        .checklist ul { margin: 6px 0 0 18px; padding: 0; }

        .btn-maps { display: inline-block; background: #7B001C; color: #ffffff; font-weight: 800; font-size: 13px; padding: 12px 24px; border-radius: 10px; text-decoration: none; margin-top: 20px; box-shadow: 0 4px 10px rgba(123,0,28,0.25); }

        .footer { background: #f8fafc; padding: 20px; text-align: center; font-size: 11px; color: #94a3b8; border-top: 1px solid #e2e8f0; }
    </style>
</head>
<body>
    <div class='email-card'>
        <div class='top-bar'>
            <div class='logo-text'>ARAB TUNISIAN BANK</div>
            <div class='logo-sub'>البنك العربي تونس — Service Cartes Bancaires</div>
        </div>

        <div class='body-content'>
            <div class='greeting'>Bonjour {$clientName},</div>
            <div class='badge-status'>✓ CARTE BANCEAIRE PRÊTE POUR RETRAIT EN AGENCE</div>

            <p style='font-size: 14px; color: #475569; margin: 0;'>
                Nous avons le plaisir de vous informer que votre carte bancaire <strong>{$cardType}</strong> a été réceptionnée avec succès et est rangée en sécurité au guichet de votre agence.
            </p>

            <!-- Visual Card Representation -->
            <div class='visual-card'>
                <div class='vc-header'>
                    <span>ATB BANK</span>
                    <span>{$brand}</span>
                </div>
                <div class='vc-chip'></div>
                <div class='vc-number'>{$cardNumberMasked}</div>
                <div class='vc-footer'>
                    <span>{$clientName}</span>
                    <span>EXP: {$expiryDate}</span>
                </div>
            </div>

            <!-- Recap Table -->
            <table class='details-table'>
                <tr>
                    <td class='label'>Référence de Dossier :</td>
                    <td class='val' style='color: #7B001C;'>{$refCode}</td>
                </tr>
                <tr>
                    <td class='label'>Titulaire (N° CIN) :</td>
                    <td class='val'>{$clientName} ({$cin})</td>
                </tr>
                <tr>
                    <td class='label'>Compte Rattaché (RIB) :</td>
                    <td class='val'>{$accountNumber}</td>
                </tr>
                <tr>
                    <td class='label'>Gamme de Carte :</td>
                    <td class='val'>{$cardType}</td>
                </tr>
            </table>

            <!-- Agency Pickup Box -->
            <div class='agency-box'>
                <div class='agency-title'>📍 Lieu de Retrait de Votre Carte</div>
                <div style='font-size: 13px; font-weight: 700; color: #0f172a;'>Agence ATB {$agencyName}</div>
                <div style='font-size: 12px; color: #64748b; margin-top: 2px;'>{$agencyAddress}</div>
                <div style='font-size: 12px; color: #64748b;'>Téléphone Direct : <strong>{$agencyPhone}</strong></div>
                <div style='font-size: 11px; color: #047857; font-weight: 700; margin-top: 6px;'>
                    Horaires de guichet : Du Lundi au Vendredi de 08h15 à 16h30
                </div>
            </div>

            <!-- Documents Required -->
            <div class='checklist'>
                <strong>📋 Documents à présenter lors de votre passage au guichet :</strong>
                <ul>
                    <li>Votre pièce d'identité nationale (CIN originale en cours de validité).</li>
                    <li>La présente convocation (présentation sur téléphone acceptée).</li>
                </ul>
            </div>

            <div style='text-align: center;'>
                <a href='https://maps.google.com' target='_blank' class='btn-maps'>
                    📍 Localiser l'Agence sur Google Maps
                </a>
            </div>
        </div>

        <div class='footer'>
            <strong>ARAB TUNISIAN BANK - ATB</strong><br>
            Siège Social : 9, Rue Hédi Nouira - 1001 Tunis | Tél : (+216) 71 340 000 | Web : www.atb.tn<br>
            <em>Message généré automatiquement par le système de gestion des cartes ATB.</em>
        </div>
    </div>
</body>
</html>
";

$headers  = "MIME-Version: 1.0\r\n";
$headers .= "Content-type: text/html; charset=UTF-8\r\n";
$headers .= "From: ATB Tunisia <notifications@atb.tn>\r\n";

$mailSent = @mail($clientEmail, $subject, $htmlBody, $headers);

echo json_encode([
    'status' => 'success',
    'message' => "Notification email expédiée à {$clientEmail}.",
    'refCode' => $refCode,
    'subject' => $subject,
    'recipient' => $clientEmail,
    'htmlContent' => $htmlBody
]);
