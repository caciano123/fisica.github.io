// Física-λ — pequenos aprimoramentos progressivos (o site funciona 100% sem isto)

document.addEventListener('DOMContentLoaded', () => {
  // Rolagem suave para navegadores sem suporte a `scroll-behavior: smooth`
  document.querySelectorAll('a.hotspot[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target && 'scrollBehavior' in document.documentElement.style === false) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
