<?php
require_once 'config.php';

$integrante_id = $_GET['integrante_id'] ?? null;

if (!$integrante_id) {
    http_response_code(400);
    echo json_encode(['error' => 'Se requiere integrante_id']);
    exit;
}

$stmt = $pdo->prepare("SELECT * FROM proyectos WHERE integrante_id = ? ORDER BY created_at DESC");
$stmt->execute([$integrante_id]);
echo json_encode($stmt->fetchAll());
?>