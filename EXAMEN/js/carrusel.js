let indiceSlide = 0;

function moverCarrusel(n) {
    indiceSlide += n;
    mostrarSlide();
}

function irAlSlide(n) {
    indiceSlide = n;
    mostrarSlide();
}

// Función principal que muestra el slide correcto y actualiza indicadores
function mostrarSlide() {
    let slides = document.querySelectorAll('.carousel-slide');
    let dots = document.querySelectorAll('.dot');

    // Control de límites: si llega al final, vuelve al inicio
    if (indiceSlide >= slides.length) {
        indiceSlide = 0;
    }
    if (indiceSlide < 0) {
        indiceSlide = slides.length - 1;
    }

    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    slides[indiceSlide].classList.add('active');
    dots[indiceSlide].classList.add('active');
}
