
// MENÚ PARA CELULARES

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    const abierto = nav.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", abierto);
    menuToggle.textContent = abierto ? "✕" : "☰";
});

// CERRAR MENÚ AL SELECCIONAR UNA SECCIÓN

document.querySelectorAll("#nav a").forEach(enlace => {
    enlace.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// AÑO AUTOMÁTICO

document.getElementById("year").textContent =
    new Date().getFullYear();

// CONFIGURACIÓN DE WHATSAPP

const numeroWhatsApp = "7531394589";

const mensaje = "Hola, me gustaría conocer el menú de Sabor Mexicano.";

const enlaceWhatsApp =
    `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;

document.getElementById("whatsappButton").href = enlaceWhatsApp;