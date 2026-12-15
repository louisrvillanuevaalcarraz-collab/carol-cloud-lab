// Función para actualizar el simulador
function updateSimulator() {
  // Lógica para actualizar el simulador
  console.log("Simulador actualizado");
  const slider = document.getElementById('slider');
  const sliderValue = document.getElementById('slider-value');
  sliderValue.textContent = slider.value;
}

// Función para actualizar el catálogo
function updateCatalog() {
  // Lógica para actualizar el catálogo
  console.log("Catálogo actualizado");
  const catalogList = document.getElementById('catalog-list');
  catalogList.innerHTML = `
    <li>Proyecto 1</li>
    <li>Proyecto 2</li>
    <li>Proyecto 3</li>
  `;
}

// Función para enviar la agenda
function submitAgenda(event) {
  event.preventDefault();
  // Lógica para enviar la agenda
  console.log("Agenda enviada");
  const nombre = document.getElementById('nombre').value;
  const email = document.getElementById('email').value;
  const telefono = document.getElementById('telefono').value;
  console.log(`Nombre: ${nombre}, Email: ${email}, Teléfono: ${telefono}`);
}

// Eventos
document.getElementById('simulator-form').addEventListener('submit', updateSimulator);
document.getElementById('catalog').addEventListener('click', updateCatalog);
document.getElementById('agenda-form').addEventListener('submit', submitAgenda);