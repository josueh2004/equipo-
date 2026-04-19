window.verProyectos = function(id, nombre) {
    console.log('🔥 Botón clickeado - ID:', id, 'Nombre:', nombre);
    
    // Buscar el modal
    const modalElement = document.getElementById('modalProyectos');
    if (!modalElement) {
        console.error('❌ No se encontró el modal');
        alert('Error: No se encontró el modal de proyectos');
        return;
    }
    
    // Actualizar título
    const nombreSpan = document.getElementById('nombreIntegrante');
    if (nombreSpan) {
        nombreSpan.textContent = nombre;
    }
    
    // Mostrar modal
    const modal = new bootstrap.Modal(modalElement);
    modal.show();
    
    // Mostrar loading
    const listaProyectos = document.getElementById('listaProyectos');
    listaProyectos.innerHTML = `
        <div class="text-center p-4">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Cargando...</span>
            </div>
            <p class="mt-2">Cargando proyectos...</p>
        </div>
    `;
    
    // Cargar proyectos desde la API
    fetch(`api/proyectos_publicos.php?integrante_id=${id}`)
        .then(response => {
            console.log('📡 Respuesta HTTP:', response.status);
            if (!response.ok) throw new Error('HTTP ' + response.status);
            return response.json();
        })
        .then(proyectos => {
            console.log('📋 Proyectos recibidos:', proyectos);
            
            if (!proyectos || proyectos.length === 0) {
                listaProyectos.innerHTML = `
                    <div class="alert alert-info text-center m-3">
                        <i class="bi bi-inbox fs-1 d-block mb-2"></i>
                        <h5>No hay proyectos aún</h5>
                        <p class="mb-0">Este integrante aún no ha agregado proyectos.</p>
                    </div>
                `;
                return;
            }
            
            let html = '';
            for (const p of proyectos) {
                html += `
                    <div class="card mb-3 shadow-sm">
                        <div class="card-body">
                            <h5 class="card-title text-primary">
                                <i class="bi bi-code-square"></i> 
                                ${escapeHtml(p.titulo)}
                            </h5>
                            <p class="card-text mt-2">${escapeHtml(p.descripcion || 'Sin descripción')}</p>
                            ${p.url_proyecto ? `
                                <div class="mt-3">
                                    <a href="${p.url_proyecto}" target="_blank" class="btn btn-primary btn-sm">
                                        <i class="bi bi-eye"></i> Ver proyecto
                                    </a>
                                </div>
                            ` : ''}
                            <small class="text-muted d-block mt-2">
                                <i class="bi bi-calendar3"></i> 
                                ${new Date(p.created_at).toLocaleDateString('es-MX')}
                            </small>
                        </div>
                    </div>
                `;
            }
            listaProyectos.innerHTML = html;
        })
        .catch(error => {
            console.error('❌ Error:', error);
            listaProyectos.innerHTML = `
                <div class="alert alert-danger text-center m-3">
                    <i class="bi bi-exclamation-triangle fs-1 d-block mb-2"></i>
                    <h5>Error al cargar proyectos</h5>
                    <p class="mb-0">${error.message}</p>
                </div>
            `;
        });
};

// Cargar integrantes al iniciar la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOM cargado');
    cargarIntegrantes();
});

// Mapa de fotos por ID
const fotosPorId = {
    1: 'foto11.jpg',
    2: 'foto22.jpg',
    3: 'foto3.jpg'
};

// Función para cargar integrantes desde la API
async function cargarIntegrantes() {
    const container = document.getElementById('integrantesContainer');
    if (!container) {
        console.error('❌ No se encontró el contenedor');
        return;
    }
    
    container.innerHTML = `
        <div class="text-center p-5">
            <div class="spinner-border text-primary" role="status"></div>
            <p class="mt-3">Cargando directorio...</p>
        </div>
    `;
    
    try {
        const response = await fetch('api/integrantes.php');
        if (!response.ok) throw new Error('HTTP ' + response.status);
        
        const integrantes = await response.json();
        console.log('📋 Integrantes:', integrantes);
        
        if (!integrantes.length) {
            container.innerHTML = '<div class="alert alert-warning">No hay integrantes</div>';
            return;
        }
        
        let html = '';
        for (const integ of integrantes) {
            const foto = fotosPorId[integ.id] || 'default.jpg';
            html += `
                <div class="col">
                    <div class="card team-card h-100">
                        <div class="card-img-wrap">
                            <img src="img/${foto}" class="card-img-top" onerror="this.src='img/default.jpg'">
                            <span class="role-badge">Ingeniería en Sistemas</span>
                        </div>
                        <div class="card-body">
                            <p class="card-career">Ingeniería en Sistemas Computacionales</p>
                            <h5 class="card-name">${escapeHtml(integ.nombre_completo)}</h5>
                        </div>
                        <div class="card-footer bg-transparent border-0 pb-4 px-4">
                            <button class="btn-portfolio" onclick="verProyectos(${integ.id}, '${escapeHtml(integ.nombre_completo)}')">
                                Ver portafolio <i class="bi bi-arrow-right ms-1"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }
        container.innerHTML = html;
        console.log('✅ Tarjetas generadas');
        
    } catch (error) {
        console.error('❌ Error:', error);
        container.innerHTML = `<div class="alert alert-danger">Error: ${error.message}</div>`;
    }
}

// Función para escapar HTML
function escapeHtml(str) {
    if (!str) return '';
    return str
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}