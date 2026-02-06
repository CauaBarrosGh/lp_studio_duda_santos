// ==================== CONFIGURAÇÃO DE SERVIÇOS ====================
const servicos = [
    {
        icon: 'fa-gem',
        titulo: 'Alongamento de Unhas',
        descricao: 'Unhas alongadas e perfeitas com gel ou fibra de vidro',
        preco: 'A partir de R$ 180',
        beneficios: ['Técnicas modernas', 'Durabilidade garantida', 'Resultado natural'],
        whatsappMsg: 'Olá! Gostaria de agendar um Alongamento de Unha'
    },
    {
        icon: 'fa-hand-sparkles',
        titulo: 'Manicure',
        descricao: 'Cuidado completo com as unhas usando produtos de alta qualidade',
        preco: 'A partir de R$ 35',
        beneficios: ['Esmaltação impecável', 'Cutilagem profissional', 'Produtos premium'],
        whatsappMsg: 'Olá! Gostaria de agendar uma Manicure'
    },
    {
        icon: 'fa-spa',
        titulo: 'Pedicure',
        descricao: 'Tratamento completo para pés com técnicas relaxantes',
        preco: 'A partir de R$ 40',
        beneficios: ['Esfoliação', 'Hidratação profunda', 'Esmaltação perfeita'],
        whatsappMsg: 'Olá! Gostaria de agendar uma Pedicure'
    },
    {
        icon: 'fa-star',
        titulo: 'Spa dos Pés',
        descricao: 'Experiência completa de relaxamento e cuidado com seus pés',
        preco: 'A partir de R$ 60',
        beneficios: ['Massagem relaxante', 'Produtos especiais', 'Cuidado completo'],
        whatsappMsg: 'Olá! Gostaria de agendar um Spa dos Pés'
    },
    {
        icon: 'fa-eye',
        titulo: 'Design de Sobrancelhas',
        descricao: 'Harmonização facial com técnicas exclusivas para realçar seu olhar',
        preco: 'A partir de R$ 30',
        beneficios: ['Henna de alta qualidade', 'Design personalizado', 'Duração prolongada'],
        whatsappMsg: 'Olá! Gostaria de agendar um Design de Sobrancelhas'
    },
    {
        icon: 'fa-fan',
        titulo: 'Extensão de Cílios',
        descricao: 'Cílios volumosos e naturais com técnicas fio a fio e volume russo',
        preco: 'A partir de R$ 120',
        beneficios: ['Efeito natural', 'Fios premium', 'Duração de 3-4 semanas'],
        whatsappMsg: 'Olá! Gostaria de agendar uma Extensão de Cílios'
    }
];

// ==================== FUNÇÕES DE INICIALIZAÇÃO ====================

// Carregar serviços dinamicamente
function carregarServicos() {
    const container = document.getElementById('servicos-grid');
    
    servicos.forEach((servico, index) => {
        const servicoCard = `
            <div class="service-card bg-white rounded-2xl p-8 shadow-lg reveal" style="animation-delay: ${index * 100}ms">
                <div class="w-16 h-16 bg-gradient-to-br from-rose-gold to-rose-dust rounded-2xl flex items-center justify-center mb-6 transform hover:rotate-12 transition-transform">
                    <i class="fas ${servico.icon} text-white text-2xl"></i>
                </div>
                
                <h3 class="font-display text-2xl font-semibold text-gray-900 mb-3">
                    ${servico.titulo}
                </h3>
                
                <p class="text-gray-600 mb-4 leading-relaxed">
                    ${servico.descricao}
                </p>
                
                <ul class="space-y-2 mb-6">
                    ${servico.beneficios.map(beneficio => `
                        <li class="flex items-center gap-2 text-sm text-gray-600">
                            <i class="fas fa-check text-rose-deep text-xs"></i>
                            ${beneficio}
                        </li>
                    `).join('')}
                </ul>
                
                <div class="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span class="font-display text-xl font-semibold text-rose-deep">
                        ${servico.preco}
                    </span>
                    <a href="https://api.whatsapp.com/send?phone=5511912532971&text=${encodeURIComponent(servico.whatsappMsg)}"
                       target="_blank"
                       class="inline-flex items-center gap-2 text-sm font-semibold text-rose-deep hover:text-rose-deep/80 transition-colors group">
                        Agendar
                        <i class="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
                    </a>
                </div>
            </div>
        `;
        
        container.innerHTML += servicoCard;
    });
}

// ==================== SCROLL REVEAL ANIMATION ====================
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        
        revealElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const revealPoint = 100;
            
            if (elementTop < windowHeight - revealPoint) {
                element.classList.add('active');
            }
        });
    };
    
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Initial check
}

// ==================== NAVBAR SCROLL EFFECT ====================
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
}

// ==================== MOBILE MENU ====================
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = mobileMenu.querySelectorAll('a');
    
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        
        // Animate icon
        const icon = mobileMenuBtn.querySelector('svg path');
        if (!mobileMenu.classList.contains('hidden')) {
            mobileMenuBtn.innerHTML = `
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            `;
        } else {
            mobileMenuBtn.innerHTML = `
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
            `;
        }
    });
    
    // Close menu on link click
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenuBtn.innerHTML = `
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                </svg>
            `;
        });
    });
}

// ==================== SMOOTH SCROLL ====================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==================== COUNTER ANIMATION ====================
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const duration = 2000; // 2 seconds
    
    counters.forEach(counter => {
        const target = parseInt(counter.textContent.replace(/[^0-9]/g, ''));
        const increment = target / (duration / 16); // 60 FPS
        let current = 0;
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const updateCounter = () => {
                        current += increment;
                        if (current < target) {
                            counter.textContent = Math.ceil(current) + (counter.textContent.includes('+') ? '+' : '') + (counter.textContent.includes('%') ? '%' : '');
                            requestAnimationFrame(updateCounter);
                        } else {
                            counter.textContent = target + (counter.textContent.includes('+') ? '+' : '') + (counter.textContent.includes('%') ? '%' : '');
                        }
                    };
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(counter);
    });
}

// ==================== LAZY LOADING DE IMAGENS ====================
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('animate-fadeIn');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ==================== ACCESSIBILITY ====================
function initAccessibility() {
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });
    
    document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
    });
}

// ==================== INICIALIZAÇÃO PRINCIPAL ====================
document.addEventListener('DOMContentLoaded', function() {
    // Ano atual no footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Carregar serviços
    carregarServicos();
    
    // Inicializar funcionalidades
    initScrollReveal();
    initNavbarScroll();
    initMobileMenu();
    initSmoothScroll();
    initConversionTracking();
    animateCounters();
    initLazyLoading();
    initPerformanceMonitoring();
    initAccessibility();
    
    // Loading completo
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });
});

// ==================== UTILITÁRIOS ====================

// Debounce para otimizar scroll events
function debounce(func, wait = 20) {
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

// Aplicar debounce aos eventos de scroll
window.addEventListener('scroll', debounce(() => {
    // Scroll handlers aqui
}, 10));