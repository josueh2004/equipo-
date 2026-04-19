<?php
require_once 'config.php';

// Solo devolvemos id y nombre_completo (la foto se asigna en JS)
$stmt = $pdo->query("SELECT id, nombre_completo FROM integrantes ORDER BY id");
echo json_encode($stmt->fetchAll());
?>