// script.js – lógica de la calculadora de pedido grupal

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('calcForm');
  const resultado = document.getElementById('resultado');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const personas = parseInt(document.getElementById('personas').value, 10);
    const checkboxes = form.querySelectorAll('input[type="checkbox"]:checked');
    if (personas < 1) {
      resultado.textContent = 'El número de personas debe ser al menos 1.';
      return;
    }
    if (checkboxes.length === 0) {
      resultado.textContent = 'Selecciona al menos un plato para calcular.';
      return;
    }
    let total = 0;
    checkboxes.forEach(cb => {
      total += parseFloat(cb.dataset.precio);
    });
    const totalPorPersona = total / personas;
    // Formateo a moneda peruana (S/.)
    const formatter = new Intl.NumberFormat('es-PE', { style: 'currency', currency: 'PEN' });
    resultado.textContent = `Total pedido: ${formatter.format(total)} – ${personas} persona(s) → ${formatter.format(totalPorPersona)} por persona.`;
  });
});