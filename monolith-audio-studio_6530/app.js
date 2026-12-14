/* ==========================================
   MONOLITH AUDIO - CEREBRO JAVASCRIPT PURO
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. CATÁLOGO DE PRODUCTOS ---
    const products = [
        {
            id: 1,
            name: "Monolith M-6 Studio",
            category: "Monitores",
            price: 4200,
            desc: "Monitor activo de estantería de 2 vías con respuesta lineal y gabinete de roble macizo.",
            specs: "Woofer 6.5\" Kevlar | Tweeter 1\" Berilio"
        },
        {
            id: 2,
            name: "Monolith M-8 Tower",
            category: "Monitores",
            price: 6800,
            desc: "Torre de alta fidelidad de 3 vías diseñada para salas medianas y grandes con graves profundos.",
            specs: "Dual Woofer 8\" | Midrange 4\" Cerámico"
        },
        {
            id: 3,
            name: "Valvulab 150H",
            category: "Amplificadores",
            price: 5400,
            desc: "Amplificador híbrido con preamplificación a válvulas ECC83 y etapa de salida estado sólido ultrapura.",
            specs: "150W RMS por canal | THD < 0.005%"
        },
        {
            id: 4,
            name: "Monolith Tube Pre-1",
            category: "Amplificadores",
            price: 3900,
            desc: "Preamplificador de fono y línea purista a válvulas con componentes audiófilos seleccionados a mano.",
            specs: "Entrada MM/MC | Salida XLR Balanceada"
        },
        {
            id: 5,
            name: "Panel Acústico Diffusor QRD",
            category: "Acústica",
            price: 850,
            desc: "Difusor acústico de abedul báltico calculado matemáticamente para dispersión óptima en frecuencias medias y altas.",
            specs: "Dimensiones 60x60cm | Madera Nativa"
        },
        {
            id: 6,
            name: "Bass Trap Cylindrical Pro",
            category: "Acústica",
            price: 1100,
            desc: "Trampa de graves cilíndrica de alta densidad recubierta en lino natural para control de modos propios.",
            specs: "Absorción desde 40Hz | Diámetro 40cm"
        },
        {
            id: 7,
            name: "Direct-to-Disc Master Vinyl",
            category: "Vinilos",
            price: 320,
            desc: "Edición coleccionista masterizada en directo en los estudios Monolith Miraflores. 180 gramos.",
            specs: "Vinyl 180g | Edición Limitada 500 copias"
        },
        {
            id: 8,
            name: "Jazz in Lima - Live Session",
            category: "Vinilos",
            price: 280,
            desc: "Grabación analógica pura en cinta de medio pulgada realizada en nuestra sala de escucha.",
            specs: "Analog Master | Gatefold tipográfico"
        }
    ];

    // --- 2. ESTADO DEL CARRITO ---
    let cart = [];

    // --- 3. CONFIGURADOR ACÚSTICO ---
    let configState = {
        model: "Monitor M-6",
        modelPrice: 4200,
        finish: "Roble Oscuro",
        finishPrice: 0,
        amp: "Pasivo Estándar",
        ampPrice: 0,
        roomSize: 25
    };

    // DOM Elements Configurador
    const speakerOpts = document.querySelectorAll('#speaker-model-options button');
    const finishOpts = document.querySelectorAll('#wood-finish-options button');
    const ampOpts = document.querySelectorAll('#amp-options button');
    const roomRange = document.getElementById('room-size-range');
    const roomLabel = document.getElementById('room-size-label');
    
    const sumModel = document.getElementById('summary-model');
    const sumFinish = document.getElementById('summary-finish');
    const sumAmp = document.getElementById('summary-amp');
    const sumRoom = document.getElementById('summary-room');
    const configTotalPrice = document.getElementById('config-total-price');
    const addConfigToCartBtn = document.getElementById('add-config-to-cart');

    function updateConfigUI() {
        sumModel.textContent = configState.model;
        sumFinish.textContent = configState.finish;
        sumAmp.textContent = configState.amp;
        sumRoom.textContent = `${configState.roomSize} m²`;

        const total = configState.modelPrice + configState.finishPrice + configState.ampPrice;
        configTotalPrice.textContent = `S/. ${total.toLocaleString('en-US')}`;
    }

    // Event Listeners Configurador
    speakerOpts.forEach(btn => {
        btn.addEventListener('click', () => {
            speakerOpts.forEach(b => b.classList.remove('active', 'border-carmine', 'bg-carmine/15'));
            speakerOpts.forEach(b => b.classList.add('border-white/10', 'bg-nocturne/40'));
            btn.classList.add('active', 'border-carmine', 'bg-carmine/15');
            btn.classList.remove('border-white/10', 'bg-nocturne/40');
            
            configState.model = btn.getAttribute('data-model');
            configState.modelPrice = parseInt(btn.getAttribute('data-price'));
            updateConfigUI();
        });
    });

    finishOpts.forEach(btn => {
        btn.addEventListener('click', () => {
            finishOpts.forEach(b => b.classList.remove('active', 'border-carmine', 'bg-carmine/15'));
            finishOpts.forEach(b => b.classList.add('border-white/10', 'bg-nocturne/40'));
            btn.classList.add('active', 'border-carmine', 'bg-carmine/15');
            btn.classList.remove('border-white/10', 'bg-nocturne/40');
            
            configState.finish = btn.getAttribute('data-finish');
            configState.finishPrice = parseInt(btn.getAttribute('data-price'));
            updateConfigUI();
        });
    });

    ampOpts.forEach(btn => {
        btn.addEventListener('click', () => {
            ampOpts.forEach(b => b.classList.remove('active', 'border-carmine', 'bg-carmine/15'));
            ampOpts.forEach(b => b.classList.add('border-white/10', 'bg-nocturne/40'));
            btn.classList.add('active', 'border-carmine', 'bg-carmine/15');
            btn.classList.remove('border-white/10', 'bg-nocturne/40');
            
            configState.amp = btn.getAttribute('data-amp');
            configState.ampPrice = parseInt(btn.getAttribute('data-price'));
            updateConfigUI();
        });
    });

    roomRange.addEventListener('input', (e) => {
        const val = e.target.value;
        configState.roomSize = val;
        let desc = "Mediana";
        if (val <= 15) desc = "Estudio / Compacta";
        else if (val <= 30) desc = "Mediana / Sala";
        else desc = "Grande / Auditorio";
        roomLabel.textContent = `${val} m² (${desc})`;
        sumRoom.textContent = `${val} m²`;
    });

    // Añadir configuración personalizada al carrito
    addConfigToCartBtn.addEventListener('click', () => {
        const total = configState.modelPrice + configState.finishPrice + configState.ampPrice;
        const customItem = {
            id: 'custom-' + Date.now(),
            name: `Sistema Personalizado: ${configState.model}`,
            price: total,
            qty: 1,
            specs: `Acabado: ${configState.finish} | Amp: ${configState.amp} | Sala: ${configState.roomSize}m²`
        };
        cart.push(customItem);
        updateCart();
        openCartDrawer();
    });


    // --- 4. RENDERIZADO DE CATÁLOGO Y FILTROS ---
    const productGrid = document.getElementById('product-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderProducts(filter = 'all') {
        productGrid.innerHTML = '';
        const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

        filtered.forEach(product => {
            const card = document.createElement('div');
            card.className = 'bg-metal02 border border-white/12 p-6 rounded-3xl shadow-xl backdrop-blur-xl flex flex-col justify-between group hover:border-carmine/50 transition-all duration-300';
            card.innerHTML = `
                <div>
                    <div class="flex justify-between items-start mb-4">
                        <span class="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-glass01 text-gold border border-white/10">${product.category}</span>
                        <span class="font-syne font-extrabold text-xl text-cream">S/. ${product.price.toLocaleString('en-US')}</span>
                    </div>
                    <h3 class="font-syne font-bold text-xl text-cream group-hover:text-carmine transition-colors mb-2">${product.name}</h3>
                    <p class="text-slateGray text-sm mb-4 leading-relaxed">${product.desc}</p>
                    <p class="text-xs text-gold/80 mb-6 font-mono">${product.specs}</p>
                </div>
                <button data-id="${product.id}" class="add-to-cart-btn w-full bg-glass01 hover:bg-carmine border border-white/15 hover:border-carmine text-cream py-3 rounded-xl font-medium text-sm transition-all flex items-center justify-center gap-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4"/></svg>
                    <span>Añadir al Carrito</span>
                </button>
            `;
            productGrid.appendChild(card);
        });

        // Event listeners para botones "Añadir al Carrito"
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.getAttribute('data-id'));
                const product = products.find(p => p.id === id);
                addToCart(product);
            });
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('bg-carmine', 'text-cream');
                b.classList.add('bg-glass01', 'text-slateGray', 'border', 'border-white/10');
            });
            btn.classList.remove('bg-glass01', 'text-slateGray', 'border', 'border-white/10');
            btn.classList.add('bg-carmine', 'text-cream');

            const filter = btn.getAttribute('data-filter');
            renderProducts(filter);
        });
    });

    renderProducts('all');


    // --- 5. LÓGICA DEL CARRITO & SIDEBAR ---
    const cartBtn = document.getElementById('cart-btn');
    const closeCartBtn = document.getElementById('close-cart');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartBadge = document.getElementById('cart-badge');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const checkoutWhatsappBtn = document.getElementById('checkout-whatsapp-btn');

    function openCartDrawer() {
        cartDrawer.classList.remove('translate-x-full');
        cartOverlay.classList.remove('hidden');
    }

    function closeCartDrawer() {
        cartDrawer.classList.add('translate-x-full');
        cartOverlay.classList.add('hidden');
    }

    cartBtn.addEventListener('click', openCartDrawer);
    closeCartBtn.addEventListener('click', closeCartDrawer);
    cartOverlay.addEventListener('click', closeCartDrawer);

    function addToCart(product) {
        const existing = cart.find(item => item.id === product.id);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ ...product, qty: 1 });
        }
        updateCart();
        openCartDrawer();
    }

    function updateCart() {
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        cartBadge.textContent = totalItems;

        cartItemsContainer.innerHTML = '';
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `<p class="text-slateGray text-center py-8 text-sm">Tu carrito está vacío.</p>`;
            cartTotalPrice.textContent = "S/. 0";
            return;
        }

        let totalPrice = 0;
        cart.forEach(item => {
            const itemTotal = item.price * item.qty;
            totalPrice += itemTotal;

            const div = document.createElement('div');
            div.className = 'py-4 flex items-center justify-between gap-4';
            div.innerHTML = `
                <div class="flex-1">
                    <h4 class="font-syne font-bold text-sm text-cream">${item.name}</h4>
                    <p class="text-xs text-slateGray">S/. ${item.price.toLocaleString('en-US')} x ${item.qty}</p>
                    ${item.specs ? `<p class="text-[10px] text-gold mt-1">${item.specs}</p>` : ''}
                </div>
                <div class="flex items-center gap-3">
                    <span class="font-syne font-bold text-sm text-gold">S/. ${itemTotal.toLocaleString('en-US')}</span>
                    <button data-id="${item.id}" class="remove-item-btn text-slateGray hover:text-carmine transition-colors p-1">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                    </button>
                </div>
            `;
            cartItemsContainer.appendChild(div);
        });

        cartTotalPrice.textContent = `S/. ${totalPrice.toLocaleString('en-US')}`;

        // Event listeners para eliminar items
        document.querySelectorAll('.remove-item-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                cart = cart.filter(item => item.id != id);
                updateCart();
            });
        });
    }

    // Checkout WhatsApp Carrito
    checkoutWhatsappBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Tu carrito está vacío.');
            return;
        }

        let message = "Hola Monolith Audio, deseo realizar el siguiente pedido:\n\n";
        let total = 0;
        cart.forEach(item => {
            const sub = item.price * item.qty;
            total += sub;
            message += `- ${item.name} (x${item.qty}) : S/. ${sub}\n`;
            if (item.specs) message += `  [${item.specs}]\n`;
        });
        message += `\n*Total a Pagar: S/. ${total.toLocaleString('en-US')}*\nPor favor confirmar disponibilidad y método de pago en Lima.`;

        const encoded = encodeURIComponent(message);
        window.open(`https://wa.me/51999999999?text=${encoded}`, '_blank');
    });


    // --- 6. RESERVA DE SESIONES DE ESCUCHA ---
    const bookingForm = document.getElementById('booking-form');
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('book-name').value;
        const phone = document.getElementById('book-phone').value;
        const date = document.getElementById('book-date').value;
        const time = document.getElementById('book-time').value;

        const message = `Hola Monolith Audio, deseo reservar una Sesión de Escucha Privada en el studio de Miraflores:\n\n*Nombre:* ${name}\n*Teléfono:* ${phone}\n*Fecha:* ${date}\n*Horario:* ${time}\n\nQuedo a la espera de su confirmación.`;
        const encoded = encodeURIComponent(message);
        window.open(`https://wa.me/51999999999?text=${encoded}`, '_blank');
    });


    // --- 7. MENÚ MÓVIL ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });

});