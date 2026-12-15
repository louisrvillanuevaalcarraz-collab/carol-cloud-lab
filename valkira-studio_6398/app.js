const header = document.getElementById("header");
const cotizar = document.getElementById("cotizar");
const cta = document.getElementById("cta");
const simRange = document.getElementById("sim-range");
const simTotal = document.getElementById("sim-total");
const simObra = document.getElementById("sim-obra");
const simEquipo = document.getElementById("sim-equipo");
const catalogo = document.getElementById("catalogo");
const tarjeta1 = document.getElementById("tarjeta1");
const tarjeta2 = document.getElementById("tarjeta2");
const tarjeta3 = document.getElementById("tarjeta3");
const tarjeta4 = document.getElementById("tarjeta4");
const tarjeta5 = document.getElementById("tarjeta5");
const tarjeta6 = document.getElementById("tarjeta6");
const confirmacion = document.getElementById("confirmacion");

window.addEventListener("scroll", () => {
    header.classList.toggle("fixed", window.scrollY > 0);
});

if (cta) {
    cotizar.addEventListener("click", () => {
        let contador = parseInt(cta.getAttribute("data-count") || 0) + 1;
        cta.setAttribute("data-count", contador);
        cta.innerText = `Cotizar ${contador}`;
    });
}

if (simRange) {
    simRange.addEventListener("input", () => {
        const metrosCuadrados = simRange.value;
        const costo = metrosCuadrados * 10000; // Precio por metro cuadrado
        const mesesObra = metrosCuadrados / 200; // Meses de obra aproximadamente
        const equipoAsignado = metrosCuadrados / 1000; // Equipo asignado aproximadamente

        simTotal.innerText = costo;
        simObra.innerText = `${mesesObra.toFixed(2)} Meses de Obra`;
        simEquipo.innerText = `${equipoAsignado.toFixed(2)} Equipo Asignado`;
    });
}

if (tarjeta1) {
    tarjeta1.addEventListener("click", () => {
        const confirmacion = document.createElement("div");
        confirmacion.className = "absolute top-0 left-0 right-0 h-full bg-black opacity-50";
        confirmacion.innerHTML = `
            <div class="container mx-auto mt-20">
                <h2 class="text-2xl text-white font-bold uppercase">Confirmación</h2>
                <p class="text-white font-semibold text-lg mt-4">Se ha añadido <strong>Product 1</strong> a la cotización.</p>
            </div>
        `;
        document.body.appendChild(confirmacion);

        setTimeout(() => {
            confirmacion.remove();
        }, 2000);
    });
}

if (tarjeta2) {
    tarjeta2.addEventListener("click", () => {
        const confirmacion = document.createElement("div");
        confirmacion.className = "absolute top-0 left-0 right-0 h-full bg-black opacity-50";
        confirmacion.innerHTML = `
            <div class="container mx-auto mt-20">
                <h2 class="text-2xl text-white font-bold uppercase">Confirmación</h2>
                <p class="text-white font-semibold text-lg mt-4">Se ha añadido <strong>Product 2</strong> a la cotización.</p>
            </div>
        `;
        document.body.appendChild(confirmacion);

        setTimeout(() => {
            confirmacion.remove();
        }, 2000);
    });
}

if (tarjeta3) {
    tarjeta3.addEventListener("click", () => {
        const confirmacion = document.createElement("div");
        confirmacion.className = "absolute top-0 left-0 right-0 h-full bg-black opacity-50";
        confirmacion.innerHTML = `
            <div class="container mx-auto mt-20">
                <h2 class="text-2xl text-white font-bold uppercase">Confirmación</h2>
                <p class="text-white font-semibold text-lg mt-4">Se ha añadido <strong>Product 3</strong> a la cotización.</p>
            </div>
        `;
        document.body.appendChild(confirmacion);

        setTimeout(() => {
            confirmacion.remove();
        }, 2000);
    });
}

if (tarjeta4) {
    tarjeta4.addEventListener("click", () => {
        const confirmacion = document.createElement("div");
        confirmacion.className = "absolute top-0 left-0 right-0 h-full bg-black opacity-50";
        confirmacion.innerHTML = `
            <div class="container mx-auto mt-20">
                <h2 class="text-2xl text-white font-bold uppercase">Confirmación</h2>
                <p class="text-white font-semibold text-lg mt-4">Se ha añadido <strong>Product 4</strong> a la cotización.</p>
            </div>
        `;
        document.body.appendChild(confirmacion);

        setTimeout(() => {
            confirmacion.remove();
        }, 2000);
    });
}

if (tarjeta5) {
    tarjeta5.addEventListener("click", () => {
        const confirmacion = document.createElement("div");
        confirmacion.className = "absolute top-0 left-0 right-0 h-full bg-black opacity-50";
        confirmacion.innerHTML = `
            <div class="container mx-auto mt-20">
                <h2 class="text-2xl text-white font-bold uppercase">Confirmación</h2>
                <p class="text-white font-semibold text-lg mt-4">Se ha añadido <strong>Product 5</strong> a la cotización.</p>
            </div>
        `;
        document.body.appendChild(confirmacion);

        setTimeout(() => {
            confirmacion.remove();
        }, 2000);
    });
}

if (tarjeta6) {
    tarjeta6.addEventListener("click", () => {
        const confirmacion = document.createElement("div");
        confirmacion.className = "absolute top-0 left-0 right-0 h-full bg-black opacity-50";
        confirmacion.innerHTML = `
            <div class="container mx-auto mt-20">
                <h2 class="text-2xl text-white font-bold uppercase">Confirmación</h2>
                <p class="text-white font-semibold text-lg mt-4">Se ha añadido <strong>Product 6</strong> a la cotización.</p>
            </div>
        `;
        document.body.appendChild(confirmacion);

        setTimeout(() => {
            confirmacion.remove();
        }, 2000);
    });
}