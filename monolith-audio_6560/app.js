/**
 * MONOLITH AUDIO - Central Application Logic (Modular Full-Stack Senior JS)
 * Maneja el configurador en tiempo real, catálogo de productos, carrito de compras, y pasarela WhatsApp.
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. MOBILE MENU TOGGLE ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeMobileMenu = document.getElementById('close-mobile-menu');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const toggleMobileMenu = () => {
        mobileMenu.classList.toggle('translate-x-full');
    };

    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    closeMobileMenu.addEventListener('click', toggleMobileMenu);
    mobileLinks.forEach(link => link.addEventListener('click', toggleMobileMenu));


    // --- 2. CONFIGURADOR ACÚSTICO EN TIEMPO REAL ---
    const configState = {
        model: 'M-10 Reference',
        modelPrice: 4500,
        finish: 'Roble Oscuro',
        finishPrice: 0,
        amp: 'Integrado Clase A/B (120W)',
        ampPrice: 0,
        roomSize: 25
    };

    const modelBtns = document.querySelectorAll('.config-model-btn');
    const finishBtns = document.querySelectorAll('.config-finish-btn');
    const ampBtns = document.querySelectorAll('.config-amp-btn');
    const roomSlider = document.getElementById('room-size-slider');

    // Labels de UI
    const labelModelName = document.getElementById('label-model-name');
    const labelFinishName = document.getElementById('label-finish-name');
    const labelAmpName = document.getElementById('label-amp-name');
    const labelRoomSize = document.getElementById('label-room-size');

    // Summary UI
    const summaryModel = document.getElementById('summary-model');
    const summaryFinish = document.getElementById('summary-finish');
    const summaryAmp = document.getElementById('summary-amp');
    const summaryRoom = document.getElementById('summary-room');
    const summaryTotalPrice = document.getElementById('summary-total-price');

    function updateConfigurator() {
        const total = configState.modelPrice + configState.finishPrice + configState.ampPrice;
        
        labelModelName.textContent = configState.model;
        labelFinishName.textContent = configState.finish;
        labelAmpName.textContent = configState.amp;
        labelRoomSize.textContent = `${configState.roomSize} m² (${configState.roomSize <= 15 ? 'Estudio' : configState.roomSize <= 35 ? 'Estándar' : 'Open Space'})`;

        summaryModel.textContent = configState.model;
        summaryFinish.textContent = configState.finish;
        summaryAmp.textContent = configState.amp;
        summaryRoom.textContent = `${configState.roomSize} m² DSP Tuning`;
        summaryTotalPrice.textContent = `S/. ${total.toLocaleString('es-PE')}`;
    }

    modelBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modelBtns.forEach(b => b.classList.remove('border-carmine'));
            modelBtns.forEach(b => b.classList.add('border-transparent'));
            btn.classList.remove('border-transparent');
            btn.classList.add('border-carmine');
            
            configState.model = btn.dataset.model;
            configState.modelPrice = parseInt(btn.dataset.price);
            updateConfigurator();
        });
    });

    finishBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            finishBtns.forEach(b => b.classList.remove('border-carmine'));
            finishBtns.forEach(b => b.classList.add('border-transparent'));
            btn.classList.remove('border-transparent');
            btn.classList.add('border-carmine');
            
            configState.finish = btn.dataset.finish;
            configState.finishPrice = parseInt(btn.dataset.price);
            updateConfigurator();
        });
    });

    ampBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            ampBtns.forEach(b => b.classList.remove('border-carmine'));
            ampBtns.forEach(b => b.classList.add('border-transparent'));
            btn.classList.remove('border-transparent');
            btn.classList.add('border-carmine');
            
            configState.amp = btn.dataset.amp;
            configState.ampPrice = parseInt(btn.dataset.price);
            updateConfigurator();
        });
    });

    roomSlider.addEventListener('input', (e) => {
        configState.roomSize = parseInt(e.target.value);
        updateConfigurator();
    });


    // --- 3. CATÁLOGO FILTRABLE ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active', 'bg-nocturne', 'text-cream');
                b.classList.add('bg-white/80', 'text-nocturne');
            });
            btn.classList.add('active', 'bg-nocturne', 'text-cream');
            btn.classList.remove('bg-white/80', 'text-nocturne');

            const filter = btn.dataset.filter;

            productCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });


    // --- 4. CARRITO DE COMPRAS & GESTIÓN DE ESTADO ---
    let cart = [];

    const openCartBtn = document.getElementById('open-cart');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartBackdrop = document.getElementById('cart-backdrop');
    const cartCounter = document.getElementById('cart-counter');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const checkoutWhatsapp = document.getElementById('checkout-whatsapp');
    const addConfigToCartBtn = document.getElementById('add-config-to-cart');

    const toggleCart = () => {
        cartSidebar.classList.toggle('translate-x-full');
        cartBackdrop.classList.toggle('opacity-0');
        cartBackdrop.classList.toggle('pointer-events-none');
    };

    openCartBtn.addEventListener('click', toggleCart);
    closeCartBtn.addEventListener('click', toggleCart);
    cartBackdrop.addEventListener('click', toggleCart);

    function renderCart() {
        cartCounter.textContent = cart.reduce((acc, item) => acc + item.quantity, 0);

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `<div class="text-center text-slateGray py-12 text-sm">Tu carrito está vacío. Configura un parlante o añade productos del catálogo.</div>`;
            cartTotalPrice.textContent = 'S/. 0';
            checkoutWhatsapp.disabled = true;
            return;
        }

        checkoutWhatsapp.disabled = false;
        let html = '';
        let total = 0;

        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            html += `
                <div class="bg-white/5 p-4 rounded-2xl border border-white/10 flex flex-col gap-2">
                    <div class="flex justify-between items-start">
                        <div>
                            <h4 class="font-syne font-bold text-sm text-cream">${item.name}</h4>
                            <p class="text-[11px] text-slateGray">${item.details || ''}</p>
                        </div>
                        <button onclick="window.removeCartItem(${index})" class="text-slateGray hover:text-carmine transition-colors">
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                        </button>
                    </div>
                    <div class="flex justify-between items-center mt-2 pt-2 border-t border-white/10">
                        <span class="text-xs font-mono text-slateGray">Cant: ${item.quantity}</span>
                        <span class="font-syne font-bold text-sm text-gold">S/. ${itemTotal.toLocaleString('es-PE')}</span>
                    </div>
                </div>
            `;
        });

        cartItemsContainer.innerHTML = html;
        cartTotalPrice.textContent = `S/. ${total.toLocaleString('es-PE')}`;
    }

    window.removeCartItem = (index) => {
        cart.splice(index, 1);
        renderCart();
    };

    // Añadir producto desde catálogo
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.product-card');
            const id = card.dataset.id;
            const name = card.dataset.name;
            const price = parseInt(card.dataset.price);

            const existing = cart.find(item => item.id === id);
            if (existing) {
                existing.quantity += 1;
            } else {
                cart.push({ id, name, price, quantity: 1, details: 'Producto de Colección' });
            }

            renderCart();
            toggleCart();
        });
    });

    // Añadir configuración personalizada al carrito
    addConfigToCartBtn.addEventListener('click', () => {
        const totalConfigPrice = configState.modelPrice + configState.finishPrice + configState.ampPrice;
        const configName = `Custom: ${configState.model}`;
        const configDetails = `${configState.finish} | ${configState.amp} | Sala: ${configState.roomSize}m²`;

        const existing = cart.find(item => item.name === configName && item.details === configDetails);
        if (existing) {
            existing.quantity += 1;
        } else {
            cart.push({
                id: 'custom-' + Date.now(),
                name: configName,
                price: totalConfigPrice,
                quantity: 1,
                details: configDetails
            });
        }

        renderCart();
        toggleCart();
    });

    // Checkout WhatsApp
    checkoutWhatsapp.addEventListener('click', () => {
        if (cart.length === 0) return;

        let message = `*¡Hola Monolith Audio! Deseo confirmar el siguiente pedido Hi-Fi:*\n\n`;
        let total = 0;

        cart.forEach((item, index) => {
            const sub = item.price * item.quantity;
            total += sub;
            message += `${index + 1}. *${item.name}* (${item.details})\n   Cant: ${item.quantity} | Subtotal: S/. ${sub.toLocaleString('es-PE')}\n\n`;
        });

        message += `-----------------------------------\n*TOTAL GENERAL: S/. ${total.toLocaleString('es-PE')}*\n-----------------------------------\nEnviado desde Monolith Web Showroom Miraflores.`;

        const encoded = encodeURIComponent(message);
        window.open(`https://wa.me/51999999999?text=${encoded}`, '_blank');
    });


    // --- 5. RESERVA DE SESIONES PRIVADAS ---
    const bookingForm = document.getElementById('booking-form');
    
    // Establecer fecha mínima hoy en el input date
    const todayStr = new Date().toISOString().split('T')[0];
    document.getElementById('book-date').min = todayStr;
    document.getElementById('book-date').value = todayStr;

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('book-name').value;
        const date = document.getElementById('book-date').value;
        const time = document.getElementById('book-time').value;
        const genre = document.getElementById('book-genre').value;

        const message = `*¡Hola Monolith Audio! Deseo reservar una sesión de escucha privada:*\n\n👤 *Nombre:* ${name}\n📅 *Fecha:* ${date}\n⏰ *Horario:* ${time}\n🎵 *Género de interés:* ${genre}\n\nShowroom: Miraflores, Lima. ¡Quedo a la espera de confirmación!`;

        const encoded = encodeURIComponent(message);
        window.open(`https://wa.me/51999999999?text=${encoded}`, '_blank');
    });

    // Inicializar render
    updateConfigurator();
    renderCart();

});