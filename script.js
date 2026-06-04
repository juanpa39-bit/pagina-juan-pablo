// Obtener elementos
const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");
const profileCard = document.querySelector(".profile-card");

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

// Efecto de tarjeta para dispositivos móviles (touch)
if (profileCard) {
    let isCardActive = false;

    profileCard.addEventListener("touchstart", function(e) {
        isCardActive = true;
        profileCard.classList.add("card-active");
    });

    profileCard.addEventListener("touchend", function(e) {
        isCardActive = false;
        profileCard.classList.remove("card-active");
    });

    // También permitir click en desktop
    profileCard.addEventListener("click", function() {
        isCardActive = !isCardActive;
        if (isCardActive) {
            profileCard.classList.add("card-active");
        } else {
            profileCard.classList.remove("card-active");
        }
    });
}
