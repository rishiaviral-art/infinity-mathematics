// Smooth scroll reveal animation
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe sections for fade-in animation
document.addEventListener('DOMContentLoaded', () => {
    const aboutSection = document.querySelector('#about');
    const interestSection = document.querySelector('#interest');
    
    if (aboutSection) {
        aboutSection.classList.add('fade-in');
        observer.observe(aboutSection);
    }
    
    if (interestSection) {
        interestSection.classList.add('fade-in');
        observer.observe(interestSection);
    }
});


// Header scroll effect
let lastScroll = 0;
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        header.style.padding = '1rem 2rem';
    } else {
        header.style.padding = '1.5rem 2rem';
    }
    
    lastScroll = currentScroll;
});

// Loading screen: the animation may finish before this script runs, so always keep a time limit too.
(function () {
    const splash = document.getElementById("splash");
    if (!splash) return;
    let done = false;
    function hide() {
        if (done) return;
        done = true;
        splash.classList.add("hidden");
        setTimeout(() => splash.remove(), 800);
    }
    const path = splash.querySelector("path");
    if (path) path.addEventListener("animationend", hide);
    setTimeout(hide, 2500);
})();
