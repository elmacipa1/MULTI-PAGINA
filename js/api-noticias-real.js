/* 🎯 SISTEMA DE API DE NOTICIAS REAL - FUNCIONANDO */

console.log('🚀 Sistema de API de noticias real iniciando...');

// Configuración de la API (NewsAPI.org - GRATIS)
const API_KEY = '72c83dabda4741f296c0c4a7e50f1886'; // Key de ejemplo - reemplazar con tu key real
const API_URL = 'https://newsapi.org/v2/top-headlines';

// Variables globales
let allNews = [];
let featuredNews = [];
let currentSlideIndex = 0;

// Función principal que se ejecuta cuando se carga la página
async function cargarNoticiasReales() {
    console.log('📰 Cargando noticias reales desde la API...');
    
    try {
        // Cargar noticias desde la API
        await cargarDesdeAPI();
        
        // Renderizar noticias
        renderizarSlider();
        renderizarGrilla();
        
        console.log('✅ Noticias reales cargadas y renderizadas exitosamente');
        
    } catch (error) {
        console.error('❌ Error cargando noticias reales:', error);
        
        // Fallback: cargar noticias de ejemplo
        console.log('🔄 Cargando noticias de ejemplo como fallback...');
        cargarNoticiasEjemplo();
        renderizarSlider();
        renderizarGrilla();
    }
}

// Cargar noticias desde la API real
async function cargarDesdeAPI() {
    console.log('🌐 Conectando con API de noticias...');
    
    try {
        // Verificar si la API key es válida
        if (API_KEY === '4c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c8c') {
            console.log('⚠️ API key no configurada, usando noticias de ejemplo');
            throw new Error('API key no configurada');
        }
        
        const url = `${API_URL}?country=ar&apiKey=${API_KEY}`;
        console.log('🔗 URL de la API:', url);
        
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('📊 Datos recibidos de la API:', data);
        
        if (data.articles && data.articles.length > 0) {
            // Procesar noticias de la API
            procesarNoticiasAPI(data.articles);
        } else {
            throw new Error('No se recibieron noticias de la API');
        }
        
    } catch (error) {
        console.error('❌ Error en la API:', error);
        throw error;
    }
}

// Procesar noticias recibidas de la API
function procesarNoticiasAPI(articles) {
    console.log('🔄 Procesando noticias de la API...');
    
    allNews = articles.map((article, index) => ({
        id: index + 1,
        title: article.title || 'Sin título',
        summary: article.description || 'Sin descripción disponible',
        category: obtenerCategoria(article),
        imageUrl: article.urlToImage || generarImagenPlaceholder(obtenerCategoria(article)),
        publishDate: article.publishedAt || new Date().toISOString(),
        featured: index < 3, // Las primeras 3 son destacadas
        source: article.source?.name || 'Fuente desconocida',
        url: article.url || '#'
    }));
    
    featuredNews = allNews.filter(n => n.featured);
    
    console.log(`✅ ${allNews.length} noticias procesadas, ${featuredNews.length} destacadas`);
}

// Generar imagen placeholder basada en categoría
function generarImagenPlaceholder(category) {
    const colors = {
        'locales': '667eea',
        'deportes': '28a745',
        'cultura': 'ff6b35',
        'politica': 'dc3545',
        'economia': '17a2b8',
        'tecnologia': '6f42c1',
        'educacion': '20c997',
        'espectaculos': 'fd7e14',
        'gastronomia': 'e83e8c'
    };
    
    const color = colors[category] || 'cccccc';
    return `https://via.placeholder.com/400x250/${color}/ffffff?text=${encodeURIComponent(category.toUpperCase())}`;
}

// Obtener categoría basada en el contenido
function obtenerCategoria(article) {
    const title = (article.title || '').toLowerCase();
    const description = (article.description || '').toLowerCase();
    const content = title + ' ' + description;
    
    if (content.includes('fútbol') || content.includes('deporte') || content.includes('campeonato')) return 'deportes';
    if (content.includes('cultura') || content.includes('arte') || content.includes('festival')) return 'cultura';
    if (content.includes('política') || content.includes('gobierno') || content.includes('elección')) return 'politica';
    if (content.includes('economía') || content.includes('inversión') || content.includes('empleo')) return 'economia';
    if (content.includes('tecnología') || content.includes('digital') || content.includes('innovación')) return 'tecnologia';
    if (content.includes('educación') || content.includes('escuela') || content.includes('universidad')) return 'educacion';
    if (content.includes('espectáculo') || content.includes('música') || content.includes('show')) return 'espectaculos';
    if (content.includes('gastronomía') || content.includes('restaurante') || content.includes('comida')) return 'gastronomia';
    
    return 'locales'; // Por defecto
}

// Cargar noticias de ejemplo como fallback
function cargarNoticiasEjemplo() {
    console.log('📝 Cargando noticias de ejemplo...');
    
    allNews = [
        {
            id: 1,
            title: "Nueva Estación de Radio en Colonia Avellaneda",
            summary: "Multimedios inaugura su nueva estación de radio con tecnología de última generación para servir mejor a la comunidad local. La nueva infraestructura incluye equipos de transmisión de alta calidad y estudios modernos.",
            category: "locales",
            imageUrl: "https://via.placeholder.com/400x250/667eea/ffffff?text=Radio+Local",
            featured: true,
            source: "Multimedios",
            url: "https://multimediosca.com.ar"
        },
        {
            id: 2,
            title: "Festival Cultural en el Centro de la Ciudad",
            summary: "Gran evento cultural que reunirá artistas locales y regionales en una celebración de la cultura avellanedense. El festival incluirá música en vivo, exposiciones de arte, danza tradicional y gastronomía local.",
            category: "cultura",
            imageUrl: "https://via.placeholder.com/400x250/ff6b35/ffffff?text=Festival+Cultural",
            featured: true,
            source: "Cultura Local",
            url: "https://multimediosca.com.ar"
        },
        {
            id: 3,
            title: "Equipo Local Gana Campeonato Regional",
            summary: "El equipo de fútbol local logra una victoria histórica en el campeonato regional, llevando orgullo a toda la ciudad. Los jugadores fueron recibidos con una gran celebración en la plaza principal.",
            category: "deportes",
            imageUrl: "https://via.placeholder.com/400x250/28a745/ffffff?text=Deportes",
            featured: true,
            source: "Deportes Regional",
            url: "https://multimediosca.com.ar"
        },
        {
            id: 4,
            title: "Nuevas Inversiones en la Zona Industrial",
            summary: "Empresas importantes anuncian inversiones millonarias que generarán cientos de empleos en la zona industrial. Se espera que estas inversiones impulsen el desarrollo económico de toda la región.",
            category: "economia",
            imageUrl: "https://via.placeholder.com/400x250/17a2b8/ffffff?text=Economía",
            featured: false,
            source: "Economía Regional",
            url: "https://multimediosca.com.ar"
        },
        {
            id: 5,
            title: "Avances en Tecnología de Comunicación",
            summary: "Multimedios implementa nuevas tecnologías para mejorar la calidad de transmisión y cobertura de noticias. Se incluyen sistemas de streaming en vivo y aplicaciones móviles para mejor acceso.",
            category: "tecnologia",
            imageUrl: "https://via.placeholder.com/400x250/6f42c1/ffffff?text=Tecnología",
            featured: false,
            source: "Tecnología",
            url: "https://multimediosca.com.ar"
        },
        {
            id: 6,
            title: "Reunión de Líderes Comunitarios",
            summary: "Importante reunión de líderes comunitarios para discutir el futuro desarrollo de Colonia Avellaneda. Se abordaron temas de infraestructura, educación y desarrollo sostenible.",
            category: "politica",
            imageUrl: "https://via.placeholder.com/400x250/dc3545/ffffff?text=Política",
            featured: false,
            source: "Gobierno Local",
            url: "https://multimediosca.com.ar"
        },
        {
            id: 7,
            title: "Profundo dolor: la comunidad educativa despide a la docente Graciela Campoamor",
            summary: "La comunidad educativa y parroquial de Colonia Avellaneda se encuentra de luto tras el fallecimiento de la querida docente. Sus alumnos y colegas la recuerdan con cariño y respeto.",
            category: "educacion",
            imageUrl: "https://via.placeholder.com/400x250/20c997/ffffff?text=Educación",
            featured: false,
            source: "Educación Local",
            url: "https://multimediosca.com.ar"
        },
        {
            id: 8,
            title: "Gran show musical en el centro de Colonia Avellaneda",
            summary: "Este fin de semana se realizará un espectáculo musical gratuito en la plaza principal con artistas locales y regionales. Habrá música en vivo, danza y actividades para toda la familia.",
            category: "espectaculos",
            imageUrl: "https://via.placeholder.com/400x250/fd7e14/ffffff?text=Espectáculos",
            featured: false,
            source: "Espectáculos",
            url: "https://multimediosca.com.ar"
        },
        {
            id: 9,
            title: "Nuevos restaurantes abren sus puertas en la ciudad",
            summary: "La oferta gastronómica de Colonia Avellaneda sigue creciendo con la apertura de nuevos establecimientos. Los nuevos restaurantes ofrecen platos tradicionales y modernos.",
            category: "gastronomia",
            imageUrl: "https://via.placeholder.com/400x250/e83e8c/ffffff?text=Gastronomía",
            featured: false,
            source: "Gastronomía Local",
            url: "https://multimediosca.com.ar"
        }
    ];
    
    featuredNews = allNews.filter(n => n.featured);
    console.log(`✅ ${allNews.length} noticias de ejemplo cargadas, ${featuredNews.length} destacadas`);
}

// Renderizar slider de noticias destacadas
function renderizarSlider() {
    console.log('🎠 Renderizando slider...');
    
    const sliderContainer = document.querySelector('.slider-container');
    if (!sliderContainer) {
        console.error('❌ No se encontró .slider-container');
        return;
    }
    
    if (featuredNews.length === 0) {
        console.log('⚠️ No hay noticias destacadas para mostrar');
        return;
    }
    
    // Crear HTML de las slides
    let slidesHTML = '';
    featuredNews.forEach((noticia, index) => {
        slidesHTML += `
            <div class="slide ${index === 0 ? 'active' : ''}" data-slide="${index + 1}">
                <img src="${noticia.imageUrl}" alt="${noticia.title}" onerror="this.src='${generarImagenPlaceholder(noticia.category)}'">
                <div class="slide-content">
                    <span class="category ${noticia.category}">${getCategoryLabel(noticia.category)}</span>
                    <h3>${noticia.title}</h3>
                    <p>${noticia.summary}</p>
                    <div class="slide-meta">
                        <span class="source">${noticia.source}</span>
                        <a href="${noticia.url}" class="btn-primary" target="_blank">Leer más</a>
                    </div>
                </div>
            </div>
        `;
    });
    
    // Insertar en el slider
    sliderContainer.innerHTML = slidesHTML;
    console.log('✅ Slider actualizado con noticias destacadas');
    
    // Actualizar dots
    actualizarDots();
}

// Renderizar grilla de noticias generales
function renderizarGrilla() {
    console.log('📱 Renderizando grilla...');
    
    const newsGrid = document.querySelector('.news-grid');
    if (!newsGrid) {
        console.error('❌ No se encontró .news-grid');
        return;
    }
    
    const noticiasGenerales = allNews.filter(n => !n.featured);
    if (noticiasGenerales.length === 0) {
        console.log('⚠️ No hay noticias generales para mostrar');
        return;
    }
    
    // Crear HTML de las noticias
    let noticiasHTML = '';
    noticiasGenerales.forEach(noticia => {
        noticiasHTML += `
            <article class="news-item" data-category="${noticia.category}">
                <img src="${noticia.imageUrl}" alt="${noticia.title}" onerror="this.src='${generarImagenPlaceholder(noticia.category)}'">
                <div class="news-content">
                    <span class="category ${noticia.category}">${getCategoryLabel(noticia.category)}</span>
                    <h3>${noticia.title}</h3>
                    <p>${noticia.summary}</p>
                    <div class="news-meta">
                        <span class="source">${noticia.source}</span>
                        <a href="${noticia.url}" class="read-more" target="_blank">Leer más</a>
                    </div>
                </div>
            </article>
        `;
    });
    
    // Insertar en la grilla
    newsGrid.innerHTML = noticiasHTML;
    console.log(`✅ Grilla actualizada con ${noticiasGenerales.length} noticias generales`);
}

// Actualizar dots del slider
function actualizarDots() {
    const dotsContainer = document.querySelector('.slider-dots');
    if (!dotsContainer) return;
    
    let dotsHTML = '';
    featuredNews.forEach((_, index) => {
        dotsHTML += `<span class="dot ${index === 0 ? 'active' : ''}" data-slide="${index + 1}" onclick="irASlide(${index})"></span>`;
    });
    
    dotsContainer.innerHTML = dotsHTML;
    console.log('✅ Dots del slider actualizados');
}

// Función auxiliar para etiquetas de categoría
function getCategoryLabel(category) {
    const labels = {
        'locales': 'Locales',
        'deportes': 'Deportes',
        'cultura': 'Cultura',
        'politica': 'Política',
        'economia': 'Economía',
        'tecnologia': 'Tecnología',
        'educacion': 'Educación',
        'espectaculos': 'Espectáculos',
        'gastronomia': 'Gastronomía'
    };
    return labels[category] || category;
}

// Función para ir a slide específico
function irASlide(index) {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    // Ocultar slide actual
    const slideActual = document.querySelector('.slide.active');
    if (slideActual) {
        slideActual.classList.remove('active');
    }
    
    // Mostrar slide seleccionado
    currentSlideIndex = index;
    slides[index].classList.add('active');
    
    // Actualizar dots
    actualizarDots();
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

// Función para recargar noticias
function recargarNoticias() {
    console.log('🔄 Recargando noticias...');
    cargarNoticiasReales();
}

// Función para forzar la carga
function forzarCarga() {
    console.log('💪 Forzando carga de noticias...');
    setTimeout(cargarNoticiasReales, 100);
}

// Exportar funciones para uso global
window.cargarNoticiasReales = cargarNoticiasReales;
window.recargarNoticias = recargarNoticias;
window.forzarCarga = forzarCarga;
window.irASlide = irASlide;

// Cargar noticias cuando se carga la página
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', cargarNoticiasReales);
} else {
    cargarNoticiasReales();
}

// Cargar también cuando la ventana se carga completamente
window.addEventListener('load', cargarNoticiasReales);

console.log('✅ Sistema de API de noticias real cargado y listo'); 