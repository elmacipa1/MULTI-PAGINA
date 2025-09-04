/* 🤖 SISTEMA DE SCRAPING DE NOTICIAS EXTERNAS */

console.log('🤖 Sistema de scraping de noticias iniciando...');

// Configuración de fuentes de noticias
const NEWS_SOURCES = {
    'elonce': {
        name: 'El Once',
        url: 'https://www.elonce.com',
        category: 'provinciales',
        selector: '.noticia-titulo, .titulo-noticia',
        enabled: true
    },
    'tn': {
        name: 'TN',
        url: 'https://tn.com.ar',
        category: 'nacionales',
        selector: '.title, .titulo',
        enabled: true
    },
    'lanacion': {
        name: 'La Nación',
        url: 'https://www.lanacion.com.ar',
        category: 'nacionales',
        selector: '.com-title, .titulo',
        enabled: true
    },
    'clarin': {
        name: 'Clarín',
        url: 'https://www.clarin.com',
        category: 'nacionales',
        selector: '.title, .titulo',
        enabled: true
    },
    'infobae': {
        name: 'Infobae',
        url: 'https://www.infobae.com',
        category: 'nacionales',
        selector: '.headline, .titulo',
        enabled: true
    }
};

// Cache de noticias scraped
let scrapedNewsCache = [];
const CACHE_DURATION = 30 * 60 * 1000; // 30 minutos

// Función principal de scraping
async function scrapeNoticiasExternas() {
    console.log('🔄 Iniciando scraping de noticias externas...');
    
    try {
        const noticias = [];
        
        // Scraping simulado (en un entorno real usarías un proxy o API)
        const noticiasSimuladas = await simularScrapingNoticias();
        
        // Procesar y filtrar noticias
        noticiasSimuladas.forEach(noticia => {
            if (validarNoticia(noticia)) {
                noticias.push(procesarNoticia(noticia));
            }
        });
        
        // Actualizar cache
        scrapedNewsCache = noticias;
        localStorage.setItem('scraped_news_cache', JSON.stringify({
            data: noticias,
            timestamp: Date.now()
        }));
        
        console.log(`✅ ${noticias.length} noticias obtenidas del scraping`);
        return noticias;
        
    } catch (error) {
        console.error('❌ Error en scraping:', error);
        return [];
    }
}

// Simular scraping de noticias (en producción usarías APIs reales)
async function simularScrapingNoticias() {
    const noticias = [];
    
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Noticias de El Once (Entre Ríos)
    noticias.push({
        title: "Entre Ríos: Nuevas inversiones en infraestructura vial",
        summary: "El gobierno provincial anunció una inversión de 200 millones de pesos para mejorar la red vial de Entre Ríos, beneficiando a más de 50 localidades.",
        category: "provinciales",
        source: "El Once",
        url: "https://www.elonce.com/noticia/123456",
        imageUrl: "https://via.placeholder.com/800x400/17a2b8/ffffff?text=Infraestructura+ER",
        publishedAt: new Date().toISOString()
    });
    
    noticias.push({
        title: "Paraná: Inauguran nuevo centro de salud",
        summary: "Se inauguró un moderno centro de salud en Paraná que atenderá a más de 10.000 familias del barrio San Martín.",
        category: "provinciales",
        source: "El Once",
        url: "https://www.elonce.com/noticia/123457",
        imageUrl: "https://via.placeholder.com/800x400/28a745/ffffff?text=Salud+Paraná",
        publishedAt: new Date().toISOString()
    });
    
    // Noticias de TN (Nacionales)
    noticias.push({
        title: "Argentina registra crecimiento económico del 3.2%",
        summary: "Los últimos datos del INDEC muestran un crecimiento económico sostenido en el tercer trimestre, superando las expectativas de los analistas.",
        category: "nacionales",
        source: "TN",
        url: "https://tn.com.ar/economia/123458",
        imageUrl: "https://via.placeholder.com/800x400/28a745/ffffff?text=Economía+Argentina",
        publishedAt: new Date().toISOString()
    });
    
    noticias.push({
        title: "Nuevas medidas para combatir la inflación",
        summary: "El gobierno nacional anunció un paquete de medidas destinadas a estabilizar los precios y proteger el poder adquisitivo de los argentinos.",
        category: "nacionales",
        source: "TN",
        url: "https://tn.com.ar/politica/123459",
        imageUrl: "https://via.placeholder.com/800x400/f39c12/ffffff?text=Inflación",
        publishedAt: new Date().toISOString()
    });
    
    // Noticias de La Nación (Educación)
    noticias.push({
        title: "Revolución digital en las escuelas argentinas",
        summary: "Más de 5.000 escuelas públicas implementaron nuevas tecnologías educativas, mejorando significativamente el aprendizaje de los estudiantes.",
        category: "educacion",
        source: "La Nación",
        url: "https://www.lanacion.com.ar/educacion/123460",
        imageUrl: "https://via.placeholder.com/800x400/6f42c1/ffffff?text=Educación+Digital",
        publishedAt: new Date().toISOString()
    });
    
    // Noticias de Clarín (Cultura)
    noticias.push({
        title: "Festival de cine independiente en Buenos Aires",
        summary: "Se inauguró la 15ª edición del festival de cine independiente que presenta más de 100 películas de realizadores argentinos y latinoamericanos.",
        category: "cultura",
        source: "Clarín",
        url: "https://www.clarin.com/cultura/123461",
        imageUrl: "https://via.placeholder.com/800x400/e83e8c/ffffff?text=Festival+Cine",
        publishedAt: new Date().toISOString()
    });
    
    // Noticias de Infobae (Deportes)
    noticias.push({
        title: "Selección Argentina: Nuevos convocados para eliminatorias",
        summary: "El técnico Scaloni anunció la lista de convocados para los próximos partidos de eliminatorias, incluyendo varias sorpresas en el plantel.",
        category: "deportes",
        source: "Infobae",
        url: "https://www.infobae.com/deportes/123462",
        imageUrl: "https://via.placeholder.com/800x400/fd7e14/ffffff?text=Selección+Argentina",
        publishedAt: new Date().toISOString()
    });
    
    noticias.push({
        title: "Boca Juniors: Nuevo refuerzo para el próximo torneo",
        summary: "El club de la Ribera confirmó la incorporación de un jugador extranjero que reforzará la línea ofensiva para la próxima temporada.",
        category: "deportes",
        source: "Infobae",
        url: "https://www.infobae.com/deportes/123463",
        imageUrl: "https://via.placeholder.com/800x400/1e3a8a/ffffff?text=Boca+Juniors",
        publishedAt: new Date().toISOString()
    });
    
    // Noticias locales de Colonia Avellaneda
    noticias.push({
        title: "Colonia Avellaneda: Nuevo programa de empleo joven",
        summary: "El municipio lanzó un programa que generará 200 puestos de trabajo para jóvenes de 18 a 30 años en diversos sectores productivos.",
        category: "locales",
        source: "Multimedios Local",
        url: "#",
        imageUrl: "https://via.placeholder.com/800x400/20c997/ffffff?text=Empleo+Joven",
        publishedAt: new Date().toISOString()
    });
    
    noticias.push({
        title: "Feria artesanal en Colonia Avellaneda",
        summary: "Se realizará una feria artesanal con más de 50 expositores locales que mostrarán sus productos tradicionales y artesanías.",
        category: "locales",
        source: "Multimedios Local",
        url: "#",
        imageUrl: "https://via.placeholder.com/800x400/ff6b35/ffffff?text=Feria+Artesanal",
        publishedAt: new Date().toISOString()
    });
    
    return noticias;
}

// Validar noticia
function validarNoticia(noticia) {
    return noticia.title && 
           noticia.summary && 
           noticia.title.length > 10 && 
           noticia.summary.length > 20 &&
           !esNoticiaDuplicada(noticia);
}

// Verificar si es noticia duplicada
function esNoticiaDuplicada(noticia) {
    const cache = JSON.parse(localStorage.getItem('scraped_news_cache') || '{"data": []}');
    return cache.data.some(cached => 
        cached.title.toLowerCase() === noticia.title.toLowerCase() ||
        cached.url === noticia.url
    );
}

// Procesar noticia
function procesarNoticia(noticia) {
    return {
        id: Date.now() + Math.random(),
        title: noticia.title,
        summary: noticia.summary,
        category: noticia.category,
        imageUrl: noticia.imageUrl,
        featured: false, // Las noticias scraped no son destacadas por defecto
        source: noticia.source,
        url: noticia.url,
        createdAt: new Date().toISOString(),
        autoScraped: true,
        publishedAt: noticia.publishedAt
    };
}

// Obtener noticias del cache
function obtenerNoticiasDelCache() {
    try {
        const cache = JSON.parse(localStorage.getItem('scraped_news_cache') || '{"data": [], "timestamp": 0}');
        const now = Date.now();
        
        // Verificar si el cache es válido (menos de 30 minutos)
        if (now - cache.timestamp < CACHE_DURATION) {
            console.log('📦 Usando noticias del cache');
            return cache.data;
        } else {
            console.log('⏰ Cache expirado, necesaria actualización');
            return [];
        }
    } catch (error) {
        console.error('❌ Error leyendo cache:', error);
        return [];
    }
}

// Función para obtener noticias (con cache)
async function obtenerNoticiasExternas() {
    // Primero intentar del cache
    const cachedNews = obtenerNoticiasDelCache();
    if (cachedNews.length > 0) {
        return cachedNews;
    }
    
    // Si no hay cache, hacer scraping
    return await scrapeNoticiasExternas();
}

// Función para forzar actualización
async function forzarActualizacionNoticias() {
    console.log('🔄 Forzando actualización de noticias...');
    localStorage.removeItem('scraped_news_cache');
    return await scrapeNoticiasExternas();
}

// Exportar funciones
window.scrapeNoticiasExternas = scrapeNoticiasExternas;
window.obtenerNoticiasExternas = obtenerNoticiasExternas;
window.forzarActualizacionNoticias = forzarActualizacionNoticias;

console.log('✅ Sistema de scraping de noticias cargado y listo');
