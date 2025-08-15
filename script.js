/* ----------------------------
   Slider con fade y controles
---------------------------- */
const slides = document.querySelectorAll('.slide');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
let index = 0;
let interval = null;

// Mostrar slide con fade
function showSlide(i) {
    slides.forEach((slide, idx) => {
        slide.style.opacity = 0;
        slide.style.zIndex = 0;
    });
    slides[i].style.opacity = 1;
    slides[i].style.zIndex = 1;
    index = i;
}

// Siguiente y anterior slide
function nextSlide() {
    index = (index + 1) % slides.length;
    showSlide(index);
}

function prevSlide() {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
}

// Eventos de controles
if(next && prev) {
    next.addEventListener('click', () => {
        nextSlide();
        resetInterval();
    });

    prev.addEventListener('click', () => {
        prevSlide();
        resetInterval();
    });
}

// Slider automático
function startInterval() {
    interval = setInterval(nextSlide, 5000);
}

function resetInterval() {
    clearInterval(interval);
    startInterval();
}

// Inicialización del slider
slides.forEach(slide => {
    slide.style.transition = 'opacity 1s ease-in-out';
    slide.style.position = 'absolute';
    slide.style.top = 0;
    slide.style.left = 0;
    slide.style.width = '100%';
});
showSlide(index);
startInterval();

/* ----------------------------
   Menú hamburguesa
---------------------------- */
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('show');
});

/* ----------------------------
   Función envío WhatsApp
---------------------------- */
function enviarWhats(nombre, mensaje) {
    const numeroWhats = '9931387917';
    const urlWhats = `https://wa.me/${numeroWhats}?text=${encodeURIComponent(mensaje)}`;
    window.open(urlWhats, '_blank');
}

/* ----------------------------
   Formulario Encuentra tu pieza
---------------------------- */
const piezaForm = document.getElementById('piezaForm');
if(piezaForm){
    piezaForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const nombre = document.getElementById('nombre').value.trim();
        const correo = document.getElementById('correo').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        const marca = document.getElementById('marca').value.trim();
        const modelo = document.getElementById('modelo').value.trim();
        const pieza = document.getElementById('piezaBuscada').value.trim();
        const comentarios = document.getElementById('comentarios').value.trim();

        if(nombre === '' || correo === '' || pieza === '') {
            alert('Por favor completa los campos requeridos.');
            return;
        }

        const mensaje = `Hola, soy ${nombre}. Correo: ${correo}. Tel: ${telefono}. Marca: ${marca}. Modelo/Año: ${modelo}. Pieza: ${pieza}. Comentarios: ${comentarios}`;
        enviarWhats(nombre, mensaje);
        piezaForm.reset();
    });
}

/* ----------------------------
   Formulario Contacto
---------------------------- */
const contactoForm = document.getElementById('contactoForm');
if(contactoForm){
    contactoForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const nombre = document.getElementById('contactoNombre').value.trim();
        const correo = document.getElementById('contactoCorreo').value.trim();
        const telefono = document.getElementById('contactoTelefono').value.trim();
        const mensajeForm = document.getElementById('contactoMensaje').value.trim();

        if(nombre === '' || correo === '') {
            alert('Por favor completa los campos requeridos.');
            return;
        }

        const mensaje = `Hola, soy ${nombre}. Correo: ${correo}. Tel: ${telefono}. Mensaje: ${mensajeForm}`;
        enviarWhats(nombre, mensaje);
        contactoForm.reset();
    });
}
