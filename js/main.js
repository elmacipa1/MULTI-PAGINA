/* 🎯 FUNCIONALIDAD PRINCIPAL DEL SITIO WEB */

// Variables globales
let allNews = [];
let featuredNews = [];
let currentNewsIndex = 0;

// Inicializar cuando se carga la página
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
    setupEventListeners();
    loadNewsFromDatabase();
});

// Inicializar el sitio web
async function initializeWebsite() {
    console.log('🌐 Inicializando sitio web de Multimedios...');
    
    // Inicializar slider de noticias destacadas
    initializeSlider();
    
    // Configurar fecha actual
    updateCurrentDate();
}

// Configurar event listeners
function setupEventListeners() {
    // Búsqueda de noticias
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleSearch, 300));
    }
    
    // Búsqueda del header
    const searchInputHeader = document.getElementById('searchInputHeader');
    if (searchInputHeader) {
        searchInputHeader.addEventListener('input', debounce(handleSearch, 300));
    }
    
    // Botones de búsqueda
    const searchBtn = document.getElementById('searchBtn');
    const searchBtnHeader = document.getElementById('searchBtnHeader');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', () => handleSearch({ target: { value: searchInput?.value || '' } }));
    }
    
    if (searchBtnHeader) {
        searchBtnHeader.addEventListener('click', () => handleSearch({ target: { value: searchInputHeader?.value || '' } }));
    }
}

// Cargar noticias desde la base de datos
async function loadNewsFromDatabase() {
    try {
        console.log('📰 Cargando noticias...');
        
        // Cargar noticias de ejemplo inmediatamente
        loadExampleNews();
        
        // Intentar cargar desde el panel admin en segundo plano
        try {
            const adminAvailable = await checkAdminPanelAvailability();
            if (adminAvailable) {
                const result = await syncNewsWithAdmin();
                if (result.success && result.news.length > 0) {
                    allNews = result.news;
                    featuredNews = result.featured;
                    console.log(`✅ ${allNews.length} noticias cargadas desde panel admin`);
                }
            }
        } catch (error) {
            console.log('⚠️ Panel admin no disponible, usando noticias de ejemplo');
        }
        
        // Renderizar noticias inmediatamente
        renderFeaturedNews();
        renderGeneralNews();
        
    } catch (error) {
        console.error('❌ Error cargando noticias:', error);
        // Asegurar que siempre haya noticias
        loadExampleNews();
        renderFeaturedNews();
        renderGeneralNews();
    }
}

// Cargar noticias de ejemplo (fallback)
function loadExampleNews() {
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
        }
    ];
    
    featuredNews = allNews.filter(news => news.featured);
}

// Renderizar noticias destacadas en el slider
function renderFeaturedNews() {
    const sliderContainer = document.querySelector('.news-slider-container');
    
    if (!sliderContainer) {
        console.log('❌ No se encontró el contenedor del slider');
        return;
    }
    
    if (featuredNews.length === 0) {
        console.log('⚠️ No hay noticias destacadas para mostrar');
        return;
    }
    
    const slides = featuredNews.map((news, index) => `
        <div class="news-slide ${index === 0 ? 'active' : ''}" data-index="${index}">
            <div class="news-slide-image">
                <img src="${news.imageUrl}" alt="${news.title}" loading="lazy">
            </div>
            <div class="news-slide-content">
                <div class="news-category">${getCategoryLabel(news.category)}</div>
                <h3 class="news-slide-title">${news.title}</h3>
                <p class="news-slide-summary">${news.summary}</p>
                <button class="read-more" onclick="showNewsDetail(${news.id})">
                    Leer más <i class="fas fa-arrow-right"></i>
                </button>
            </div>
        </div>
    `).join('');
    
    sliderContainer.innerHTML = slides;
    console.log('✅ Slider de noticias destacadas renderizado');
    
    // Inicializar controles del slider
    initializeSliderControls();
}

// Renderizar noticias generales
function renderGeneralNews() {
    const newsGrid = document.querySelector('.news-grid');
    
    if (!newsGrid) {
        console.log('❌ No se encontró el contenedor de noticias');
        return;
    }
    
    const generalNews = allNews.filter(news => !news.featured).slice(0, 6);
    
    if (generalNews.length === 0) {
        console.log('⚠️ No hay noticias generales para mostrar');
        return;
    }
    
    const newsItems = generalNews.map(news => `
        <article class="news-item" data-category="${news.category}">
            <div class="news-image">
                <img src="${news.imageUrl}" alt="${news.title}" loading="lazy">
                <div class="news-category">${getCategoryLabel(news.category)}</div>
            </div>
            <div class="news-content">
                <h3 class="news-title">${news.title}</h3>
                <p class="news-summary">${news.summary}</p>
                <div class="news-meta">
                    <span class="news-date">${formatDate(news.publishDate)}</span>
                    <button class="read-more" onclick="showNewsDetail(${news.id})">
                        Leer más <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        </article>
    `).join('');
    
    newsGrid.innerHTML = newsItems;
    console.log('✅ Noticias generales renderizadas');
}

// Inicializar controles del slider
function initializeSliderControls() {
    const prevBtn = document.querySelector('.slider-btn.prev');
    const nextBtn = document.querySelector('.slider-btn.next');
    
    if (prevBtn) {
        prevBtn.onclick = () => changeSlide(-1);
    }
    
    if (nextBtn) {
        nextBtn.onclick = () => changeSlide(1);
    }
    
    // Auto-rotación del slider
    if (featuredNews.length > 1) {
        setInterval(() => changeSlide(1), 5000);
    }
}

// Cambiar slide del slider
function changeSlide(direction) {
    const slides = document.querySelectorAll('.news-slide');
    if (slides.length === 0) return;
    
    const currentSlide = document.querySelector('.news-slide.active');
    if (!currentSlide) return;
    
    let newIndex = parseInt(currentSlide.dataset.index) + direction;
    
    if (newIndex >= slides.length) newIndex = 0;
    if (newIndex < 0) newIndex = slides.length - 1;
    
    // Ocultar slide actual
    currentSlide.classList.remove('active');
    
    // Mostrar nuevo slide
    slides[newIndex].classList.add('active');
    
    currentNewsIndex = newIndex;
}

// Inicializar slider (función existente)
function initializeSlider() {
    // El slider ya se inicializa en renderFeaturedNews
    console.log('🎠 Slider de noticias destacadas inicializado');
}

// Manejar búsqueda de noticias
function handleSearch(event) {
    const searchTerm = event.target.value.toLowerCase().trim();
    
    if (searchTerm.length === 0) {
        // Mostrar todas las noticias
        renderGeneralNews();
        return;
    }
    
    // Filtrar noticias por término de búsqueda
    const filteredNews = allNews.filter(news => 
        news.title.toLowerCase().includes(searchTerm) ||
        news.summary.toLowerCase().includes(searchTerm) ||
        news.category.toLowerCase().includes(searchTerm)
    );
    
    // Renderizar noticias filtradas
    renderFilteredNews(filteredNews);
}

// Renderizar noticias filtradas
function renderFilteredNews(filteredNews) {
    const newsGrid = document.querySelector('.news-grid');
    if (!newsGrid) return;
    
    if (filteredNews.length === 0) {
        newsGrid.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--text-secondary); margin-bottom: 1rem;"></i>
                <h3>No se encontraron noticias</h3>
                <p>Intenta con otros términos de búsqueda</p>
            </div>
        `;
        return;
    }
    
    const newsItems = filteredNews.map(news => `
        <article class="news-item" data-category="${news.category}">
            <div class="news-image">
                <img src="${news.imageUrl}" alt="${news.title}" loading="lazy">
                <div class="news-category">${getCategoryLabel(news.category)}</div>
            </div>
            <div class="news-content">
                <h3 class="news-title">${news.title}</h3>
                <p class="news-summary">${news.summary}</p>
                <div class="news-meta">
                    <span class="news-date">${formatDate(news.publishDate)}</span>
                    <button class="read-more" onclick="showNewsDetail(${news.id})">
                        Leer más <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        </article>
    `).join('');
    
    newsGrid.innerHTML = newsItems;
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
                ${news.content ? `<div class="news-modal-content-text">${news.content}</div>` : ''}
                <div class="news-modal-meta">
                    <span class="news-date">${formatDate(news.publishDate)}</span>
                    ${news.featured ? '<span class="featured-badge">⭐ Destacada</span>' : ''}
                </div>
            </div>
        </div>
    `);
    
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
        'tecnologia': 'Tecnología'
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

function updateCurrentDate() {
    const dateElement = document.querySelector('.current-date');
    if (dateElement) {
        const now = new Date();
        dateElement.textContent = now.toLocaleDateString('es-AR', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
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

// Función para recargar noticias (útil para sincronización)
async function reloadNews() {
    await loadNewsFromDatabase();
}

// Exportar función para uso externo
window.reloadNews = reloadNews;
window.showNewsDetail = showNewsDetail; 