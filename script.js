// Animation du gradient de fond qui suit la souris
document.addEventListener('mousemove', (e) => {
    const bgGradient = document.getElementById('bgGradient');
    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;

    bgGradient.style.background = `radial-gradient(circle at ${x}% ${y}%, #8b5cf6 0%, transparent 50%)`;
});

// Smooth scroll pour les liens d'ancrage
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Animation d'apparition au scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Appliquer l'animation aux cartes et projets
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.identity-card, .project-card, .formation-card, .atout-card');

    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
});

// Animation du curseur du terminal
setInterval(() => {
    const cursor = document.querySelector('.terminal-cursor');
    if (cursor) {
        cursor.style.opacity = cursor.style.opacity === '0' ? '1' : '0';
    }
}, 500);
// Typewriter animation hero title

const fullText = "DÉVELOPPEUR × COMMERCIAL";
const typingSpeed = 80;
const deletingSpeed = 40;
const pauseTime = 1000;

let index = 0;
let isDeleting = false;

const typeElement = document.getElementById("typewriter");

function typeLoop() {

    if (!isDeleting) {
        // Writing
        typeElement.textContent = fullText.substring(0, index + 1);
        index++;

        if (index === fullText.length) {
            setTimeout(() => {
                isDeleting = true;
            }, pauseTime);
        }

    } else {
        // Deleting
        typeElement.textContent = fullText.substring(0, index - 1);
        index--;

        if (index === 0) {
            isDeleting = false;
        }
    }

    setTimeout(typeLoop, isDeleting ? deletingSpeed : typingSpeed);
}

typeLoop();
