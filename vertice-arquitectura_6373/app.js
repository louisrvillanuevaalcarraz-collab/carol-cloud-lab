document.addEventListener('DOMContentLoaded', () => {

    // --- 1. MENÚ MÓVIL TOGGLE ---
    const menuMobileToggle = document.getElementById('menuMobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (menuMobileToggle && mobileMenu) {
        menuMobileToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }


    // --- 2. SIMULADOR INTERACTIVO DE PRESUPUESTO EN TIEMPO REAL ---
    const tipoBtns = document.querySelectorAll('.tipo-btn');
    const acabadoBtns = document.querySelectorAll('.acabado-btn');
    const areaSlider = document.getElementById('areaSlider');
    const areaValue = document.getElementById('areaValue');
    const solarCheck = document.getElementById('solarCheck');

    const resumenTipo = document.getElementById('resumenTipo');
    const resumenArea = document.getElementById('resumenArea');
    const resumenAcabado = document.getElementById('resumenAcabado');
    const resumenSolar = document.getElementById('resumenSolar');
    const precioTotal = document.getElementById('precioTotal');
    const btnEnviarSimuladorWhatsApp = document.getElementById('btnEnviarSimuladorWhatsApp');

    let state = {
        tipoNombre: 'Residencial',
        costoBaseM2: 1800,
        area: 120,
        acabadoNombre: 'Premium',
        multiplicadorAcabado: 1.3,
        solar: false
    };

    function calcularPresupuesto() {
        let base = state.costoBaseM2 * state.area * state.multiplicadorAcabado;
        if (state.solar) {
            base += 25000;
        }
        return Math.round(base);
    }

    function actualizarSimuladorUI() {
        areaValue.textContent = `${state.area} m²`;
        resumenTipo.textContent = state.tipoNombre;
        resumenArea.textContent = `${state.area} m²`;
        resumenAcabado.textContent = state.acabadoNombre;
        resumenSolar.textContent = state.solar ? 'Sí (Kit Solar + S/. 25,000)' : 'No incluido';

        const total = calcularPresupuesto();
        precioTotal.textContent = `S/. ${total.toLocaleString('es-PE')}`;
    }

    tipoBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tipoBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.tipoNombre = btn.textContent.trim();
            state.costoBaseM2 = parseFloat(btn.dataset.val);
            actualizarSimuladorUI();
        });
    });

    acabadoBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            acabadoBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.acabadoNombre = btn.textContent.trim();
            state.multiplicadorAcabado = parseFloat(btn.dataset.mult);
            actualizarSimuladorUI();
        });
    });

    if (areaSlider) {
        areaSlider.addEventListener('input', (e) => {
            state.area = parseInt(e.target.value);
            actualizarSimuladorUI();
        });
    }

    if (solarCheck) {
        solarCheck.addEventListener('change', (e) => {
            state.solar = e.target.checked;
            actualizarSimuladorUI();
        });
    }

    // Inicializar simulador en estado por defecto (Residencial, 120m2, Premium)
    if (tipoBtns.length > 0) tipoBtns[0].classList.add('active');
    if (acabadoBtns.length > 1) acabadoBtns[1].classList.add('active');
    actualizarSimuladorUI();

    if (btnEnviarSimuladorWhatsApp) {
        btnEnviarSimuladorWhatsApp.addEventListener('click', () => {
            const total = calcularPresupuesto();
            const mensaje = `Hola Vértice Arquitectura, realicé una simulación de presupuesto en su web:%0A- Proyecto: ${state.tipoNombre}%0A- Área: ${state.area} m²%0A- Acabados: ${state.acabadoNombre}%0A- Sistema Solar: ${state.solar ? 'Sí' : 'No'}%0A- Inversión Estimada: S/. ${total.toLocaleString('es-PE')}%0A%0A¡Deseo agendar una asesoría técnica!`;
            window.open(`https://wa.me/51912345678?text=${mensaje}`, '_blank');
        });
    }


    // --- 3. FILTROS DE PORTAFOLIO Y CARRITO / COTIZADOR LATERAL ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioCards = document.querySelectorAll('.portfolio-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.dataset.filter;

            portfolioCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Lógica del Carrito / Drawer
    let cart = [];
    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartOverlay');
    const btnCotizacionLateral = document.getElementById('btnCotizacionLateral');
    const closeCart = document.getElementById('closeCart');
    const cartCount = document.getElementById('cartCount');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const emptyCartMessage = document.getElementById('emptyCartMessage');
    const cartTotal = document.getElementById('cartTotal');
    const whatsappCheckout = document.getElementById('whatsappCheckout');

    function toggleCart(open) {
        if (open) {
            cartDrawer.classList.remove('translate-x-full');
            cartOverlay.classList.remove('opacity-0', 'pointer-events-none');
        } else {
            cartDrawer.classList.add('translate-x-full');
            cartOverlay.classList.add('opacity-0', 'pointer-events-none');
        }
    }

    if (btnCotizacionLateral) btnCotizacionLateral.addEventListener('click', () => toggleCart(true));
    if (closeCart) closeCart.addEventListener('click', () => toggleCart(false));
    if (cartOverlay) cartOverlay.addEventListener('click', () => toggleCart(false));

    function updateCartUI() {
        cartCount.textContent = cart.length;
        
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `<div id="emptyCartMessage" class="text-center py-12 text-cremaEditorial/50 text-sm">No has añadido ningún proyecto o módulo a tu lista.</div>`;
            cartTotal.textContent = 'S/. 0';
            return;
        }

        cartItemsContainer.innerHTML = '';
        let total = 0;

        cart.forEach((item, index) => {
            total += item.price;
            const itemEl = document.createElement('div');
            itemEl.className = 'flex items-center justify-between p-4 rounded-xl bg-glassBg border border-borderSubtle';
            itemEl.innerHTML = `
                <div>
                    <span class="text-xs text-solAcento font-semibold uppercase block">${item.cat}</span>
                    <h4 class="font-title font-bold text-cremaEditorial text-base">${item.title}</h4>
                    <span class="text-sm text-cremaEditorial/80 font-bold">S/. ${item.price.toLocaleString('es-PE')}</span>
                </div>
                <button class="remove-item text-terracotaError hover:opacity-80 p-2" data-index="${index}">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                </button>
            `;
            cartItemsContainer.appendChild(itemEl);
        });

        cartTotal.textContent = `S/. ${total.toLocaleString('es-PE')}`;

        // Event listeners para eliminar ítems
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.currentTarget.dataset.index);
                cart.splice(idx, 1);
                updateCartUI();
            });
        });
    }

    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', (e) => {
            const btn = e.currentTarget;
            const item = {
                id: btn.dataset.id,
                title: btn.dataset.title,
                price: parseFloat(btn.dataset.price),
                cat: btn.dataset.cat
            };

            // Evitar duplicados exactos
            if (!cart.some(i => i.id === item.id)) {
                cart.push(item);
                updateCartUI();
                toggleCart(true);
            } else {
                toggleCart(true);
            }
        });
    });

    if (whatsappCheckout) {
        whatsappCheckout.addEventListener('click', () => {
            if (cart.length === 0) return;
            let total = cart.reduce((acc, i) => acc + i.price, 0);
            let detalle = cart.map(i => `- ${i.title} (${i.cat}): S/. ${i.price.toLocaleString('es-PE')}`).join('%0A');
            const mensaje = `Hola Vértice Arquitectura, deseo solicitar una cotización formal para los siguientes proyectos/módulos de su catálogo:%0A%0A${detalle}%0A%0A*Total Estimado: S/. ${total.toLocaleString('es-PE')}*%0A%0A¿Podemos coordinar una reunión?`;
            window.open(`https://wa.me/51912345678?text=${mensaje}`, '_blank');
        });
    }


    // --- 4. FORMULARIO DE AGENDA DE CONSULTA ---
    const agendaForm = document.getElementById('agendaForm');
    if (agendaForm) {
        agendaForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const nombre = document.getElementById('agendaNombre').value;
            const celular = document.getElementById('agendaCelular').value;
            const fecha = document.getElementById('agendaFecha').value;
            const modalidad = document.getElementById('agendaModalidad').value;
            const proyecto = document.getElementById('agendaProyecto').value;
            const detalle = document.getElementById('agendaDetalle').value;

            const mensaje = `Hola Vértice Arquitectura, deseo agendar una consulta:%0A- Nombre: ${nombre}%0A- Celular: ${celular}%0A- Fecha: ${fecha}%0A- Modalidad: ${modalidad}%0A- Tipo de Proyecto: ${proyecto}%0A- Detalle: ${detalle}`;
            window.open(`https://wa.me/51912345678?text=${mensaje}`, '_blank');
        });
    }

});
</app.js>