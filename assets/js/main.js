// assets/js/main.js
document.addEventListener('DOMContentLoaded', () => {
  const burgers = Array.prototype.slice.call(document.querySelectorAll('.navbar-burger'), 0);
  if (burgers.length > 0) {
    burgers.forEach( el => {
      el.addEventListener('click', () => {
        const target = el.dataset.target;
        const $target = document.getElementById(target);
        el.classList.toggle('is-active');
        if ($target) $target.classList.toggle('is-active');
      });
    });
  }

  // Contact form simulation
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      if(!name || !email || !message){
        alert('Пожалуйста, заполните все поля.');
        return;
      }
      alert('Спасибо, ' + name + '! Ваше сообщение отправлено. Мы свяжемся с вами по ' + email + '.');
      form.reset();
    });
  }
});
