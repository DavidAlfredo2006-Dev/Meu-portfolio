const menu = document.getElementById('menu');
const navMenu = document.getElementById('nav-menu');
const overlay = document.getElementById('overlay');

menu.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    menu.classList.toggle('open');
    overlay.classList.toggle('active');
})

overlay.addEventListener('click', () => {
    navMenu.classList.remove('active');
    menu.classList.remove('open');
    overlay.classList.remove('active');
})