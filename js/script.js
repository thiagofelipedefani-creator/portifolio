// Menu mobile
const toggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

toggle?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Fecha menu ao clicar em link
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Ano dinâmico no rodapé
document.getElementById('year').textContent = new Date().getFullYear();
