// BuildCore Construction — navigation and demo-form interactions
console.log("BuildCore Construction files loaded successfully.");

const menuButton = document.querySelector('.menu-button');
const navLinks = document.querySelector('#nav-links');
const demoForm = document.querySelector('.demo-enquiry form');

if (menuButton && navLinks) {
  const closeMenu = () => {
    navLinks.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
  };

  menuButton.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
      menuButton.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) {
      closeMenu();
    }
  });
}

if (demoForm) {
  demoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const status = document.querySelector('#demo-status');
    if (status) {
      status.textContent = 'Demo complete: no information was sent.';
    }
    demoForm.reset();
  });
}
