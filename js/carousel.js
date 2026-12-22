// ========== CARRUSEL DE IMÁGENES ==========
let currentIndex = 0;
const slider = document.getElementById('slider');
const slidesContainer = document.getElementById('slides');
const totalSlides = slidesContainer ? slidesContainer.children.length : 0;
const dots = document.querySelectorAll('.dot');
let isDragging = false;
let startX = 0;
let currentTranslate = 0;
let prevTranslate = 0;
let animationID = 0;
let timer;

function getSlideWidth() {
    return slider ? slider.clientWidth : window.innerWidth;
}

function actualizarCarrusel() {
    if (!slidesContainer || totalSlides === 0) return;
    currentTranslate = currentIndex * -getSlideWidth();
    prevTranslate = currentTranslate;
    setSliderPosition();
    if (dots) {
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === currentIndex);
        });
    }
}

function setSliderPosition() {
    if (slidesContainer) {
        slidesContainer.style.transform = `translateX(${currentTranslate}px)`;
    }
}

function irASlide(idx) {
    if (!slidesContainer || totalSlides === 0) return;
    currentIndex = Math.max(0, Math.min(idx, totalSlides - 1));
    slidesContainer.style.transition = 'transform 0.5s cubic-bezier(0,.51,.07,.04)';
    actualizarCarrusel();
    reiniciarTimer();
}

function siguienteSlide() {
    if (totalSlides === 0) return;
    currentIndex = (currentIndex + 1) % totalSlides;
    irASlide(currentIndex);
}

function reiniciarTimer() {
    if (timer) clearInterval(timer);
    if (totalSlides > 1) {
        timer = setInterval(siguienteSlide, 6000);
    }
}

function touchStart(event) {
    if (!slidesContainer || !event.touches.length) return;
    isDragging = true;
    startX = event.touches[0].clientX;
    clearInterval(timer);
    slidesContainer.style.transition = 'none';
    animationID = requestAnimationFrame(animation);
}

function touchMove(event) {
    if (!slidesContainer || !isDragging || !event.touches.length) return;
    const currentX = event.touches[0].clientX;
    const diff = currentX - startX;
    
    if ((currentIndex === 0 && diff > 0) || (currentIndex === totalSlides - 1 && diff < 0)) {
        currentTranslate = prevTranslate + diff * 0.2;
    } else {
        currentTranslate = prevTranslate + diff;
    }
}

function touchEnd() {
    if (!slidesContainer || !isDragging) return;
    isDragging = false;
    cancelAnimationFrame(animationID);
    const movedBy = currentTranslate - prevTranslate;
    
    if (movedBy < -70 && currentIndex < totalSlides - 1) currentIndex += 1;
    if (movedBy > 70 && currentIndex > 0) currentIndex -= 1;
    
    irASlide(currentIndex);
}

function animation() {
    setSliderPosition();
    if (isDragging) requestAnimationFrame(animation);
}

if (slider && slidesContainer) {
    slider.addEventListener('touchstart', touchStart, { passive: true });
    slider.addEventListener('touchend', touchEnd, { passive: true });
    slider.addEventListener('touchmove', touchMove, { passive: true });
    window.addEventListener('resize', actualizarCarrusel);
    reiniciarTimer();
}