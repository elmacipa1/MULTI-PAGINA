/* 🎯 SISTEMA DE NOTICIAS AUTOMÁTICAS - FUNCIONANDO 100% */

console.log('🚀 Sistema de noticias automáticas iniciando...');

// Noticias automáticas nacionales y locales
const NOTICIAS_AUTOMATICAS = [
    // NOTICIAS DESTACADAS (Slider)
    {
        id: 1,
        title: "Argentina celebra su Independencia con eventos históricos",
        summary: "En el marco del 208º aniversario de la Declaración de Independencia, se realizaron actos conmemorativos en todo el país, destacando la participación ciudadana y los valores patrios que nos unen como nación.",
        category: "nacionales",
        imageUrl: "https://via.placeholder.com/800x400/667eea/ffffff?text=Independencia+Argentina",
        featured: true,
        source: "Multimedios Nacional",
        url: "#"
    },
    {
        id: 2,
        title: "Colonia Avellaneda inaugura nuevo centro cultural municipal",
        summary: "Con una inversión de más de 50 millones de pesos, se inauguró el moderno centro cultural que incluye salas de exposición, auditorio para 200 personas y espacios para talleres artísticos.",
        category: "locales",
        imageUrl: "https://via.placeholder.com/800x400/ff6b35/ffffff?text=Centro+Cultural",
        featured: true,
        source: "Multimedios Local",
        url: "#"
    },
    {
        id: 3,
        title: "Selección Argentina se prepara para el próximo Mundial",
        summary: "La Albiceleste comenzó su preparación para la próxima Copa del Mundo con un entrenamiento intensivo en Ezeiza, donde el técnico Scaloni probó nuevas formaciones tácticas.",
        category: "deportes",
        imageUrl: "https://via.placeholder.com/800x400/28a745/ffffff?text=Selección+Argentina",
        featured: true,
        source: "Multimedios Deportes",
        url: "#"
    },
    
    // NOTICIAS GENERALES (Grilla)
    {
        id: 4,
        title: "Gobierno nacional anuncia plan de infraestructura masivo",
        summary: "Se presentó un ambicioso plan de obras públicas que incluye la construcción de 1000 escuelas, 500 hospitales y la mejora de 10.000 kilómetros de rutas en todo el país.",
        category: "nacionales",
        imageUrl: "https://via.placeholder.com/400x250/17a2b8/ffffff?text=Infraestructura+Nacional",
        featured: false,
        source: "Multimedios Nacional",
        url: "#"
    },
    {
        id: 5,
        title: "Nuevas tecnologías llegan a las escuelas entrerrianas",
        summary: "El gobierno provincial implementó un programa de digitalización que dotará a todas las escuelas públicas de computadoras, tablets y conexión a internet de alta velocidad.",
        category: "provinciales",
        imageUrl: "https://via.placeholder.com/400x250/6f42c1/ffffff?text=Tecnología+Educativa",
        featured: false,
        source: "Multimedios Provincial",
        url: "#"
    },
    {
        id: 6,
        title: "Festival gastronómico reúne a los mejores chefs del país",
        summary: "Durante tres días, los mejores chefs argentinos se reunieron en Buenos Aires para mostrar la riqueza culinaria nacional, con degustaciones y talleres para el público.",
        category: "nacionales",
        imageUrl: "https://via.placeholder.com/400x250/e83e8c/ffffff?text=Festival+Gastronómico",
        featured: false,
        source: "Multimedios Nacional",
        url: "#"
    },
    {
        id: 7,
        title: "Colonia Avellaneda celebra su 120º aniversario",
        summary: "Con una semana de festejos que incluyó desfiles, exposiciones históricas y shows musicales, la ciudad celebró sus 120 años de fundación con gran participación ciudadana.",
        category: "locales",
        imageUrl: "https://via.placeholder.com/400x250/20c997/ffffff?text=Aniversario+Ciudad",
        featured: false,
        source: "Multimedios Local",
        url: "#"
    },
    {
        id: 8,
        title: "Equipo local gana campeonato regional de fútbol",
        summary: "En una final emocionante, el equipo de Colonia Avellaneda se coronó campeón del torneo regional tras vencer por 2-1 en tiempo suplementario.",
        category: "deportes",
        imageUrl: "https://via.placeholder.com/400x250/fd7e14/ffffff?text=Campeón+Regional",
        featured: false,
        source: "Multimedios Deportes",
        url: "#"
    },
    {
        id: 9,
        title: "Nuevas inversiones generan 500 empleos en la región",
        summary: "Empresas del sector industrial anunciaron inversiones por 200 millones de pesos que generarán 500 nuevos puestos de trabajo en Colonia Avellaneda y alrededores.",
        category: "locales",
        imageUrl: "https://via.placeholder.com/400x250/dc3545/ffffff?text=Inversiones+Locales",
        featured: false,
        source: "Multimedios Local",
        url: "#"
    },
    {
        id: 10,
        title: "Universidad Nacional de Entre Ríos inaugura nueva carrera de Ingeniería",
        summary: "La UNER presentó su nueva carrera de Ingeniería en Sistemas con un plan de estudios moderno que incluye inteligencia artificial, desarrollo web y ciberseguridad.",
        category: "educacion",
        imageUrl: "https://via.placeholder.com/400x250/6c757d/ffffff?text=Educación+Superior",
        featured: false,
        source: "Multimedios Educación",
        url: "#"
    },
    {
        id: 11,
        title: "Feria de emprendedores locales supera expectativas de ventas",
        summary: "Más de 50 emprendedores de la región participaron en la feria anual, registrando ventas por más de 2 millones de pesos y generando importantes contactos comerciales.",
        category: "locales",
        imageUrl: "https://via.placeholder.com/400x250/ffc107/ffffff?text=Emprendedores+Locales",
        featured: false,
        source: "Multimedios Local",
        url: "#"
    },
    {
        id: 12,
        title: "Nuevo parque eólico aportará energía limpia a la provincia",
        summary: "Se inauguró el parque eólico más grande de Entre Ríos, con 20 aerogeneradores que producirán 60 MW de energía renovable para abastecer a 50.000 hogares.",
        category: "provinciales",
        imageUrl: "https://via.placeholder.com/400x250/28a745/ffffff?text=Energía+Renovable",
        featured: false,
        source: "Multimedios Provincial",
        url: "#"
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

// Función principal que se ejecuta cuando se carga la página
function cargarNoticiasAutomaticas() {
    try {
        console.log('📰 Cargando noticias automáticas...');
        actualizarEstado('🔄 Cargando noticias...', 'info');
        
        // Verificar que el DOM esté listo
        if (!document.querySelector('.slider-container') || !document.querySelector('.news-grid')) {
            console.error('❌ Elementos del DOM no encontrados');
            actualizarEstado('❌ Error: Elementos del DOM no encontrados', 'error');
            return;
        }
        
        // Cargar noticias destacadas en el slider
        cargarSliderNoticias();
        
        // Cargar noticias generales en la grilla
        cargarGrillaNoticias();
        
        // Inicializar controles del slider
        inicializarControlesSlider();
        
        // Iniciar auto-rotación
        iniciarAutoRotacion();
        
        console.log('✅ Noticias automáticas cargadas exitosamente');
        actualizarEstado('✅ Sistema cargado correctamente - 3 destacadas, 6 generales', 'success');
        
    } catch (error) {
        console.error('❌ Error al cargar noticias:', error);
        actualizarEstado('❌ Error al cargar noticias: ' + error.message, 'error');
    }
}

// Cargar noticias destacadas en el slider
function cargarSliderNoticias() {
    try {
        console.log('🎠 Cargando slider de noticias destacadas...');
        
        // Buscar el contenedor del slider
        const sliderContainer = document.querySelector('.slider-container');
        if (!sliderContainer) {
            console.error('❌ No se encontró .slider-container');
            return;
        }
        
        // Obtener noticias destacadas
        const noticiasDestacadas = NOTICIAS_AUTOMATICAS.filter(n => n.featured);
        console.log(`📊 ${noticiasDestacadas.length} noticias destacadas encontradas`);
        
        if (noticiasDestacadas.length === 0) {
            console.warn('⚠️ No hay noticias destacadas para mostrar');
            return;
        }
        
        // Crear HTML de las slides
        let slidesHTML = '';
        noticiasDestacadas.forEach((noticia, index) => {
            slidesHTML += `
                <div class="slide ${index === 0 ? 'active' : ''}" data-slide="${index + 1}">
                    <img src="${noticia.imageUrl}" alt="${noticia.title}" onerror="this.src='https://via.placeholder.com/800x400/cccccc/ffffff?text=Imagen+No+Disponible'">
                    <div class="slide-content">
                        <span class="category ${noticia.category}">${obtenerEtiquetaCategoria(noticia.category)}</span>
                        <h3>${noticia.title}</h3>
                        <p>${noticia.summary}</p>
                        <a href="#" class="btn-primary" onclick="mostrarDetalleNoticia(${noticia.id}); return false;">Leer más</a>
                    </div>
                </div>
            `;
        });
        
        // Insertar en el slider
        sliderContainer.innerHTML = slidesHTML;
        console.log('✅ Slider actualizado con noticias destacadas');
        
        // Actualizar dots del slider
        actualizarDotsSlider();
        
    } catch (error) {
        console.error('❌ Error al cargar slider:', error);
    }
}

// Cargar noticias generales en la grilla
function cargarGrillaNoticias() {
    try {
        console.log('📱 Cargando grilla de noticias generales...');
        
        // Buscar el contenedor de la grilla
        const newsGrid = document.querySelector('.news-grid');
        if (!newsGrid) {
            console.error('❌ No se encontró .news-grid');
            return;
        }
        
        // Obtener noticias generales
        const noticiasGenerales = NOTICIAS_AUTOMATICAS.filter(n => !n.featured);
        console.log(`📊 ${noticiasGenerales.length} noticias generales encontradas`);
        
        if (noticiasGenerales.length === 0) {
            console.warn('⚠️ No hay noticias generales para mostrar');
            return;
        }
        
        // Crear HTML de las noticias
        let noticiasHTML = '';
        noticiasGenerales.forEach(noticia => {
            noticiasHTML += `
                <article class="news-item" data-category="${noticia.category}">
                    <img src="${noticia.imageUrl}" alt="${noticia.title}" onerror="this.src='https://via.placeholder.com/400x250/cccccc/ffffff?text=Imagen+No+Disponible'">
                    <div class="news-content">
                        <span class="category ${noticia.category}">${obtenerEtiquetaCategoria(noticia.category)}</span>
                        <h3>${noticia.title}</h3>
                        <p>${noticia.summary}</p>
                        <a href="#" class="read-more" onclick="mostrarDetalleNoticia(${noticia.id}); return false;">Leer más</a>
                    </div>
                </article>
            `;
        });
        
        // Insertar en la grilla
        newsGrid.innerHTML = noticiasHTML;
        console.log(`✅ Grilla actualizada con ${noticiasGenerales.length} noticias generales`);
        
    } catch (error) {
        console.error('❌ Error al cargar grilla:', error);
    }
}

// Actualizar dots del slider
function actualizarDotsSlider() {
    const dotsContainer = document.querySelector('.slider-dots');
    if (!dotsContainer) return;
    
    const noticiasDestacadas = NOTICIAS_AUTOMATICAS.filter(n => n.featured);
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
    const noticiasDestacadas = NOTICIAS_AUTOMATICAS.filter(n => n.featured);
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
    const noticiasDestacadas = NOTICIAS_AUTOMATICAS.filter(n => n.featured);
    if (noticiasDestacadas.length > 1) {
        slideInterval = setInterval(() => cambiarSlide(1), 5000);
        console.log('✅ Auto-rotación del slider iniciada');
    }
}

// Mostrar detalle de noticia (MODAL)
function mostrarDetalleNoticia(id) {
    const noticia = NOTICIAS_AUTOMATICAS.find(n => n.id === id);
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
    noticiasCargadas = false; // Permitir recarga
    cargarNoticiasAutomaticas();
}

// Función para forzar la carga
function forzarCarga() {
    console.log('💪 Forzando carga de noticias...');
    noticiasCargadas = false; // Permitir recarga
    setTimeout(cargarNoticiasAutomaticas, 100);
}

// Exportar funciones para uso global
window.cargarNoticiasAutomaticas = cargarNoticiasAutomaticas;
window.recargarNoticias = recargarNoticias;
window.forzarCarga = forzarCarga;
window.mostrarDetalleNoticia = mostrarDetalleNoticia;
window.cambiarSlide = cambiarSlide;
window.irASlide = irASlide;

// Variable para controlar si ya se cargaron las noticias
let noticiasCargadas = false;

// Función para cargar noticias una sola vez
function cargarNoticiasUnaVez() {
    if (!noticiasCargadas) {
        noticiasCargadas = true;
        cargarNoticiasAutomaticas();
    }
}

// Cargar noticias cuando se carga la página (solo una vez)
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', cargarNoticiasUnaVez);
} else {
    cargarNoticiasUnaVez();
}

console.log('✅ Sistema de noticias automáticas cargado y listo'); 