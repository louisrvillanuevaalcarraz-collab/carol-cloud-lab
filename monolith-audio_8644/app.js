/* ==========================================
   MONOLITH AUDIO - JAVASCRIPT CORE LOGIC
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

    // 1. Menú móvil hamburguesa
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });

        // Cerrar al hacer clic en enlaces del menú móvil
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
            });
        });
    }

    // 2. Configurador Acústico Interactivo en Tiempo Real
    const configState = {
        modelName: 'Monitor Studio M1',
        modelPrice: 4500,
        finishName: 'Roble Blanco',
        finishPrice: 0,
        ampName: 'Amplificación Pasiva Hi-Fi',
        ampPrice: 0,
        roomName: 'Sala Pequeña (< 15m²)',
        roomPrice: 0
    };

    const summaryModel = document.getElementById('summaryModel');
    const summaryFinish = document.getElementById('summaryFinish');
    const summaryAmp = document.getElementById('summaryAmp');
    const summaryRoom = document.getElementById('summaryRoom');
    const summaryTotalPrice = document.getElementById('summaryTotalPrice');

    function updateConfiguratorSummary() {
        const total = configState.modelPrice + configState.finishPrice + configState.ampPrice + configState.roomPrice;
        summaryModel.textContent = configState.modelName;
        summaryFinish.textContent = configState.finishName;
        summaryAmp.textContent = configState.ampName;
        summaryRoom.textContent = configState.roomName;
        summaryTotalPrice.textContent = `S/. ${total.toLocaleString('es-PE')}`;
    }

    // Helper para botones de selección
    function setupOptionGroup(selector, stateKeyName, stateKeyPrice, priceAttr = 'price') {
        const buttons = document.querySelectorAll(selector);
        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => {
                    b.classList.remove('border-[#E5383B]', 'bg-white/10');
                    b.classList.add('border-white/10', 'bg-white/5');
                });
                btn.classList.remove('border-white/10', 'bg-white/5');
                btn.classList.add('border-[#E5383B]', 'bg-white/10');

                configState[stateKeyName] = btn.getAttribute('data-name');
                configState[stateKeyPrice] = parseInt(btn.getAttribute('data-' + priceAttr)) || 0;

                updateConfiguratorSummary();
            });
        });
    }

    setupOptionGroup('.config-model', 'modelName', 'modelPrice');
    setupOptionGroup('.config-finish', 'finishName', 'finishPrice');
    setupOptionGroup('.config-amp', 'ampName', 'ampPrice');
    setupOptionGroup('.config-room', 'roomName', 'roomPrice');

    // Botón de WhatsApp para Configurador
    const orderConfigWhatsApp = document.getElementById('orderConfigWhatsApp');
    if (orderConfigWhatsApp) {
        orderConfigWhatsApp.addEventListener('click', () => {
            const total = configState.modelPrice + configState.finishPrice + configState.ampPrice + configState.roomPrice;
            const message = `Hola Monolith Audio, deseo ordenar la siguiente configuración personalizada:\n\n• Modelo: ${configState.modelName}\n• Acabado: ${configState.finishName}\n• Amplificación: ${configState.ampName}\n• Sala: ${configState.roomName}\n\n*Inversión Total: S/. ${total.toLocaleString('es-PE')}*\n\nPor favor, indíquenme los pasos para proceder con la fabricación.`;
            const encoded = encodeURIComponent(message);
            window.open(`https://wa.me/51999999999?text=${encoded}`, '_blank');
        });
    }


    // 3. Catálogo de Productos y Carrito Lateral
    const products = [
        {
            id: 1,
            name: "M-Reference Monitor 01",
            category: "Monitores",
            price: 4500,
            description: "Monitor activo de estudio nearfield con transductor de berilio y amplificación dedicada.",
            specs: "32Hz - 28kHz • 150W RMS"
        },
        {
            id: 2,
            name: "Monolith Tower M2",
            category: "Monitores",
            price: 8900,
            description: "Columna de suelo de 3 vías con bafle antirresonante en madera de roble macizo.",
            specs: "26Hz - 30kHz • 250W RMS"
        },
        {
            id: 3,
            name: "Amplificador Tubos KT88",
            category: "Amplificadores",
            price: 5400,
            description: "Amplificador integrado a válvulas clase A con DAC de alta resolución integrado.",
            specs: "50W por canal • Entradas XLR / RCA"
        },
        {
            id: 4,
            name: "Preamplificador Phono A-1",
            category: "Amplificadores",
            price: 2800,
            description: "Preamp para tornamesas con circuitería discreta de ultra baja distorsión.",
            specs: "MM / MC compatible • Chasis aluminio"
        },
        {
            id: 5,
            name: "Kit Paneles Acústicos Diffusor",
            category: "Acústica",
            price: 1850,
            description: "Paneles difusores y absorbentes de madera fresada CNC para control de reflexiones.",
            specs: "Set de 4 piezas • Nogal natural"
        },
        {
            id: 6,
            name: "Bass Trap Cilindrico M",
            category: "Acústica",
            price: 950,
            description: "Trampa de graves de alta densidad para esquinas con acabado textil acústico.",
            specs: "120cm altura • Absorción desde 40Hz"
        },
        {
            id: 7,
            name: "Vinilo Audiófilo Direct-Cut 'Lima Sessions'",
            category: "Vinilos",
            price: 180,
            description: "Edición coleccionista en vinilo virgen de 180 gramos grabada directamente en vivo.",
            specs: "45 RPM • Masterizado en Abbey Road"
        },
        {
            id: 8,
            name: "Estabilizador de Vinilo de Bronce",
            category: "Vinilos",
            price: 420,
            description: "Pesa mecanizada en bronce macizo para desacoplamiento y estabilidad de lectura.",
            specs: "Peso: 780g • Nivel de burbuja integrado"
        }
    ];

    let cart = [];

    const productGrid = document.getElementById('productGrid');
    const categoryFilters = document.querySelectorAll('.filter-btn');

    function renderProducts(category = 'todos') {
        if (!productGrid) return;
        productGrid.innerHTML = '';

        const filtered = category === 'todos' ? products : products.filter(p => p.category === category);

        filtered.forEach(product => {
            const card = document.createElement('div');
            card.className = 'bg-white rounded-3xl p-6 border border-gray-200 shadow-xl flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-2xl';
            card.innerHTML = `
                <div>
                    <div class="flex justify-between items-center mb-4">
                        <span class="text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-gray-100 text-gray-700">${product.category}</span>
                        <span class="font-syne font-bold text-lg text-[#0B0F19]">S/. ${product.price.toLocaleString('es-PE')}</span>
                    </div>
                    <h3 class="font-syne font-bold text-xl text-[#0B0F19] mb-2">${product.name}</h3>
                    <p class="text-sm text-gray-600 mb-4">${product.description}</p>
                </div>
                <div>
                    <div class="text-xs text-gray-400 font-mono mb-4 border-t border-gray-100 pt-3">${product.specs}</div>
                    <button class="add-to-cart-btn w-full bg-[#0B0F19] hover:bg-[#E5383B] text-white py-3 rounded-2xl font-medium transition-all flex items-center justify-center gap-2 active:scale-95" data-id="${product.id}">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                        <span>Agregar al Carrito</span>
                    </button>
                </div>
            `;
            productGrid.appendChild(card);
        });

        // Asignar eventos a botones de agregar
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.currentTarget.getAttribute('data-id'));
                addToCart(id);
            });
        });
    }

    // Filtros de categoría
    categoryFilters.forEach(btn => {
        btn.addEventListener('click', (e) => {
            categoryFilters.forEach(b => {
                b.classList.remove('bg-[#0B0F19]', 'text-white');
                b.classList.add('bg-white', 'text-gray-700', 'border', 'border-gray-300');
            });
            btn.classList.remove('bg-white', 'text-gray-700', 'border', 'border-gray-300');
            btn.classList.add('bg-[#0B0F19]', 'text-white');

            const cat = btn.getAttribute('data-category');
            renderProducts(cat);
        });
    });

    renderProducts('todos');

    // Funciones del Carrito
    const cartToggleBtn = document.getElementById('cartToggleBtn');
    const closeCartBtn = document.getElementById('closeCartBtn');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartOverlay');
    const cartBadge = document.getElementById('cartBadge');
    const cartItemsContainer = document.getElementById('cartItemsContainer');
    const cartSubtotal = document.getElementById('cartSubtotal');
    const cartTotal = document.getElementById('cartTotal');
    const checkoutWhatsAppBtn = document.getElementById('checkoutWhatsAppBtn');

    function toggleCart(open) {
        if (!cartDrawer || !cartOverlay) return;
        if (open) {
            cartDrawer.classList.remove('translate-x-full');
            cartOverlay.classList.remove('hidden');
        } else {
            cartDrawer.classList.add('translate-x-full');
            cartOverlay.classList.add('hidden');
        }
    }

    if (cartToggleBtn) cartToggleBtn.addEventListener('click', () => toggleCart(true));
    if (closeCartBtn) closeCartBtn.addEventListener('click', () => toggleCart(false));
    if (cartOverlay) cartOverlay.addEventListener('click', () => toggleCart(false));

    function addToCart(productId) {
        const product = products.find(p => p.id === productId);
        if (!product) return;

        const existing = cart.find(item => item.id === productId);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        updateCartUI();
        toggleCart(true);
    }

    window.removeFromCart = function(productId) {
        cart = cart.filter(item => item.id !== productId);
        updateCartUI();
    };

    window.changeQuantity = function(productId, delta) {
        const item = cart.find(i => i.id === productId);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                removeFromCart(productId);
            } else {
                updateCartUI();
            }
        }
    };

    function updateCartUI() {
        if (!cartItemsContainer) return;

        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        if (cartBadge) {
            cartBadge.textContent = totalItems;
            if (totalItems > 0) {
                cartBadge.classList.remove('scale-0');
                cartBadge.classList.add('scale-100');
            } else {
                cartBadge.classList.remove('scale-100');
                cartBadge.classList.add('scale-0');
            }
        }

        cartItemsContainer.innerHTML = '';
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `<div class="text-center py-12 text-[#A6A9B2]">Tu carrito está vacío.</div>`;
            if (cartSubtotal) cartSubtotal.textContent = 'S/. 0';
            if (cartTotal) cartTotal.textContent = 'S/. 0';
            return;
        }

        let subtotal = 0;

        cart.forEach(item => {
            subtotal += item.price * item.quantity;
            const div = document.createElement('div');
            div.className = 'flex items-center justify-between bg-white/5 p-4 rounded-2xl border border-white/10';
            div.innerHTML = `
                <div class="space-y-1 pr-2">
                    <h4 class="font-syne font-bold text-white text-sm">${item.name}</h4>
                    <div class="text-xs text-[#FFB400] font-mono">S/. ${item.price.toLocaleString('es-PE')} c/u</div>
                    <div class="flex items-center gap-2 pt-2">
                        <button onclick="changeQuantity(${item.id}, -1)" class="w-6 h-6 rounded bg-white/10 text-white flex items-center justify-center text-xs hover:bg-white/20">-</button>
                        <span class="text-xs text-white font-mono px-1">${item.quantity}</span>
                        <button onclick="changeQuantity(${item.id}, 1)" class="w-6 h-6 rounded bg-white/10 text-white flex items-center justify-center text-xs hover:bg-white/20">+</button>
                    </div>
                </div>
                <div class="text-right flex flex-col items-end justify-between h-full">
                    <button onclick="removeFromCart(${item.id})" class="text-red-400 hover:text-red-300 text-xs mb-3" aria-label="Eliminar producto">✕</button>
                    <span class="font-syne font-bold text-white text-sm">S/. ${(item.price * item.quantity).toLocaleString('es-PE')}</span>
                </div>
            `;
            cartItemsContainer.appendChild(div);
        });

        if (cartSubtotal) cartSubtotal.textContent = `S/. ${subtotal.toLocaleString('es-PE')}`;
        if (cartTotal) cartTotal.textContent = `S/. ${subtotal.toLocaleString('es-PE')}`;
    }

    // Checkout WhatsApp Carrito
    if (checkoutWhatsAppBtn) {
        checkoutWhatsAppBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Tu carrito está vacío.');
                return;
            }

            let subtotal = 0;
            let text = 'Hola Monolith Audio, deseo realizar el siguiente pedido desde la web:\n\n';
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                subtotal += itemTotal;
                text += `• ${item.quantity}x ${item.name} - S/. ${itemTotal.toLocaleString('es-PE')}\n`;
            });
            text += `\n*Total a pagar: S/. ${subtotal.toLocaleString('es-PE')}*\n\nPor favor, confirmarme datos para el envío o recojo en Miraflores.`;

            const encoded = encodeURIComponent(text);
            window.open(`https://wa.me/51999999999?text=${encoded}`, '_blank');
        });
    }


    // 4. Sesiones de Escucha Privada - Reserva por WhatsApp
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('bookingName').value;
            const date = document.getElementById('bookingDate').value;
            const time = document.getElementById('bookingTime').value;
            const system = document.getElementById('bookingSystem').value;

            const text = `Hola Monolith Audio, deseo solicitar una reserva para sesión de escucha privada:\n\n• Nombre: ${name}\n• Fecha: ${date}\n• Horario: ${time}\n• Sistema a evaluar: ${system}\n\nQuedo a la espera de su confirmación. ¡Gracias!`;
            const encoded = encodeURIComponent(text);
            window.open(`https://wa.me/51999999999?text=${encoded}`, '_blank');
        });
    }

});
</app.js>