// Datos de los proyectos
const projects = [
    {
        id: 1,
        title: "E-commerce Platform",
        description: "Plataforma de comercio electrónico con dashboard administrativo completo, sistema de pago integrado y gestión de inventario en tiempo real.",
        category: "web",
        image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=500&fit=crop",
        date: "2023-10-15",
        tags: ["React", "Node.js", "MongoDB", "Stripe"],
        featured: true,
        client: "TechStore Inc.",
        duration: "4 meses"
    },
    {
        id: 2,
        title: "App Fitness Tracker",
        description: "Aplicación móvil para seguimiento de entrenamientos y nutrición con integración de wearables y planificador de rutinas personalizadas.",
        category: "mobile",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=500&fit=crop",
        date: "2023-08-22",
        tags: ["React Native", "Firebase", "Redux"],
        featured: false,
        client: "FitLife",
        duration: "3 meses"
    },
    {
        id: 3,
        title: "Corporate Branding",
        description: "Identidad visual completa para empresa tecnológica incluyendo logo, sistema de colores, tipografía y guías de estilo.",
        category: "design",
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&h=500&fit=crop",
        date: "2023-09-30",
        tags: ["Branding", "Illustrator", "Photoshop"],
        featured: true,
        client: "Nexus Tech",
        duration: "2 meses"
    },
    {
        id: 4,
        title: "Analytics Dashboard",
        description: "Panel de control de analíticas con visualización de datos en tiempo real, reportes personalizables y predicciones basadas en IA.",
        category: "web",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop",
        date: "2023-07-10",
        tags: ["Vue.js", "D3.js", "Python", "Chart.js"],
        featured: false,
        client: "DataInsights Corp",
        duration: "5 meses"
    },
    {
        id: 5,
        title: "Social Network App",
        description: "Red social diseñada para conectar profesionales creativos con funcionalidades de portfolio, mensajería y colaboración.",
        category: "mobile",
        image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=500&fit=crop",
        date: "2023-11-05",
        tags: ["Flutter", "GraphQL", "AWS"],
        featured: true,
        client: "CreativeHub",
        duration: "6 meses"
    },
    {
        id: 6,
        title: "Modern UI Kit",
        description: "Sistema de diseño completo con componentes reutilizables, documentación detallada y ejemplos de implementación.",
        category: "design",
        image: "https://images.unsplash.com/photo-1558655146-364adaf1fcc9?w=800&h=500&fit=crop",
        date: "2023-06-18",
        tags: ["Figma", "Design Systems", "Prototyping"],
        featured: false,
        client: "DesignCo",
        duration: "1.5 meses"
    },
    {
        id: 7,
        title: "Creative Portfolio",
        description: "Portfolio interactivo para artista digital con galería dinámica, animaciones personalizadas y sistema de e-commerce integrado.",
        category: "web",
        image: "https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?w=800&h=500&fit=crop",
        date: "2023-12-01",
        tags: ["Three.js", "GSAP", "Next.js"],
        featured: true,
        client: "Marta Rodríguez",
        duration: "2 meses"
    },
    {
        id: 8,
        title: "Banking App",
        description: "Aplicación bancaria segura con gestión de cuentas, transacciones, inversiones y autenticación biométrica.",
        category: "mobile",
        image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?w=800&h=500&fit=crop",
        date: "2023-05-12",
        tags: ["Kotlin", "Swift", "Blockchain", "Security"],
        featured: false,
        client: "Global Bank",
        duration: "8 meses"
    },
    {
        id: 9,
        title: "Product Packaging",
        description: "Diseño de empaque minimalista para línea de productos premium con materiales ecológicos y acabados especiales.",
        category: "design",
        image: "https://images.unsplash.com/photo-1545235617-7a424c1a60cc?w=800&h=500&fit=crop",
        date: "2023-04-28",
        tags: ["Packaging", "3D Modeling", "Sustainability"],
        featured: false,
        client: "EcoLux",
        duration: "1 mes"
    }
];

// Variables globales
let currentFilter = 'all';
let currentView = 'grid';
let searchQuery = '';
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    renderProjects();
    setupEventListeners();
    updateStats();
});

// Renderizar proyectos
function renderProjects() {
    const container = document.getElementById('cards-container');
    const filterInfo = document.getElementById('filter-info');
    const noResults = document.getElementById('no-results');
    
    // Filtrar proyectos
    let filteredProjects = projects.filter(project => {
        const matchesFilter = currentFilter === 'all' || project.category === currentFilter;
        const matchesSearch = searchQuery === '' || 
            project.title.toLowerCase().includes(searchQuery) ||
            project.description.toLowerCase().includes(searchQuery) ||
            project.tags.some(tag => tag.toLowerCase().includes(searchQuery));
        
        return matchesFilter && matchesSearch;
    });
    
    // Actualizar información de filtro
    const showing = filteredProjects.length;
    const total = projects.length;
    filterInfo.innerHTML = `Mostrando <span>${showing}</span> de <span>${total}</span> proyectos`;
    
    // Mostrar/ocultar mensaje de no resultados
    if (filteredProjects.length === 0) {
        container.innerHTML = '';
        noResults.style.display = 'block';
        return;
    } else {
        noResults.style.display = 'none';
    }
    
    // Generar HTML de las tarjetas
    container.innerHTML = filteredProjects.map(project => {
        const isFavorite = favorites.includes(project.id);
        const date = new Date(project.date).toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        return `
            <div class="card ${currentView === 'list' ? 'list-card' : ''}" 
                 data-category="${project.category}" 
                 data-id="${project.id}">
                <div class="card-image">
                    <img src="${project.image}" alt="${project.title}" loading="lazy">
                    ${project.featured ? '<span class="featured-badge">Destacado</span>' : ''}
                    <div class="card-overlay">
                        <button class="btn" onclick="viewProjectDetails(${project.id})">
                            <i class="fas fa-eye"></i> Ver detalles
                        </button>
                    </div>
                </div>
                <div class="card-content">
                    <div class="card-header">
                        <span class="card-tag">${getCategoryName(project.category)}</span>
                        <button class="card-favorite ${isFavorite ? 'active' : ''}" 
                                onclick="toggleFavorite(${project.id})"
                                aria-label="${isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}">
                            <i class="${isFavorite ? 'fas' : 'far'} fa-heart"></i>
                        </button>
                    </div>
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="card-footer">
                        <span class="card-date"><i class="far fa-calendar"></i> ${date}</span>
                        <button class="btn" onclick="viewProjectDetails(${project.id})">
                            Ver proyecto <i class="fas fa-arrow-right"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    // Aplicar clase de vista
    container.className = `cards-grid ${currentView === 'list' ? 'list-view' : ''}`;
}

// Configurar event listeners
function setupEventListeners() {
    // Filtros
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-pressed', 'false');
            });
            
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
            currentFilter = btn.dataset.filter;
            renderProjects();
        });
    });
    
    // Búsqueda
    const searchInput = document.getElementById('search-input');
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            searchQuery = e.target.value.toLowerCase().trim();
            renderProjects();
        }, 300);
    });
    
    // Vistas
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentView = btn.dataset.view;
            renderProjects();
        });
    });
    
    // Modal
    const modal = document.getElementById('project-modal');
    const closeModal = document.querySelector('.modal-close');
    
    closeModal.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
    
    // Cerrar modal con Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// Ver detalles del proyecto
function viewProjectDetails(projectId) {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;
    
    const modal = document.getElementById('project-modal');
    const modalBody = document.querySelector('.modal-body');
    
    const date = new Date(project.date).toLocaleDateString('es-ES', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    modalBody.innerHTML = `
        <div class="modal-project">
            <div class="modal-header">
                <span class="modal-tag">${getCategoryName(project.category)}</span>
                ${project.featured ? '<span class="featured-badge">Destacado</span>' : ''}
            </div>
            <h2>${project.title}</h2>
            
            <div class="modal-image">
                <img src="${project.image}" alt="${project.title}">
            </div>
            
            <div class="modal-info">
                <div class="info-item">
                    <i class="far fa-calendar"></i>
                    <div>
                        <strong>Fecha de entrega:</strong>
                        <p>${date}</p>
                    </div>
                </div>
                <div class="info-item">
                    <i class="far fa-clock"></i>
                    <div>
                        <strong>Duración:</strong>
                        <p>${project.duration}</p>
                    </div>
                </div>
                <div class="info-item">
                    <i class="far fa-user"></i>
                    <div>
                        <strong>Cliente:</strong>
                        <p>${project.client}</p>
                    </div>
                </div>
            </div>
            
            <div class="modal-description">
                <h3>Descripción del proyecto</h3>
                <p>${project.description}</p>
            </div>
            
            <div class="modal-tags">
                <h3>Tecnologías utilizadas</h3>
                <div class="tags-container">
                    ${project.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
            
            <div class="modal-actions">
                <button class="btn btn-large" onclick="window.open('#', '_blank')">
                    <i class="fas fa-external-link-alt"></i> Ver proyecto en vivo
                </button>
                <button class="btn btn-secondary" onclick="toggleFavorite(${project.id})">
                    <i class="${favorites.includes(project.id) ? 'fas' : 'far'} fa-heart"></i>
                    ${favorites.includes(project.id) ? 'Quitar de favoritos' : 'Añadir a favoritos'}
                </button>
            </div>
        </div>
    `;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Alternar favoritos
function toggleFavorite(projectId) {
    const index = favorites.indexOf(projectId);
    
    if (index === -1) {
        favorites.push(projectId);
        showNotification('Proyecto añadido a favoritos', 'success');
    } else {
        favorites.splice(index, 1);
        showNotification('Proyecto eliminado de favoritos', 'info');
    }
    
    localStorage.setItem('favorites', JSON.stringify(favorites));
    renderProjects();
    updateStats();
}

// Actualizar estadísticas
function updateStats() {
    document.getElementById('total-projects').textContent = projects.length;
    document.getElementById('filter-count').textContent = 
        new Set(projects.map(p => p.category)).size;
}

// Obtener nombre de categoría
function getCategoryName(category) {
    const names = {
        web: 'Web',
        mobile: 'Móvil',
        design: 'Diseño'
    };
    return names[category] || category;
}

// Mostrar notificación
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    // Animación de entrada
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Eliminar después de 3 segundos
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Añadir estilos para notificaciones
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        border-radius: 12px;
        background: white;
        box-shadow: 0 10px 25px rgba(0,0,0,0.15);
        display: flex;
        align-items: center;
        gap: 0.75rem;
        z-index: 1001;
        transform: translateX(150%);
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        max-width: 350px;
    }
    
    .notification.show {
        transform: translateX(0);
    }
    
    .notification-success {
        border-left: 4px solid var(--success);
    }
    
    .notification-info {
        border-left: 4px solid var(--primary);
    }
    
    .notification i {
        font-size: 1.2rem;
    }
    
    .notification-success i {
        color: var(--success);
    }
    
    .notification-info i {
        color: var(--primary);
    }
    
    @media (max-width: 768px) {
        .notification {
            top: auto;
            bottom: 20px;
            right: 20px;
            left: 20px;
            max-width: none;
        }
    }
`;
document.head.appendChild(notificationStyles);