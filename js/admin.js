const integrante = JSON.parse(localStorage.getItem('integrante'));
if (!integrante) window.location.href = 'login.html';
document.getElementById('nombreUsuario').textContent = integrante.nombre;
document.getElementById('emailUsuario').textContent = integrante.email;
cargarProyectos();

async function cargarProyectos() {
    const container = document.getElementById('proyectosContainer');
    container.innerHTML = '<div class="text-center p-5"><div class="spinner-border"></div></div>';
    try {
        const res = await fetch('../api/proyectos.php');
        const proyectos = await res.json();
        if (!proyectos.length) {
            container.innerHTML = `<div class="alert alert-info text-center p-5"><i class="bi bi-inbox fs-1"></i><h4>No tienes proyectos</h4><p>Haz clic en "Agregar Proyecto"</p></div>`;
            return;
        }
        container.innerHTML = `<div class="row g-4">${proyectos.map(p => `
            <div class="col-md-6 col-lg-4">
                <div class="card proyecto-card h-100 shadow-sm">
                    <div class="card-body">
                        <h5 class="card-title">📌 ${escapeHtml(p.titulo)}</h5>
                        <p class="card-text">${escapeHtml(p.descripcion || 'Sin descripción')}</p>
                        ${p.url_proyecto ? `<a href="${p.url_proyecto}" target="_blank" class="btn btn-sm btn-outline-primary">🔗 Ver proyecto</a>` : ''}
                    </div>
                    <div class="card-footer bg-transparent">
                        <button class="btn btn-sm btn-warning" onclick='editarProyecto(${JSON.stringify(p)})'><i class="bi bi-pencil"></i> Editar</button>
                        <button class="btn btn-sm btn-danger" onclick="eliminarProyecto(${p.id})"><i class="bi bi-trash"></i> Eliminar</button>
                    </div>
                </div>
            </div>
        `).join('')}</div>`;
    } catch (error) { container.innerHTML = `<div class="alert alert-danger">Error al cargar</div>`; }
}

function mostrarFormulario() {
    document.getElementById('modalTitle').textContent = 'Nuevo Proyecto';
    document.getElementById('proyectoId').value = '';
    document.getElementById('proyectoForm').reset();
    new bootstrap.Modal(document.getElementById('proyectoModal')).show();
}

function editarProyecto(proyecto) {
    document.getElementById('modalTitle').textContent = 'Editar Proyecto';
    document.getElementById('proyectoId').value = proyecto.id;
    document.getElementById('titulo').value = proyecto.titulo;
    document.getElementById('descripcion').value = proyecto.descripcion || '';
    document.getElementById('url_proyecto').value = proyecto.url_proyecto || '';
    new bootstrap.Modal(document.getElementById('proyectoModal')).show();
}

async function guardarProyecto() {
    const id = document.getElementById('proyectoId').value;
    const data = {
        titulo: document.getElementById('titulo').value,
        descripcion: document.getElementById('descripcion').value,
        url_proyecto: document.getElementById('url_proyecto').value
    };
    if (id) data.id = parseInt(id);
    const res = await fetch('../api/proyectos.php', {
        method: id ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    const result = await res.json();
    if (result.success) {
        bootstrap.Modal.getInstance(document.getElementById('proyectoModal')).hide();
        cargarProyectos();
        alert(id ? 'Proyecto actualizado' : 'Proyecto creado');
    } else alert('Error al guardar');
}

async function eliminarProyecto(id) {
    if (confirm('¿Eliminar este proyecto?')) {
        const res = await fetch(`../api/proyectos.php?id=${id}`, { method: 'DELETE' });
        const result = await res.json();
        if (result.success) { cargarProyectos(); alert('Proyecto eliminado'); }
    }
}

async function cerrarSesion() {
    await fetch('../api/login.php', { method: 'DELETE' });
    localStorage.removeItem('integrante');
    window.location.href = 'login.html';
}

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/[&<>]/g, function(m) {
        if (m === '&') return '&amp;';
        if (m === '<') return '&lt;';
        if (m === '>') return '&gt;';
        return m;
    });
}