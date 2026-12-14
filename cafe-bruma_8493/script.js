// script.js – Lógica de la calculadora de presupuesto
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('budget-form');
  const resultEl = document.getElementById('result');

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const guests = parseInt(document.getElementById('guests').value, 10);
    const price = parseFloat(document.getElementById('price').value);
    if (isNaN(guests) || isNaN(price) || guests <= 0 || price <= 0) {
      resultEl.textContent = 'Por favor ingrese valores válidos.';
      resultEl.classList.remove('text-accent');
      resultEl.classList.add('text-red-600');
      return;
    }
    const total = (guests * price).toFixed(2);
    resultEl.textContent = `Total estimado: $${total} USD`;
    resultEl.classList.remove('text-red-600');
    resultEl.classList.add('text-accent');
  });
});