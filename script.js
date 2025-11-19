const burgerMenuOpen = document.querySelector('.burger-menu');
const burgerMenu = document.querySelector('.burger-menu-opened');
const burgerMenuClose = document.querySelector('.close-btn');

burgerMenuOpen.addEventListener('click', function() {
    burgerMenu.style.transform = 'translateY(0)';
});

burgerMenuClose.addEventListener('click', function() {
    burgerMenu.style.removeProperty('transform');
});