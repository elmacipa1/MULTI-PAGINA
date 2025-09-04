/* 🌐 SERVICIO DE API PARA NOTICIAS AUTOMÁTICAS */

class NewsAPIService {
    constructor() {
        // APIs disponibles para noticias
        this.apis = {
            newsapi: {
                name: 'NewsAPI',
                baseUrl: 'https://newsapi.org/v2',
                apiKey: 'YOUR_NEWSAPI_KEY', // Reemplazar con tu API key
                endpoints: {
                    topHeadlines: '/top-headlines',
                    everything: '/everything',
                    sources: '/sources'
                }
            },
            gnews: {
                name: 'GNews',
                baseUrl: 'https://gnews.io/api/v4',
                apiKey: 'YOUR_GNEWS_KEY', // Reemplazar con tu API key
                endpoints: {
                    topHeadlines: '/top-headlines',
                    search: '/search',
                    topics: '/topics'
                }
            },
            mediastack: {
                name: 'MediaStack',
                baseUrl: 'http://api.mediastack.com/v1',
                apiKey: 'YOUR_MEDIASTACK_KEY', // Reemplazar con tu API key
                endpoints: {
                    news: '/news'
                }
            }
        };
        
        // Configuración por defecto
        this.defaultConfig = {
            country: 'ar', // Argentina
            language: 'es', // Español
            category: 'general',
            pageSize: 20,
            updateInterval: 30 * 60 * 1000 // 30 minutos
        };
        
        this.isUpdating = false;
        this.lastUpdate = null;
    }

    // Inicializar el servicio
    async init() {
        console.log('🌐 Inicializando servicio de API de noticias...');
        
        // Cargar API keys guardadas
        this.loadSavedAPIKeys();
        
        // Verificar APIs disponibles
        await this.checkAPIAvailability();
        
        // Configurar actualización automática
        this.setupAutoUpdate();
        
        // Primera actualización si hay API keys válidas
        if (this.hasValidAPIKeys()) {
            await this.updateNewsFromAPI();
        } else {
            console.log('⚠️ No hay API keys válidas configuradas');
        }
    }

    // Cargar API keys guardadas
    loadSavedAPIKeys() {
        try {
            const savedKeys = localStorage.getItem('multimedios_api_keys');
            if (savedKeys) {
                const keys = JSON.parse(savedKeys);
                Object.keys(keys).forEach(key => {
                    if (keys[key] && keys[key].trim()) {
                        this.apis[key].apiKey = keys[key].trim();
                        console.log(`🔑 API key de ${this.apis[key].name} cargada`);
                    }
                });
            }
        } catch (error) {
            console.error('❌ Error cargando API keys guardadas:', error);
        }
    }

    // Verificar si hay API keys válidas
    hasValidAPIKeys() {
        return Object.values(this.apis).some(api => 
            api.apiKey !== 'YOUR_NEWSAPI_KEY' && 
            api.apiKey !== 'YOUR_GNEWS_KEY' && 
            api.apiKey !== 'YOUR_MEDIASTACK_KEY'
        );
    }

    // Verificar disponibilidad de APIs
    async checkAPIAvailability() {
        console.log('🔍 Verificando disponibilidad de APIs...');
        
        for (const [key, api] of Object.entries(this.apis)) {
            try {
                const isAvailable = await this.testAPI(api);
                if (isAvailable) {
                    console.log(`✅ ${api.name} disponible`);
                } else {
                    console.log(`❌ ${api.name} no disponible`);
                }
            } catch (error) {
                console.log(`❌ Error verificando ${api.name}:`, error.message);
            }
        }
    }

    // Probar API
    async testAPI(api) {
        try {
            const testUrl = this.buildAPIUrl(api, 'test');
            const response = await fetch(testUrl, { 
                method: 'GET',
                headers: this.getHeaders(api)
            });
            
            return response.ok;
        } catch (error) {
            return false;
        }
    }

    // Configurar actualización automática
    setupAutoUpdate() {
        setInterval(async () => {
            if (!this.isUpdating) {
                await this.updateNewsFromAPI();
            }
        }, this.defaultConfig.updateInterval);
        
        console.log(`🔄 Actualización automática configurada cada ${this.defaultConfig.updateInterval / 60000} minutos`);
    }

    // Actualizar noticias desde API
    async updateNewsFromAPI() {
        if (this.isUpdating) {
            console.log('⏳ Actualización ya en progreso...');
            return;
        }

        this.isUpdating = true;
        console.log('🔄 Iniciando actualización de noticias desde API...');

        try {
            // Intentar con diferentes APIs en orden de prioridad
            const apisToTry = ['newsapi', 'gnews', 'mediastack'];
            
            for (const apiKey of apisToTry) {
                const api = this.apis[apiKey];
                if (await this.testAPI(api)) {
                    console.log(`📡 Usando ${api.name} para actualizar noticias...`);
                    
                    const news = await this.fetchNewsFromAPI(api);
                    if (news && news.length > 0) {
                        await this.processAndSaveNews(news, api.name);
                        this.lastUpdate = new Date();
                        console.log(`✅ ${news.length} noticias actualizadas desde ${api.name}`);
                        break;
                    }
                }
            }
            
        } catch (error) {
            console.error('❌ Error actualizando noticias desde API:', error);
        } finally {
            this.isUpdating = false;
        }
    }

    // Obtener noticias desde API específica
    async fetchNewsFromAPI(api) {
        try {
            const url = this.buildAPIUrl(api, 'news');
            const response = await fetch(url, {
                method: 'GET',
                headers: this.getHeaders(api)
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            return this.parseAPIResponse(data, api.name);

        } catch (error) {
            console.error(`❌ Error obteniendo noticias de ${api.name}:`, error);
            return null;
        }
    }

    // Construir URL de API
    buildAPIUrl(api, type) {
        let url = api.baseUrl;
        
        switch (api.name) {
            case 'NewsAPI':
                if (type === 'news') {
                    url += api.endpoints.topHeadlines;
                    url += `?country=${this.defaultConfig.country}`;
                    url += `&category=${this.defaultConfig.category}`;
                    url += `&pageSize=${this.defaultConfig.pageSize}`;
                    url += `&apiKey=${api.apiKey}`;
                }
                break;
                
            case 'GNews':
                if (type === 'news') {
                    url += api.endpoints.topHeadlines;
                    url += `?country=${this.defaultConfig.country}`;
                    url += `&lang=${this.defaultConfig.language}`;
                    url += `&max=${this.defaultConfig.pageSize}`;
                    url += `&apikey=${api.apiKey}`;
                }
                break;
                
            case 'MediaStack':
                if (type === 'news') {
                    url += api.endpoints.news;
                    url += `?access_key=${api.apiKey}`;
                    url += `&countries=${this.defaultConfig.country}`;
                    url += `&languages=${this.defaultConfig.language}`;
                    url += `&limit=${this.defaultConfig.pageSize}`;
                }
                break;
        }
        
        return url;
    }

    // Obtener headers para la API
    getHeaders(api) {
        const headers = {
            'Content-Type': 'application/json'
        };
        
        // Agregar headers específicos según la API
        if (api.name === 'NewsAPI') {
            headers['X-API-Key'] = api.apiKey;
        }
        
        return headers;
    }

    // Parsear respuesta de la API
    parseAPIResponse(data, apiName) {
        try {
            let articles = [];
            
            switch (apiName) {
                case 'NewsAPI':
                    articles = data.articles || [];
                    return articles.map(article => ({
                        title: article.title,
                        summary: article.description || article.content?.substring(0, 200) || '',
                        content: article.content || article.description || '',
                        imageUrl: article.urlToImage || '',
                        source: article.source?.name || 'NewsAPI',
                        url: article.url || '',
                        publishedAt: article.publishedAt,
                        category: this.mapCategory(article.category || 'general'),
                        featured: false,
                        fromAPI: true,
                        apiSource: 'NewsAPI'
                    }));
                    
                case 'GNews':
                    articles = data.articles || [];
                    return articles.map(article => ({
                        title: article.title,
                        summary: article.description || '',
                        content: article.content || article.description || '',
                        imageUrl: article.image || '',
                        source: article.source?.name || 'GNews',
                        url: article.url || '',
                        publishedAt: article.publishedAt,
                        category: this.mapCategory(article.topic || 'general'),
                        featured: false,
                        fromAPI: true,
                        apiSource: 'GNews'
                    }));
                    
                case 'MediaStack':
                    articles = data.data || [];
                    return articles.map(article => ({
                        title: article.title,
                        summary: article.description || '',
                        content: article.description || '',
                        imageUrl: article.image || '',
                        source: article.source || 'MediaStack',
                        url: article.url || '',
                        publishedAt: article.published_at,
                        category: this.mapCategory(article.category || 'general'),
                        featured: false,
                        fromAPI: true,
                        apiSource: 'MediaStack'
                    }));
                    
                default:
                    return [];
            }
        } catch (error) {
            console.error('❌ Error parseando respuesta de API:', error);
            return [];
        }
    }

    // Mapear categorías de API a categorías del sistema
    mapCategory(apiCategory) {
        const categoryMap = {
            'business': 'economia',
            'entertainment': 'cultura',
            'general': 'locales',
            'health': 'locales',
            'science': 'tecnologia',
            'sports': 'deportes',
            'technology': 'tecnologia',
            'politics': 'politica',
            'economy': 'economia',
            'culture': 'cultura',
            'local': 'locales'
        };
        
        return categoryMap[apiCategory.toLowerCase()] || 'locales';
    }

    // Procesar y guardar noticias
    async processAndSaveNews(newsArray, apiName) {
        try {
            let saved = 0;
            let skipped = 0;
            
            for (const news of newsArray) {
                // Verificar si la noticia ya existe (por título)
                const existingNews = await this.checkDuplicateNews(news.title);
                
                if (!existingNews) {
                    // Agregar noticia nueva
                    await newsDB.addNews(news);
                    saved++;
                } else {
                    skipped++;
                }
            }
            
            console.log(`💾 ${saved} noticias nuevas guardadas, ${skipped} duplicadas omitidas`);
            
            // Mostrar notificación en el panel
            this.showUpdateNotification(saved, skipped, apiName);
            
        } catch (error) {
            console.error('❌ Error procesando noticias:', error);
        }
    }

    // Verificar noticia duplicada
    async checkDuplicateNews(title) {
        try {
            const allNews = await newsDB.getAllNews();
            return allNews.find(news => 
                news.title.toLowerCase().trim() === title.toLowerCase().trim()
            );
        } catch (error) {
            console.error('❌ Error verificando duplicados:', error);
            return null;
        }
    }

    // Mostrar notificación de actualización
    showUpdateNotification(saved, skipped, apiName) {
        const notification = document.createElement('div');
        notification.className = 'success-message';
        notification.innerHTML = `
            <i class="fas fa-sync-alt"></i>
            <strong>Actualización automática completada</strong><br>
            ${saved} noticias nuevas desde ${apiName}<br>
            ${skipped} duplicadas omitidas
        `;
        
        // Insertar al inicio del panel
        const adminMain = document.querySelector('.admin-main');
        if (adminMain) {
            adminMain.insertBefore(notification, adminMain.firstChild);
            
            // Remover después de 10 segundos
            setTimeout(() => {
                notification.remove();
            }, 10000);
        }
    }

    // Obtener estadísticas de actualización
    getUpdateStats() {
        return {
            lastUpdate: this.lastUpdate,
            isUpdating: this.isUpdating,
            updateInterval: this.defaultConfig.updateInterval,
            nextUpdate: this.lastUpdate ? 
                new Date(this.lastUpdate.getTime() + this.defaultConfig.updateInterval) : 
                null
        };
    }

    // Configurar parámetros de actualización
    configureUpdate(config) {
        this.defaultConfig = { ...this.defaultConfig, ...config };
        
        // Reiniciar intervalo de actualización
        this.setupAutoUpdate();
        
        console.log('⚙️ Configuración de actualización actualizada:', this.defaultConfig);
    }

    // Actualización manual
    async manualUpdate() {
        console.log('🔄 Iniciando actualización manual...');
        await this.updateNewsFromAPI();
    }

    // Obtener estado del servicio
    getServiceStatus() {
        return {
            isUpdating: this.isUpdating,
            lastUpdate: this.lastUpdate,
            nextUpdate: this.getUpdateStats().nextUpdate,
            apis: Object.keys(this.apis).map(key => ({
                name: this.apis[key].name,
                available: this.apis[key].apiKey !== 'YOUR_NEWSAPI_KEY' && 
                          this.apis[key].apiKey !== 'YOUR_GNEWS_KEY' && 
                          this.apis[key].apiKey !== 'YOUR_MEDIASTACK_KEY'
            })),
            isActive: this.lastUpdate !== null || this.isUpdating
        };
    }
}

// Crear instancia global del servicio
const newsAPIService = new NewsAPIService();

// Función para configurar API keys
function configureAPIKeys() {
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
    }
    
    return config;
}

// Función para mostrar estado del servicio
function showServiceStatus() {
    const status = newsAPIService.getServiceStatus();
    console.log('📊 Estado del servicio de API:', status);
    
    // Mostrar en el panel
    const statusDiv = document.createElement('div');
    statusDiv.className = 'service-status';
    statusDiv.innerHTML = `
        <h3><i class="fas fa-info-circle"></i> Estado del Servicio de API</h3>
        <p><strong>Estado:</strong> ${status.isUpdating ? '🔄 Actualizando...' : '✅ Inactivo'}</p>
        <p><strong>Última actualización:</strong> ${status.lastUpdate ? status.lastUpdate.toLocaleString() : 'Nunca'}</p>
        <p><strong>Próxima actualización:</strong> ${status.nextUpdate ? status.nextUpdate.toLocaleString() : 'No programada'}</p>
        <p><strong>APIs disponibles:</strong> ${status.apis.filter(api => api.available).length}/${status.apis.length}</p>
    `;
    
    // Insertar en el panel
    const adminMain = document.querySelector('.admin-main');
    if (adminMain) {
        adminMain.insertBefore(statusDiv, adminMain.firstChild);
    }
} 