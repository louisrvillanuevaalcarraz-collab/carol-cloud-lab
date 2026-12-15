const logo = document.getElementById("logo");
const navLinks = document.getElementById("nav-links");
const quoteBtn = document.getElementById("quote-btn");
const editorialTitle = document.getElementById("editorial-title");
const manifesto = document.getElementById("manifesto");
const ctaButton1 = document.getElementById("cta-button-1");
const ctaButton2 = document.getElementById("cta-button-2");
const bentoGrid = document.getElementById("bento-grid");
const architecturalIllustration = document.getElementById("architectural-illustration");
const simCategory = document.getElementById("sim-category");
const simFinish = document.getElementById("sim-finish");
const simSize = document.getElementById("sim-size");
const simTotal = document.getElementById("sim-total");
const simMonths = document.getElementById("sim-months");
const simTeam = document.getElementById("sim-team");
const allBtn = document.getElementById("all-btn");
const residentialBtn = document.getElementById("residential-btn");
const commercialBtn = document.getElementById("commercial-btn");
const furnitureBtn = document.getElementById("furniture-btn");
const cartDrawer = document.getElementById("cart-drawer");
const cartDrawerToggle = document.getElementById("cart-drawer-toggle");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const whatsappBtn = document.getElementById("whatsapp-btn");
const name = document.getElementById("name");
const projectType = document.getElementById("project-type");
const date = document.getElementById("date");
const timeSlot = document.getElementById("time-slot");
const submitBtn = document.getElementById("submit-btn");

// Deteción de Scroll para Header
window.addEventListener("scroll", () => {
    if (window.scrollY > 0) {
        header.style.backgroundColor = "#181D23";
    } else {
        header.style.backgroundColor = "#0A0A0C";
    }
});

// Función para Simulador de Presupuesto de Obra
simSize.addEventListener("input", () => {
    const size = simSize.value;
    const costPerM2 = 1000; // Costo base por metro cuadrado
    const months = 18; // Meses de obra aproximados
    const teamSize = 3; // Equipo asignado
    const totalCost = size * costPerM2;
    const totalMonths = months;
    const totalTeamSize = teamSize;

    simTotal.textContent = `$${totalCost.toLocaleString()}`;
    simMonths.textContent = `${totalMonths} meses`;
    simTeam.textContent = `${totalTeamSize} personas`;
});

// Función para Filtrar Catálogo
const filterCatalog = (type) => {
    const cards = document.querySelectorAll(".card");
    cards.forEach(card => {
        if (type === "all") {
            card.style.display = "block";
        } else {
            const cardType = card.getAttribute("data-type");
            if (cardType !== type) {
                card.style.display = "none";
            }
        }
    });
};

allBtn.addEventListener("click", () => filterCatalog("all"));
residentialBtn.addEventListener("click", () => filterCatalog("residential"));
commercialBtn.addEventListener("click", () => filterCatalog("commercial"));
furnitureBtn.addEventListener("click", () => filterCatalog("furniture"));

// Función para Toggle Drawer
cartDrawerToggle.addEventListener("click", () => {
    cartDrawer.classList.toggle("hidden");
    cartDrawer.classList.toggle("translate-x-full");
    cartDrawer.classList.toggle("pointer-events-none");
    cartDrawer.classList.toggle("inset-y-0");
    cartDrawer.classList.toggle("right-0");
    cartDrawer.classList.toggle("z-50");
});

// Función para Agregar a Cotización
cartDrawer.addEventListener("click", (event) => {
    if (event.target.classList.contains("card")) {
        const cardId = event.target.getAttribute("data-card-id");
        const card = document.getElementById(`card-${cardId}`);
        const cardTitle = card.querySelector("h3").textContent;
        const cardPrice = card.querySelector("p").textContent;

        const cardItem = document.createElement("div");
        cardItem.classList.add("bg-zinc-900/60", "p-4", "rounded-lg", "shadow-lg");
        cardItem.innerHTML = `
            <h3 class="text-2xl font-bold mb-2">${cardTitle}</h3>
            <p class="text-lg font-medium mb-4">${cardPrice}</p>
        `;

        cartItems.appendChild(cardItem);

        const totalCost = parseFloat(cartTotal.textContent.replace("$", "")) + parseFloat(cardPrice.replace("$", ""));
        cartTotal.textContent = `$${totalCost.toLocaleString()}`;

        cartDrawerToggle.click();
    }
});

// Función para Enviar a WhatsApp
whatsappBtn.addEventListener("click", () => {
    const whatsappUrl = `https://wa.me/51912345678?text=Hola%20VALKIRA%20STUDIO%2C%20me%20interesa%20el%20proyecto%20${projectType.value}%2C%20con%20la%20fecha%20${date.value}%20y%20el%20turno%20${timeSlot.value}%2C%20en%20San%20Isidro.`;
    window.open(whatsappUrl, "_blank");
});

// Función para Agendar Reunión
submitBtn.addEventListener("click", (event) => {
    event.preventDefault();
    const nameValue = name.value;
    const projectTypeValue = projectType.value;
    const dateValue = date.value;
    const timeSlotValue = timeSlot.value;

    const confirmationCard = document.createElement("div");
    confirmationCard.classList.add("bg-zinc-900/60", "p-4", "rounded-lg", "shadow-lg");
    confirmationCard.innerHTML = `
        <h3 class="text-2xl font-bold mb-2">Tu solicitud ha sido enviada exitosamente!</h3>
        <p class="text-lg font-medium mb-4">¡Gracias ${nameValue} por tu solicitud!</p>
        <p class="text-lg font-medium mb-4">Nuestro equipo se pondrá en contacto contigo en breve.</p>
    `;

    const agendaForm = document.getElementById("agenda-form");
    agendaForm.innerHTML = "";
    agendaForm.appendChild(confirmationCard);
});