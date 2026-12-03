// Tema claro/oscuro. Sin elección guardada, sigue al sistema; el botón alterna y lo recuerda.
(function () {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const actual = () => root.getAttribute('data-theme') || (media.matches ? 'dark' : 'light');

    function guardar(tema) {
        try { localStorage.setItem('theme', tema); } catch (e) { /* modo privado: no pasa nada */ }
    }

    document.addEventListener('DOMContentLoaded', () => {
        const boton = document.querySelector('.theme-toggle');
        if (!boton) return;
        boton.addEventListener('click', () => {
            const nuevo = actual() === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', nuevo);
            guardar(nuevo);
        });
    });
})();
