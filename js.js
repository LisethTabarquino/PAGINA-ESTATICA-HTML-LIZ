// Interactividad: validación de formulario y eventos
const form = document.getElementById('contact-form');
const messages = document.getElementById('form-messages');

function validateEmail(email) {
  // sencillo regex
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener('submit', function (e) {
  e.preventDefault();
  messages.textContent = '';
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const reason = form.reason.value;
  const message = form.message.value.trim();
  const errors = [];

  if (name.length < 2) errors.push('El nombre debe tener al menos 2 caracteres.');
  if (!validateEmail(email)) errors.push('Introduce un correo válido.');
  if (!reason) errors.push('Selecciona un motivo.');
  if (message.length < 10) errors.push('El mensaje debe tener al menos 10 caracteres.');

  if (errors.length) {
    messages.style.background = 'rgba(255,0,0,0.08)';
    messages.style.color = 'rgba(255,200,200,1)';
    messages.innerHTML = '<strong>Errores:</strong><ul>' + errors.map(e => '<li>' + e + '</li>').join('') + '</ul>';
    return;
  }

  // Simulación de envío
  messages.style.background = 'rgba(0,255,0,0.06)';
  messages.style.color = 'white';
  messages.textContent = 'Formulario enviado correctamente. ¡Gracias!';
  form.reset();
});

// Alternar tema claro/oscuro
const btnTheme = document.getElementById('toggle-theme');
let light = false;

btnTheme.addEventListener('click', () => {
  document.body.style.background = light
    ? 'linear-gradient(180deg,#0f0b16,#251427)'
    : 'linear-gradient(180deg,#efeaf6,#b99bd4)';
  document.body.style.color = light ? 'var(--text)' : '#1a1420';
  light = !light;
});

// Manejo de eventos en enlaces externos (ejemplo básico)
document.querySelectorAll('a[target="_blank"]').forEach(a =>
  a.addEventListener('click', () => {
    console.log('Abriendo enlace externo:', a.href);
  })
);
