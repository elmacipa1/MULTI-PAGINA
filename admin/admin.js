/* 🎯 FUNCIONALIDAD PRINCIPAL DEL PANEL DE ADMINISTRACIÓN */

// Variables globales
let currentNews = [];
let editingNewsId = null;

// Inicializar cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    initializeAdmin();
    setupEventListeners();
    loadNews();
    initializeAPIService();
});

// Inicializar el panel de administración
async function initializeAdmin() {
    try {
        await newsDB.init();
        console.log('Panel de administración inicializado');
        
        // Establecer fecha actual por defecto
        const now = new Date();
        const localDateTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
        document.getElementById('publishDate').value = localDateTime;
        
    } catch (error) {
        console.error('Error al inicializar:', error);
        showMessage('Error al inicializar el panel de administración', 'error');
    }
}

// Inicializar el servicio de API
async function initializeAPIService() {
    try {
        await newsAPIService.init();
        updateAPIStatus();
        
        // Actualizar estado cada 30 segundos
        setInterval(updateAPIStatus, 30000);
        
    } catch (error) {
        console.error('Error inicializando servicio de API:', error);
        showMessage('Error inicializando servicio de API', 'error');
    }
}

// Actualizar estado de la API en el panel
function updateAPIStatus() {
    try {
        const status = newsAPIService.getServiceStatus();
        
        // Actualizar estado
        const apiStatusElement = document.getElementById('apiStatus');
        if (apiStatusElement) {
            if (status.isActive) {
                apiStatusElement.textContent = 'Activo';
                apiStatusElement.className = 'status-active';
            } else {
                apiStatusElement.textContent = 'Inactivo';
                apiStatusElement.className = 'status-inactive';
            }
        }
        
        // Actualizar última actualización
        const lastUpdateElement = document.getElementById('lastUpdate');
        if (lastUpdateElement) {
            lastUpdateElement.textContent = status.lastUpdate ? 
                status.lastUpdate.toLocaleString('es-AR') : 'Nunca';
        }
        
        // Actualizar próxima actualización
        const nextUpdateElement = document.getElementById('nextUpdate');
        if (nextUpdateElement) {
            nextUpdateElement.textContent = status.nextUpdate ? 
                status.nextUpdate.toLocaleString('es-AR') : 'No programada';
        }
        
    } catch (error) {
        console.error('Error actualizando estado de API:', error);
    }
}

// Actualización manual desde el panel
async function manualUpdate() {
    try {
        const updateBtn = document.querySelector('button[onclick="manualUpdate()"]');
        const originalText = updateBtn.innerHTML;
        
        // Mostrar estado de actualización
        updateBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Actualizando...';
        updateBtn.disabled = true;
        
        // Ejecutar actualización
        await newsAPIService.manualUpdate();
        
        // Actualizar estado
        updateAPIStatus();
        
        // Mostrar mensaje de éxito
        showMessage('Noticias actualizadas exitosamente desde la API');
        
    } catch (error) {
        console.error('Error en actualización manual:', error);
        showMessage('Error al actualizar noticias desde la API', 'error');
    } finally {
        // Restaurar botón
        const updateBtn = document.querySelector('button[onclick="manualUpdate()"]');
        updateBtn.innerHTML = originalText;
        updateBtn.disabled = false;
    }
}

// Configurar API keys desde el panel
function configureAPIKeys() {
    try {
        const config = {
            newsapi: prompt('Ingresa tu API key de NewsAPI (o deja vacío para omitir):'),
            gnews: prompt('Ingresa tu API key de GNews (o deja vacío para omitir):'),
            mediastack: prompt('Ingresa tu API key de MediaStack (o deja vacío para omitir):')
        };
        
        // Actualizar API keys
        Object.keys(config).forEach(key => {
            if (config[key] && config[key].trim()) {
                newsAPIService.apis[key].apiKey = config[key].trim();
            }
        });
        
        // Guardar en localStorage
        try {
            localStorage.setItem('multimedios_api_keys', JSON.stringify(config));
            console.log('🔑 API keys guardadas en localStorage');
        } catch (error) {
            console.error('❌ Error guardando API keys:', error);
        }
        
        // Actualizar estado del servicio
        if (newsAPIService.hasValidAPIKeys()) {
            console.log('✅ API keys válidas configuradas, iniciando actualización...');
            newsAPIService.updateNewsFromAPI();
            updateAPIStatus();
            showMessage('API keys configuradas exitosamente');
        } else {
            showMessage('No se configuraron API keys válidas', 'warning');
        }
        
    } catch (error) {
        console.error('Error configurando API keys:', error);
        showMessage('Error configurando API keys', 'error');
    }
}

// Mostrar estado detallado del servicio
function showServiceStatus() {
    try {
        const status = newsAPIService.getServiceStatus();
        
        // Crear modal con estado detallado
        const modal = document.createElement('div');
        modal.className = 'api-status-modal';
        modal.innerHTML = `
            <div class="api-status-modal-content">
                <div class="api-status-modal-header">
                    <h3><i class="fas fa-info-circle"></i> Estado Detallado del Servicio de API</h3>
                    <button class="close-btn" onclick="this.parentElement.parentElement.parentElement.remove()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="api-status-modal-body">
                    <div class="status-item">
                        <strong>Estado del Servicio:</strong>
                        <span class="${status.isActive ? 'status-active' : 'status-inactive'}">
                            ${status.isActive ? '🟢 Activo' : '🔴 Inactivo'}
                        </span>
                    </div>
                    <div class="status-item">
                        <strong>Actualizando:</strong>
                        <span>${status.isUpdating ? '🔄 Sí' : '⏸️ No'}</span>
                    </div>
                    <div class="status-item">
                        <strong>Última Actualización:</strong>
                        <span>${status.lastUpdate ? status.lastUpdate.toLocaleString('es-AR') : 'Nunca'}</span>
                    </div>
                    <div class="status-item">
                        <strong>Próxima Actualización:</strong>
                        <span>${status.nextUpdate ? status.nextUpdate.toLocaleString('es-AR') : 'No programada'}</span>
                    </div>
                    <div class="status-item">
                        <strong>APIs Configuradas:</strong>
                        <span>${status.apis.filter(api => api.available).length}/${status.apis.length}</span>
                    </div>
                    <div class="apis-list">
                        <h4>Estado de APIs Individuales:</h4>
                        ${status.apis.map(api => `
                            <div class="api-item">
                                <span class="api-name">${api.name}:</span>
                                <span class="${api.available ? 'status-active' : 'status-inactive'}">
                                    ${api.available ? '✅ Disponible' : '❌ No configurada'}
                                </span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        `;
        
        // Agregar estilos al modal
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 10000;
            animation: fadeIn 0.3s ease;
        `;
        
        document.body.appendChild(modal);
        
    } catch (error) {
        console.error('Error mostrando estado del servicio:', error);
        showMessage('Error mostrando estado del servicio', 'error');
    }
}

// Cargar API keys guardadas
function loadSavedAPIKeys() {
    try {
        const savedKeys = localStorage.getItem('multimedios_api_keys');
        if (savedKeys) {
            const keys = JSON.parse(savedKeys);
            Object.keys(keys).forEach(key => {
                if (keys[key] && keys[key].trim()) {
                    newsAPIService.apis[key].apiKey = keys[key].trim();
                }
            });
            console.log('🔑 API keys guardadas cargadas');
        }
    } catch (error) {
        console.error('Error cargando API keys guardadas:', error);
    }
}

// Configurar event listeners
function setupEventListeners() {
    // Formulario de noticias
    const newsForm = document.getElementById('newsForm');
    newsForm.addEventListener('submit', handleNewsSubmit);
    
    // Contador de caracteres del resumen
    const summaryTextarea = document.getElementById('summary');
    summaryTextarea.addEventListener('input', updateCharCount);
    
    // Búsqueda de noticias
    const searchInput = document.getElementById('searchNews');
    searchInput.addEventListener('input', debounce(handleSearch, 300));
    
    // Filtro por categoría
    const filterSelect = document.getElementById('filterCategory');
    filterSelect.addEventListener('change', handleCategoryFilter);
}

// Manejar envío del formulario
async function handleNewsSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const newsData = {
        title: formData.get('title').trim(),
        category: formData.get('category'),
        summary: formData.get('summary').trim(),
        content: formData.get('content').trim(),
        imageUrl: formData.get('imageUrl').trim(),
        publishDate: formData.get('publishDate'),
        featured: formData.get('featured') === 'on'
    };
    
    // Validaciones
    if (!newsData.title || !newsData.summary) {
        showMessage('El título y resumen son obligatorios', 'error');
        return;
    }
    
    if (newsData.summary.length > 200) {
        showMessage('El resumen no puede exceder 200 caracteres', 'error');
        return;
    }
    
    try {
        if (editingNewsId) {
            // Actualizar noticia existente
            await newsDB.updateNews(editingNewsId, newsData);
            showMessage('Noticia actualizada exitosamente');
            editingNewsId = null;
        } else {
            // Agregar nueva noticia
            await newsDB.addNews(newsData);
            showMessage('Noticia agregada exitosamente');
        }
        
        // Limpiar formulario y recargar noticias
        clearForm();
        await loadNews();
        
    } catch (error) {
        console.error('Error al guardar noticia:', error);
        showMessage('Error al guardar la noticia', 'error');
    }
}

// Cargar noticias existentes
async function loadNews() {
    try {
        currentNews = await newsDB.getAllNews();
        displayNews(currentNews);
    } catch (error) {
        console.error('Error al cargar noticias:', error);
        showMessage('Error al cargar las noticias', 'error');
    }
}

// Mostrar noticias en la lista
function displayNews(newsArray) {
    const newsList = document.getElementById('newsList');
    
    if (newsArray.length === 0) {
        newsList.innerHTML = `
            <div class="news-item" style="text-align: center; color: var(--text-secondary);">
                <i class="fas fa-newspaper" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                <p>No hay noticias disponibles</p>
                <p>Agrega tu primera noticia usando el formulario de arriba</p>
            </div>
        `;
        return;
    }
    
    newsList.innerHTML = newsArray.map(news => `
        <div class="news-item ${news.featured ? 'featured' : ''}" data-id="${news.id}">
            <div class="news-header">
                <h3 class="news-title">${escapeHtml(news.title)}</h3>
                <span class="news-category">${getCategoryLabel(news.category)}</span>
            </div>
            <p class="news-summary">${escapeHtml(news.summary)}</p>
            <div class="news-meta">
                <div class="news-dates">
                    <span><i class="fas fa-calendar"></i> ${formatDate(news.publishDate || news.createdAt)}</span>
                    ${news.featured ? '<span><i class="fas fa-star"></i> Destacada</span>' : ''}
                </div>
                <div class="news-actions">
                    <button class="btn-edit" onclick="editNews(${news.id})">
                        <i class="fas fa-edit"></i> Editar
                    </button>
                    <button class="btn-delete" onclick="deleteNews(${news.id})">
                        <i class="fas fa-trash"></i> Eliminar
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Editar noticia
async function editNews(id) {
    try {
        const news = currentNews.find(n => n.id === id);
        if (!news) {
            showMessage('Noticia no encontrada', 'error');
            return;
        }
        
        // Llenar formulario con datos de la noticia
        document.getElementById('title').value = news.title;
        document.getElementById('category').value = news.category;
        document.getElementById('summary').value = news.summary;
        document.getElementById('content').value = news.content || '';
        document.getElementById('imageUrl').value = news.imageUrl || '';
        document.getElementById('featured').checked = news.featured;
        
        if (news.publishDate) {
            const publishDate = new Date(news.publishDate);
            const localDateTime = new Date(publishDate.getTime() - publishDate.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
            document.getElementById('publishDate').value = localDateTime;
        }
        
        // Cambiar botón a "Actualizar"
        const submitBtn = document.querySelector('.btn-primary');
        submitBtn.innerHTML = '<i class="fas fa-save"></i> Actualizar Noticia';
        
        editingNewsId = id;
        
        // Scroll al formulario
        document.querySelector('.add-news-section').scrollIntoView({ behavior: 'smooth' });
        
    } catch (error) {
        console.error('Error al editar noticia:', error);
        showMessage('Error al cargar la noticia para editar', 'error');
    }
}

// Eliminar noticia
async function deleteNews(id) {
    if (!confirm('¿Estás seguro de que quieres eliminar esta noticia? Esta acción no se puede deshacer.')) {
        return;
    }
    
    try {
        await newsDB.deleteNews(id);
        showMessage('Noticia eliminada exitosamente');
        await loadNews();
    } catch (error) {
        console.error('Error al eliminar noticia:', error);
        showMessage('Error al eliminar la noticia', 'error');
    }
}

// Buscar noticias
async function handleSearch(event) {
    const searchTerm = event.target.value.trim();
    
    if (searchTerm.length === 0) {
        await loadNews();
        return;
    }
    
    try {
        const searchResults = await newsDB.searchNews(searchTerm);
        displayNews(searchResults);
    } catch (error) {
        console.error('Error en la búsqueda:', error);
        showMessage('Error al buscar noticias', 'error');
    }
}

// Filtrar por categoría
async function handleCategoryFilter(event) {
    const category = event.target.value;
    
    if (!category) {
        await loadNews();
        return;
    }
    
    try {
        const categoryNews = await newsDB.getNewsByCategory(category);
        displayNews(categoryNews);
    } catch (error) {
        console.error('Error al filtrar por categoría:', error);
        showMessage('Error al filtrar noticias', 'error');
    }
}

// Limpiar formulario
function clearForm() {
    document.getElementById('newsForm').reset();
    editingNewsId = null;
    
    // Restaurar botón original
    const submitBtn = document.querySelector('.btn-primary');
    submitBtn.innerHTML = '<i class="fas fa-save"></i> Publicar Noticia';
    
    // Establecer fecha actual
    const now = new Date();
    const localDateTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    document.getElementById('publishDate').value = localDateTime;
    
    // Limpiar contador de caracteres
    updateCharCount();
}

// Actualizar contador de caracteres
function updateCharCount() {
    const summary = document.getElementById('summary');
    const charCount = document.querySelector('.char-count');
    const currentLength = summary.value.length;
    const maxLength = 200;
    
    charCount.textContent = `${currentLength}/${maxLength}`;
    
    if (currentLength > maxLength * 0.9) {
        charCount.style.color = currentLength > maxLength ? 'var(--danger-color)' : 'var(--warning-color)';
    } else {
        charCount.style.color = 'var(--text-secondary)';
    }
}

// Funciones auxiliares
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function getCategoryLabel(category) {
    const labels = {
        'locales': 'Locales',
        'deportes': 'Deportes',
        'cultura': 'Cultura',
        'politica': 'Política',
        'economia': 'Economía',
        'tecnologia': 'Tecnología'
    };
    return labels[category] || category;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-AR', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Función para exportar noticias
async function exportNews() {
    try {
        await newsDB.exportNews();
        showMessage('Noticias exportadas exitosamente');
    } catch (error) {
        console.error('Error al exportar:', error);
        showMessage('Error al exportar noticias', 'error');
    }
}

// Función para importar noticias
function importNews() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = async function(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = async function(e) {
            try {
                const result = await newsDB.importNews(e.target.result);
                if (result.success) {
                    showMessage(`${result.imported} noticias importadas exitosamente`);
                    await loadNews();
                } else {
                    showMessage(`Error al importar: ${result.error}`, 'error');
                }
            } catch (error) {
                console.error('Error al importar:', error);
                showMessage('Error al importar noticias', 'error');
            }
        };
        reader.readAsText(file);
    };
    
    input.click();
} 