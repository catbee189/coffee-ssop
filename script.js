const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
 navLinks.classList.toggle('active');     // slide menu
  hamburger.classList.toggle('active');    // animate hamburger to X
});
