document.getElementById('citaForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const nombre = encodeURIComponent(document.getElementById('nombre').value.trim());
  const email = encodeURIComponent(document.getElementById('email').value.trim());
  const fecha = encodeURIComponent(document.getElementById('fecha').value);
  const hora = encodeURIComponent(document.getElementById('hora').value);
  const servicio = encodeURIComponent(document.getElementById('servicio').value);

  const mensaje = `*Reserva de Cita*%0A*Nombre:* ${nombre}%0A*Correo:* ${email}%0A*Fecha:* ${fecha}%0A*Hora:* ${hora}%0A*Servicio:* ${servicio}`;
  const numeroWhats = '51912345678'; // número de la clínica
  const url = `https://wa.me/${numeroWhats}?text=${mensaje}`;
  window.open(url, '_blank');
});