/* 🎯 SISTEMA DE NOTICIAS 100% GARANTIZADO */

console.log('🚀 Iniciando sistema de noticias garantizado...');

// Noticias hardcodeadas que SIEMPRE funcionan
const NOTICIAS_GARANTIZADAS = [
    {
        id: 1,
        title: "Nueva Estación de Radio en Colonia Avellaneda",
        summary: "Multimedios inaugura su nueva estación de radio con tecnología de última generación para servir mejor a la comunidad.",
        category: "locales",
        imageUrl: "https://via.placeholder.com/400x250/667eea/ffffff?text=Radio+Local",
        featured: true
    },
    {
        id: 2,
        title: "Festival Cultural en el Centro de la Ciudad",
        summary: "Gran evento cultural que reunirá artistas locales y regionales en una celebración de la cultura avellanedense.",
        category: "cultura",
        imageUrl: "https://via.placeholder.com/400x250/ff6b35/ffffff?text=Festival+Cultural",
        featured: true
    },
    {
        id: 3,
        title: "Equipo Local Gana Campeonato Regional",
        summary: "El equipo de fútbol local logra una victoria histórica en el campeonato regional, llevando orgullo a toda la ciudad.",
        category: "deportes",
        imageUrl: "https://via.placeholder.com/400x250/28a745/ffffff?text=Deportes",
        featured: true
    },
    {
        id: 4,
        title: "Nuevas Inversiones en la Zona Industrial",
        summary: "Empresas importantes anuncian inversiones millonarias que generarán cientos de empleos en la zona industrial.",
        category: "economia",
        imageUrl: "https://via.placeholder.com/400x250/17a2b8/ffffff?text=Economía",
        featured: false
    },
    {
        id: 5,
        title: "Avances en Tecnología de Comunicación",
        summary: "Multimedios implementa nuevas tecnologías para mejorar la calidad de transmisión y cobertura de noticias.",
        category: "tecnologia",
        imageUrl: "https://via.placeholder.com/400x250/6f42c1/ffffff?text=Tecnología",
        featured: false
    },
    {
        id: 6,
        title: "Reunión de Líderes Comunitarios",
        summary: "Importante reunión de líderes comunitarios para discutir el futuro desarrollo de Colonia Avellaneda.",
        category: "politica",
        imageUrl: "https://via.placeholder.com/400x250/dc3545/ffffff?text=Política",
        featured: false
    },
    {
        id: 7,
        title: "Profundo dolor: la comunidad educativa despide a la docente Graciela Campoamor",
        summary: "La comunidad educativa y parroquial de Colonia Avellaneda se encuentra de luto tras el fallecimiento de la querida docente.",
        category: "educacion",
        imageUrl: "https://via.placeholder.com/400x250/20c997/ffffff?text=Educación",
        featured: false
    },
    {
        id: 8,
        title: "Gran show musical en el centro de Colonia Avellaneda",
        summary: "Este fin de semana se realizará un espectáculo musical gratuito en la plaza principal con artistas locales y regionales.",
        category: "espectaculos",
        imageUrl: "https://via.placeholder.com/400x250/fd7e14/ffffff?text=Espectáculos",
        featured: false
    },
    {
        id: 9,
        title: "Nuevos restaurantes abren sus puertas en la ciudad",
        summary: "La oferta gastronómica de Colonia Avellaneda sigue creciendo con la apertura de nuevos establecimientos.",
        category: "gastronomia",
        imageUrl: "https://via.placeholder.com/400x250/e83e8c/ffffff?text=Gastronomía",
        featured: false
    }
];

// Variables globales
let currentSlideIndex = 0;
let slideInterval;

// Función principal que se ejecuta cuando se carga la página
function cargarNoticiasGarantizadas() {
    console.log('📰 Cargando noticias garantizadas...');
    
    // Cargar noticias destacadas en el slider
    cargarSliderNoticias();
    
    // Cargar noticias generales en la grilla
    cargarGrillaNoticias();
    
    // Inicializar controles del slider
    inicializarControlesSlider();
    
    // Iniciar auto-rotación
    iniciarAutoRotacion();
    
    console.log('✅ Noticias cargadas exitosamente');
}

// Cargar noticias en el slider hero
function cargarSliderNoticias() {
    console.log('🎠 Cargando slider de noticias...');
    
    const heroSlider = document.querySelector('.news-slider .slider-container');
    if (!heroSlider) {
        console.error('❌ No se encontró .news-slider .slider-container');
        return;
    }
    
    const noticiasDestacadas = NOTICIAS_GARANTIZADAS.filter(n => n.featured);
    console.log(`📊 ${noticiasDestacadas.length} noticias destacadas encontradas`);
    
    // Crear slides HTML
    const slidesHTML = noticiasDestacadas.map((noticia, index) => `
        <div class="slide ${index === 0 ? 'active' : ''}" data-slide="${index + 1}">
            <img src="${noticia.imageUrl}" alt="${noticia.title}" onerror="this.src='https://via.placeholder.com/400x250/cccccc/ffffff?text=Imagen+No+Disponible'">
            <div class="slide-content">
                <span class="category ${noticia.category}">${obtenerEtiquetaCategoria(noticia.category)}</span>
                <h3>${noticia.title}</h3>
                <p>${noticia.summary}</p>
                <a href="#" class="btn-primary" onclick="mostrarDetalleNoticia(${noticia.id}); return false;">Leer más</a>
            </div>
        </div>
    `).join('');
    
    // Insertar slides en el slider
    heroSlider.innerHTML = slidesHTML;
    console.log('✅ Slider hero actualizado con noticias destacadas');
    
    // Actualizar dots del slider
    actualizarDotsSlider();
}

// Cargar noticias en la grilla
function cargarGrillaNoticias() {
    console.log('📱 Cargando grilla de noticias...');
    
    const newsGrid = document.querySelector('.news-grid');
    if (!newsGrid) {
        console.error('❌ No se encontró .news-grid');
        return;
    }
    
    const noticiasGenerales = NOTICIAS_GARANTIZADAS.filter(n => !n.featured);
    console.log(`📊 ${noticiasGenerales.length} noticias generales encontradas`);
    
    // Crear HTML de noticias
    const noticiasHTML = noticiasGenerales.map(noticia => `
        <article class="news-item" data-category="${noticia.category}">
            <img src="${noticia.imageUrl}" alt="${noticia.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x250/cccccc/ffffff?text=Imagen+No+Disponible'">
            <div class="news-content">
                <span class="category ${noticia.category}">${obtenerEtiquetaCategoria(noticia.category)}</span>
                <h3>${noticia.title}</h3>
                <p>${noticia.summary}</p>
                <a href="#" class="read-more" onclick="mostrarDetalleNoticia(${noticia.id}); return false;">Leer más</a>
            </div>
        </article>
    `).join('');
    
    // Insertar noticias en la grilla
    newsGrid.innerHTML = noticiasHTML;
    console.log('✅ Grilla de noticias actualizada');
}

// Actualizar dots del slider
function actualizarDotsSlider() {
    const dotsContainer = document.querySelector('.slider-dots');
    if (!dotsContainer) return;
    
    const noticiasDestacadas = NOTICIAS_GARANTIZADAS.filter(n => n.featured);
    const dotsHTML = noticiasDestacadas.map((_, index) => `
        <span class="dot ${index === 0 ? 'active' : ''}" data-slide="${index + 1}" onclick="irASlide(${index})"></span>
    `).join('');
    
    dotsContainer.innerHTML = dotsHTML;
    console.log('✅ Dots del slider actualizados');
}

// Inicializar controles del slider
function inicializarControlesSlider() {
    console.log('🎮 Inicializando controles del slider...');
    
    // Botón anterior
    const prevBtn = document.querySelector('.slider-btn.prev');
    if (prevBtn) {
        prevBtn.onclick = () => cambiarSlide(-1);
        console.log('✅ Botón anterior configurado');
    }
    
    // Botón siguiente
    const nextBtn = document.querySelector('.slider-btn.next');
    if (nextBtn) {
        nextBtn.onclick = () => cambiarSlide(1);
        console.log('✅ Botón siguiente configurado');
    }
    
    console.log('✅ Controles del slider inicializados');
}

// Cambiar slide
function cambiarSlide(direccion) {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    // Ocultar slide actual
    const slideActual = document.querySelector('.slide.active');
    if (slideActual) {
        slideActual.classList.remove('active');
    }
    
    // Calcular nuevo índice
    const noticiasDestacadas = NOTICIAS_GARANTIZADAS.filter(n => n.featured);
    currentSlideIndex += direccion;
    
    if (currentSlideIndex >= noticiasDestacadas.length) currentSlideIndex = 0;
    if (currentSlideIndex < 0) currentSlideIndex = noticiasDestacadas.length - 1;
    
    // Mostrar nuevo slide
    slides[currentSlideIndex].classList.add('active');
    
    // Actualizar dots
    actualizarDotsSlider();
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlideIndex);
    });
}

// Ir a slide específico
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
    actualizarDotsSlider();
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

// Iniciar auto-rotación
function iniciarAutoRotacion() {
    const noticiasDestacadas = NOTICIAS_GARANTIZADAS.filter(n => n.featured);
    if (noticiasDestacadas.length > 1) {
        slideInterval = setInterval(() => cambiarSlide(1), 5000);
        console.log('✅ Auto-rotación del slider iniciada');
    }
}

// Mostrar detalle de noticia
function mostrarDetalleNoticia(id) {
    const noticia = NOTICIAS_GARANTIZADAS.find(n => n.id === id);
    if (!noticia) return;
    
    // Crear modal
    const modal = document.createElement('div');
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
    `;
    
    modal.innerHTML = `
        <div style="background: white; padding: 20px; border-radius: 10px; max-width: 600px; max-height: 80vh; overflow-y: auto;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                <span style="background: #667eea; color: white; padding: 5px 10px; border-radius: 15px; font-size: 12px;">
                    ${obtenerEtiquetaCategoria(noticia.category)}
                </span>
                <button onclick="this.parentElement.parentElement.parentElement.remove()" style="background: none; border: none; font-size: 24px; cursor: pointer;">×</button>
            </div>
            <img src="${noticia.imageUrl}" alt="${noticia.title}" style="width: 100%; height: 200px; object-fit: cover; border-radius: 8px; margin-bottom: 15px;">
            <h2 style="margin-bottom: 15px; color: #333;">${noticia.title}</h2>
            <p style="line-height: 1.6; color: #666; margin-bottom: 15px;">${noticia.summary}</p>
            <div style="text-align: center; color: #999; font-size: 14px;">
                ${noticia.featured ? '⭐ Noticia Destacada' : '📰 Noticia General'}
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Función auxiliar para etiquetas de categoría
function obtenerEtiquetaCategoria(categoria) {
    const etiquetas = {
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
    return etiquetas[categoria] || categoria;
}

// Función para recargar noticias
function recargarNoticias() {
    console.log('🔄 Recargando noticias...');
    cargarNoticiasGarantizadas();
}

// Función para forzar la carga
function forzarCargaNoticias() {
    console.log('💪 Forzando carga de noticias...');
    
    // Esperar un poco y luego cargar
    setTimeout(() => {
        cargarNoticiasGarantizadas();
    }, 100);
}

// Exportar funciones para uso global
window.cargarNoticiasGarantizadas = cargarNoticiasGarantizadas;
window.recargarNoticias = recargarNoticias;
window.forzarCargaNoticias = forzarCargaNoticias;
window.mostrarDetalleNoticia = mostrarDetalleNoticia;
window.cambiarSlide = cambiarSlide;
window.irASlide = irASlide;

// Cargar noticias cuando se carga la página
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', cargarNoticiasGarantizadas);
} else {
    cargarNoticiasGarantizadas();
}

// Cargar también cuando la ventana se carga completamente
window.addEventListener('load', cargarNoticiasGarantizadas);

console.log('✅ Sistema de noticias garantizado cargado y listo'); 