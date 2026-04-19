<?php
require_once 'config.php';

$email = 'reynaldo@equipo.com';
$password = '123456';

$stmt = $pdo->prepare("SELECT * FROM integrantes WHERE email = ?");
$stmt->execute([$email]);
$user = $stmt->fetch();

if ($user) {
    echo "Usuario encontrado: " . $user['nombre_completo'] . "<br>";
    echo "Hash almacenado: " . $user['password_hash'] . "<br>";
    if (password_verify($password, $user['password_hash'])) {
        echo "✅ Contraseña correcta";
    } else {
        echo "❌ Contraseña incorrecta";
    }
} else {
    echo "❌ Usuario no encontrado";
}
?>