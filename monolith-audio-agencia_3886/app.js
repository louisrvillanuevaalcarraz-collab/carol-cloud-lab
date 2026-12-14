/* MONOLITH AUDIO - Full Stack Application Logic */
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. ESTADO DEL CARRITO ---
    let cart = [];

    const cartBtn = document.getElementById('cart-btn');
    const closeCartBtn = document.getElementById('close-cart');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartBackdrop = document.getElementById('cart-backdrop');
    const cartPanel = document.getElementById('cart-panel');
    const cartCount = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const emptyCartMsg = document.getElementById('empty-cart-msg');
    const checkoutWhatsapp = document.getElementById('checkout-whatsapp');

    function toggleCart(open) {
        if (open) {
            cartDrawer.classList.remove('pointer-events-none', 'opacity-0');
            cartDrawer.classList.add('opacity-100');
            cartPanel.classList.remove('translate-x-full');
        } else {
            cartDrawer.classList.add('opacity-0');
            cartDrawer.classList.remove('opacity-100');
            cartPanel.classList.add('translate-x-full');
            setTimeout(() => {
                cartDrawer.classList.add('pointer-events-none');
            }, 300);
        }
    }

    cartBtn.addEventListener('click', () => toggleCart(true));
    closeCartBtn.addEventListener('click', () => toggleCart(false));
    cartBackdrop.addEventListener('click', () => toggleCart(false));

    function updateCartUI() {
        cartCount.textContent = cart.reduce((acc, item) => acc + item.quantity, 0);
        
        if (cart.length === 0) {
            emptyCartMsg.style.display = 'block';
            cartItemsContainer.innerHTML = '';
            cartItemsContainer.appendChild(emptyCartMsg);
            cartTotalPrice.textContent = 'S/. 0';
            return;
        }

        emptyCartMsg.style.display = 'none';
        cartItemsContainer.innerHTML = '';

        let total = 0;

        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            const div = document.createElement('div');
            div.className = 'flex justify-between items-center p-4 rounded-2xl bg-nocturne border border-white/10 gap-4';
            div.innerHTML = `
                <div class="flex-1">
                    <h4 class="font-syne font-bold text-sm text-cream">${item.name}</h4>
                    <span class="text-xs text-gold font-mono">S/. ${item.price.toLocaleString()} x ${item.quantity}</span>
                </div>
                <div class="flex items-center gap-3">
                    <button class="decrease-qty text-slateGray hover:text-cream px-2 py-1 bg-white/5 rounded" data-index="${index}">-</button>
                    <span class="text-xs font-mono">${item.quantity}</span>
                    <button class="increase-qty text-slateGray hover:text-cream px-2 py-1 bg-white/5 rounded" data-index="${index}">+</button>
                    <button class="remove-item text-carmine hover:text-red-400 p-1" data-index="${index}">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                    </button>
                </div>
            `;
            cartItemsContainer.appendChild(div);
        });

        cartTotalPrice.textContent = `S/. ${total.toLocaleString()}`;

        // Event listeners para modificar cantidad / eliminar
        document.querySelectorAll('.increase-qty').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.target.getAttribute('data-index');
                cart[idx].quantity++;
                updateCartUI();
            });
        });

        document.querySelectorAll('.decrease-qty').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = e.target.getAttribute('data-index');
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
                const idx = e.target.closest('button').getAttribute('data-index');
                cart.splice(idx, 1);
                updateCartUI();
            });
        });
    }

    // Botones de añadir al catálogo
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.product-card');
            const name = card.getAttribute('data-name');
            const price = parseInt(card.getAttribute('data-price'));

            const existing = cart.find(item => item.name === name);
            if (existing) {
                existing.quantity++;
            } else {
                cart.push({ name, price, quantity: 1 });
            }

            updateCartUI();
            toggleCart(true);
        });
    });

    // Checkout WhatsApp
    checkoutWhatsapp.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Tu carrito está vacío.');
            return;
        }

        let message = "Hola Monolith Audio, deseo realizar el siguiente pedido:%0A%0A";
        let total = 0;
        cart.forEach(item => {
            let sub = item.price * item.quantity;
            total += sub;
            message += `- ${item.quantity}x ${item.name} (S/. ${sub.toLocaleString()})%0A`;
        });
        message += `%0ATotal a pagar: S/. ${total.toLocaleString()}%0A%nbsp;Confirmar método de pago y envío a Lima/Provincias.`;

        window.open(`https://wa.me/51999999999?text=${message}`, '_blank');
    });


    // --- 2. CONFIGURADOR ACÚSTICO INTERACTIVO ---
    let configState = {
        modelName: 'Monolith BookShelf S',
        modelPrice: 4500,
        woodName: 'Roble Blanco Peruano',
        woodPrice: 0,
        ampName: '150W Estado Sólido Hi-Res',
        ampPrice: 0,
        roomSize: 25,
        roomPrice: 0
    };

    const modelButtons = document.querySelectorAll('.config-model');
    const woodButtons = document.querySelectorAll('.config-wood');
    const ampButtons = document.querySelectorAll('.config-amp');
    const roomSlider = document.getElementById('room-size-slider');
    const roomSizeLabel = document.getElementById('room-size-label');

    const summaryModelName = document.getElementById('summary-model-name');
    const summaryModelPrice = document.getElementById('summary-model-price');
    const summaryWoodName = document.getElementById('summary-wood-name');
    const summaryWoodPrice = document.getElementById('summary-wood-price');
    const summaryAmpName = document.getElementById('summary-amp-name');
    const summaryAmpPrice = document.getElementById('summary-amp-price');
    const summaryRoomSq = document.getElementById('summary-room-sq');
    const summaryRoomPrice = document.getElementById('summary-room-price');
    const totalPriceDisplay = document.getElementById('total-price-display');

    function updateConfigurator() {
        summaryModelName.textContent = configState.modelName;
        summaryModelPrice.textContent = `S/. ${configState.modelPrice.toLocaleString()}`;
        
        summaryWoodName.textContent = configState.woodName;
        summaryWoodPrice.textContent = configState.woodPrice === 0 ? 'S/. 0' : `S/. ${configState.woodPrice.toLocaleString()}`;

        summaryAmpName.textContent = configState.ampName;
        summaryAmpPrice.textContent = configState.ampPrice === 0 ? 'S/. 0' : `S/. ${configState.ampPrice.toLocaleString()}`;

        summaryRoomSq.textContent = configState.roomSize;
        // Cálculo acústico de calibración de sala (ej. 40 soles por m² tratada)
        configState.roomPrice = configState.roomSize > 30 ? (configState.roomSize - 30) * 45 : 0;
        summaryRoomPrice.textContent = configState.roomPrice === 0 ? 'S/. 0 (Incluido)' : `S/. ${configState.roomPrice.toLocaleString()}`;

        const grandTotal = configState.modelPrice + configState.woodPrice + configState.ampPrice + configState.roomPrice;
        totalPriceDisplay.textContent = `S/. ${grandTotal.toLocaleString()}`;
    }

    modelButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            modelButtons.forEach(b => b.classList.remove('active-model', 'border-carmine'));
            modelButtons.forEach(b => b.classList.add('border-white/10'));
            btn.classList.add('active-model', 'border-carmine');
            btn.classList.remove('border-white/10');

            configState.modelName = btn.getAttribute('data-name');
            configState.modelPrice = parseInt(btn.getAttribute('data-price'));
            updateConfigurator();
        });
    });

    woodButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            woodButtons.forEach(b => b.classList.remove('active-wood', 'border-carmine'));
            woodButtons.forEach(b => b.classList.add('border-white/10'));
            btn.classList.add('active-wood', 'border-carmine');
            btn.classList.remove('border-white/10');

            configState.woodName = btn.getAttribute('data-name');
            configState.woodPrice = parseInt(btn.getAttribute('data-price'));
            updateConfigurator();
        });
    });

    ampButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            ampButtons.forEach(b => b.classList.remove('active-amp', 'border-carmine'));
            ampButtons.forEach(b => b.classList.add('border-white/10'));
            btn.classList.add('active-amp', 'border-carmine');
            btn.classList.remove('border-white/10');

            configState.ampName = btn.getAttribute('data-name');
            configState.ampPrice = parseInt(btn.getAttribute('data-price'));
            updateConfigurator();
        });
    });

    roomSlider.addEventListener('input', (e) => {
        const val = parseInt(e.target.value);
        configState.roomSize = val;
        let desc = val < 20 ? 'Compacta' : val < 50 ? 'Mediana' : 'Amplia';
        roomSizeLabel.textContent = `${val} m² (${desc})`;
        updateConfigurator();
    });

    // Añadir configuración al carrito
    document.getElementById('add-config-to-cart').addEventListener('click', () => {
        const grandTotal = configState.modelPrice + configState.woodPrice + configState.ampPrice + configState.roomPrice;
        const configFullName = `Configuración ${configState.modelName} + Acabado ${configState.woodName} + Amp ${configState.ampName} (${configState.roomSize}m²)`;
        
        cart.push({
            name: configFullName,
            price: grandTotal,
            quantity: 1
        });

        updateCartUI();
        toggleCart(true);
    });

    // Cotizar configurador por WhatsApp
    document.getElementById('config-whatsapp').addEventListener('click', () => {
        const grandTotal = configState.modelPrice + configState.woodPrice + configState.ampPrice + configState.roomPrice;
        let msg = `Hola Monolith Audio, deseo cotizar esta configuración personalizada:%0A%0A`;
        msg += `- Modelo: ${configState.modelName} (S/. ${configState.modelPrice})%0A`;
        msg += `- Acabado: ${configState.woodName} (+S/. ${configState.woodPrice})%0A`;
        msg += `- Amplificación: ${configState.ampName} (+S/. ${configState.ampPrice})%0A`;
        msg += `- Sala: ${configState.roomSize} m² (+S/. ${configState.roomPrice})%0A%0A`;
        msg += `Inversión total calculada: S/. ${grandTotal.toLocaleString()}`;

        window.open(`https://wa.me/51999999999?text=${msg}`, '_blank');
    });


    // --- 3. CATÁLOGO FILTRABLE ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => {
                b.classList.remove('bg-carmine', 'text-cream', 'active-filter');
                b.classList.add('bg-glass01', 'text-slateGray');
            });
            btn.classList.add('bg-carmine', 'text-cream', 'active-filter');
            btn.classList.remove('bg-glass01', 'text-slateGray');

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


    // --- 4. SESIONES DE ESCUCHA PRIVADA (WHATSAPP RESERVATION) ---
    const bookingForm = document.getElementById('booking-form');
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('book-name').value;
        const date = document.getElementById('book-date').value;
        const time = document.getElementById('book-time').value;
        const genre = document.getElementById('book-genre').value || 'Libre / Audiófilo';

        let msg = `Hola Monolith Audio, deseo reservar una sesión de escucha privada:%0A%0A`;
        msg += `- Nombre: ${name}%0A`;
        msg += `- Fecha: ${date}%0A`;
        msg += `- Horario: ${time}%0A`;
        msg += `- Preferencia musical: ${genre}%0A%0A`;
        msg += `Quedo a la espera de la confirmación en su estudio de Miraflores.`;

        window.open(`https://wa.me/51999999999?text=${msg}`, '_blank');
    });


    // --- 5. MENÚ MÓVIL TOGGLE ---
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });

    // Inicializar UI
    updateConfigurator();
});
</script>