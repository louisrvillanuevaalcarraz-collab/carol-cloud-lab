// Lógica completa y modular para VERDE & GRANO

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

    // --- 2. CONFIGURADOR INTERACTIVO DE SUSCRIPCIÓN ---
    let subConfig = {
        origin: 'Chanchamayo',
        basePrice: 42,
        grind: 'Grano Entero',
        weight: '250g',
        multiplier: 1,
        freq: 'Cada 1 semana'
    };

    const originChips = document.querySelectorAll('#origin-selector button');
    const grindChips = document.querySelectorAll('#grind-selector button');
    const weightChips = document.querySelectorAll('#weight-selector button');
    const freqChips = document.querySelectorAll('#freq-selector button');

    const summaryOrigin = document.getElementById('summary-origin');
    const summaryGrind = document.getElementById('summary-grind');
    const summaryWeight = document.getElementById('summary-weight');
    const summaryFreq = document.getElementById('summary-freq');
    const summaryPrice = document.getElementById('summary-price');
    const suscribeWhatsappBtn = document.getElementById('suscribe-whatsapp-btn');

    function updateSubscriptionPrice() {
        let calculated = Math.round(subConfig.basePrice * subConfig.multiplier);
        summaryPrice.textContent = `S/. ${calculated}`;
        summaryOrigin.textContent = subConfig.origin;
        summaryGrind.textContent = subConfig.grind;
        summaryWeight.textContent = subConfig.weight;
        summaryFreq.textContent = subConfig.freq;
    }

    originChips.forEach(chip => {
        chip.addEventListener('click', () => {
            originChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            subConfig.origin = chip.getAttribute('data-origin');
            subConfig.basePrice = parseFloat(chip.getAttribute('data-price'));
            updateSubscriptionPrice();
        });
    });

    grindChips.forEach(chip => {
        chip.addEventListener('click', () => {
            grindChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            subConfig.grind = chip.getAttribute('data-grind');
            updateSubscriptionPrice();
        });
    });

    weightChips.forEach(chip => {
        chip.addEventListener('click', () => {
            weightChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            subConfig.weight = chip.getAttribute('data-weight');
            subConfig.multiplier = parseFloat(chip.getAttribute('data-multiplier'));
            updateSubscriptionPrice();
        });
    });

    freqChips.forEach(chip => {
        chip.addEventListener('click', () => {
            freqChips.forEach(c => c.classList.remove('active'));
            chip.classList.add('active');
            subConfig.freq = chip.getAttribute('data-freq');
            updateSubscriptionPrice();
        });
    });

    if (suscribeWhatsappBtn) {
        suscribeWhatsappBtn.addEventListener('click', () => {
            const calculated = Math.round(subConfig.basePrice * subConfig.multiplier);
            const phone = "51987654321"; // Número ficticio de WhatsApp de la cafetería
            const message = `Hola! 👋 Deseo activar mi Suscripción de Café en Verde & Grano:\n\n*Origen:* ${subConfig.origin}\n*Molienda:* ${subConfig.grind}\n*Presentación:* ${subConfig.weight}\n*Frecuencia:* ${subConfig.freq}\n*Precio por envío:* S/. ${calculated}\n\nQuedo atento(a) para coordinar el pago y envío en Lima.`;
            const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');
        });
    }

    // --- 3. FILTRO DE CARTA & TIENDA ---
    const filterBtns = document.querySelectorAll('#filter-tabs button');
    const productCards = document.querySelectorAll('.product-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('bg-[#E67E22]', 'text-[#FAF8F5]', 'shadow-lg', 'shadow-[#E67E22]/30');
                b.classList.add('bg-white/5', 'text-[#FAF8F5]/80');
            });
            btn.classList.add('bg-[#E67E22]', 'text-[#FAF8F5]', 'shadow-lg', 'shadow-[#E67E22]/30');
            btn.classList.remove('bg-white/5', 'text-[#FAF8F5]/80');

            const filterValue = btn.getAttribute('data-filter');

            productCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- 4. CARRITO LATERAL FUNCIONAL (SIN BLOQUEOS DE CLIC) ---
    let cart = [];
    const cartBtn = document.getElementById('cart-btn');
    const closeCart = document.getElementById('close-cart');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartBackdrop = document.getElementById('cart-backdrop');
    const cartCounter = document.getElementById('cart-counter');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const emptyCartMsg = document.getElementById('empty-cart-msg');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const whatsappCheckout = document.getElementById('whatsapp-checkout');
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-msg');

    function openCartDrawer() {
        cartDrawer.classList.remove('translate-x-full');
        cartDrawer.classList.remove('pointer-events-none');
        cartBackdrop.classList.remove('opacity-0', 'pointer-events-none');
    }

    function closeCartDrawer() {
        cartDrawer.classList.add('translate-x-full');
        cartDrawer.classList.add('pointer-events-none');
        cartBackdrop.classList.add('opacity-0', 'pointer-events-none');
    }

    if (cartBtn) cartBtn.addEventListener('click', openCartDrawer);
    if (closeCart) closeCart.addEventListener('click', closeCartDrawer);
    if (cartBackdrop) cartBackdrop.addEventListener('click', closeCartDrawer);

    function showToast(msg) {
        toastMsg.textContent = msg;
        toast.classList.remove('translate-y-20', 'opacity-0', 'pointer-events-none');
        setTimeout(() => {
            toast.classList.add('translate-y-20', 'opacity-0', 'pointer-events-none');
        }, 3000);
    }

    function updateCartUI() {
        if (cart.length === 0) {
            emptyCartMsg.style.display = 'block';
            cartCounter.style.transform = 'scale(0)';
            cartCounter.textContent = '0';
            cartSubtotal.textContent = 'S/. 0';
            // Remover items previos
            const dynamicItems = cartItemsContainer.querySelectorAll('.cart-item');
            dynamicItems.forEach(item => item.remove());
            return;
        }

        emptyCartMsg.style.display = 'none';
        const totalItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
        cartCounter.textContent = totalItemsCount;
        cartCounter.style.transform = 'scale(1)';

        // Limpiar items existentes antes de renderizar
        const dynamicItems = cartItemsContainer.querySelectorAll('.cart-item');
        dynamicItems.forEach(item => item.remove());

        let subtotal = 0;

        cart.forEach((item, index) => {
            subtotal += item.price * item.quantity;
            const itemEl = document.createElement('div');
            itemEl.className = 'cart-item flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/10 font-['DM_Sans']';
            itemEl.innerHTML = `
                <div>
                    <h5 class="font-bold text-sm text-[#FAF8F5]">${item.name}</h5>
                    <span class="text-xs text-[#E67E22]">S/. ${item.price} c/u</span>
                </div>
                <div class="flex items-center gap-3">
                    <div class="flex items-center gap-2 bg-white/5 px-2.5 py-1 rounded-lg border border-white/10">
                        <button class="decrease-qty text-xs text-[#FAF8F5]/60 hover:text-[#FAF8F5]" data-index="${index}">-</button>
                        <span class="text-xs font-bold">${item.quantity}</span>
                        <button class="increase-qty text-xs text-[#FAF8F5]/60 hover:text-[#FAF8F5]" data-index="${index}">+</button>
                    </div>
                    <button class="remove-item text-xs text-red-400 hover:text-red-300 ml-2" data-index="${index}">✕</button>
                </div>
            `;
            cartItemsContainer.appendChild(itemEl);
        });

        cartSubtotal.textContent = `S/. ${subtotal}`;

        // Eventos para botones dentro del carrito
        document.querySelectorAll('.increase-qty').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.target.getAttribute('data-index'));
                cart[idx].quantity++;
                updateCartUI();
            });
        });

        document.querySelectorAll('.decrease-qty').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.target.getAttribute('data-index'));
                if (cart[idx].quantity > 1) {
                    cart[idx].quantity--;
                } else {
                    cart.splice(idx, 1);
                }
                updateCartUI();
            });
        });

        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.target.getAttribute('data-index'));
                cart.splice(idx, 1);
                updateCartUI();
            });
        });
    }

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const name = btn.getAttribute('data-name');
            const price = parseFloat(btn.getAttribute('data-price'));

            const existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ name, price, quantity: 1 });
            }

            updateCartUI();
            showToast(`¡${name} añadido con éxito!`);
            openCartDrawer();
        });
    });

    if (whatsappCheckout) {
        whatsappCheckout.addEventListener('click', () => {
            if (cart.length === 0) {
                alert('Tu carrito está vacío.');
                return;
            }
            let total = 0;
            let summaryList = cart.map(item => {
                let itemTotal = item.price * item.quantity;
                total += itemTotal;
                return `• ${item.quantity}x ${item.name} (S/. ${itemTotal})`;
            }).join('\n');

            const phone = "51987654321";
            const message = `Hola! 👋 Deseo hacer el siguiente pedido desde la web de Verde & Grano (Barranco):\n\n${summaryList}\n\n*Total a pagar:* S/. ${total}\n\nQuedo atento(a) para coordinar el pago y recojo o delivery.`;
            const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');
        });
    }

    // --- 5. FORMULARIO DE RESERVA DE CATA PRIVADA ---
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('book-name').value;
            const phoneUser = document.getElementById('book-phone').value;
            const date = document.getElementById('book-date').value;
            const turno = document.getElementById('book-turno').value;
            const personas = document.getElementById('book-personas').value;

            const phoneShop = "51987654321";
            const message = `Hola! ☕ Deseo reservar una Cata Privada en Verde & Grano (Barranco):\n\n*Nombre:* ${name}\n*Teléfono:* ${phoneUser}\n*Fecha:* ${date}\n*Turno:* ${turno}\n*Paquete:* ${personas}\n\nPor favor confirmar disponibilidad. Gracias!`;
            const url = `https://wa.me/${phoneShop}?text=${encodeURIComponent(message)}`;
            window.open(url, '_blank');
        });
    }

});
</app.js>