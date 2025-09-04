/* 🎯 SISTEMA DE NOTICIAS MANUAL - ULTRA SIMPLE */

console.log('🚀 Sistema de noticias manual iniciando...');

// NOTICIAS MANUALES - SOLO ESTAS SE MUESTRAN
const NOTICIAS_MANUALES = [
    // NOTICIAS DESTACADAS (Slider)
        {
            id: 1,
            title: "Argentina celebra su Independencia con eventos históricos",
            summary: "En el marco del 208º aniversario de la Declaración de Independencia, se realizaron actos conmemorativos en todo el país, destacando la participación ciudadana y los valores patrios que nos unen como nación.",
            category: "nacionales",
            imageUrl: "https://via.placeholder.com/800x400/667eea/ffffff?text=Independencia+Argentina",
            featured: true,
            source: "Multimedios Nacional"
        },
        {
            id: 2,
            title: "Colonia Avellaneda inaugura nuevo centro cultural municipal",
            summary: "Con una inversión de más de 50 millones de pesos, se inauguró el moderno centro cultural que incluye salas de exposición, auditorio para 200 personas y espacios para talleres artísticos.",
            category: "locales",
            imageUrl: "https://via.placeholder.com/800x400/ff6b35/ffffff?text=Centro+Cultural",
            featured: true,
            source: "Multimedios Local"
        },
        {
            id: 3,
            title: "Selección Argentina se prepara para el próximo Mundial",
            summary: "La Albiceleste comenzó su preparación para la próxima Copa del Mundo con un entrenamiento intensivo en Ezeiza, donde el técnico Scaloni probó nuevas formaciones tácticas.",
            category: "deportes",
            imageUrl: "https://via.placeholder.com/800x400/28a745/ffffff?text=Selección+Argentina",
            featured: true,
            source: "Multimedios Deportes"
        },
    
    // NOTICIAS GENERALES (Grilla) - 6 noticias
        {
            id: 4,
            title: "Gobierno nacional anuncia plan de infraestructura masivo",
            summary: "Se presentó un ambicioso plan de obras públicas que incluye la construcción de 1000 escuelas, 500 hospitales y la mejora de 10.000 kilómetros de rutas en todo el país.",
            category: "nacionales",
            imageUrl: "https://via.placeholder.com/400x250/17a2b8/ffffff?text=Infraestructura+Nacional",
            featured: false,
            source: "Multimedios Nacional"
        },
        {
            id: 5,
            title: "Nuevas tecnologías llegan a las escuelas entrerrianas",
            summary: "El gobierno provincial implementó un programa de digitalización que dotará a todas las escuelas públicas de computadoras, tablets y conexión a internet de alta velocidad.",
            category: "provinciales",
            imageUrl: "https://via.placeholder.com/400x250/6f42c1/ffffff?text=Tecnología+Educativa",
            featured: false,
            source: "Multimedios Provincial"
        },
        {
            id: 6,
            title: "Festival gastronómico reúne a los mejores chefs del país",
            summary: "Durante tres días, los mejores chefs argentinos se reunieron en Buenos Aires para mostrar la riqueza culinaria nacional, con degustaciones y talleres para el público.",
            category: "nacionales",
            imageUrl: "https://via.placeholder.com/400x250/e83e8c/ffffff?text=Festival+Gastronómico",
            featured: false,
            source: "Multimedios Nacional"
    },
    {
        id: 7,
        title: "Colonia Avellaneda celebra su 120º aniversario",
        summary: "Con una semana de festejos que incluyó desfiles, exposiciones históricas y shows musicales, la ciudad celebró sus 120 años de fundación con gran participación ciudadana.",
        category: "locales",
        imageUrl: "https://via.placeholder.com/400x250/20c997/ffffff?text=Aniversario+Ciudad",
        featured: false,
        source: "Multimedios Local"
    },
    {
        id: 8,
        title: "Equipo local gana campeonato regional de fútbol",
        summary: "En una final emocionante, el equipo de Colonia Avellaneda se coronó campeón del torneo regional tras vencer por 2-1 en tiempo suplementario.",
        category: "deportes",
        imageUrl: "https://via.placeholder.com/400x250/fd7e14/ffffff?text=Campeón+Regional",
        featured: false,
        source: "Multimedios Deportes"
    },
    {
        id: 9,
        title: "Nuevas inversiones generan 500 empleos en la región",
        summary: "Empresas del sector industrial anunciaron inversiones por 200 millones de pesos que generarán 500 nuevos puestos de trabajo en Colonia Avellaneda y alrededores.",
        category: "locales",
        imageUrl: "https://via.placeholder.com/400x250/dc3545/ffffff?text=Inversiones+Locales",
        featured: false,
        source: "Multimedios Local"
    }
];

// Variables globales
let currentSlideIndex = 0;
let slideInterval;

// Función para actualizar el indicador de estado
function actualizarEstado(mensaje, tipo = 'info') {
    const statusIndicator = document.getElementById('status-indicator');
    if (statusIndicator) {
        const colores = {
            'info': '#e3f2fd',
            'success': '#e8f5e8',
            'error': '#ffebee',
            'warning': '#fff3e0'
        };
        const coloresTexto = {
            'info': '#1976d2',
            'success': '#2e7d32',
            'error': '#c62828',
            'warning': '#ef6c00'
        };
        
        statusIndicator.style.background = colores[tipo] || colores['info'];
        statusIndicator.style.color = coloresTexto[tipo] || coloresTexto['info'];
        statusIndicator.innerHTML = mensaje;
    }
}

// Función principal - ULTRA SIMPLE
function cargarNoticiasAutomaticas() {
    console.log('📰 Cargando noticias manuales...');
    actualizarEstado('🔄 Cargando noticias...', 'info');
    
    // Cargar noticias destacadas en el slider
    cargarSliderNoticias();
    
    // Cargar noticias generales en la grilla
    cargarGrillaNoticias();
    
    // Inicializar controles del slider
    inicializarControlesSlider();
    
    // Iniciar auto-rotación
    iniciarAutoRotacion();
    
    console.log('✅ Noticias manuales cargadas exitosamente');
    actualizarEstado('✅ Sistema cargado correctamente - 3 destacadas, 6 generales', 'success');
}

// Cargar noticias destacadas en el slider - DESDE BASE DE DATOS
function cargarSliderNoticias() {
    console.log('🎠 Cargando slider desde base de datos...');
    
    const sliderContainer = document.querySelector('.slider-container');
    const noticiasDestacadas = window.newsDB.getFeaturedNews();
    
    // Crear HTML de las slides
    let slidesHTML = '';
    noticiasDestacadas.forEach((noticia, index) => {
        slidesHTML += `
            <div class="slide ${index === 0 ? 'active' : ''}" data-slide="${index + 1}">
                <img src="${noticia.imageUrl}" alt="${noticia.title}">
                <div class="slide-content">
                    <span class="category ${noticia.category}">${obtenerEtiquetaCategoria(noticia.category)}</span>
                    <h3>${noticia.title}</h3>
                    <p>${noticia.summary}</p>
                    <a href="#" class="btn-primary" onclick="mostrarDetalleNoticia(${noticia.id}); return false;">Leer más</a>
                </div>
            </div>
        `;
    });
    
    sliderContainer.innerHTML = slidesHTML;
    actualizarDotsSlider();
    console.log('✅ Slider cargado desde base de datos');
}

// Cargar noticias generales en la grilla - DESDE BASE DE DATOS
function cargarGrillaNoticias() {
    console.log('📱 Cargando grilla desde base de datos...');
    
    const newsGrid = document.querySelector('.news-grid');
    const noticiasGenerales = window.newsDB.getGeneralNews();
    
    // Crear HTML de las noticias
    let noticiasHTML = '';
    noticiasGenerales.forEach(noticia => {
        noticiasHTML += `
            <article class="news-item" data-category="${noticia.category}">
                <img src="${noticia.imageUrl}" alt="${noticia.title}">
                <div class="news-content">
                    <span class="category ${noticia.category}">${obtenerEtiquetaCategoria(noticia.category)}</span>
                    <h3>${noticia.title}</h3>
                    <p>${noticia.summary}</p>
                    <a href="#" class="read-more" onclick="mostrarDetalleNoticia(${noticia.id}); return false;">Leer más</a>
                </div>
            </article>
        `;
    });
    
    newsGrid.innerHTML = noticiasHTML;
    console.log('✅ Grilla cargada desde base de datos');
}

// Actualizar dots del slider
function actualizarDotsSlider() {
    const dotsContainer = document.querySelector('.slider-dots');
    if (!dotsContainer) return;
    
    const noticiasDestacadas = NOTICIAS_MANUALES.filter(n => n.featured);
    let dotsHTML = '';
    
    noticiasDestacadas.forEach((_, index) => {
        dotsHTML += `<span class="dot ${index === currentSlideIndex ? 'active' : ''}" data-slide="${index + 1}" onclick="irASlide(${index})"></span>`;
    });
    
    dotsContainer.innerHTML = dotsHTML;
    console.log('✅ Dots del slider actualizados');
}

// Inicializar controles del slider
function inicializarControlesSlider() {
    console.log('🎮 Inicializando controles del slider...');
    
    // Botón anterior
    const prevBtn = document.getElementById('prevBtn');
    if (prevBtn) {
        prevBtn.onclick = () => cambiarSlide(-1);
        console.log('✅ Botón anterior configurado');
    }
    
    // Botón siguiente
    const nextBtn = document.getElementById('nextBtn');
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
    const noticiasDestacadas = NOTICIAS_MANUALES.filter(n => n.featured);
    currentSlideIndex += direccion;
    
    if (currentSlideIndex >= noticiasDestacadas.length) currentSlideIndex = 0;
    if (currentSlideIndex < 0) currentSlideIndex = noticiasDestacadas.length - 1;
    
    // Mostrar nuevo slide
    slides[currentSlideIndex].classList.add('active');
    
    // Actualizar dots
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlideIndex);
    });
    
    console.log(`🎠 Slide cambiado a: ${currentSlideIndex + 1}/${noticiasDestacadas.length}`);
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
    const dots = document.querySelectorAll('.dot');
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
    
    console.log(`🎯 Navegación directa al slide: ${index + 1}`);
}

// Iniciar auto-rotación
function iniciarAutoRotacion() {
    const noticiasDestacadas = NOTICIAS_MANUALES.filter(n => n.featured);
    if (noticiasDestacadas.length > 1) {
        slideInterval = setInterval(() => cambiarSlide(1), 5000);
        console.log('✅ Auto-rotación del slider iniciada');
    }
}

// Mostrar detalle de noticia (MODAL)
function mostrarDetalleNoticia(id) {
    const noticia = window.newsDB.getNewsById(id);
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
        animation: fadeIn 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div style="background: white; padding: 30px; border-radius: 15px; max-width: 700px; max-height: 80vh; overflow-y: auto; position: relative;">
            <button onclick="this.parentElement.parentElement.remove()" style="position: absolute; top: 15px; right: 20px; background: none; border: none; font-size: 28px; cursor: pointer; color: #666;">×</button>
            
            <div style="margin-bottom: 20px;">
                <span style="background: #667eea; color: white; padding: 8px 15px; border-radius: 20px; font-size: 14px; font-weight: bold;">
                    ${obtenerEtiquetaCategoria(noticia.category)}
                </span>
            </div>
            
            <img src="${noticia.imageUrl}" alt="${noticia.title}" style="width: 100%; height: 300px; object-fit: cover; border-radius: 10px; margin-bottom: 20px;">
            
            <h2 style="margin-bottom: 20px; color: #333; font-size: 24px; line-height: 1.3;">${noticia.title}</h2>
            
            <p style="line-height: 1.8; color: #555; margin-bottom: 20px; font-size: 16px;">${noticia.summary}</p>
            
            <div style="text-align: center; padding: 20px; background: #f8f9fa; border-radius: 10px;">
                <p style="margin: 0; color: #666; font-size: 14px;">
                    <strong>Fuente:</strong> ${noticia.source}
                </p>
                <p style="margin: 5px 0 0 0; color: #999; font-size: 12px;">
                    ${noticia.featured ? '⭐ Noticia Destacada' : '📰 Noticia General'}
                </p>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
}

// Función auxiliar para etiquetas de categoría
function obtenerEtiquetaCategoria(category) {
    const labels = {
        'nacionales': 'Nacionales',
        'locales': 'Locales',
        'provinciales': 'Provinciales',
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

// Función para recargar noticias
function recargarNoticias() {
    console.log('🔄 Recargando noticias...');
    cargarNoticiasAutomaticas();
}

// Función para forzar la carga
function forzarCarga() {
    console.log('💪 Forzando carga de noticias...');
    setTimeout(cargarNoticiasAutomaticas, 100);
}

// Exportar funciones para uso global
window.cargarNoticiasAutomaticas = cargarNoticiasAutomaticas;
window.recargarNoticias = recargarNoticias;
window.forzarCarga = forzarCarga;
window.mostrarDetalleNoticia = mostrarDetalleNoticia;
window.cambiarSlide = cambiarSlide;
window.irASlide = irASlide;

// CARGAR INMEDIATAMENTE - ULTRA SIMPLE
console.log('🚀 Iniciando carga inmediata...');

// Cargar noticias inmediatamente
setTimeout(function() {
    cargarNoticiasAutomaticas();
}, 500);

console.log('✅ Sistema de noticias simple cargado y listo');