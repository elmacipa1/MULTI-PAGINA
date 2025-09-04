/* 🗄️ BASE DE DATOS LOCAL - SISTEMA DE NOTICIAS */

class NewsDatabase {
    constructor() {
        this.dbName = 'multimedios_news';
        this.version = 1;
        this.init();
    }

    // Inicializar base de datos
    init() {
        console.log('🗄️ Inicializando base de datos local...');
        
        // Verificar si ya existe la base de datos
        if (!localStorage.getItem(this.dbName)) {
            console.log('📝 Creando base de datos nueva...');
            this.createInitialData();
        } else {
            console.log('✅ Base de datos existente encontrada');
        }
    }

    // Crear datos iniciales
    createInitialData() {
        const initialNews = [
            {
                id: 1,
                title: "Argentina celebra su Independencia con eventos históricos",
                summary: "En el marco del 208º aniversario de la Declaración de Independencia, se realizaron actos conmemorativos en todo el país, destacando la participación ciudadana y los valores patrios que nos unen como nación.",
                content: "Los festejos por el Día de la Independencia se extendieron por todo el territorio argentino, con ceremonias oficiales en la Casa Rosada, desfiles militares y actos culturales que recordaron la gesta histórica de 1816. El presidente encabezó los actos principales en Tucumán, donde se firmó la Declaración de Independencia.",
                imageUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=400&fit=crop",
                category: "nacional",
                featured: true,
                author: "Redacción Multimedios",
                publishDate: new Date().toISOString(),
                status: "published"
            },
            {
                id: 2,
                title: "Avances en la investigación del coronavirus: nueva vacuna en desarrollo",
                summary: "Científicos argentinos presentan avances prometedores en el desarrollo de una vacuna nacional contra el coronavirus, con resultados preliminares que muestran alta efectividad en las primeras pruebas de laboratorio.",
                content: "El equipo de investigación del CONICET y la Universidad de Buenos Aires ha logrado desarrollar una vacuna que en las pruebas iniciales muestra una efectividad del 95% contra las variantes más comunes del virus. Los ensayos clínicos comenzarán en los próximos meses.",
                imageUrl: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=800&h=400&fit=crop",
                category: "salud",
                featured: true,
                author: "Dr. María González",
                publishDate: new Date().toISOString(),
                status: "published"
            },
            {
                id: 3,
                title: "Tecnología 5G llega a las principales ciudades argentinas",
                summary: "Las principales operadoras de telefonía móvil anuncian la implementación gradual de la tecnología 5G en Buenos Aires, Córdoba y Rosario, prometiendo velocidades de internet hasta 100 veces más rápidas.",
                content: "La implementación del 5G revolucionará la conectividad en Argentina, permitiendo el desarrollo de ciudades inteligentes, telemedicina avanzada y nuevas aplicaciones de realidad virtual. Se espera que la cobertura nacional esté completa para 2025.",
                imageUrl: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=400&fit=crop",
                category: "tecnologia",
                featured: true,
                author: "Ing. Carlos Mendoza",
                publishDate: new Date().toISOString(),
                status: "published"
            },
            {
                id: 4,
                title: "Nueva ley de educación digital aprobada por el Congreso",
                summary: "El Congreso Nacional aprobó por unanimidad la nueva Ley de Educación Digital, que establece la obligatoriedad de la programación y el pensamiento computacional en todas las escuelas del país.",
                content: "La nueva legislación establece que a partir del próximo ciclo lectivo, todas las escuelas primarias y secundarias deberán incluir materias relacionadas con programación, robótica y pensamiento computacional. Se destinarán $50.000 millones para la capacitación docente y equipamiento tecnológico.",
                imageUrl: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&h=250&fit=crop",
                category: "educacion",
                featured: false,
                author: "Lic. Ana Rodríguez",
                publishDate: new Date().toISOString(),
                status: "published"
            },
            {
                id: 5,
                title: "Boca Juniors se consagra campeón de la Copa Libertadores",
                summary: "En un partido épico disputado en el estadio Maracaná, Boca Juniors venció 2-1 a Flamengo y se consagró campeón de la Copa Libertadores por sexta vez en su historia.",
                content: "El equipo xeneize logró una victoria histórica con goles de Benedetto y Villa, mientras que Flamengo descontó en el segundo tiempo. La final fue presenciada por más de 70.000 espectadores y millones de televidentes en todo el continente.",
                imageUrl: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400&h=250&fit=crop",
                category: "deportes",
                featured: false,
                author: "Carlos Deportes",
                publishDate: new Date().toISOString(),
                status: "published"
            },
            {
                id: 6,
                title: "Inversión récord en energías renovables para 2024",
                summary: "El gobierno nacional anunció una inversión de $2.000 millones de dólares en proyectos de energías renovables, incluyendo parques eólicos y solares en las provincias de Chubut, La Rioja y San Juan.",
                content: "Esta inversión permitirá generar 3.000 MW de energía limpia, suficiente para abastecer a más de 2 millones de hogares. Los proyectos crearán 15.000 puestos de trabajo directos e indirectos en las regiones beneficiadas.",
                imageUrl: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=400&h=250&fit=crop",
                category: "economia",
                featured: false,
                author: "Econ. Roberto Silva",
                publishDate: new Date().toISOString(),
                status: "published"
            },
            {
                id: 7,
                title: "Festival de Cine de Mar del Plata celebra su 50º aniversario",
                summary: "El prestigioso festival cinematográfico argentino celebra cinco décadas de historia con una programación especial que incluye retrospectivas, estrenos mundiales y homenajes a grandes figuras del cine nacional.",
                content: "Durante 10 días, la ciudad balnearia se convertirá en la capital del cine latinoamericano, con más de 200 películas en competencia y la presencia de destacados directores, actores y productores de todo el mundo.",
                imageUrl: "https://images.unsplash.com/photo-1489599804154-4b0b0b0b0b0b?w=400&h=250&fit=crop",
                category: "cultura",
                featured: false,
                author: "Cultura Redacción",
                publishDate: new Date().toISOString(),
                status: "published"
            },
            {
                id: 8,
                title: "Descubrimiento arqueológico en las ruinas de Quilmes",
                summary: "Arqueólogos argentinos descubrieron un complejo ceremonial de más de 1.000 años de antigüedad en las ruinas de Quilmes, provincia de Tucumán, que podría reescribir la historia de las civilizaciones precolombinas.",
                content: "El hallazgo incluye estructuras ceremoniales, objetos rituales y restos humanos que proporcionan nueva información sobre las prácticas religiosas y sociales de los pueblos originarios del noroeste argentino.",
                imageUrl: "https://images.unsplash.com/photo-1539650116574-75c0c6d73c6e?w=400&h=250&fit=crop",
                category: "ciencia",
                featured: false,
                author: "Dr. Luis Arqueología",
                publishDate: new Date().toISOString(),
                status: "published"
            },
            {
                id: 9,
                title: "Nueva línea de subte conectará Retiro con Ezeiza",
                summary: "El gobierno de la Ciudad de Buenos Aires anunció la construcción de una nueva línea de subte que conectará el centro porteño con el aeropuerto internacional de Ezeiza, reduciendo el tiempo de viaje a solo 45 minutos.",
                content: "La nueva línea H tendrá 25 estaciones y recorrerá 35 kilómetros, pasando por los barrios de Palermo, Villa Crespo, Caballito y Liniers. La inversión total será de $800 millones de dólares y se espera que esté operativa para 2027.",
                imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=250&fit=crop",
                category: "nacional",
                featured: false,
                author: "Ing. Transporte",
                publishDate: new Date().toISOString(),
                status: "published"
            }
        ];

        this.saveNews(initialNews);
        console.log('✅ Datos iniciales creados');
    }

    // Obtener todas las noticias
    getAllNews() {
        const news = localStorage.getItem(this.dbName);
        return news ? JSON.parse(news) : [];
    }

    // Obtener noticias destacadas
    getFeaturedNews() {
        return this.getAllNews().filter(news => news.featured && news.status === 'published');
    }

    // Obtener noticias generales
    getGeneralNews() {
        return this.getAllNews().filter(news => !news.featured && news.status === 'published');
    }

    // Obtener noticia por ID
    getNewsById(id) {
        const news = this.getAllNews();
        return news.find(item => item.id === parseInt(id));
    }

    // Guardar noticias
    saveNews(news) {
        localStorage.setItem(this.dbName, JSON.stringify(news));
        console.log('💾 Noticias guardadas en base de datos');
    }

    // Agregar nueva noticia
    addNews(newNews) {
        const news = this.getAllNews();
        const newId = news.length > 0 ? Math.max(...news.map(n => n.id)) + 1 : 1;
        
        const newsToAdd = {
            ...newNews,
            id: newId,
            publishDate: new Date().toISOString(),
            status: 'published'
        };

        news.push(newsToAdd);
        this.saveNews(news);
        console.log('✅ Nueva noticia agregada:', newsToAdd.title);
        return newsToAdd;
    }

    // Actualizar noticia
    updateNews(id, updatedNews) {
        const news = this.getAllNews();
        const index = news.findIndex(n => n.id === parseInt(id));
        
        if (index !== -1) {
            news[index] = { ...news[index], ...updatedNews };
            this.saveNews(news);
            console.log('✅ Noticia actualizada:', news[index].title);
            return news[index];
        }
        
        return null;
    }

    // Eliminar noticia
    deleteNews(id) {
        const news = this.getAllNews();
        const filteredNews = news.filter(n => n.id !== parseInt(id));
        this.saveNews(filteredNews);
        console.log('🗑️ Noticia eliminada:', id);
        return true;
    }

    // Obtener noticias por categoría
    getNewsByCategory(category) {
        return this.getAllNews().filter(news => news.category === category && news.status === 'published');
    }

    // Obtener estadísticas
    getStats() {
        const news = this.getAllNews();
        return {
            total: news.length,
            published: news.filter(n => n.status === 'published').length,
            featured: news.filter(n => n.featured).length,
            byCategory: {
                nacional: news.filter(n => n.category === 'nacional').length,
                internacional: news.filter(n => n.category === 'internacional').length,
                deportes: news.filter(n => n.category === 'deportes').length,
                tecnologia: news.filter(n => n.category === 'tecnologia').length,
                salud: news.filter(n => n.category === 'salud').length,
                economia: news.filter(n => n.category === 'economia').length,
                cultura: news.filter(n => n.category === 'cultura').length,
                educacion: news.filter(n => n.category === 'educacion').length,
                ciencia: news.filter(n => n.category === 'ciencia').length
            }
        };
    }
}

// Crear instancia global
window.newsDB = new NewsDatabase();

console.log('🗄️ Base de datos de noticias inicializada');
