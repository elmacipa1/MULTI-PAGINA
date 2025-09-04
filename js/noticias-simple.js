/* 🎯 SISTEMA DE NOTICIAS SIMPLE Y DIRECTO */

console.log('🚀 Sistema de noticias simple iniciando...');

// Noticias hardcodeadas que SIEMPRE funcionan
const NOTICIAS = [
    {
        id: 1,
        title: "Nueva Estación de Radio en Colonia Avellaneda",
        summary: "Multimedios inaugura su nueva estación de radio con tecnología de última generación.",
        category: "locales",
        imageUrl: "https://via.placeholder.com/400x250/667eea/ffffff?text=Radio+Local",
        featured: true
    },
    {
        id: 2,
        title: "Festival Cultural en el Centro de la Ciudad",
        summary: "Gran evento cultural que reunirá artistas locales y regionales.",
        category: "cultura",
        imageUrl: "https://via.placeholder.com/400x250/ff6b35/ffffff?text=Festival+Cultural",
        featured: true
    },
    {
        id: 3,
        title: "Equipo Local Gana Campeonato Regional",
        summary: "El equipo de fútbol local logra una victoria histórica en el campeonato regional.",
        category: "deportes",
        imageUrl: "https://via.placeholder.com/400x250/28a745/ffffff?text=Deportes",
        featured: true
    },
    {
        id: 4,
        title: "Nuevas Inversiones en la Zona Industrial",
        summary: "Empresas importantes anuncian inversiones millonarias que generarán cientos de empleos.",
        category: "economia",
        imageUrl: "https://via.placeholder.com/400x250/17a2b8/ffffff?text=Economía",
        featured: false
    },
    {
        id: 5,
        title: "Avances en Tecnología de Comunicación",
        summary: "Multimedios implementa nuevas tecnologías para mejorar la calidad de transmisión.",
        category: "tecnologia",
        imageUrl: "https://via.placeholder.com/400x250/6f42c1/ffffff?text=Tecnología",
        featured: false
    },
    {
        id: 6,
        title: "Reunión de Líderes Comunitarios",
        summary: "Importante reunión de líderes comunitarios para discutir el futuro desarrollo.",
        category: "politica",
        imageUrl: "https://via.placeholder.com/400x250/dc3545/ffffff?text=Política",
        featured: false
    }
];

// Función principal que se ejecuta cuando se carga la página
function cargarNoticias() {
    console.log('📰 Cargando noticias...');
    
    // Cargar slider de noticias destacadas
    cargarSlider();
    
    // Cargar grilla de noticias generales
    cargarGrilla();
    
    console.log('✅ Noticias cargadas exitosamente');
}

// Cargar slider de noticias destacadas
function cargarSlider() {
    console.log('🎠 Cargando slider...');
    
    // Buscar el contenedor del slider
    const sliderContainer = document.querySelector('.slider-container');
    if (!sliderContainer) {
        console.error('❌ No se encontró .slider-container');
        return;
    }
    
    // Obtener noticias destacadas
    const noticiasDestacadas = NOTICIAS.filter(n => n.featured);
    console.log(`📊 ${noticiasDestacadas.length} noticias destacadas encontradas`);
    
    // Crear HTML de las slides
    let slidesHTML = '';
    noticiasDestacadas.forEach((noticia, index) => {
        slidesHTML += `
            <div class="slide ${index === 0 ? 'active' : ''}" data-slide="${index + 1}">
                <img src="${noticia.imageUrl}" alt="${noticia.title}">
                <div class="slide-content">
                    <span class="category ${noticia.category}">${getCategoryLabel(noticia.category)}</span>
                    <h3>${noticia.title}</h3>
                    <p>${noticia.summary}</p>
                    <a href="#" class="btn-primary">Leer más</a>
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

// Cargar grilla de noticias generales
function cargarGrilla() {
    console.log('📱 Cargando grilla...');
    
    // Buscar el contenedor de la grilla
    const newsGrid = document.querySelector('.news-grid');
    if (!newsGrid) {
        console.error('❌ No se encontró .news-grid');
        return;
    }
    
    // Obtener noticias generales
    const noticiasGenerales = NOTICIAS.filter(n => !n.featured);
    console.log(`📊 ${noticiasGenerales.length} noticias generales encontradas`);
    
    // Crear HTML de las noticias
    let noticiasHTML = '';
    noticiasGenerales.forEach(noticia => {
        noticiasHTML += `
            <article class="news-item" data-category="${noticia.category}">
                <img src="${noticia.imageUrl}" alt="${noticia.title}">
                <div class="news-content">
                    <span class="category ${noticia.category}">${getCategoryLabel(noticia.category)}</span>
                    <h3>${noticia.title}</h3>
                    <p>${noticia.summary}</p>
                    <a href="#" class="read-more">Leer más</a>
                </div>
            </article>
        `;
    });
    
    // Insertar en la grilla
    newsGrid.innerHTML = noticiasHTML;
    console.log('✅ Grilla actualizada con noticias generales');
}

// Actualizar dots del slider
function actualizarDots() {
    const dotsContainer = document.querySelector('.slider-dots');
    if (!dotsContainer) return;
    
    const noticiasDestacadas = NOTICIAS.filter(n => n.featured);
    let dotsHTML = '';
    
    noticiasDestacadas.forEach((_, index) => {
        dotsHTML += `<span class="dot ${index === 0 ? 'active' : ''}" data-slide="${index + 1}"></span>`;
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
        'tecnologia': 'Tecnología'
    };
    return labels[category] || category;
}

// Función para recargar noticias
function recargarNoticias() {
    console.log('🔄 Recargando noticias...');
    cargarNoticias();
}

// Función para forzar la carga
function forzarCarga() {
    console.log('💪 Forzando carga de noticias...');
    setTimeout(cargarNoticias, 100);
}

// Exportar funciones para uso global
window.cargarNoticias = cargarNoticias;
window.recargarNoticias = recargarNoticias;
window.forzarCarga = forzarCarga;

// Cargar noticias cuando se carga la página
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', cargarNoticias);
} else {
    cargarNoticias();
}

// Cargar también cuando la ventana se carga completamente
window.addEventListener('load', cargarNoticias);

console.log('✅ Sistema de noticias simple cargado y listo'); 