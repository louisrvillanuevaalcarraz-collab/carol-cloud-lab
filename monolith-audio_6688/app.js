/* ==========================================================================
   MONOLITH AUDIO - CENTRAL JAVASCRIPT ENGINE
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // --- BASE DE DATOS DE PRODUCTOS (CATÁLOGO) ---
    const products = [
        {
            id: 'prod-1',
            name: 'Monolith M-1 Studio Monitor',
            category: 'monitores',
            price: 3800,
            imageSvg: `<svg class="w-full h-48" viewBox="0 0 200 200" fill="none"><rect x="40" y="20" width="120" height="160" rx="12" fill="#2C1D11" stroke="#4A3319" stroke-width="2"/><circle cx="100" cy="70" r="20" fill="#111" stroke="#333" stroke-width="3"/><circle cx="100" cy="130" r="38" fill="#1a1a1a" stroke="#333" stroke-width="4"/><circle cx="100" cy="130" r="16" fill="#252A34"/></svg>`,
            desc: 'Monitor de estantería de 2 vías con cúpula de berilio y cono de kevlar. Sonido neutro y detallado.'
        },
        {
            id: 'prod-2',
            name: 'Monolith Tower T-3 Floorstanding',
            category: 'monitores',
            price: 7200,
            imageSvg: `<svg class="w-full h-48" viewBox="0 0 200 200" fill="none"><rect x="65" y="10" width="70" height="180" rx="10" fill="#3D2314" stroke="#5C351E" stroke-width="2"/><circle cx="100" cy="50" r="14" fill="#111" stroke="#333"/><circle cx="100" cy="95" r="22" fill="#1a1a1a" stroke="#333"/><circle cx="100" cy="150" r="22" fill="#1a1a1a" stroke="#333"/></svg>`,
            desc: 'Torres acústicas de 3 vías con respuesta en graves extendida hasta 38Hz y acabado en nogal peruano.'
        },
        {
            id: 'prod-3',
            name: 'Monolith Amp Valvular KT88',
            category: 'amplificadores',
            price: 6400,
            imageSvg: `<svg class="w-full h-48" viewBox="0 0 200 200" fill="none"><rect x="30" y="50" width="140" height="100" rx="8" fill="#1C212D" stroke="#3A445C" stroke-width="2"/><circle cx="65" cy="85" r="12" fill="#E5383B" opacity="0.8"/><circle cx="100" cy="85" r="12" fill="#E5383B" opacity="0.8"/><circle cx="135" cy="85" r="12" fill="#E5383B" opacity="0.8"/><rect x="80" y="120" width="40" height="16" rx="4" fill="#0B0F19" stroke="#FFB400"/></svg>`,
            desc: 'Amplificador integrado a válvulas KT88 en configuración push-pull. 45W por canal de pura magia analógica.'
        },
        {
            id: 'prod-4',
            name: 'DAC Hi-Res ESS Sabre Reference',
            category: 'amplificadores',
            price: 3200,
            imageSvg: `<svg class="w-full h-48" viewBox="0 0 200 200" fill="none"><rect x="25" y="70" width="150" height="60" rx="8" fill="#141821" stroke="rgba(255,255,255,0.2)" stroke-width="2"/><circle cx="55" cy="100" r="14" fill="#252A34" stroke="#FFB400" stroke-width="2"/><rect x="85" y="90" width="60" height="20" rx="4" fill="#07090F"/><circle cx="95" cy="100" r="3" fill="#E5383B"/><circle cx="105" cy="100" r="3" fill="#E5383B"/><circle cx="115" cy="100" r="3" fill="#E5383B"/></svg>',
            desc: 'Conversor Digital-Analógico de ultra baja distorsión con soporte DSD512 y MQA nativo.'
        },
        {
            id: 'prod-5',
            name: 'Paneles Acústicos Diffuser-Wood (Pack x4)',
            category: 'acustica',
            price: 1800,
            imageSvg: `<svg class="w-full h-48" viewBox="0 0 200 200" fill="none"><rect x="30" y="30" width="140" height="140" rx="6" fill="#24180F" stroke="#4A3319" stroke-width="2"/><rect x="45" y="45" width="30" height="110" fill="#3D2314"/><rect x="85" y="45" width="30" height="110" fill="#1C1008"/><rect x="125" y="45" width="30" height="110" fill="#2C1D11"/></svg>`,
            desc: 'Difusores cuadráticos 2D de abedul báltico para control de reflexiones tempranas y espacialidad.'
        },
        {
            id: 'prod-6',
            name: 'Torres Bass Trap Absorbedoras',
            category: 'acustica',
            price: 2100,
            imageSvg: `<svg class="w-full h-48" viewBox="0 0 200 200" fill="none"><rect x="70" y="20" width="60" height="160" rx="8" fill="#1A1A1A" stroke="#333" stroke-width="2"/><path d="M70 50 L130 50 M70 90 L130 90 M70 130 L130 130" stroke="#FFB400" stroke-width="2" opacity="0.6"/></svg>',
            desc: 'Trampas de graves de alta densidad para esquinas. Elimina modos resonantes por debajo de 100Hz.'
        },
        {
            id: 'prod-7',
            name: 'Tocadiscos Audiófilo Monolith Direct-Drive',
            category: 'vinilos',
            price: 4900,
            imageSvg: `<svg class="w-full h-48" viewBox="0 0 200 200" fill="none"><rect x="20" y="40" width="160" height="120" rx="10" fill="#1C212D" stroke="rgba(255,255,255,0.15)" stroke-width="2"/><circle cx="90" cy="100" r="50" fill="#111" stroke="#333" stroke-width="3"/><circle cx="90" cy="100" r="16" fill="#FFB400"/><path d="M150 60 L140 120" stroke="#A6A9B2" stroke-width="3" stroke-linecap="round"/></svg>',
            desc: 'Plato de tracción directa con brazo de fibra de carbono y cápsula MM Ortofon precalibrada.'
        },
        {
            id: 'prod-8',
            name: 'Set de Limpieza & Estabilizador de Vinilo',
            category: 'vinilos',
            price: 450,
            imageSvg: `<svg class="w-full h-48" viewBox="0 0 200 200" fill="none"><circle cx="100" cy="100" r="45" fill="url(#metalGradient)" stroke="#FFB400" stroke-width="3"/><rect x="85" y="85" width="30" height="30" rx="15" fill="#0B0F19"/></svg>`,
            desc: 'Clamp estabilizador de peso en aluminio aeronáutico y cepillo de pelo de cabra antiestático.'
        }
    ];

    // --- ESTADO DEL CARRITO ---
    let cart = [];

    // --- GESTIÓN DE MENÚ MÓVIL ---
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // --- CONFIGURADOR ACÚSTICO EN TIEMPO REAL ---
    let configState = {
        model: { name: 'Monolith M-1 Monitores de Estantería', price: 3800 },
        finish: { name: 'Roble Andino Natural', price: 0 },
        amp: { name: 'Pasivo Puro (Sin Amplificador)', price: 0 },
        roomSize: 25
    };

    const speakerModelGroup = document.getElementById('speakerModelGroup');
    const finishGroup = document.getElementById('finishGroup');
    const ampGroup = document.getElementById('ampGroup');
    const roomSizeSlider = document.getElementById('roomSizeSlider');
    const roomSizeLabel = document.getElementById('roomSizeLabel');

    const summaryModel = document.getElementById('summaryModel');
    const summaryFinish = document.getElementById('summaryFinish');
    const summaryAmp = document.getElementById('summaryAmp');
    const summaryRoom = document.getElementById('summaryRoom');
    const totalPriceEl = document.getElementById('totalPrice');

    function updateConfigurator() {
        const total = configState.model.price + configState.finish.price + configState.amp.price;
        summaryModel.textContent = configState.model.name;
        summaryFinish.textContent = configState.finish.name;
        summaryAmp.textContent = configState.amp.name;
        summaryRoom.textContent = `${configState.roomSize} m² (${configState.roomSize > 40 ? 'Espacio Amplio' : configState.roomSize > 20 ? 'Óptimo Calibrado' : 'Estudio Íntimo'})`;
        totalPriceEl.textContent = `S/. ${total.toLocaleString('es-PE')}`;
    }

    if (speakerModelGroup) {
        const buttons = speakerModelGroup.querySelectorAll('button');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active', 'border-carmine', 'bg-carmine/10'));
                btn.classList.add('active', 'border-carmine', 'bg-carmine/10');
                configState.model = {
                    name: btn.getAttribute('data-name'),
                    price: parseInt(btn.getAttribute('data-price'))
                };
                updateConfigurator();
            });
        });
    }

    if (finishGroup) {
        const buttons = finishGroup.querySelectorAll('button');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active', 'border-carmine', 'bg-carmine/10'));
                btn.classList.add('active', 'border-carmine', 'bg-carmine/10');
                configState.finish = {
                    name: btn.getAttribute('data-name'),
                    price: parseInt(btn.getAttribute('data-price'))
                };
                updateConfigurator();
            });
        });
    }

    if (ampGroup) {
        const buttons = ampGroup.querySelectorAll('button');
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active', 'border-carmine', 'bg-carmine/10'));
                btn.classList.add('active', 'border-carmine', 'bg-carmine/10');
                configState.amp = {
                    name: btn.getAttribute('data-name'),
                    price: parseInt(btn.getAttribute('data-price'))
                };
                updateConfigurator();
            });
        });
    }

    if (roomSizeSlider) {
        roomSizeSlider.addEventListener('input', (e) => {
            configState.roomSize = parseInt(e.target.value);
            roomSizeLabel.textContent = `${configState.roomSize} m²`;
            updateConfigurator();
        });
    }

    // Botón añadir configurador a carrito
    const addConfigToCartBtn = document.getElementById('addConfigToCart');
    if (addConfigToCartBtn) {
        addConfigToCartBtn.addEventListener('click', () => {
            const totalPrice = configState.model.price + configState.finish.price + configState.amp.price;
            const configItem = {
                id: 'config-' + Date.now(),
                name: `Sistema Custom: ${configState.model.name}`,
                details: `Acabado: ${configState.finish.name} | Amp: ${configState.amp.name} | Sala: ${configState.roomSize}m²`,
                price: totalPrice,
                quantity: 1,
                isCustom: true
            };
            cart.push(configItem);
            updateCartUI();
            openCart();
        });
    }

    // Botón consultar configurador por WhatsApp
    const configWhatsAppBtn = document.getElementById('configWhatsApp');
    if (configWhatsAppBtn) {
        configWhatsAppBtn.addEventListener('click', () => {
            const totalPrice = configState.model.price + configState.finish.price + configState.amp.price;
            const message = `Hola Monolith Audio, deseo consultar esta configuración acústica:%0A- Modelo: ${configState.model.name}%0A- Acabado: ${configState.finish.name}%0A- Amplificación: ${configState.amp.name}%0A- Sala: ${configState.roomSize} m²%0A- Inversión Total: S/. ${totalPrice.toLocaleString('es-PE')}`;
            window.open(`https://wa.me/51999999999?text=${message}`, '_blank');
        });
    }


    // --- RENDERIZADO Y FILTRADO DE CATÁLOGO ---
    const productGrid = document.getElementById('productGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');

    function renderProducts(filter = 'all') {
        if (!productGrid) return;
        productGrid.innerHTML = '';

        const filtered = filter === 'all' 
            ? products 
            : products.filter(p => p.category === filter);

        filtered.forEach(product => {
            const card = document.createElement('div');
            card.className = 'group bg-white rounded-3xl p-6 border border-nocturne/10 shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between';
            card.innerHTML = `
                <div>
                    <div class="relative w-full mb-4 rounded-2xl bg-nocturne/5 p-4 flex items-center justify-center overflow-hidden">
                        <div class="group-hover:scale-105 transition-transform duration-300 w-full">
                            ${product.imageSvg}
                        </div>
                        <span class="absolute top-3 right-3 text-[10px] uppercase font-mono tracking-widest bg-nocturne/10 text-nocturne px-2.5 py-1 rounded-full">${product.category}</span>
                    </div>
                    <h3 class="font-syne font-bold text-xl text-nocturne mb-2">${product.name}</h3>
                    <p class="text-nocturne/70 text-xs leading-relaxed mb-6">${product.desc}</p>
                </div>
                <div class="flex items-center justify-between pt-4 border-t border-nocturne/10">
                    <div>
                        <span class="block text-[10px] uppercase font-mono text-nocturne/50">Precio</span>
                        <span class="font-syne font-extrabold text-xl text-nocturne">S/. ${product.price.toLocaleString('es-PE')}</span>
                    </div>
                    <button data-id="${product.id}" class="add-to-cart-btn bg-nocturne hover:bg-carmine text-cream px-4 py-2.5 rounded-xl font-medium text-xs transition-colors flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-carmine">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
                        <span>Añadir</span>
                    </button>
                </div>
            `;
            productGrid.appendChild(card);
        });

        // Eventos para los botones "Añadir" del catálogo
        const addToCartBtns = productGrid.querySelectorAll('.add-to-cart-btn');
        addToCartBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                const productToAdd = products.find(p => p.id === id);
                if (productToAdd) {
                    const existing = cart.find(item => item.id === id);
                    if (existing) {
                        existing.quantity += 1;
                    } else {
                        cart.push({ ...productToAdd, quantity: 1 });
                    }
                    updateCartUI();
                    openCart();
                }
            });
        });
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => b.classList.remove('active', 'bg-white', 'shadow-sm', 'text-nocturne'));
            filterButtons.forEach(b => b.classList.add('text-nocturne/70'));
            e.currentTarget.classList.add('active', 'bg-white', 'shadow-sm', 'text-nocturne');
            e.currentTarget.classList.remove('text-nocturne/70');
            const filter = e.currentTarget.getAttribute('data-filter');
            renderProducts(filter);
        });
    });

    renderProducts('all');


    // --- GESTIÓN DEL CARRITO LATERAL (DRAWER) ---
    const cartBtn = document.getElementById('cartBtn');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartBadge = document.getElementById('cartBadge');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const emptyCartMessage = document.getElementById('emptyCartMessage');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const cartItemCount = document.getElementById('cartItemCount');
    const checkoutWhatsAppBtn = document.getElementById('checkoutWhatsAppBtn');

    function openCart() {
        if (!cartDrawer || !cartOverlay) return;
        cartDrawer.classList.remove('translate-x-full');
        cartOverlay.classList.remove('hidden');
        setTimeout(() => cartOverlay.classList.remove('opacity-0'), 10);
    }

    function closeCart() {
        if (!cartDrawer || !cartOverlay) return;
        cartDrawer.classList.add('translate-x-full');
        cartOverlay.classList.add('opacity-0');
        setTimeout(() => cartOverlay.classList.add('hidden'), 300);
    }

    if (cartBtn) cartBtn.addEventListener('click', openCart);
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);

    function updateCartUI() {
        if (!cartItemsContainer) return;

        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        if (cartBadge) {
            cartBadge.textContent = totalItems;
            if (totalItems > 0) {
                cartBadge.classList.remove('scale-0');
            } else {
                cartBadge.classList.add('scale-0');
            }
        }

        if (cartItemCount) cartItemCount.textContent = `${totalItems} producto${totalItems !== 1 ? 's' : ''}`;
        if (cartSubtotal) cartSubtotal.textContent = `S/. ${subtotal.toLocaleString('es-PE')}`;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div id="emptyCartMessage" class="text-center py-16 text-slateGray">
                    <svg class="w-16 h-16 mx-auto mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
                    <p class="text-base font-medium mb-1">Tu carrito está vacío</p>
                    <p class="text-xs">Configura tu sistema o añade productos del catálogo.</p>
                </div>
            `;
            if (checkoutWhatsAppBtn) {
                checkoutWhatsAppBtn.disabled = true;
                checkoutWhatsAppBtn.classList.add('opacity-50', 'cursor-not-allowed');
            }
        } else {
            if (checkoutWhatsAppBtn) {
                checkoutWhatsAppBtn.disabled = false;
                checkoutWhatsAppBtn.classList.remove('opacity-50', 'cursor-not-allowed');
            }
            cartItemsContainer.innerHTML = '';
            cart.forEach((item, index) => {
                const itemEl = document.createElement('div');
                itemEl.className = 'py-4 flex items-center justify-between gap-4';
                itemEl.innerHTML = `
                    <div class="flex-1">
                        <h4 class="font-bold text-white text-sm mb-1">${item.name}</h4>
                        ${item.details ? `<p class="text-[11px] text-slateGray mb-1">${item.details}</p>` : ''}
                        <span class="font-mono text-xs text-gold font-bold">S/. ${(item.price * item.quantity).toLocaleString('es-PE')}</span>
                    </div>
                    <div class="flex items-center gap-3">
                        <div class="flex items-center bg-white/5 border border-white/10 rounded-lg overflow-hidden">
                            <button data-index="${index}" class="decrease-qty px-2.5 py-1 text-slateGray hover:text-white transition-colors">-</button>
                            <span class="px-2 text-xs font-mono text-white">${item.quantity}</span>
                            <button data-index="${index}" class="increase-qty px-2.5 py-1 text-slateGray hover:text-white transition-colors">+</button>
                        </div>
                        <button data-index="${index}" class="remove-item text-slateGray hover:text-carmine transition-colors p-1" aria-label="Eliminar producto">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </button>
                    </div>
                `;
                cartItemsContainer.appendChild(itemEl);
            });

            // Eventos de cantidad y eliminación en carrito
            cartItemsContainer.querySelectorAll('.increase-qty').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const idx = parseInt(e.currentTarget.getAttribute('data-index'));
                    cart[idx].quantity += 1;
                    updateCartUI();
                });
            });

            cartItemsContainer.querySelectorAll('.decrease-qty').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const idx = parseInt(e.currentTarget.getAttribute('data-index'));
                    if (cart[idx].quantity > 1) {
                        cart[idx].quantity -= 1;
                    } else {
                        cart.splice(idx, 1);
                    }
                    updateCartUI();
                });
            });

            cartItemsContainer.querySelectorAll('.remove-item').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const idx = parseInt(e.currentTarget.getAttribute('data-index'));
                    cart.splice(idx, 1);
                    updateCartUI();
                });
            });
        }
    }

    // Checkout WhatsApp
    if (checkoutWhatsAppBtn) {
        checkoutWhatsAppBtn.addEventListener('click', () => {
            if (cart.length === 0) return;
            let message = "Hola Monolith Audio, deseo realizar el siguiente pedido:%0A%0A";
            let subtotal = 0;
            cart.forEach((item, i) => {
                const itemTotal = item.price * item.quantity;
                subtotal += itemTotal;
                message += `${i+1}. *${item.name}* (x${item.quantity}) - S/. ${itemTotal.toLocaleString('es-PE')}%0A`;
                if(item.details) message   += `   _Detalle: ${item.details}_%0A`;
            });
            message += `%0A*Subtotal Total:* S/. ${subtotal.toLocaleString('es-PE')}%0A*Incluye:* Envío e instalación en Lima Metropolitana.`;
            window.open(`https://wa.me/51999999999?text=${message}`, '_blank');
        });
    }


    // --- RESERVA DE SESIONES DE ESCUCHA PRIVADA ---
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        // Establecer fecha mínima como hoy
        const todayStr = new Date().toISOString().split('T')[0];
        const bookingDateInput = document.getElementById('bookingDate');
        if (bookingDateInput) {
            bookingDateInput.min = todayStr;
            bookingDateInput.value = todayStr;
        }

        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('bookingName').value;
            const date = document.getElementById('bookingDate').value;
            const time = document.getElementById('bookingTime').value;
            const phone = document.getElementById('bookingPhone').value;
            const genre = document.getElementById('bookingGenre').value;

            const message = `Hola Monolith Audio, deseo confirmar mi reserva para sesión de escucha privada:%0A- Nombre: ${name}%0A- Teléfono: ${phone}%0A- Fecha: ${date}%0A- Horario: ${time}%0A- Género Musical: ${genre}`;
            window.open(`https://wa.me/51999999999?text=${message}`, '_blank');
        });
    }

});
</app.js>