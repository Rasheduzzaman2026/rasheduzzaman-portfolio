
// Automatic Current Year
document.getElementById('year').textContent =
    new Date().getFullYear();

// Mobile Menu
const menu = document.getElementById('menu');
const links = document.getElementById('links');

// Open and Close Menu
menu.addEventListener('click', () => {
    links.classList.toggle('open');
});

// Close Menu After Clicking a Link
links.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        links.classList.remove('open');
    });
});
