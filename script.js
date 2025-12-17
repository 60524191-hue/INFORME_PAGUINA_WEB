// JavaScript para CuyVentas

document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling para los enlaces del navbar
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70; // Ajuste para navbar fijo
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Carrito de compras simple
    let carrito = [];
    let total = 0;

    // Función para agregar productos al carrito
    function agregarAlCarrito(nombre, precio) {
        const producto = {
            id: Date.now(),
            nombre: nombre,
            precio: precio,
            cantidad: 1
        };

        // Verificar si el producto ya existe en el carrito
        const productoExistente = carrito.find(item => item.nombre === nombre);
        
        if (productoExistente) {
            productoExistente.cantidad++;
        } else {
            carrito.push(producto);
        }

        actualizarCarrito();
        mostrarNotificacion(`${nombre} agregado al carrito`);
    }

    // Función para actualizar el carrito
    function actualizarCarrito() {
        total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
        
        // Actualizar contador del carrito (si existe)
        const contadorCarrito = document.querySelector('.carrito-contador');
        if (contadorCarrito) {
            const totalItems = carrito.reduce((sum, item) => sum + item.cantidad, 0);
            contadorCarrito.textContent = totalItems;
        }
    }

    // Función para mostrar notificaciones
    function mostrarNotificacion(mensaje) {
        // Crear elemento de notificación
        const notificacion = document.createElement('div');
        notificacion.className = 'alert alert-success position-fixed';
        notificacion.style.cssText = `
            top: 100px;
            right: 20px;
            z-index: 9999;
            min-width: 300px;
            animation: slideInRight 0.5s ease-out;
        `;
        notificacion.innerHTML = `
            <i class="fas fa-check-circle me-2"></i>
            ${mensaje}
            <button type="button" class="btn-close ms-2" data-bs-dismiss="alert"></button>
        `;

        document.body.appendChild(notificacion);

        // Remover notificación después de 3 segundos
        setTimeout(() => {
            if (notificacion.parentNode) {
                notificacion.remove();
            }
        }, 3000);
    }

    // Event listeners para botones "Agregar al Carrito"
    const botonesAgregar = document.querySelectorAll('.btn-success');
    
    botonesAgregar.forEach(boton => {
        if (boton.textContent.includes('Agregar al Carrito')) {
            boton.addEventListener('click', function() {
                const card = this.closest('.card');
                const nombre = card.querySelector('.card-title').textContent;
                const precioTexto = card.querySelector('.text-success').textContent;
                const precio = parseFloat(precioTexto.replace('S/. ', ''));
                
                agregarAlCarrito(nombre, precio);
            });
        }
    });

    // Formulario de contacto
    const formularioContacto = document.querySelector('#contacto form');
    
    if (formularioContacto) {
        formularioContacto.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Obtener datos del formulario
            const nombre = document.getElementById('nombre').value;
            const telefono = document.getElementById('telefono').value;
            const email = document.getElementById('email').value;
            const mensaje = document.getElementById('mensaje').value;
            
            // Validación básica
            if (!nombre || !telefono || !email) {
                mostrarNotificacion('Por favor, completa todos los campos obligatorios');
                return;
            }
            
            // Simular envío del formulario
            mostrarNotificacion('¡Mensaje enviado correctamente! Te contactaremos pronto.');
            
            // Limpiar formulario
            formularioContacto.reset();
        });
    }

    // Animaciones al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('loading');
            }
        });
    }, observerOptions);

    // Observar elementos para animaciones
    const elementsToAnimate = document.querySelectorAll('.card, .feature-icon, .contact-info');
    elementsToAnimate.forEach(el => observer.observe(el));

    // Navbar activo según sección
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});

// Función para mostrar/ocultar carrito (para implementar más tarde)
function toggleCarrito() {
    console.log('Carrito clickeado - Funcionalidad por implementar');
}

// CSS adicional para animaciones
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    .navbar-nav .nav-link.active {
        color: #ffc107 !important;
        font-weight: 600;
    }
`;
document.head.appendChild(style);