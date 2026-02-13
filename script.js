/* =====================================================
   RIME Landing - JavaScript
   GurIT Gestión | lasgurit@gmail.com
   ===================================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // ===== 1. THEME TOGGLE (Claro/Oscuro) =====
    const themeToggle = document.getElementById('themeToggle');
    const toggleIcon = themeToggle.querySelector('.toggle-icon');
    
    // Recuperar preferencia guardada o detectar preferencia del sistema
    const savedTheme = localStorage.getItem('rime-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const defaultTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    
    applyTheme(defaultTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(newTheme);
    });

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('rime-theme', theme);
        toggleIcon.textContent = theme === 'dark' ? '🌙' : '☀️';
        
        // Actualizar aria-label para accesibilidad
        const label = theme === 'dark' 
            ? 'Cambiar a modo claro' 
            : 'Cambiar a modo oscuro';
        themeToggle.setAttribute('aria-label', label);
    }

    // Escuchar cambios en preferencia del sistema
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('rime-theme')) {
            applyTheme(e.matches ? 'dark' : 'light');
        }
    });

    // ===== 2. NAVBAR SCROLL EFFECT =====
    const navbar = document.getElementById('navbar');
    
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleNavbarScroll, { passive: true });
    handleNavbarScroll(); // Check initial state

    // ===== 3. MOBILE MENU =====
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.querySelector('.nav-links');
    
    // Create overlay
    const menuOverlay = document.createElement('div');
    menuOverlay.className = 'menu-overlay';
    menuOverlay.setAttribute('aria-hidden', 'true');
    document.body.appendChild(menuOverlay);

    function toggleMenu() {
        const isOpen = navLinks.classList.contains('show');
        
        menuToggle.classList.toggle('active');
        navLinks.classList.toggle('show');
        menuOverlay.classList.toggle('show');
        document.body.classList.toggle('menu-open');
        
        // Accesibilidad
        menuToggle.setAttribute('aria-expanded', !isOpen);
        menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
    }

    menuToggle.addEventListener('click', toggleMenu);
    menuOverlay.addEventListener('click', toggleMenu);

    // Cerrar menú al hacer clic en un link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('show')) {
                toggleMenu();
            }
        });
    });

    // Cerrar menú con Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('show')) {
            toggleMenu();
            menuToggle.focus();
        }
    });

    // ===== 4. SMOOTH SCROLL =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            
            if (target) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Mover foco para accesibilidad
                target.setAttribute('tabindex', '-1');
                target.focus({ preventScroll: true });
            }
        });
    });

    // ===== 5. ANIMATE ON SCROLL =====
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });

    // ===== 6. STATS COUNTER ANIMATION =====
    function animateCounter(element, target, suffix = '') {
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target + suffix;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current) + suffix;
            }
        }, 16);
    }

    const statsSection = document.querySelector('.stats');
    let statsAnimated = false;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                
                document.querySelectorAll('.stat-number').forEach(stat => {
                    const text = stat.textContent.trim();
                    
                    if (text.includes('%')) {
                        const target = parseInt(text);
                        stat.textContent = '0%';
                        setTimeout(() => animateCounter(stat, target, '%'), 200);
                    } else if (text === '0') {
                        // Keep as is
                    } else if (text.includes('/')) {
                        // Keep as is (24/7)
                        stat.style.opacity = '0';
                        setTimeout(() => {
                            stat.style.transition = 'opacity 0.8s ease';
                            stat.style.opacity = '1';
                        }, 200);
                    }
                });
            }
        });
    }, { threshold: 0.3 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // ===== 7. DEMO PLACEHOLDER =====
    const demoPlaceholder = document.getElementById('demoPlaceholder');
    
    if (demoPlaceholder) {
        function playDemo() {
            // Por ahora solo muestra un mensaje
            // Reemplazar con video real cuando esté disponible
            alert('¡Demo próximamente! Contactanos para una demostración personalizada.');
            
            // Cuando tengas el video, usar este código:
            /*
            const wrapper = demoPlaceholder.parentElement;
            wrapper.innerHTML = `
                <video autoplay loop muted playsinline controls style="width:100%; border-radius:16px;">
                    <source src="demo.mp4" type="video/mp4">
                </video>
            `;
            */
        }

        demoPlaceholder.addEventListener('click', playDemo);
        demoPlaceholder.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                playDemo();
            }
        });
    }

    // ===== 8. CONTACT FORM =====
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nombre = document.getElementById('nombre').value.trim();
            const telefono = document.getElementById('telefono').value.trim();
            const local = document.getElementById('local')?.value.trim() || '';
            const mensaje = document.getElementById('mensaje')?.value.trim() || '';
            
            // Validación básica
            if (!nombre || !telefono) {
                showNotification('Por favor completá los campos obligatorios.', 'error');
                return;
            }
            
            // Construir email
            const body = `Hola GurIT!

Soy ${nombre} y estoy interesado/a en RIME.

📞 Mi WhatsApp: ${telefono}
🏪 Mi local: ${local || 'No especificado'}

Mensaje:
${mensaje || 'Me gustaría recibir más información sobre RIME.'}

¡Gracias!`;

            const mailtoLink = `mailto:lasgurit@gmail.com?subject=Consulta RIME - ${nombre}&body=${encodeURIComponent(body)}`;
            
            // Feedback visual
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.textContent;
            
            btn.textContent = '🚀 Abriendo correo...';
            btn.disabled = true;
            
            setTimeout(() => {
                window.location.href = mailtoLink;
                
                btn.textContent = originalText;
                btn.disabled = false;
                contactForm.reset();
                
                showNotification('¡Gracias! Se abrió tu cliente de email. Enviá el mensaje para contactarnos.', 'success');
            }, 800);
        });
    }

    // ===== 9. NOTIFICATION SYSTEM =====
    function showNotification(message, type = 'success') {
        // Remover notificación existente
        const existing = document.querySelector('.notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.setAttribute('role', 'alert');
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close" aria-label="Cerrar">&times;</button>
        `;

        // Estilos inline para no depender de CSS adicional
        const bgColor = type === 'success' ? '#9DC653' : '#ef4444';
        notification.style.cssText = `
            position: fixed;
            bottom: 100px;
            right: 2rem;
            left: 2rem;
            max-width: 400px;
            margin-left: auto;
            padding: 1rem 1.5rem;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            font-family: 'Inter', sans-serif;
            font-size: 0.95rem;
            z-index: 2000;
            animation: slideUp 0.3s ease;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
            background: ${bgColor};
            color: white;
        `;

        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.style.cssText = `
            background: none;
            border: none;
            font-size: 1.5rem;
            cursor: pointer;
            color: white;
            opacity: 0.8;
            padding: 0;
        `;

        // Agregar keyframes si no existen
        if (!document.querySelector('#notification-keyframes')) {
            const style = document.createElement('style');
            style.id = 'notification-keyframes';
            style.textContent = `
                @keyframes slideUp {
                    from { transform: translateY(100%); opacity: 0; }
                    to { transform: translateY(0); opacity: 1; }
                }
            `;
            document.head.appendChild(style);
        }

        document.body.appendChild(notification);

        closeBtn.addEventListener('click', () => notification.remove());
        setTimeout(() => notification.remove(), 6000);
    }

    // ===== 10. MOCKUP HOVER EFFECTS =====
    document.querySelectorAll('.mesa-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    // ===== 11. PRINT STYLES HELPER =====
    // Detectar si el usuario quiere imprimir
    window.addEventListener('beforeprint', () => {
        document.body.setAttribute('data-theme', 'light');
    });

});

// ===== ACCESSIBILITY: Trap focus in mobile menu =====
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    lastFocusable.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    firstFocusable.focus();
                    e.preventDefault();
                }
            }
        }
    });
}
