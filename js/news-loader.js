/* 🔗 CONEXIÓN ENTRE PANEL DE ADMINISTRACIÓN Y PÁGINA PRINCIPAL */

// Clase para cargar noticias desde la base de datos del panel admin
class NewsLoader {
    constructor() {
        this.dbName = 'MultimediosNewsDB';
        this.dbVersion = 1;
        this.storeName = 'news';
        this.db = null;
        this.isInitialized = false;
    }

    // Inicializar conexión con la base de datos
    async init() {
        if (this.isInitialized) return this.db;

        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.dbVersion);

            request.onerror = () => {
                console.error('❌ Error conectando con la base de datos del panel admin');
                reject(new Error('No se pudo conectar con la base de datos'));
            };

            request.onsuccess = () => {
                this.db = request.result;
                this.isInitialized = true;
                console.log('✅ Conectado con la base de datos del panel admin');
                resolve(this.db);
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                
                // Crear almacén si no existe
                if (!db.objectStoreNames.contains(this.storeName)) {
                    const store = db.createObjectStore(this.storeName, { 
                        keyPath: 'id', 
                        autoIncrement: true 
                    });
                    
                    // Crear índices
                    store.createIndex('category', 'category', { unique: false });
                    store.createIndex('featured', 'featured', { unique: false });
                    store.createIndex('publishDate', 'publishDate', { unique: false });
                    
                    console.log('🗄️ Almacén de noticias creado en la página principal');
                }
            };
        });
    }

    // Obtener todas las noticias
    async getAllNews() {
        if (!this.isInitialized) {
            await this.init();
        }

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readonly');
            const store = transaction.objectStore(this.storeName);
            const request = store.getAll();

            request.onsuccess = () => {
                // Ordenar por fecha de publicación (más recientes primero)
                const news = request.result.sort((a, b) => {
                    const dateA = new Date(a.publishDate || a.createdAt);
                    const dateB = new Date(b.publishDate || b.createdAt);
                    return dateB - dateA;
                });
                resolve(news);
            };

            request.onerror = () => {
                console.error('❌ Error obteniendo noticias:', request.error);
                reject(request.error);
            };
        });
    }

    // Obtener noticias destacadas
    async getFeaturedNews() {
        if (!this.isInitialized) {
            await this.init();
        }

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readonly');
            const store = transaction.objectStore(this.storeName);
            const index = store.index('featured');
            const request = index.getAll(true);

            request.onsuccess = () => {
                const news = request.result.sort((a, b) => {
                    const dateA = new Date(a.publishDate || a.createdAt);
                    const dateB = new Date(b.publishDate || b.createdAt);
                    return dateB - dateA;
                });
                resolve(news);
            };

            request.onerror = () => {
                console.error('❌ Error obteniendo noticias destacadas:', request.error);
                reject(request.error);
            };
        });
    }

    // Obtener noticias por categoría
    async getNewsByCategory(category) {
        if (!this.isInitialized) {
            await this.init();
        }

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readonly');
            const store = transaction.objectStore(this.storeName);
            const index = store.index('category');
            const request = index.getAll(category);

            request.onsuccess = () => {
                const news = request.result.sort((a, b) => {
                    const dateA = new Date(a.publishDate || a.createdAt);
                    const dateB = new Date(b.publishDate || b.createdAt);
                    return dateB - dateA;
                });
                resolve(news);
            };

            request.onerror = () => {
                console.error('❌ Error obteniendo noticias por categoría:', request.error);
                reject(request.error);
            };
        });
    }

    // Buscar noticias por texto
    async searchNews(searchTerm) {
        if (!this.isInitialized) {
            await this.init();
        }

        const allNews = await this.getAllNews();
        const term = searchTerm.toLowerCase();
        
        return allNews.filter(news => 
            news.title.toLowerCase().includes(term) ||
            news.summary.toLowerCase().includes(term) ||
            news.content.toLowerCase().includes(term) ||
            news.category.toLowerCase().includes(term)
        );
    }

    // Obtener estadísticas
    async getStats() {
        if (!this.isInitialized) {
            await this.init();
        }

        const allNews = await this.getAllNews();
        const featuredNews = await this.getFeaturedNews();
        
        const categories = {};
        allNews.forEach(news => {
            categories[news.category] = (categories[news.category] || 0) + 1;
        });

        return {
            total: allNews.length,
            featured: featuredNews.length,
            categories: categories,
            lastUpdated: allNews.length > 0 ? allNews[0].updatedAt || allNews[0].createdAt : null
        };
    }

    // Verificar si hay noticias disponibles
    async hasNews() {
        try {
            const news = await this.getAllNews();
            return news.length > 0;
        } catch (error) {
            return false;
        }
    }

    // Obtener noticias más recientes
    async getRecentNews(limit = 6) {
        const allNews = await this.getAllNews();
        return allNews.slice(0, limit);
    }

    // Obtener noticias por fecha
    async getNewsByDate(date) {
        const allNews = await this.getAllNews();
        const targetDate = new Date(date);
        
        return allNews.filter(news => {
            const newsDate = new Date(news.publishDate || news.createdAt);
            return newsDate.toDateString() === targetDate.toDateString();
        });
    }
}

// Crear instancia global del cargador de noticias
const newsLoader = new NewsLoader();

// Función para verificar si el panel admin está disponible
async function checkAdminPanelAvailability() {
    try {
        await newsLoader.init();
        const hasNews = await newsLoader.hasNews();
        
        if (hasNews) {
            console.log('✅ Panel de administración disponible con noticias');
            return true;
        } else {
            console.log('⚠️ Panel de administración disponible pero sin noticias');
            return false;
        }
    } catch (error) {
        console.log('❌ Panel de administración no disponible');
        return false;
    }
}

// Función para sincronizar noticias entre panel admin y página principal
async function syncNewsWithAdmin() {
    try {
        const isAvailable = await checkAdminPanelAvailability();
        
        if (isAvailable) {
            // Cargar noticias desde el panel admin
            const allNews = await newsLoader.getAllNews();
            const featuredNews = await newsLoader.getFeaturedNews();
            
            console.log(`🔄 Sincronizado: ${allNews.length} noticias, ${featuredNews.length} destacadas`);
            
            // Actualizar variables globales
            if (typeof window.allNews !== 'undefined') {
                window.allNews = allNews;
            }
            if (typeof window.featuredNews !== 'undefined') {
                window.featuredNews = featuredNews;
            }
            
            return { success: true, news: allNews, featured: featuredNews };
        } else {
            return { success: false, reason: 'No hay noticias disponibles' };
        }
    } catch (error) {
        console.error('❌ Error sincronizando noticias:', error);
        return { success: false, error: error.message };
    }
}

// Función para recargar noticias en tiempo real
async function reloadNewsFromAdmin() {
    try {
        const result = await syncNewsWithAdmin();
        
        if (result.success) {
            // Renderizar noticias actualizadas
            if (typeof renderFeaturedNews === 'function') {
                renderFeaturedNews();
            }
            if (typeof renderGeneralNews === 'function') {
                renderGeneralNews();
            }
            
            console.log('✅ Noticias recargadas desde el panel admin');
            return true;
        } else {
            console.log('⚠️ No se pudieron recargar las noticias:', result.reason);
            return false;
        }
    } catch (error) {
        console.error('❌ Error recargando noticias:', error);
        return false;
    }
}

// Exportar funciones para uso global
window.newsLoader = newsLoader;
window.checkAdminPanelAvailability = checkAdminPanelAvailability;
window.syncNewsWithAdmin = syncNewsWithAdmin;
window.reloadNewsFromAdmin = reloadNewsFromAdmin; 