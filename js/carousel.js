/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
/* ABOUT PAGE CAROUSEL */
/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

let currentSlide = 0;
const totalSlides = 10;
let autoPlayInterval = null;

document.addEventListener('DOMContentLoaded', function() {
    initCarousel();
});

function initCarousel() {
    const carousel = document.getElementById('carousel');
    const indicators = document.getElementById('indicators');

    if (!carousel || !indicators) return;

    // Create slides
    for (let i = 0; i < totalSlides; i++) {
        const slide = document.createElement('div');
        slide.className = 'carousel-slide';

        // Create placeholder
        const placeholder = document.createElement('div');
        placeholder.className = 'carousel-placeholder';
        placeholder.innerHTML = `
            <i class="fas fa-image"></i>
            <p>Photo ${i + 1}</p>
        `;
        slide.appendChild(placeholder);
        carousel.appendChild(slide);

        // Create indicators
        const indicator = document.createElement('div');
        indicator.className = 'indicator' + (i === 0 ? ' active' : '');
        indicator.onclick = () => goToSlide(i);
        indicators.appendChild(indicator);
    }

    // Set total slides
    document.getElementById('total').textContent = totalSlides;

    // Auto-play carousel
    startAutoPlay();

    // Pause on hover
    carousel.parentElement.addEventListener('mouseenter', stopAutoPlay);
    carousel.parentElement.addEventListener('mouseleave', startAutoPlay);
}

function goToSlide(n) {
    const carousel = document.getElementById('carousel');
    if (!carousel) return;

    currentSlide = (n + totalSlides) % totalSlides;
    updateCarousel();

    // Reset auto-play timer
    stopAutoPlay();
    startAutoPlay();
}

function nextSlide() {
    goToSlide(currentSlide + 1);
}

function previousSlide() {
    goToSlide(currentSlide - 1);
}

function updateCarousel() {
    const carousel = document.getElementById('carousel');
    if (!carousel) return;

    carousel.style.transform = `translateX(-${currentSlide * 100}%)`;

    // Update indicators
    const indicators = document.querySelectorAll('.indicator');
    indicators.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });

    // Update counter
    const currentElement = document.getElementById('current');
    if (currentElement) {
        currentElement.textContent = currentSlide + 1;
    }
}

function startAutoPlay() {
    autoPlayInterval = setInterval(() => {
        nextSlide();
    }, 5000); // Change slide every 5 seconds
}

function stopAutoPlay() {
    if (autoPlayInterval) {
        clearInterval(autoPlayInterval);
        autoPlayInterval = null;
    }
}

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
/* KEYBOARD NAVIGATION */
/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

document.addEventListener('keydown', (e) => {
    const carousel = document.getElementById('carousel');
    if (!carousel) return;

    if (e.key === 'ArrowLeft') {
        previousSlide();
    } else if (e.key === 'ArrowRight') {
        nextSlide();
    }
});

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
/* TOUCH/SWIPE SUPPORT */
/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

let touchStartX = 0;
let touchEndX = 0;

function handleSwipe() {
    const carousel = document.getElementById('carousel');
    if (!carousel) return;

    carousel.parentElement.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    });

    carousel.parentElement.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipeAction();
    });
}

function handleSwipeAction() {
    if (touchStartX - touchEndX > 50) {
        nextSlide();
    } else if (touchEndX - touchStartX > 50) {
        previousSlide();
    }
}

handleSwipe();

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
/* HOW TO ADD YOUR OWN IMAGES */
/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

/*
TO ADD YOUR OWN IMAGES:

1. Upload your photos to: /images/carousel/

2. Update the 'images' array below with your image paths:

const images = [
    'images/carousel/photo1.jpg',
    'images/carousel/photo2.jpg',
    'images/carousel/photo3.jpg',
    // etc...
];

3. The carousel will automatically use your images instead of placeholders.

SUPPORTED FORMATS: JPG, PNG, GIF, WebP

RECOMMENDED DIMENSIONS: 1200x800px or larger (landscape)
*/

// Update this array with your image paths when ready
const images = [];

// If images are provided, replace placeholders
if (images.length > 0) {
    document.addEventListener('DOMContentLoaded', function() {
        const slides = document.querySelectorAll('.carousel-slide');
        
        slides.forEach((slide, index) => {
            if (images[index]) {
                slide.innerHTML = '';
                const img = document.createElement('img');
                img.src = images[index];
                img.alt = `Portfolio image ${index + 1}`;
                slide.appendChild(img);
            }
        });
    });
}
