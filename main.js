document.addEventListener('DOMContentLoaded', () => {
    // ---------- Menú en teléfono ----------
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const cerrarMenu = () => { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); };
    burger.addEventListener('click', () => {
        const abierto = nav.classList.toggle('open');
        burger.setAttribute('aria-expanded', String(abierto));
    });
    nav.querySelectorAll('a').forEach((a) => a.addEventListener('click', cerrarMenu));
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-bar')) cerrarMenu();
    });

    // ---------- Aparición al hacer scroll ----------
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entradas) => {
            entradas.forEach((en) => {
                if (en.isIntersecting) {
                    en.target.classList.add('visible');
                    io.unobserve(en.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        reveals.forEach((el) => io.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add('visible'));
    }

    // ---------- Sección activa en la navegación ----------
    const enlaces = [...document.querySelectorAll('.nav-links a')];
    const secciones = enlaces.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    function marcarActiva() {
        let actual = null;
        for (const s of secciones) if (s.getBoundingClientRect().top <= 140) actual = s.id;
        enlaces.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${actual}`));
    }
    window.addEventListener('scroll', marcarActiva, { passive: true });
    marcarActiva();

    // ---------- Brillo del vidrio que sigue al cursor ----------
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        document.querySelectorAll('.glass').forEach((el) => {
            el.addEventListener('pointermove', (e) => {
                const r = el.getBoundingClientRect();
                el.style.setProperty('--mx', `${e.clientX - r.left}px`);
                el.style.setProperty('--my', `${e.clientY - r.top}px`);
            });
        });
    }

    // ---------- Formulario: abre el correo con el mensaje listo ----------
    // El sitio no tiene servidor, así que en lugar de fingir que "se envió", se abre la app de correo.
    // Textos en el idioma elegido (i18n.js); si no cargó, en inglés
    const EN = {
        formError: 'Please fill in your name, a valid email and a message.',
        formOk: "Your email app should open with the message ready. If it doesn't, write to jcferrere1032@gmail.com.",
        subject: 'Portfolio contact from',
    };
    const t = (k) => (window.i18n && window.i18n.t(k)) || EN[k];
    const form = document.querySelector('.contact-form');
    const nota = form && form.querySelector('.form-note');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const campos = form.elements;
            const nombre = campos.namedItem('name').value.trim();
            const correo = campos.namedItem('email').value.trim();
            const mensaje = campos.namedItem('message').value.trim();
            if (!nombre || !mensaje || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
                nota.textContent = t('formError');
                nota.classList.add('error');
                return;
            }
            nota.classList.remove('error');
            const asunto = encodeURIComponent(`${t('subject')} ${nombre}`);
            const cuerpo = encodeURIComponent(`${mensaje}\n\n${nombre}\n${correo}`);
            window.location.href = `mailto:jcferrere1032@gmail.com?subject=${asunto}&body=${cuerpo}`;
            nota.textContent = t('formOk');
        });
    }

    // ---------- Año del pie ----------
    const year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
});
