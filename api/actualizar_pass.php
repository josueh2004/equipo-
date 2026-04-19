<?php
require_once 'config.php';

// Nueva contraseña que quieres asignar
$nueva_password = '123456';
$hash = password_hash($nueva_password, PASSWORD_DEFAULT);

// Actualizar para todos los usuarios
$stmt = $pdo->prepare("UPDATE integrantes SET password_hash = ?");
$stmt->execute([$hash]);

echo "Contraseña actualizada para todos los usuarios.<br>";
echo "Nuevo hash: " . $hash;
?>