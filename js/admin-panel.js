/* 🎛️ PANEL DE ADMINISTRACIÓN - JAVASCRIPT */

class AdminPanel {
    constructor() {
        this.currentSection = 'dashboard';
        this.init();
    }

    init() {
        console.log('🎛️ Inicializando panel de administración...');
        this.setupEventListeners();
        this.loadDashboard();
        this.loadNewsTable();
    }

    setupEventListeners() {
        // Navegación del sidebar
        document.querySelectorAll('.sidebar-nav li').forEach(item => {
            item.addEventListener('click', (e) => {
                const section = e.currentTarget.dataset.section;
                if (section) {
                    this.showSection(section);
                }
            });
        });

        // Formulario de agregar noticia
        const addNewsForm = document.getElementById('add-news-form');
        if (addNewsForm) {
            addNewsForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleAddNews();
            });
        }
    }

    showSection(sectionName) {
        // Actualizar navegación
        document.querySelectorAll('.sidebar-nav li').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');

        // Mostrar sección
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionName).classList.add('active');

        // Actualizar título
        const titles = {
            'dashboard': 'Dashboard',
            'news': 'Gestión de Noticias',
            'add-news': 'Agregar Noticia',
            'categories': 'Categorías'
        };
        document.getElementById('page-title').textContent = titles[sectionName];

        this.currentSection = sectionName;

        // Cargar contenido específico
        if (sectionName === 'news') {
            this.loadNewsTable();
        }
    }

    loadDashboard() {
        console.log('📊 Cargando dashboard...');
        
        // Cargar estadísticas
        const stats = window.newsDB.getStats();
        document.getElementById('total-news').textContent = stats.total;
        document.getElementById('featured-news').textContent = stats.featured;
        document.getElementById('published-news').textContent = stats.published;

        // Cargar noticias recientes
        this.loadRecentNews();
    }

    loadRecentNews() {
        const allNews = window.newsDB.getAllNews();
        const recentNews = allNews
            .sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate))
            .slice(0, 5);

        const recentNewsList = document.getElementById('recent-news-list');
        if (!recentNewsList) return;

        recentNewsList.innerHTML = recentNews.map(news => `
            <div class="news-item-recent">
                <img src="${news.imageUrl}" alt="${news.title}" style="width: 60px; height: 40px; object-fit: cover; border-radius: 4px;">
                <div class="news-info">
                    <h4>${news.title}</h4>
                    <p>${news.category} • ${new Date(news.publishDate).toLocaleDateString()}</p>
                </div>
            </div>
        `).join('');
    }

    loadNewsTable() {
        console.log('📰 Cargando tabla de noticias...');
        
        const allNews = window.newsDB.getAllNews();
        const tableBody = document.getElementById('news-table-body');
        if (!tableBody) return;

        tableBody.innerHTML = allNews.map(news => `
            <tr>
                <td><img src="${news.imageUrl}" alt="${news.title}"></td>
                <td><strong>${news.title}</strong><br><small>${news.summary.substring(0, 100)}...</small></td>
                <td><span class="category-badge ${news.category}">${this.getCategoryLabel(news.category)}</span></td>
                <td><span class="status-badge status-${news.status}">${news.status === 'published' ? 'Publicada' : 'Borrador'}</span></td>
                <td>${news.featured ? '<span class="featured-badge">Destacada</span>' : '-'}</td>
                <td>${new Date(news.publishDate).toLocaleDateString()}</td>
                <td>
                    <div class="actions">
                        <button class="btn btn-sm btn-danger" onclick="adminPanel.deleteNews(${news.id})" title="Eliminar">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    handleAddNews() {
        console.log('➕ Agregando nueva noticia...');
        
        const form = document.getElementById('add-news-form');
        const formData = new FormData(form);
        
        const newsData = {
            title: formData.get('title'),
            summary: formData.get('summary'),
            content: formData.get('content'),
            imageUrl: formData.get('imageUrl'),
            category: formData.get('category'),
            author: formData.get('author'),
            featured: formData.get('featured') === 'on',
            status: formData.get('published') === 'on' ? 'published' : 'draft'
        };

        if (!newsData.title || !newsData.summary || !newsData.content || !newsData.imageUrl || !newsData.category || !newsData.author) {
            alert('Por favor, completa todos los campos obligatorios.');
            return;
        }

        try {
            const newNews = window.newsDB.addNews(newsData);
            console.log('✅ Noticia agregada:', newNews);
            
            form.reset();
            this.showNotification('Noticia agregada exitosamente', 'success');
            this.loadNewsTable();
            this.loadDashboard();
            
        } catch (error) {
            console.error('❌ Error al agregar noticia:', error);
            this.showNotification('Error al agregar noticia', 'error');
        }
    }

    deleteNews(id) {
        if (!confirm('¿Estás seguro de que quieres eliminar esta noticia?')) {
            return;
        }

        try {
            window.newsDB.deleteNews(id);
            this.showNotification('Noticia eliminada exitosamente', 'success');
            this.loadNewsTable();
            this.loadDashboard();
        } catch (error) {
            this.showNotification('Error al eliminar noticia', 'error');
        }
    }

    editNews(id) {
        console.log('✏️ Editando noticia:', id);
        
        const news = window.newsDB.getNewsById(id);
        if (!news) {
            alert('Noticia no encontrada');
            return;
        }

        this.editingNewsId = id;
        this.showEditModal(news);
    }

    showEditModal(news) {
        const modal = document.createElement('div');
        modal.id = 'edit-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.5);
            z-index: 2000;
            display: flex;
            align-items: center;
            justify-content: center;
        `;

        modal.innerHTML = `
            <div style="
                background: white;
                padding: 30px;
                border-radius: 8px;
                width: 90%;
                max-width: 800px;
                max-height: 90vh;
                overflow-y: auto;
                position: relative;
            ">
                <div style="
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                    border-bottom: 1px solid #eee;
                    padding-bottom: 15px;
                ">
                    <h3 style="margin: 0; color: #23282d;">Editar Noticia</h3>
                    <button onclick="adminPanel.closeEditModal()" style="
                        background: none;
                        border: none;
                        font-size: 24px;
                        cursor: pointer;
                        color: #666;
                    ">&times;</button>
                </div>
                
                <form id="edit-news-form">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
                        <div>
                            <label style="display: block; margin-bottom: 8px; font-weight: 500; color: #23282d;">Título *</label>
                            <input type="text" name="title" value="${news.title}" required style="
                                width: 100%;
                                padding: 10px 12px;
                                border: 1px solid #ddd;
                                border-radius: 4px;
                                font-size: 14px;
                            ">
                        </div>
                        
                        <div>
                            <label style="display: block; margin-bottom: 8px; font-weight: 500; color: #23282d;">Categoría *</label>
                            <select name="category" required style="
                                width: 100%;
                                padding: 10px 12px;
                                border: 1px solid #ddd;
                                border-radius: 4px;
                                font-size: 14px;
                            ">
                                <option value="nacional" ${news.category === 'nacional' ? 'selected' : ''}>Nacional</option>
                                <option value="internacional" ${news.category === 'internacional' ? 'selected' : ''}>Internacional</option>
                                <option value="deportes" ${news.category === 'deportes' ? 'selected' : ''}>Deportes</option>
                                <option value="tecnologia" ${news.category === 'tecnologia' ? 'selected' : ''}>Tecnología</option>
                                <option value="salud" ${news.category === 'salud' ? 'selected' : ''}>Salud</option>
                                <option value="economia" ${news.category === 'economia' ? 'selected' : ''}>Economía</option>
                                <option value="cultura" ${news.category === 'cultura' ? 'selected' : ''}>Cultura</option>
                                <option value="educacion" ${news.category === 'educacion' ? 'selected' : ''}>Educación</option>
                                <option value="ciencia" ${news.category === 'ciencia' ? 'selected' : ''}>Ciencia</option>
                            </select>
                        </div>
                    </div>

                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 8px; font-weight: 500; color: #23282d;">Resumen *</label>
                        <textarea name="summary" rows="3" required style="
                            width: 100%;
                            padding: 10px 12px;
                            border: 1px solid #ddd;
                            border-radius: 4px;
                            font-size: 14px;
                            resize: vertical;
                        ">${news.summary}</textarea>
                    </div>

                    <div style="margin-bottom: 20px;">
                        <label style="display: block; margin-bottom: 8px; font-weight: 500; color: #23282d;">Contenido Completo *</label>
                        <textarea name="content" rows="8" required style="
                            width: 100%;
                            padding: 10px 12px;
                            border: 1px solid #ddd;
                            border-radius: 4px;
                            font-size: 14px;
                            resize: vertical;
                        ">${news.content}</textarea>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
                        <div>
                            <label style="display: block; margin-bottom: 8px; font-weight: 500; color: #23282d;">URL de Imagen *</label>
                            <input type="url" name="imageUrl" value="${news.imageUrl}" required style="
                                width: 100%;
                                padding: 10px 12px;
                                border: 1px solid #ddd;
                                border-radius: 4px;
                                font-size: 14px;
                            ">
                        </div>
                        
                        <div>
                            <label style="display: block; margin-bottom: 8px; font-weight: 500; color: #23282d;">Autor *</label>
                            <input type="text" name="author" value="${news.author}" required style="
                                width: 100%;
                                padding: 10px 12px;
                                border: 1px solid #ddd;
                                border-radius: 4px;
                                font-size: 14px;
                            ">
                        </div>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 30px;">
                        <div style="display: flex; align-items: center;">
                            <label style="display: flex; align-items: center; cursor: pointer; font-weight: normal;">
                                <input type="checkbox" name="featured" ${news.featured ? 'checked' : ''} style="margin-right: 8px;">
                                Noticia Destacada
                            </label>
                        </div>
                        
                        <div style="display: flex; align-items: center;">
                            <label style="display: flex; align-items: center; cursor: pointer; font-weight: normal;">
                                <input type="checkbox" name="published" ${news.status === 'published' ? 'checked' : ''} style="margin-right: 8px;">
                                Publicada
                            </label>
                        </div>
                    </div>

                    <div style="display: flex; gap: 15px; padding-top: 20px; border-top: 1px solid #eee;">
                        <button type="submit" style="
                            background: #0073aa;
                            color: white;
                            padding: 10px 20px;
                            border: none;
                            border-radius: 4px;
                            cursor: pointer;
                            font-size: 14px;
                            font-weight: 500;
                            display: flex;
                            align-items: center;
                            gap: 8px;
                        ">
                            <i class="fas fa-save"></i>
                            Guardar Cambios
                        </button>
                        <button type="button" onclick="adminPanel.closeEditModal()" style="
                            background: #f1f1f1;
                            color: #333;
                            padding: 10px 20px;
                            border: 1px solid #ddd;
                            border-radius: 4px;
                            cursor: pointer;
                            font-size: 14px;
                            font-weight: 500;
                            display: flex;
                            align-items: center;
                            gap: 8px;
                        ">
                            <i class="fas fa-times"></i>
                            Cancelar
                        </button>
                    </div>
                </form>
            </div>
        `;

        document.body.appendChild(modal);

        // Agregar event listener al formulario
        const form = document.getElementById('edit-news-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleEditNews();
        });

        // Cerrar modal al hacer clic fuera
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                this.closeEditModal();
            }
        });
    }

    handleEditNews() {
        console.log('💾 Guardando cambios de noticia...');
        
        const form = document.getElementById('edit-news-form');
        const formData = new FormData(form);
        
        const newsData = {
            title: formData.get('title'),
            summary: formData.get('summary'),
            content: formData.get('content'),
            imageUrl: formData.get('imageUrl'),
            category: formData.get('category'),
            author: formData.get('author'),
            featured: formData.get('featured') === 'on',
            status: formData.get('published') === 'on' ? 'published' : 'draft'
        };

        // Validar datos
        if (!newsData.title || !newsData.summary || !newsData.content || !newsData.imageUrl || !newsData.category || !newsData.author) {
            alert('Por favor, completa todos los campos obligatorios.');
            return;
        }

        try {
            const updatedNews = window.newsDB.updateNews(this.editingNewsId, newsData);
            console.log('✅ Noticia actualizada:', updatedNews);
            
            // Cerrar modal
            this.closeEditModal();
            
            // Mostrar mensaje de éxito
            this.showNotification('Noticia actualizada exitosamente', 'success');
            
            // Recargar tablas
            this.loadNewsTable();
            this.loadDashboard();
            
        } catch (error) {
            console.error('❌ Error al actualizar noticia:', error);
            this.showNotification('Error al actualizar noticia', 'error');
        }
    }

    closeEditModal() {
        const modal = document.getElementById('edit-modal');
        if (modal) {
            modal.remove();
        }
        this.editingNewsId = null;
    }

    getCategoryLabel(category) {
        const labels = {
            'nacional': 'Nacional',
            'internacional': 'Internacional',
            'deportes': 'Deportes',
            'tecnologia': 'Tecnología',
            'salud': 'Salud',
            'economia': 'Economía',
            'cultura': 'Cultura',
            'educacion': 'Educación',
            'ciencia': 'Ciencia'
        };
        return labels[category] || category;
    }

    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
        `;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#46b450' : '#dc3232'};
            color: white;
            padding: 15px 20px;
            border-radius: 4px;
            z-index: 3000;
            display: flex;
            align-items: center;
            gap: 10px;
        `;
        
        document.body.appendChild(notification);
        setTimeout(() => notification.remove(), 3000);
    }
}

function resetForm() {
    document.getElementById('add-news-form').reset();
}

function showSection(sectionName) {
    if (window.adminPanel) {
        window.adminPanel.showSection(sectionName);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    window.adminPanel = new AdminPanel();
    console.log('✅ Panel de administración inicializado');
});