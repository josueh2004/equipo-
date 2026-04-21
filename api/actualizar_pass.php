<?php
require_once 'config.php';

$nueva_password = '123456';
$hash = password_hash($nueva_password, PASSWORD_DEFAULT);

$stmt = $pdo->prepare("UPDATE integrantes SET password_hash = ?");
$stmt->execute([$hash]);

echo "Contraseña actualizada para todos los usuarios.<br>";
echo "Nuevo hash: " . $hash;
?>