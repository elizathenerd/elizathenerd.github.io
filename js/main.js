// ============================================
// MAIN JAVASCRIPT
// Global functions and interactions
// ============================================

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializePokeball();
});

// ============================================
// NAVIGATION
// ============================================

function initializeNavigation() {
    // Update active nav link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        
        if ((currentPage === '' && href === 'index.html') || 
            href === currentPage ||
            href.includes(currentPage)) {
            link.classList.add('active');
        }
    });
}

// ============================================
// POKÉBALL LOGO
// ============================================

function initializePokeball() {
    const pokeball = document.querySelector('.pokeball');
    
    if (pokeball) {
        pokeball.addEventListener('click', function() {
            goHome();
        });
    }
}

function goHome() {
    window.location.href = 'index.html';
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Smooth scroll to element
function smoothScroll(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Add spinner animation to pokeball
function spinPokeball() {
    const pokeball = document.querySelector('.pokeball');
    if (pokeball) {
        pokeball.classList.add('spinning');
        setTimeout(() => {
            pokeball.classList.remove('spinning');
        }, 2000);
    }
}

// Page transition effect
function transitionToPage(url) {
    spinPokeball();
    setTimeout(() => {
        window.location.href = url;
    }, 1000);
}

// ============================================
// CONSOLE LOG (Optional - for debugging)
// ============================================

console.log('%cElizabeth Orr Portfolio', 'color: #ff6eb4; font-size: 20px; font-weight: bold;');
console.log('%cEngineer. Leader. Advocate.', 'color: #00d9ff; font-size: 14px;');
console.log('%cPolished by Purpose. Powered by Results.', 'color: #ffd700; font-style: italic;');
