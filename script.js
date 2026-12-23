const form = document.querySelector('#newsletter-form');
const message = document.querySelector('#form-message');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = document.querySelector('#email');
  if (!email.checkValidity()) {
    email.reportValidity();
    return;
  }
  message.textContent = 'Você entrou na lista. A próxima fofoca chega em breve — XOXO!';
  message.classList.add('success-message');
  form.reset();
});
