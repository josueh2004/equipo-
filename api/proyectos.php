<?php
require_once 'config.php';

$method = $_SERVER['REQUEST_METHOD'];
$integrante_id = verificarAuth();

switch($method) {
    case 'GET':
        $stmt = $pdo->prepare("SELECT * FROM proyectos WHERE integrante_id = ? ORDER BY created_at DESC");
        $stmt->execute([$integrante_id]);
        echo json_encode($stmt->fetchAll());
        break;
        
    case 'POST':
        $data = json_decode(file_get_contents('php://input'), true);
        $stmt = $pdo->prepare("INSERT INTO proyectos (integrante_id, titulo, descripcion, url_proyecto) VALUES (?, ?, ?, ?)");
        $stmt->execute([$integrante_id, $data['titulo'], $data['descripcion'], $data['url_proyecto']]);
        echo json_encode(['success' => true, 'id' => $pdo->lastInsertId()]);
        break;
        
    case 'PUT':
        $data = json_decode(file_get_contents('php://input'), true);
        $stmt = $pdo->prepare("UPDATE proyectos SET titulo = ?, descripcion = ?, url_proyecto = ? WHERE id = ? AND integrante_id = ?");
        $stmt->execute([$data['titulo'], $data['descripcion'], $data['url_proyecto'], $data['id'], $integrante_id]);
        echo json_encode(['success' => true]);
        break;
        
    case 'DELETE':
        $id = $_GET['id'];
        $stmt = $pdo->prepare("DELETE FROM proyectos WHERE id = ? AND integrante_id = ?");
        $stmt->execute([$id, $integrante_id]);
        echo json_encode(['success' => true]);
        break;
}
?>