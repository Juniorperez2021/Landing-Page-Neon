document.addEventListener('DOMContentLoaded', () => {

    // --- CURSOR PERSONALIZADO ---
    const cursor = document.querySelector('.cursor');
    const interactiveElements = document.querySelectorAll('a, button, .social-media a, .theme-btn');

    document.addEventListener('mousemove', e => {
        cursor.setAttribute('style', `top: ${e.pageY}px; left: ${e.pageX}px;`);
    });

    interactiveElements.forEach(el => {
        el.addEventListener('mouseover', () => {
            cursor.classList.add('hovered');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hovered');
        });
    });

    // --- EFECTO DE ESCRITURA CON TYPED.JS ---
    const typed = new Typed(".multiple-text", {
        strings: ["Desarrollador Frontend", "Diseñador UI/UX", "Creador de Contenido", "Escritor"],
        typeSpeed: 80, 
        backSpeed: 80,
        backDelay: 1200,
        loop: true,
        cursorChar: '_',
    });

    // --- INICIALIZACIÓN DE VANILLA-TILT.JS ---
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelector(".home-img"), {
            max: 10,
            speed: 400,
            glare: true,
            "max-glare": 0.3,
            scale: 1.05
        });
    } else {
        console.error("VanillaTilt.js no está cargado.");
    }
});