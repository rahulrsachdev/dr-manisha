document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Fade Up Intersection Observer
    const fadeUpElements = document.querySelectorAll('.fade-up');
    
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: Stop observing once visible
                // fadeObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    });

    fadeUpElements.forEach(el => {
        fadeObserver.observe(el);
    });

    // 2. Header Scroll Effect
    const header = document.querySelector('.site-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.style.background = 'rgba(255, 255, 255, 0.95)';
                header.style.boxShadow = '0 4px 20px rgba(15, 23, 42, 0.05)';
                header.style.padding = '0.5rem 5%';
            } else {
                header.style.background = 'rgba(255, 255, 255, 0.85)';
                header.style.boxShadow = 'none';
                header.style.padding = '1.25rem 5%';
            }
        });
    }

    // 3. Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const menuOverlay = document.getElementById('menuOverlay');
    let menuOpen = false;

    if (menuToggle && menuOverlay) {
        menuToggle.addEventListener('click', () => {
            menuOpen = !menuOpen;
            if (menuOpen) {
                menuOverlay.classList.add('is-active');
                menuToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>';
                document.body.style.overflow = 'hidden'; // Prevent scrolling
            } else {
                menuOverlay.classList.remove('is-active');
                menuToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>';
                document.body.style.overflow = '';
            }
        });
    }
});
