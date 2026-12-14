/* ==========================================
   MONOLITH AUDIO - JAVASCRIPT ENGINE
   Módulos: Configurador, Catálogo, Carrito, WhatsApp, Reservas
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    // --- BASE DE DATOS DE PRODUCTOS (CATÁLOGO) ---
    const products = [
        {
            id: 'mon-01',
            name: 'Monolith M-1 Reference',
            category: 'Monitores',
            price: 12400,
            imageSvg: `<svg viewBox="0 0 200 180" class="w-full h-40"><rect x="40" y="10" width="120" height="160" rx="12" fill="#2C1810" stroke="#3A2E2B" stroke-width="3"/><circle cx="100" cy="60" r="16" fill="#111" stroke="#FFB400" stroke-width="2"/><circle cx="100" cy="120" r="32" fill="#111" stroke="#E5383B" stroke-width="2.5"/></svg>`,
            specs: 'Monitores activos de estudio con cúpula de berilio.'
        },
        {
            id: 'mon-02',
            name: 'Monolith Bookshelf S',
            category: 'Monitores',
            price: 3200,
            imageSvg: `<svg viewBox="0 0 200 180" class="w-full h-40"><rect x="50" y="20" width="100" height="140" rx="10" fill="#3E2723" stroke="#4A3530" stroke-width="2"/><circle cx="100" cy="65" r="12" fill="#111" stroke="#FFB400" stroke-width="1.5"/><circle cx="100" cy="120" r="26" fill="#111" stroke="#E5383B" stroke-width="2"/></svg>`,
            specs: 'Graves profundos en formato compacto.'
        },
        {
            id: 'amp-01',
            name: 'Monolith A-Class Reference',
            category: 'Amplificadores',
            price: 9500,
            imageSvg: `<svg viewBox="0 0 200 180" class="w-full h-40"><rect x="20" y="40" width="160" height="100" rx="8" fill="#1E1E1E" stroke="#444" stroke-width="2"/><circle cx="60" cy="90" r="22" fill="#111" stroke="#FFB400" stroke-width="2"/><rect x="110" y="75" width="50" height="30" rx="4" fill="#0B0F19" stroke="#E5383B" stroke-width="1.5"/></svg>`,
            specs: 'Amplificador integrado Clase A/B con DAC dedicado.'
        },
        {
            id: 'acu-01',
            name: 'Paneles Difusores QRD 3D',
            category: 'Acustica',
            price: 1800,
            imageSvg: `<svg viewBox="0 0 200 180" class="w-full h-40"><rect x="30" y="20" width="140" height="140" rx="8" fill="#2C1810" stroke="#4A3530" stroke-width="2"/><rect x="45" y="35" width="30" height="110" fill="#3E2723"/><rect x="85" y="35" width="30" height="70" fill="#1A0C07"/><rect x="125" y="35" width="30" height="90" fill="#5D4037"/></svg>`,
            specs: 'Madera de roble maciza para control de reflexiones.'
        },
        {
            id: 'vin-01',
            name: 'Giradiscos Direct-Drive MK2',
            category: 'Vinilos',
            price: 6400,
            imageSvg: `<svg viewBox="0 0 200 180" class="w-full h-40"><rect x="20" y="30" width="160" height="120" rx="10" fill="#1E1E1E" stroke="#555" stroke-width="2"/><circle cx="90" cy="90" r="45" fill="#111" stroke="#333" stroke-width="3"/><circle cx="90" cy="90" r="15" fill="#E5383B"/><path d="M145 50 L145 120" stroke="#FFB400" stroke-width="3" stroke-linecap="round"/></svg>`,
            specs: 'Torque de alta precisión con brazo de fibra de carbono.'
        },
        {
            id: 'acu-02',
            name: 'Trampas de Graves Bass-Trap Pro',
            category: 'Acustica',
            price: 1250,
            imageSvg: `<svg viewBox="0 0 200 180" class="w-full h-40"><polygon points="100,20 160,150 40,150" fill="#1E1E1E" stroke="#E5383B" stroke-width="2"/><circle cx="100" cy="90" r="20" fill="#2C1810" stroke="#FFB400" stroke-width="1.5"/></svg>`,
            specs: 'Absorción de baja frecuencia optimizada para esquinas.'
        }
    ];

    // --- ESTADO DEL CARRITO ---
    let cart = [];

    // --- RENDERIZAR CATÁLOGO ---
    const productGrid = document.getElementById('product-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');

    function renderProducts(filter = 'todos') {
        productGrid.innerHTML = '';
        const filtered = filter === 'todos' ? products : products.filter(p => p.category === filter);

        filtered.forEach(product => {
            const card = document.createElement('div');
            card.className = 'p-6 rounded-3xl bg-[#1E1E1E]/80 border border-white/10 hover:border-[#E5383B] transition-all flex flex-col justify-between group shadow-xl';
            card.innerHTML = `
                <div>
                    <div class="flex justify-between items-start mb-2">
                        <span class="text-xs text-[#FFB400] uppercase font-bold tracking-wider">${product.category}</span>
                        <span class="text-xs text-[#A6A9B2]">Stock Lima</span>
                    </div>
                    <h3 class="font-syne font-bold text-xl text-white mb-2">${product.name}</h3>
                    <div class="my-3 bg-[#0B0F19] rounded-2xl p-4 border border-white/5 group-hover:border-white/20 transition-colors">
                        ${product.imageSvg}
                    </div>
                    <p class="text-xs text-[#A6A9B2] mb-4">${product.specs}</p>
                </div>
                <div class="flex items-center justify-between pt-4 border-t border-white/10">
                    <span class="font-syne font-bold text-xl text-white">S/. ${product.price.toLocaleString()}</span>
                    <button data-id="${product.id}" class="add-to-cart-btn bg-[#E5383B] hover:bg-[#C12D30] text-white text-xs font-dm font-semibold px-4 py-2.5 rounded-full transition-all shadow-md shadow-[#E5383B]/30 hover:scale-105">
                        Añadir al Carrito
                    </button>
                </div>
            `;
            productGrid.appendChild(card);
        });

        // Eventos para botones de añadir en catálogo
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.target.getAttribute('data-id');
                const prod = products.find(p => p.id === id);
                if (prod) {
                    addToCart({
                        name: prod.name,
                        price: prod.price,
                        specs: prod.category
                    });
                }
            });
        });
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => {
                b.classList.remove('bg-[#E5383B]', 'text-white');
                b.classList.add('bg-white/5', 'text-[#A6A9B2]', 'border', 'border-white/10');
            });
            e.target.classList.remove('bg-white/5', 'text-[#A6A9B2]', 'border', 'border-white/10');
            e.target.classList.add('bg-[#E5383B]', 'text-white');
            renderProducts(e.target.getAttribute('data-filter'));
        });
    });

    renderProducts();

    // --- CONFIGURADOR ACÚSTICO INTERACTIVO ---
    const radioModelos = document.querySelectorAll('input[name="modelo"]');
    const radioAcabados = document.querySelectorAll('input[name="acabado"]');
    const radioAmps = document.querySelectorAll('input[name="amp"]');
    const salaSlider = document.getElementById('sala-slider');
    const salaVal = document.getElementById('sala-val');

    const sumModelo = document.getElementById('sum-modelo');
    const sumAcabado = document.getElementById('sum-acabado');
    const sumAmp = document.getElementById('sum-amp');
    const sumSala = document.getElementById('sum-sala');
    const configTotal = document.getElementById('config-total');
    const btnAddConfig = document.getElementById('btn-add-config');

    let currentConfig = {
        modeloName: 'Monolith BookShelf S',
        modeloPrice: 3200,
        acabadoName: 'Roble Natural',
        acabadoPrice: 0,
        ampName: 'Pasivo Puro',
        ampPrice: 0,
        salaSize: 25,
        total: 3200
    };

    function updateConfigurator() {
        let modPrice = 0, modName = '';
        radioModelos.forEach(r => {
            if (r.checked) {
                modPrice = parseInt(r.value);
                modName = r.getAttribute('data-name');
            }
        });

        let acaPrice = 0, acaName = '';
        radioAcabados.forEach(r => {
            if (r.checked) {
                acaPrice = parseInt(r.value);
                acaName = r.getAttribute('data-name');
            }
        });

        let ampPrice = 0, ampName = '';
        radioAmps.forEach(r => {
            if (r.checked) {
                ampPrice = parseInt(r.value);
                ampName = r.getAttribute('data-name');
            }
        });

        const sala = salaSlider.value;
        salaVal.textContent = sala + ' m²';

        const total = modPrice + acaPrice + ampPrice;

        currentConfig = {
            modeloName: modName,
            modeloPrice: modPrice,
            acabadoName: acaName,
            acabadoPrice: acaPrice,
            ampName: ampName,
            ampPrice: ampPrice,
            salaSize: sala,
            total: total
        };

        sumModelo.textContent = modName;
        sumAcabado.textContent = acaName;
        sumAmp.textContent = ampName;
        sumSala.textContent = `Sala: ${sala} m²`;
        configTotal.textContent = `S/. ${total.toLocaleString()}`;
    }

    [...radioModelos, ...radioAcabados, ...radioAmps, salaSlider].forEach(el => {
        el.addEventListener('change', updateConfigurator);
        el.addEventListener('input', updateConfigurator);
    });

    updateConfigurator();

    btnAddConfig.addEventListener('click', () => {
        addToCart({
            name: `Config: ${currentConfig.modeloName} + ${currentConfig.acabadoName}`,
            price: currentConfig.total,
            specs: `Amplificación: ${currentConfig.ampName} | Sala: ${currentConfig.salaSize}m²`
        });
        openCart();
    });

    // --- GESTIÓN DEL CARRITO ---
    const cartToggleBtn = document.getElementById('cart-toggle-btn');
    const cartCloseBtn = document.getElementById('cart-close-btn');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartPanel = document.getElementById('cart-panel');
    const cartBackdrop = document.getElementById('cart-backdrop');
    const cartBadge = document.getElementById('cart-badge');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const whatsappCheckoutBtn = document.getElementById('whatsapp-checkout-btn');

    function openCart() {
        cartDrawer.classList.remove('pointer-events-none');
        cartBackdrop.classList.remove('opacity-0', 'pointer-events-none');
        cartBackdrop.classList.add('opacity-100');
        cartPanel.classList.remove('translate-x-full');
    }

    function closeCart() {
        cartDrawer.classList.add('pointer-events-none');
        cartBackdrop.classList.add('opacity-0', 'pointer-events-none');
        cartBackdrop.classList.remove('opacity-100');
        cartPanel.classList.add('translate-x-full');
    }

    cartToggleBtn.addEventListener('click', openCart);
    cartCloseBtn.addEventListener('click', closeCart);
    cartBackdrop.addEventListener('click', closeCart);

    function addToCart(item) {
        cart.push(item);
        updateCartUI();
    }

    window.removeFromCart = function(index) {
        cart.splice(index, 1);
        updateCartUI();
    };

    function updateCartUI() {
        cartBadge.textContent = cart.length;
        if (cart.length > 0) {
            cartBadge.classList.remove('scale-0');
            cartBadge.classList.add('scale-100');
        } else {
            cartBadge.classList.remove('scale-100');
            cartBadge.classList.add('scale-0');
        }

        cartItemsContainer.innerHTML = '';
        let subtotal = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="text-center py-12 text-[#A6A9B2]">
                    <p class="font-dm text-sm">Tu carrito está vacío.</p>
                </div>
            `;
        } else {
            cart.forEach((item, index) => {
                subtotal += item.price;
                const div = document.createElement('div');
                div.className = 'p-4 rounded-2xl bg-[#0B0F19] border border-white/10 flex justify-between items-start';
                div.innerHTML = `
                    <div>
                        <h4 class="font-syne font-bold text-white text-sm">${item.name}</h4>
                        <p class="text-xs text-[#A6A9B2] mt-1">${item.specs || ''}</p>
                        <span class="font-syne font-bold text-white text-sm mt-2 block">S/. ${item.price.toLocaleString()}</span>
                    </div>
                    <button onclick="removeFromCart(${index})" class="text-[#A6A9B2] hover:text-[#E5383B] p-1 transition-colors" title="Eliminar producto">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                `;
                cartItemsContainer.appendChild(div);
            });
        }

        cartSubtotal.textContent = `S/. ${subtotal.toLocaleString()}`;
    }

    // --- WHATSAPP CHECKOUT ---
    whatsappCheckoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Agrega al menos un producto al carrito antes de generar el pedido.');
            return;
        }

        let message = 'Hola MONOLITH AUDIO, deseo confirmar el siguiente pedido:\n\n';
        let total = 0;

        cart.forEach((item, i) => {
            message += `${i + 1}. *${item.name}* - S/. ${item.price.toLocaleString()}\n   (${item.specs || ''})\n`;
            total += item.price;
        });

        message += `\n*TOTAL A PAGAR: S/. ${total.toLocaleString()}*\n`;
        message += 'Por favor, indíquenme los detalles para el pago y entrega en Lima.';

        const encoded = encodeURIComponent(message);
        window.open(`https://wa.me/51999999999?text=${encoded}`, '_blank');
    });

    // --- RESERVA DE SESIONES DE ESCUCHA ---
    const bookingForm = document.getElementById('booking-form');
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('book-name').value;
        const date = document.getElementById('book-date').value;
        const time = document.getElementById('book-time').value;
        const phone = document.getElementById('book-phone').value;

        const msg = `Hola MONOLITH AUDIO, deseo reservar una sesión de escucha privada en el estudio de Miraflores:\n\n*Nombre:* ${name}\n*Fecha:* ${date}\n*Horario:* ${time}\n*Teléfono:* ${phone}\n\nQuedo a la espera de la confirmación.`;

        const encoded = encodeURIComponent(msg);
        window.open(`https://wa.me/51999999999?text=${encoded}`, '_blank');
    });

});
</app.js>