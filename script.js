const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

menuIcon.addEventListener('click', () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
})

document.querySelectorAll('navbar a').forEach(link => {
    link.addEventListener('click', () => {
        menuIcon.classList.remove('bx-x');
        navbar.classList.remove('active');
    })
})


const sneakers = document.querySelector('#sneakers');
const prevBtn = document.querySelector('#prev');
const nextBtn = document.querySelector('#next');

nextBtn.addEventListener('click', () => {
    sneakers.scrollBy({ left: sneakers.clientWidth, behavior: 'smooth'});
});

prevBtn.addEventListener('click', () => {
    sneakers.scrollBy({ left: -sneakers.clientWidth, behavior: 'smooth'});
});