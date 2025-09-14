const hamburger = document.querySelector(".menu");
const navlinks = document.querySelector(".nav-links");
hamburger.addEventListener('click', () => {
    navlinks.classList.toggle('show');
});