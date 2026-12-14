// ==========================================
// KINETIX LAB - JAVASCRIPT CORE & ENGINE
// ==========================================

// Estado global de la aplicación
const state = {
    cart: [],
    config: {
        model: 'Apex',
        basePrice: 680,
        soleColor: '#00FFD4',
        soleName: 'Aqua Neón',
        soleExtra: 0,
        finishName: 'Cyber Matte',
        finishExtra: 0,
        size: 'US 9'
    }
};

// Toggle del Menú Móvil
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
    
    document.querySelectorAll('.mobile-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// ==========================================
// 1. CONFIGURADOR EN TIEMPO REAL
// ==========================================

function updateConfigPrice() {
    const total = state.config.basePrice + state.config.soleExtra + state.config.finishExtra;
    document.getElementById('config-price').textContent = `S/. ${total}`;
    
    // Actualizar resumen badge
    const badge = document.getElementById('config-summary-badge');
    if (badge) {
        badge.textContent = `${state.config.model} | Suela: ${state.config.soleName} | Acabado: ${state.config.finishName} | Talla: ${state.config.size}`;
    }
}

function setConfigModel(modelName, price, btnElement) {
    state.config.model = modelName;
    state.config.basePrice = price;

    document.querySelectorAll('.config-model-btn').forEach(b => {
        b.classList.remove('border-[#00FFD4]', 'bg-[#00FFD4]/15');
        b.classList.add('border-white/10', 'bg-white/5');
    });
    btnElement.classList.remove('border-white/10', 'bg-white/5');
    btnElement.classList.add('border-[#00FFD4]', 'bg-[#00FFD4]/15');

    updateConfigPrice();
}

function setConfigSole(colorHex, colorName, extraPrice, btnElement) {
    state.config.soleColor = colorHex;
    state.config.soleName = colorName;
    state.config.soleExtra = extraPrice;

    // Cambiar color de suela en SVG preview
    const svgSole = document.getElementById('svg-sole');
    if (svgSole) {
        svgSole.setAttribute('fill', colorHex);
    }

    document.querySelectorAll('.config-sole-btn').forEach(b => {
        b.classList.remove('ring-[#00FFD4]');
        b.classList.add('ring-transparent');
    });
    btnElement.classList.remove('ring-transparent');
    btnElement.classList.add('ring-[#00FFD4]');

    updateConfigPrice();
}

function setConfigFinish(finishName, extraPrice, btnElement) {
    state.config.finishName = finishName;
    state.config.finishExtra = extraPrice;

    document.querySelectorAll('.config-finish-btn').forEach(b => {
        b.classList.remove('border-[#00FFD4]', 'bg-[#00FFD4]/20', 'text-[#FAF8F5]');
        b.classList.add('border-white/10', 'bg-white/5', 'text-gray-300');
    });
    btnElement.classList.remove('border-white/10', 'bg-white/5', 'text-gray-300');
    btnElement.classList.add('border-[#00FFD4]', 'bg-[#00FFD4]/20', 'text-[#FAF8F5]');

    updateConfigPrice();
}

function setConfigSize(size, btnElement) {
    state.config.size = size;

    document.querySelectorAll('.config-size-btn').forEach(b => {
        b.classList.remove('border-[#00FFD4]', 'bg-[#00FFD4]/20', 'text-[#00FFD4]');
        b.classList.add('border-white/10', 'bg-white/5');
    });
    btnElement.classList.remove('border-white/10', 'bg-white/5');
    btnElement.classList.add('border-[#00FFD4]', 'bg-[#00FFD4]/20', 'text-[#00FFD4]');

    updateConfigPrice();
}

function addConfiguredToCart() {
    const finalPrice = state.config.basePrice + state.config.soleExtra + state.config.finishExtra;
    const itemName = `Custom ${state.config.model} (${state.config.soleName}, ${state.config.finishName}, ${state.config.size})`;
    
    addToCart(itemName, finalPrice, 'Custom Lab');
    toggleCart(true);
}


// ==========================================
// 2. FILTRADO DE CATÁLOGO
// ==========================================

function filterCatalog(category, btnElement) {
    document.querySelectorAll('.catalog-filter-btn').forEach(b => {
        b.classList.remove('bg-[#00FFD4]', 'text-[#0B0F19]');
        b.classList.add('bg-white/5', 'text-gray-300', 'border', 'border-white/10');
    });
    btnElement.classList.remove('bg-white/5', 'text-gray-300', 'border', 'border-white/10');
    btnElement.classList.add('bg-[#00FFD4]', 'text-[#0B0F19]');

    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}


// ==========================================
// 3. CARRITO Y WHATSAPP DINÁMICO
// ==========================================

const cartBtn = document.getElementById('cart-btn');
const cartDrawer = document.getElementById('cart-drawer');
const cartPanel = document.getElementById('cart-panel');
const cartCountBadge = document.getElementById('cart-count');
const cartDrawerCount = document.getElementById('cart-drawer-count');
const cartItemsContainer = document.getElementById('cart-items-container');
const cartTotalElement = document.getElementById('cart-total');

if (cartBtn) {
    cartBtn.addEventListener('click', () => toggleCart(true));
}

function toggleCart(open) {
    if (open) {
        cartDrawer.classList.remove('pointer-events-none', 'opacity-0');
        cartDrawer.classList.add('opacity-100');
        cartPanel.classList.remove('translate-x-full');
    } else {
        cartDrawer.classList.add('pointer-events-none', 'opacity-0');
        cartDrawer.classList.remove('opacity-100');
        cartPanel.classList.add('translate-x-full');
    }
}

function addToCart(name, price, category) {
    const existingIndex = state.cart.findIndex(item => item.name === name);
    if (existingIndex > -1) {
        state.cart[existingIndex].quantity += 1;
    } else {
        state.cart.push({ name, price, category, quantity: 1 });
    }
    updateCartUI();
    toggleCart(true);
}

function removeFromCart(index) {
    state.cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    // Badges de cantidad
    if (totalItems > 0) {
        cartCountBadge.textContent = totalItems;
        cartCountBadge.classList.remove('scale-0');
        cartDrawerCount.textContent = totalItems;
    } else {
        cartCountBadge.classList.add('scale-0');
        cartDrawerCount.textContent = '0';
    }

    cartTotalElement.textContent = `S/. ${totalPrice}`;

    // Renderizar lista de ítems
    if (state.cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="text-center text-gray-500 my-auto py-12">
                <svg class="w-16 h-16 mx-auto mb-4 opacity-30" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/></svg>
                <p class="text-sm">Tu carrito está vacío</p>
            </div>
        `;
        return;
    }

    cartItemsContainer.innerHTML = state.cart.map((item, index) => `
        <div class="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10">
            <div>
                <h4 class="font-bold text-sm text-[#FAF8F5]">${item.name}</h4>
                <span class="text-xs text-gray-400">S/. ${item.price} x ${item.quantity}</span>
            </div>
            <div class="flex items-center gap-3">
                <span class="font-mono text-sm font-bold text-[#00FFD4]">S/. ${item.price * item.quantity}</span>
                <button onclick="removeFromCart(${index})" class="p-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-colors">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                </button>
            </div>
        </div>
    `).join('');
}

function checkoutWhatsApp() {
    if (state.cart.length === 0) {
        alert('Tu carrito está vacío. Añade algún modelo antes de continuar.');
        return;
    }

    const totalPrice = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let message = `¡Hola KINETIX LAB! 👋 Deseo confirmar mi pedido desde la web:\n\n`;
    
    state.cart.forEach((item, idx) => {
        message += `${idx + 1}. *${item.name}* (Cant: ${item.quantity}) - S/. ${item.price * item.quantity}\n`;
    });

    message += `\n*Total a pagar: S/. ${totalPrice}*\n\nQuedo atento(a) para coordinar el pago y envío en Lima/Perú. 🚀`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/51987654321?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
}


// ==========================================
// 4. CUENTA REGRESIVA EN VIVO (DROPS)
// ==========================================

function startCountdown() {
    // 3 días en el futuro
    let countDownDate = new Date().getTime() + (3 * 24 * 60 * 60 * 1000) + (14 * 60 * 60 * 1000);

    setInterval(() => {
        let now = new Date().getTime();
        let distance = countDownDate - now;

        if (distance < 0) return;

        let days = Math.floor(distance / (1000 * 60 * 60 * 24));
        let hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        let minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        let seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');

        if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
        if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
        if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
        if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
    }, 1000);
}

// Inicializar cuenta regresiva al cargar
document.addEventListener('DOMContentLoaded', () => {
    startCountdown();
    updateConfigPrice();
});