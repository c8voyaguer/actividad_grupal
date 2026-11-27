// =====================================================
// CARRUSEL INFINITO DEL CATÁLOGO
// =====================================================

(function initInfiniteCarousel() {

    const track = document.getElementById('catalogTrack');
    const prevBtn = document.getElementById('prevCatalogBtn');
    const nextBtn = document.getElementById('nextCatalogBtn');
    const container = document.getElementById('catalogCarouselSection');
    const wrapper = document.getElementById('carouselWrapper');

    if (!track || !prevBtn || !nextBtn || !wrapper) return;

    // =====================================================
    // CONFIGURACIÓN INICIAL
    // =====================================================

    const originalItems = Array.from(track.children);
    const count = originalItems.length;

    if (count === 0) return;

    // =====================================================
    // CREACIÓN DE CLONES
    // =====================================================

    originalItems.forEach(item => {

        const cloneBefore = item.cloneNode(true);

        cloneBefore.classList.add('clone-before');
        cloneBefore.setAttribute('aria-hidden', 'true');

        track.insertBefore(cloneBefore, track.firstChild);

    });

    originalItems.forEach(item => {

        const cloneAfter = item.cloneNode(true);

        cloneAfter.classList.add('clone-after');
        cloneAfter.setAttribute('aria-hidden', 'true');

        track.appendChild(cloneAfter);

    });

    // =====================================================
    // VARIABLES DEL CARRUSEL
    // =====================================================

    let currentIndex = count;
    let isTransitioning = false;
    let autoplayTimer = null;

    const AUTOPLAY_INTERVAL = 3800;
    const ANIMATION_DURATION = 450;

    // =====================================================
    // ANCHO DE LAS TARJETAS
    // =====================================================

    function getSlideWidth() {

        const slide = track.querySelector('.carousel-slide-item');

        return slide ? slide.getBoundingClientRect().width : 300;

    }

    // =====================================================
    // ACTUALIZAR POSICIÓN
    // =====================================================

    function updateTrackPosition(withTransition = true) {

        const slideWidth = getSlideWidth();

        if (withTransition) {

            track.style.transition = `transform ${ANIMATION_DURATION}ms cubic-bezier(0.25, 1, 0.5, 1)`;

        } else {

            track.style.transition = 'none';

        }

        track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;

    }

    // =====================================================
    // POSICIÓN INICIAL
    // =====================================================

    requestAnimationFrame(() => {

        updateTrackPosition(false);

    });

    // =====================================================
    // SIGUIENTE TARJETA
    // =====================================================

    function nextSlide() {

        if (isTransitioning) return;

        isTransitioning = true;

        currentIndex++;

        updateTrackPosition(true);

    }

    // =====================================================
    // TARJETA ANTERIOR
    // =====================================================

    function prevSlide() {

        if (isTransitioning) return;

        isTransitioning = true;

        currentIndex--;

        updateTrackPosition(true);

    }

    // =====================================================
    // CONTROL DE TRANSICIONES
    // =====================================================

    track.addEventListener('transitionend', () => {

        isTransitioning = false;

        if (currentIndex >= count * 2) {

            currentIndex = count;

            updateTrackPosition(false);

        } else if (currentIndex < count) {

            currentIndex = count * 2 - 1;

            updateTrackPosition(false);

        }

    });

    // =====================================================
    // BOTÓN SIGUIENTE
    // =====================================================

    nextBtn.addEventListener('click', (e) => {

        e.preventDefault();

        stopAutoplay();

        nextSlide();

        startAutoplay();

    });

    // =====================================================
    // BOTÓN ANTERIOR
    // =====================================================

    prevBtn.addEventListener('click', (e) => {

        e.preventDefault();

        stopAutoplay();

        prevSlide();

        startAutoplay();

    });

    // =====================================================
    // DESLIZAMIENTO TÁCTIL
    // =====================================================

    let startX = 0;
    let isDragging = false;
    let currentTranslate = 0;

    wrapper.addEventListener('touchstart', (e) => {

        stopAutoplay();

        startX = e.touches[0].clientX;

        isDragging = true;

    }, { passive: true });

    wrapper.addEventListener('touchmove', (e) => {

        if (!isDragging) return;

        currentTranslate = e.touches[0].clientX - startX;

    }, { passive: true });

    wrapper.addEventListener('touchend', () => {

        if (!isDragging) return;

        isDragging = false;

        if (currentTranslate < -40) {

            nextSlide();

        } else if (currentTranslate > 40) {

            prevSlide();

        }

        currentTranslate = 0;

        startAutoplay();

    });

    // =====================================================
    // REPRODUCCIÓN AUTOMÁTICA
    // =====================================================

    function startAutoplay() {

        stopAutoplay();

        autoplayTimer = setInterval(() => {

            nextSlide();

        }, AUTOPLAY_INTERVAL);

    }

    function stopAutoplay() {

        if (autoplayTimer) {

            clearInterval(autoplayTimer);

            autoplayTimer = null;

        }

    }

    // =====================================================
    // PAUSAR AL PASAR EL CURSOR
    // =====================================================

    if (container) {

        container.addEventListener('mouseenter', stopAutoplay);

        container.addEventListener('mouseleave', startAutoplay);

        container.addEventListener('focusin', stopAutoplay);

        container.addEventListener('focusout', startAutoplay);

    }

    // =====================================================
    // ADAPTACIÓN AL CAMBIAR EL TAMAÑO
    // =====================================================

    let resizeDebounce;

    window.addEventListener('resize', () => {

        clearTimeout(resizeDebounce);

        resizeDebounce = setTimeout(() => {

            updateTrackPosition(false);

        }, 100);

    });

    // =====================================================
    // INICIAR CARRUSEL
    // =====================================================

    startAutoplay();

})();