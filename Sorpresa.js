// --- SECCIÓN: CARTA Y RETRATO ---

// Elementos de la Carta
const regalo = document.querySelector(".regalo");
const regalos = document.querySelector(".regalos");
const modalCarta = document.getElementById("modalCarta");

// Elementos del Retrato (Nueva funcionalidad)
const retratoDisparador = document.querySelector(".retrato-disparador");
const modalFoto = document.getElementById("modalFoto");

// Función para abrir la Carta
[regalo, regalos].forEach(elemento => {
    elemento.addEventListener("click", () => {
        modalCarta.classList.add("activo");
    });
});

// Función para cerrar la Carta
modalCarta.addEventListener("click", () => {
    modalCarta.classList.remove("activo");
});

// Función para abrir el Retrato
retratoDisparador.addEventListener("click", () => {
    modalFoto.classList.add("activo");
});

// Función para cerrar el Retrato
modalFoto.addEventListener("click", () => {
    modalFoto.classList.remove("activo");
});


// --- SECCIÓN: VELA, SOPLIDO Y CANCIÓN ---

const overlay = document.querySelector(".overlay");
const soplido = document.getElementById("soplido");
const cancion = document.getElementById("cancion");
const llama = document.querySelector(".llama");

llama.addEventListener("click", () => {
    // Reproducir soplido
    soplido.currentTime = 0;
    soplido.play();

    // Iniciar animación de apagar
    llama.style.animation = "apagar 0.5s forwards"; 

    // Esperar 1 segundo para la transición
    setTimeout(() => {
        cancion.currentTime = 0;
        cancion.play();
        overlay.classList.add("hidden"); // Quita el fondo oscuro
    }, 1000);
});
