/* 🗄️ SISTEMA DE BASE DE DATOS INDEXEDDB */

class NewsDatabase {
    constructor() {
        this.dbName = 'MultimediosNewsDB';
        this.dbVersion = 1;
        this.storeName = 'news';
        this.db = null;
        this.init();
    }

    // Inicializar la base de datos
    async init() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(this.dbName, this.dbVersion);

            request.onerror = () => {
                console.error('Error al abrir la base de datos:', request.error);
                reject(request.error);
            };

            request.onsuccess = () => {
                this.db = request.result;
                console.log('Base de datos abierta exitosamente');
                resolve(this.db);
            };

            request.onupgradeneeded = (event) => {
                const db = event.target.result;
                
                // Crear el almacén de noticias si no existe
                if (!db.objectStoreNames.contains(this.storeName)) {
                    const store = db.createObjectStore(this.storeName, { 
                        keyPath: 'id', 
                        autoIncrement: true 
                    });
                    
                    // Crear índices para búsquedas eficientes
                    store.createIndex('category', 'category', { unique: false });
                    store.createIndex('featured', 'featured', { unique: false });
                    store.createIndex('publishDate', 'publishDate', { unique: false });
                    store.createIndex('title', 'title', { unique: false });
                    
                    console.log('Almacén de noticias creado');
                }
            };
        });
    }

    // Agregar una nueva noticia
    async addNews(newsData) {
        if (!this.db) {
            await this.init();
        }

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readwrite');
            const store = transaction.objectStore(this.storeName);

            // Agregar timestamp de creación
            const news = {
                ...newsData,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
                id: Date.now() // ID único basado en timestamp
            };

            const request = store.add(news);

            request.onsuccess = () => {
                console.log('Noticia agregada exitosamente');
                resolve(request.result);
            };

            request.onerror = () => {
                console.error('Error al agregar noticia:', request.error);
                reject(request.error);
            };
        });
    }

    // Obtener todas las noticias
    async getAllNews() {
        if (!this.db) {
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
                console.error('Error al obtener noticias:', request.error);
                reject(request.error);
            };
        });
    }

    // Obtener noticias destacadas
    async getFeaturedNews() {
        if (!this.db) {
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
                console.error('Error al obtener noticias destacadas:', request.error);
                reject(request.error);
            };
        });
    }

    // Obtener noticias por categoría
    async getNewsByCategory(category) {
        if (!this.db) {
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
                console.error('Error al obtener noticias por categoría:', request.error);
                reject(request.error);
            };
        });
    }

    // Buscar noticias por texto
    async searchNews(searchTerm) {
        if (!this.db) {
            await this.init();
        }

        const allNews = await this.getAllNews();
        const term = searchTerm.toLowerCase();
        
        return allNews.filter(news => 
            news.title.toLowerCase().includes(term) ||
            news.summary.toLowerCase().includes(term) ||
            news.content.toLowerCase().includes(term)
        );
    }

    // Actualizar una noticia
    async updateNews(id, newsData) {
        if (!this.db) {
            await this.init();
        }

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readwrite');
            const store = transaction.objectStore(this.storeName);
            
            // Obtener la noticia existente
            const getRequest = store.get(id);
            
            getRequest.onsuccess = () => {
                const existingNews = getRequest.result;
                if (!existingNews) {
                    reject(new Error('Noticia no encontrada'));
                    return;
                }

                // Actualizar con nuevos datos
                const updatedNews = {
                    ...existingNews,
                    ...newsData,
                    updatedAt: new Date().toISOString()
                };

                const updateRequest = store.put(updatedNews);
                
                updateRequest.onsuccess = () => {
                    console.log('Noticia actualizada exitosamente');
                    resolve(updateRequest.result);
                };

                updateRequest.onerror = () => {
                    console.error('Error al actualizar noticia:', updateRequest.error);
                    reject(updateRequest.error);
                };
            };

            getRequest.onerror = () => {
                console.error('Error al obtener noticia para actualizar:', getRequest.error);
                reject(getRequest.error);
            };
        });
    }

    // Eliminar una noticia
    async deleteNews(id) {
        if (!this.db) {
            await this.init();
        }

        return new Promise((resolve, reject) => {
            const transaction = this.db.transaction([this.storeName], 'readwrite');
            const store = transaction.objectStore(this.storeName);
            const request = store.delete(id);

            request.onsuccess = () => {
                console.log('Noticia eliminada exitosamente');
                resolve();
            };

            request.onerror = () => {
                console.error('Error al eliminar noticia:', request.error);
                reject(request.error);
            };
        });
    }

    // Obtener estadísticas de la base de datos
    async getStats() {
        if (!this.db) {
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
            lastUpdated: allNews.length > 0 ? allNews[0].updatedAt : null
        };
    }

    // Exportar todas las noticias (para backup)
    async exportNews() {
        const allNews = await this.getAllNews();
        const dataStr = JSON.stringify(allNews, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `multimedios-news-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
    }

    // Importar noticias (para restaurar backup)
    async importNews(jsonData) {
        try {
            const newsArray = JSON.parse(jsonData);
            let imported = 0;
            
            for (const news of newsArray) {
                await this.addNews(news);
                imported++;
            }
            
            return { success: true, imported };
        } catch (error) {
            console.error('Error al importar noticias:', error);
            return { success: false, error: error.message };
        }
    }
}

// Crear instancia global de la base de datos
const newsDB = new NewsDatabase();

// Función para mostrar mensajes de estado
function showMessage(message, type = 'success') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `${type}-message`;
    messageDiv.textContent = message;
    
    // Insertar al inicio del formulario
    const form = document.getElementById('newsForm');
    form.parentNode.insertBefore(messageDiv, form);
    
    // Remover después de 5 segundos
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
} 