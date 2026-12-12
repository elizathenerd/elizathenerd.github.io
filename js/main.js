// ============================================
// MAIN JAVASCRIPT
// Works with existing HTML/CSS structure
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
});

// ============================================
// NAVIGATION - Set active link
// ============================================

function initializeNavigation() {
    // Get current page filename
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        
        // Check if this link matches current page
        if ((currentPage === '' && href === 'index.html') || 
            href === currentPage ||
            currentPage.includes(href.split('.')[0])) {
            link.classList.add('active');
        }
    });
}
