/* 🎯 SISTEMA DE NOTICIAS COMPLETAMENTE INDEPENDIENTE */

// Variables globales
let allNews = [];
let featuredNews = [];
let currentNewsIndex = 0;

// Inicializar cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Sistema de noticias independiente iniciando...');
    initializeNewsSystem();
});

// Inicializar sistema de noticias
function initializeNewsSystem() {
    console.log('📰 Inicializando sistema de noticias...');
    
    // Cargar noticias inmediatamente
    loadNewsImmediately();
    
    // Configurar controles del slider
    setTimeout(() => {
        initializeSliderControls();
    }, 500);
    
    console.log('✅ Sistema de noticias inicializado');
}

// Cargar noticias inmediatamente
function loadNewsImmediately() {
    console.log('📰 Cargando noticias...');
    
    // Cargar noticias de ejemplo
    loadExampleNews();
    
    // Renderizar noticias inmediatamente
    renderFeaturedNews();
    renderGeneralNews();
    
    console.log('✅ Noticias cargadas y renderizadas');
}

// Cargar noticias de ejemplo
function loadExampleNews() {
    console.log('📝 Cargando noticias de ejemplo...');
    
    allNews = [
        {
            id: 1,
            title: "Nueva Estación de Radio en Colonia Avellaneda",
            summary: "Multimedios inaugura su nueva estación de radio con tecnología de última generación para servir mejor a la comunidad.",
            category: "locales",
            imageUrl: "https://via.placeholder.com/400x250/667eea/ffffff?text=Radio+Local",
            publishDate: new Date().toISOString(),
            featured: true
        },
        {
            id: 2,
            title: "Festival Cultural en el Centro de la Ciudad",
            summary: "Gran evento cultural que reunirá artistas locales y regionales en una celebración de la cultura avellanedense.",
            category: "cultura",
            imageUrl: "https://via.placeholder.com/400x250/ff6b35/ffffff?text=Festival+Cultural",
            publishDate: new Date(Date.now() - 86400000).toISOString(),
            featured: true
        },
        {
            id: 3,
            title: "Equipo Local Gana Campeonato Regional",
            summary: "El equipo de fútbol local logra una victoria histórica en el campeonato regional, llevando orgullo a toda la ciudad.",
            category: "deportes",
            imageUrl: "https://via.placeholder.com/400x250/28a745/ffffff?text=Deportes",
            publishDate: new Date(Date.now() - 172800000).toISOString(),
            featured: true
        },
        {
            id: 4,
            title: "Nuevas Inversiones en la Zona Industrial",
            summary: "Empresas importantes anuncian inversiones millonarias que generarán cientos de empleos en la zona industrial.",
            category: "economia",
            imageUrl: "https://via.placeholder.com/400x250/17a2b8/ffffff?text=Economía",
            publishDate: new Date(Date.now() - 259200000).toISOString(),
            featured: false
        },
        {
            id: 5,
            title: "Avances en Tecnología de Comunicación",
            summary: "Multimedios implementa nuevas tecnologías para mejorar la calidad de transmisión y cobertura de noticias.",
            category: "tecnologia",
            imageUrl: "https://via.placeholder.com/400x250/6f42c1/ffffff?text=Tecnología",
            publishDate: new Date(Date.now() - 345600000).toISOString(),
            featured: false
        },
        {
            id: 6,
            title: "Reunión de Líderes Comunitarios",
            summary: "Importante reunión de líderes comunitarios para discutir el futuro desarrollo de Colonia Avellaneda.",
            category: "politica",
            imageUrl: "https://via.placeholder.com/400x250/dc3545/ffffff?text=Política",
            publishDate: new Date(Date.now() - 432000000).toISOString(),
            featured: false
        },
        {
            id: 7,
            title: "Profundo dolor: la comunidad educativa despide a la docente Graciela Campoamor",
            summary: "La comunidad educativa y parroquial de Colonia Avellaneda se encuentra de luto tras el fallecimiento de la querida docente.",
            category: "educacion",
            imageUrl: "https://via.placeholder.com/400x250/20c997/ffffff?text=Educación",
            publishDate: new Date(Date.now() - 518400000).toISOString(),
            featured: false
        },
        {
            id: 8,
            title: "Gran show musical en el centro de Colonia Avellaneda",
            summary: "Este fin de semana se realizará un espectáculo musical gratuito en la plaza principal con artistas locales y regionales.",
            category: "espectaculos",
            imageUrl: "https://via.placeholder.com/400x250/fd7e14/ffffff?text=Espectáculos",
            publishDate: new Date(Date.now() - 604800000).toISOString(),
            featured: false
        },
        {
            id: 9,
            title: "Nuevos restaurantes abren sus puertas en la ciudad",
            summary: "La oferta gastronómica de Colonia Avellaneda sigue creciendo con la apertura de nuevos establecimientos.",
            category: "gastronomia",
            imageUrl: "https://via.placeholder.com/400x250/e83e8c/ffffff?text=Gastronomía",
            publishDate: new Date(Date.now() - 691200000).toISOString(),
            featured: false
        }
    ];
    
    featuredNews = allNews.filter(news => news.featured);
    console.log(`✅ ${allNews.length} noticias de ejemplo cargadas, ${featuredNews.length} destacadas`);
}

// Renderizar noticias destacadas en el slider
function renderFeaturedNews() {
    console.log('🎠 Renderizando noticias destacadas...');
    
    // Buscar el slider hero existente
    const heroSlider = document.querySelector('.hero-slider');
    
    if (!heroSlider) {
        console.log('❌ No se encontró el slider hero');
        return;
    }
    
    if (featuredNews.length === 0) {
        console.log('⚠️ No hay noticias destacadas para mostrar');
        return;
    }
    
    // Reemplazar el contenido del slider hero
    const slides = featuredNews.map((news, index) => `
        <div class="slide" data-slide="${index + 1}">
            <img src="${news.imageUrl}" alt="${news.title}">
            <div class="slide-content">
                <span class="category ${news.category}">${getCategoryLabel(news.category)}</span>
                <h3>${news.title}</h3>
                <p>${news.summary}</p>
                <a href="#" class="btn-primary" onclick="showNewsDetail(${news.id}); return false;">Leer más</a>
            </div>
        </div>
    `).join('');
    
    heroSlider.innerHTML = slides;
    console.log('✅ Slider hero actualizado con noticias destacadas');
    
    // Actualizar los dots del slider
    updateSliderDots();
    
    // Mostrar primer slide por defecto
    const firstSlide = document.querySelector('.slide');
    if (firstSlide) {
        firstSlide.classList.add('active');
    }
}

// Renderizar noticias generales
function renderGeneralNews() {
    console.log('📱 Renderizando noticias generales...');
    
    const newsGrid = document.querySelector('.news-grid');
    
    if (!newsGrid) {
        console.log('❌ No se encontró el contenedor de noticias');
        return;
    }
    
    const generalNews = allNews.filter(news => !news.featured);
    console.log(`📰 Noticias generales disponibles: ${generalNews.length}`);
    
    if (generalNews.length === 0) {
        console.log('⚠️ No hay noticias generales para mostrar');
        return;
    }
    
    const newsItems = generalNews.map(news => `
        <article class="news-item" data-category="${news.category}">
            <img src="${news.imageUrl}" alt="${news.title}" loading="lazy">
            <div class="news-content">
                <span class="category ${news.category}">${getCategoryLabel(news.category)}</span>
                <h3>${news.title}</h3>
                <p>${news.summary}</p>
                <a href="#" class="read-more" onclick="showNewsDetail(${news.id}); return false;">Leer más</a>
            </div>
        </article>
    `).join('');
    
    newsGrid.innerHTML = newsItems;
    console.log(`✅ ${generalNews.length} noticias generales renderizadas`);
}

// Actualizar los dots del slider
function updateSliderDots() {
    const dotsContainer = document.querySelector('.slider-dots');
    if (dotsContainer && featuredNews.length > 0) {
        const dots = featuredNews.map((_, index) => `
            <span class="dot ${index === 0 ? 'active' : ''}" data-slide="${index + 1}"></span>
        `).join('');
        dotsContainer.innerHTML = dots;
    }
}

// Inicializar controles del slider
function initializeSliderControls() {
    console.log('🎮 Inicializando controles del slider...');
    
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    
    if (prevBtn) {
        prevBtn.onclick = () => changeSlide(-1);
        console.log('✅ Botón anterior configurado');
    }
    
    if (nextBtn) {
        nextBtn.onclick = () => changeSlide(1);
        console.log('✅ Botón siguiente configurado');
    }
    
    // Hacer clic en los dots
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.onclick = () => {
            // Ocultar slide actual
            const currentSlide = document.querySelector('.slide.active');
            if (currentSlide) {
                currentSlide.classList.remove('active');
            }
            
            // Mostrar slide seleccionado
            const targetSlide = document.querySelector(`[data-slide="${index + 1}"]`);
            if (targetSlide) {
                targetSlide.classList.add('active');
            }
            
            // Actualizar dots
            updateActiveDot(index + 1);
            currentNewsIndex = index;
        };
    });
    
    // Auto-rotación del slider
    if (featuredNews.length > 1) {
        setInterval(() => changeSlide(1), 5000);
        console.log('✅ Auto-rotación del slider configurada');
    }
    
    console.log('✅ Controles del slider inicializados');
}

// Cambiar slide del slider
function changeSlide(direction) {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    const currentSlide = document.querySelector('.slide.active');
    let currentIndex = 0;
    
    if (currentSlide) {
        currentIndex = parseInt(currentSlide.dataset.slide) - 1;
    }
    
    // Ocultar slide actual
    if (currentSlide) {
        currentSlide.classList.remove('active');
    }
    
    // Calcular nuevo índice
    let newIndex = currentIndex + direction;
    
    if (newIndex >= slides.length) newIndex = 0;
    if (newIndex < 0) newIndex = slides.length - 1;
    
    // Mostrar nuevo slide
    slides[newIndex].classList.add('active');
    
    // Actualizar dots
    updateActiveDot(newIndex + 1);
    
    currentNewsIndex = newIndex;
}

// Actualizar dot activo
function updateActiveDot(slideNumber) {
    const dots = document.querySelectorAll('.dot');
    dots.forEach(dot => dot.classList.remove('active'));
    
    const activeDot = document.querySelector(`[data-slide="${slideNumber}"]`);
    if (activeDot) {
        activeDot.classList.add('active');
    }
}

// Mostrar detalle de noticia
function showNewsDetail(newsId) {
    const news = allNews.find(n => n.id === newsId);
    if (!news) return;
    
    // Crear modal con detalle de la noticia
    const modal = document.createElement('div');
    modal.className = 'news-modal';
    modal.innerHTML = `
        <div class="news-modal-content">
            <div class="news-modal-header">
                <span class="news-category">${getCategoryLabel(news.category)}</span>
                <button class="close-btn" onclick="this.parentElement.parentElement.parentElement.remove()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="news-modal-body">
                <img src="${news.imageUrl}" alt="${news.title}" class="news-modal-image">
                <h2 class="news-modal-title">${news.title}</h2>
                <p class="news-modal-summary">${news.summary}</p>
                <div class="news-modal-meta">
                    <span class="news-date">${formatDate(news.publishDate)}</span>
                    ${news.featured ? '<span class="featured-badge">⭐ Destacada</span>' : ''}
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
}

// Funciones auxiliares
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

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-AR', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Función para recargar noticias
function reloadNews() {
    console.log('🔄 Recargando noticias...');
    loadNewsImmediately();
}

// Exportar funciones para uso externo
window.reloadNews = reloadNews;
window.showNewsDetail = showNewsDetail;

console.log('✅ Sistema de noticias independiente cargado'); 