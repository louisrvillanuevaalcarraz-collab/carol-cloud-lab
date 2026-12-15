const submitReservation = document.getElementById('submit-reservation');

  if (submitReservation) {
    submitReservation.addEventListener('click', function(event) {
      event.preventDefault();
      // Aquí agregaría la lógica para enviar el formulario y mostrar la confirmación
      const confirmationDiv = document.createElement('div');
      confirmationDiv.textContent = 'Reserva realizada correctamente!';
      document.body.appendChild(confirmationDiv);
      // Cerrar el formulario después de 5 segundos
      setTimeout(() => {
        document.body.removeChild(confirmationDiv);
      }, 5000);
    });
  } else {
    console.error('El botón submit-reservation no existe en el DOM.');
  }

  document.getElementById('whatsapp-button').addEventListener('click', function() {
    window.location.href = 'https://wa.me/51955555555';
  });

  document.getElementById('sim-range').addEventListener('input', function() {
    const value = this.value;
    const total = value * 20; // Precio por bolsa de ejemplo
    document.getElementById('sim-total').textContent = `S/. ${total}`;
  });

  document.getElementById('cart-btn').addEventListener('click', function() {
    const cartDrawer = document.getElementById('cart-drawer');
    cartDrawer.classList.toggle('active');
  });