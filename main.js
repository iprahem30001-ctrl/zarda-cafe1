// Mobile navigation
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Menu category filter
const filterButtons = document.querySelectorAll('.filter-btn');
const menuItems = document.querySelectorAll('.menu-item');
filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    let visibleCount = 0;
    menuItems.forEach(item => {
      const show = category === 'all' || item.dataset.category === category;
      item.hidden = !show;
      if (show) visibleCount++;
    });
    const emptyState = document.querySelector('.empty-state');
    if (emptyState) emptyState.style.display = visibleCount ? 'none' : 'block';
  });
});

// Contact form validation
const contactForm = document.querySelector('#contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    let valid = true;
    const name = document.querySelector('#name');
    const email = document.querySelector('#email');
    const message = document.querySelector('#message');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const fields = [
      { input: name, error: 'nameError', message: 'Please enter your name.' },
      { input: email, error: 'emailError', message: 'Please enter a valid email address.' },
      { input: message, error: 'messageError', message: 'Please write a message.' }
    ];
    fields.forEach(field => {
      const errorElement = document.getElementById(field.error);
      const fieldValid = field.input.value.trim() &&
        (field.input !== email || emailPattern.test(field.input.value.trim()));
      errorElement.textContent = fieldValid ? '' : field.message;
      if (!fieldValid) valid = false;
    });
    const success = document.querySelector('.success');
    if (valid) {
      success.style.display = 'block';
      contactForm.reset();
    } else {
      success.style.display = 'none';
    }
  });
}
