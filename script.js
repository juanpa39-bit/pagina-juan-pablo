// Obtener elementos
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

// Agregar evento al botón del menú
menuToggle.addEventListener("click", function() {
    // Alternar la clase 'active' en el menú
    menu.classList.toggle("active");
});

// Cerrar el menú cuando se hace clic en un enlace
const menuLinks = menu.querySelectorAll("a");
menuLinks.forEach(link => {
    link.addEventListener("click", function() {
        menu.classList.remove("active");
    });
});
