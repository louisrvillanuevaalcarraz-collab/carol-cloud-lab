/* Lógica JavaScript pura para Monolith Audio */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. MENÚ MÓVIL ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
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

    // --- 2. CONFIGURADOR ACÚSTICO EN TIEMPO REAL ---
    const speakerRadios = document.querySelectorAll('input[name="speaker"]');
    const finishRadios = document.querySelectorAll('input[name="finish"]');
    const ampRadios = document.querySelectorAll('input[name="amp"]');
    const roomSlider = document.getElementById('room-size-slider');
    const roomDisplay = document.getElementById('room-size-display');
    
    const summaryModel = document.getElementById('summary-model');
    const summaryFinish = document.getElementById('summary-finish');
    const summaryAmp = document.getElementById('summary-amp');
    const summaryRoom = document.getElementById('summary-room');
    const totalPriceEl = document.getElementById('config-total-price');
    const btnOrderConfig = document.getElementById('btn-order-config');

    let currentConfig = {
        modelName: "Monolith M1 Studio Monitor",
        modelPrice: 3850,
        finishName: "Roble Andino Natural",
        finishPrice: 0,
        ampName: "Clase AB Integrado (120W)",
        ampPrice: 0,
        roomSize: 25
    };

    function updateConfigurator() {
        // Calcular precio total
        const total = currentConfig.modelPrice + currentConfig.finishPrice + currentConfig.ampPrice;
        totalPriceEl.textContent = `S/. ${total.toLocaleString('en-US')}`;

        // Actualizar resumen
        summaryModel.textContent = currentConfig.modelName;
        summaryFinish.textContent = currentConfig.finishName;
        summaryAmp.textContent = currentConfig.ampName;
        summaryRoom.textContent = `${currentConfig.roomSize} m² (DSP Activado)`;
        roomDisplay.textContent = `${currentConfig.roomSize} m²`;
    }

    // Listener Parlantes
    speakerRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const card = e.target.closest('.config-option');
            document.querySelectorAll('#speaker-models .config-option').forEach(c => c.classList.remove('active-option'));
            card.classList.add('active-option');

            currentConfig.modelPrice = parseInt(e.target.value);
            currentConfig.modelName = card.getAttribute('data-name');
            updateConfigurator();
        });
    });

    // Listener Acabados
    finishRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const card = e.target.closest('.config-option');
            document.querySelectorAll('#wood-finishes .config-option').forEach(c => c.classList.remove('active-option'));
            card.classList.add('active-option');

            currentConfig.finishPrice = parseInt(e.target.value);
            currentConfig.finishName = card.getAttribute('data-name');
            updateConfigurator();
        });
    });

    // Listener Amplificadores
    ampRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const card = e.target.closest('.config-option');
            document.querySelectorAll('#amp-options .config-option').forEach(c => c.classList.remove('active-option'));
            card.classList.add('active-option');

            currentConfig.ampPrice = parseInt(e.target.value);
            currentConfig.ampName = card.getAttribute('data-name');
            updateConfigurator();
        });
    });

    // Listener Slider Sala
    if (roomSlider) {
        roomSlider.addEventListener('input', (e) => {
            currentConfig.roomSize = parseInt(e.target.value);
            updateConfigurator();
        });
    }

    // Botón pedido configurador por WhatsApp
    if (btnOrderConfig) {
        btnOrderConfig.addEventListener('click', () => {
            const total = currentConfig.modelPrice + currentConfig.finishPrice + currentConfig.ampPrice;
            const message = `Hola Monolith Audio, deseo encargar la siguiente configuración personalizada:\n\n• Modelo: ${currentConfig.modelName}\n• Acabado: ${currentConfig.finishName}\n• Amplificación: ${currentConfig.ampName}\n• Sala: ${currentConfig.roomSize} m²\n\n*Inversión Total:* S/. ${total.toLocaleString('en-US')}\n\nQuedo a la espera de coordinar el pago y envío.`;
            const encoded = encodeURIComponent(message);
            window.open(`https://wa.me/51999999999?text=${encoded}`, '_blank');
        });
    }


    // --- 3. CATÁLOGO FILTRABLE & CARRITO LATERAL ---
    let cart = [];

    const filterBtns = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    const cartToggleBtn = document.getElementById('cart-toggle-btn');
    const cartCloseBtn = document.getElementById('cart-close-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartBackdrop = document.getElementById('cart-backdrop');
    const cartBadge = document.getElementById('cart-badge');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartEmptyMsg = document.getElementById('cart-empty-msg');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const cartWhatsappBtn = document.getElementById('cart-whatsapp-btn');

    // Filtrado de Catálogo
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('bg-[#E5383B]', 'text-white', 'shadow-md');
                b.classList.add('bg-white/5', 'border', 'border-white/10', 'text-[#A6A9B2]');
            });
            btn.classList.remove('bg-white/5', 'border', 'border-white/10', 'text-[#A6A9B2]');
            btn.classList.add('bg-[#E5383B]', 'text-white', 'shadow-md');

            const filter = btn.getAttribute('data-filter');

            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // Abrir / Cerrar Carrito
    function toggleCart(open) {
        if (open) {
            cartSidebar.classList.remove('pointer-events-none');
            cartBackdrop.classList.remove('opacity-0', 'pointer-events-none');
            cartBackdrop.classList.add('opacity-100');
            cartDrawer.classList.remove('translate-x-full');
        } else {
            cartDrawer.classList.add('translate-x-full');
            cartBackdrop.classList.remove('opacity-100');
            cartBackdrop.classList.add('opacity-0', 'pointer-events-none');
            setTimeout(() => {
                cartSidebar.classList.add('pointer-events-none');
            }, 300);
        }
    }

    if (cartToggleBtn) cartToggleBtn.addEventListener('click', () => toggleCart(true));
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', () => toggleCart(false));
    if (cartBackdrop) cartBackdrop.addEventListener('click', () => toggleCart(false));

    // Añadir al Carrito
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.product-card');
            const id = card.getAttribute('data-id');
            const name = card.getAttribute('data-name');
            const price = parseInt(card.getAttribute('data-price'));

            const existingItem = cart.find(item => item.id === id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ id, name, price, quantity: 1 });
            }

            updateCartUI();
            toggleCart(true);
        });
    });

    // Actualizar UI del Carrito
    function updateCartUI() {
        cartItemsContainer.innerHTML = '';

        if (cart.length === 0) {
            cartEmptyMsg.style.display = 'block';
            cartBadge.classList.add('hidden');
            cartBadge.textContent = '0';
            cartTotalPrice.textContent = 'S/. 0';
            cartWhatsappBtn.disabled = true;
            cartWhatsappBtn.classList.add('opacity-50', 'cursor-not-allowed');
            return;
        }

        cartEmptyMsg.style.display = 'none';
        
        let totalItems = 0;
        let totalPrice = 0;

        cart.forEach((item, index) => {
            totalItems += item.quantity;
            totalPrice += item.price * item.quantity;

            const itemEl = document.createElement('div');
            itemEl.className = 'flex items-center justify-between bg-white/5 p-4 rounded-2xl border border-white/10 animate-fade-in';
            itemEl.innerHTML = `
                <div class="flex-1 pr-4">
                    <h4 class="font-syne font-bold text-sm text-white">${item.name}</h4>
                    <div class="text-xs text-[#A6A9B2] mt-1">S/. ${item.price.toLocaleString('en-US')} x ${item.quantity}</div>
                </div>
                <div class="flex items-center gap-3">
                    <span class="font-syne font-bold text-white text-sm">S/. ${(item.price * item.quantity).toLocaleString('en-US')}</span>
                    <button class="remove-item text-[#A6A9B2] hover:text-[#E5383B] transition-colors p-1" data-index="${index}" aria-label="Eliminar producto">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                    </button>
                </div>
            `;
            cartItemsContainer.appendChild(itemEl);
        });

        cartBadge.textContent = totalItems;
        cartBadge.classList.remove('hidden');
        cartTotalPrice.textContent = `S/. ${totalPrice.toLocaleString('en-US')}`;
        cartWhatsappBtn.disabled = false;
        cartWhatsappBtn.classList.remove('opacity-50', 'cursor-not-allowed');

        // Eventos eliminar producto
        document.querySelectorAll('.remove-item').forEach(delBtn => {
            delBtn.addEventListener('click', (e) => {
                const idx = parseInt(e.currentTarget.getAttribute('data-index'));
                cart.splice(idx, 1);
                updateCartUI();
            });
        });
    }

    // Generar pedido de carrito a WhatsApp
    if (cartWhatsappBtn) {
        cartWhatsappBtn.addEventListener('click', () => {
            if (cart.length === 0) return;

            let message = "Hola Monolith Audio, deseo realizar el pedido de los siguientes productos desde la web:\n\n";
            let total = 0;

            cart.forEach(item => {
                const sub = item.price * item.quantity;
                total += sub;
                message += `• ${item.name} (x${item.quantity}) - S/. ${sub.toLocaleString('en-US')}\n`;
            });

            message += `\n*Total a Pagar:* S/. ${total.toLocaleString('en-US')}\n\nQuedo a la espera de la confirmación para el pago y despacho en Lima.`;
            const encoded = encodeURIComponent(message);
            window.open(`https://wa.me/51999999999?text=${encoded}`, '_blank');
        });
    }


    // --- 4. RESERVA DE SESIONES DE ESCUCHA PRIVADA ---
    const bookingForm = document.getElementById('booking-form');
    
    if (bookingForm) {
        // Establecer fecha mínima como hoy
        const todayStr = new Date().toISOString().split('T')[0];
        const dateInput = document.getElementById('book-date');
        if (dateInput) {
            dateInput.min = todayStr;
            dateInput.value = todayStr;
        }

        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('book-name').value;
            const phone = document.getElementById('book-phone').value;
            const date = document.getElementById('book-date').value;
            const time = document.getElementById('book-time').value;
            const genre = document.getElementById('book-genre').value;

            const message = `Hola Monolith Audio, deseo confirmar una reserva para la Sala de Escucha Privada en Miraflores:\n\n• Nombre: ${name}\n• Teléfono: ${phone}\n• Fecha: ${date}\n• Horario: ${time}\n• Preferencia Musical: ${genre}\n\nPor favor confirmar disponibilidad. ¡Gracias!`;
            const encoded = encodeURIComponent(message);
            window.open(`https://wa.me/51999999999?text=${encoded}`, '_blank');
        });
    }

});