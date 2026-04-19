<?php
require_once 'config.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $stmt = $pdo->prepare("SELECT * FROM integrantes WHERE email = ?");
    $stmt->execute([$data['email']]);
    $integrante = $stmt->fetch();
    
    if ($integrante && password_verify($data['password'], $integrante['password_hash'])) {
        $_SESSION['integrante_id']     = $integrante['id'];
        $_SESSION['integrante_nombre'] = $integrante['nombre_completo'];
        $_SESSION['integrante_email']  = $integrante['email'];
        
        echo json_encode([
            'success' => true,
            'integrante' => [
                'id'     => $integrante['id'],
                'nombre' => $integrante['nombre_completo'],
                'email'  => $integrante['email']
            ]
        ]);
    } else {
        http_response_code(401);
        echo json_encode(['error' => 'Email o contraseña incorrectos']);
    }
}

if ($_SERVER['REQUEST_METHOD'] == 'DELETE') {
    session_destroy();
    echo json_encode(['success' => true]);
}
?>