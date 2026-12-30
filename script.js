// script.js
document.addEventListener('DOMContentLoaded', () => {
    const currentLocation = location.href;
    const navLinks = document.querySelectorAll('.nav-links li a');

    navLinks.forEach(link => {
        if (link.href === currentLocation) {
            link.classList.add('active');
        }
    });
});
    