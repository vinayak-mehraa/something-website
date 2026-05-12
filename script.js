const toggleBtn = document.getElementById('navToggle');
const navLinks = document.getElementByClass('navLinks');

toggleBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});