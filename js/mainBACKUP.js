/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
/* MAIN POKÉBALL INTERACTION */
/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

document.addEventListener('DOMContentLoaded', function() {
    const pokeButton = document.getElementById('pokebutton');
    const pokeball = document.getElementById('pokeball');

    if (pokeButton && pokeball) {
        pokeButton.addEventListener('click', function(e) {
            e.preventDefault();
            pokeball.classList.toggle('opened');
        });
    }

    // Close pokéball when clicking outside
    document.addEventListener('click', function(e) {
        if (pokeball && pokeball.classList.contains('opened')) {
            if (!pokeball.contains(e.target)) {
                pokeball.classList.remove('opened');
            }
        }
    });

    // Close on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && pokeball && pokeball.classList.contains('opened')) {
            pokeball.classList.remove('opened');
        }
    });

    // Active nav link
    const currentLocation = location.pathname;
    const navLinks = document.querySelectorAll('.nav-menu a');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (currentLocation.includes(href) || 
            (currentLocation === '/' && href === 'index.html') ||
            (currentLocation.endsWith('/') && href === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // Smooth scroll for navigation
    document.querySelectorAll('a[href*="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
});

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
/* PAGE TRANSITION ANIMATION */
/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in-out';
        document.body.style.opacity = '1';
    }, 50);
});

window.addEventListener('beforeunload', function() {
    document.body.style.opacity = '0';
});

/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
/* UTILITY FUNCTIONS */
/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

// Close pokéball when clicking on nav links
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', function() {
        const pokeball = document.getElementById('pokeball');
        if (pokeball && pokeball.classList.contains('opened')) {
            pokeball.classList.remove('opened');
        }
    });
});

// Close pokéball when clicking on ray bubbles
document.querySelectorAll('.ray-bubble').forEach(bubble => {
    bubble.addEventListener('click', function(e) {
        const pokeball = document.getElementById('pokeball');
        if (pokeball && pokeball.classList.contains('opened')) {
            pokeball.classList.remove('opened');
        }
    });
});
