document.addEventListener('DOMContentLoaded', function () {
  const btn = document.getElementById('whatsappBtn');
  if (!btn) return;
  const phone = '511234567'; // Número de teléfono con código de país sin +
  const message = encodeURIComponent('Hola, me gustaría reservar una cita en Barbería San Isidro.');
  const url = `https://wa.me/${phone}?text=${message}`;
  btn.addEventListener('click', function () {
    window.open(url, '_blank');
  });
});