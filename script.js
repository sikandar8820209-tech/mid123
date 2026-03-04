/* =========================================
   Mountain Interior Decor | JavaScript Core
========================================= */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Transparent to Solid Sticky Navigation
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Scroll Animations (Intersection Observer)
    const slideUpElements = document.querySelectorAll('.slide-up');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);

    slideUpElements.forEach(el => {
        scrollObserver.observe(el);
    });

    // 3. Smooth Scrolling for internal anchor links (e.g. #services)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Offset by 80px to account for the sticky header
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - 80;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 4. Subtle Parallax effect on the Hero Section background
    const heroSection = document.querySelector('.hero');
    window.addEventListener('scroll', () => {
        let scrollPosition = window.scrollY;
        // Move the background image down slightly as user scrolls down
        heroSection.style.backgroundPositionY = (scrollPosition * 0.4) + 'px';
    });

});
