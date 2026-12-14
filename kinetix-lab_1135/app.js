// Estado Global de Kinetix Lab
let cart = [];

// Estado del Configurador
let currentConfig = {
    model: 'Cyber Runner',
    basePrice: 480,
    colorHex: '#FF4E50',
    colorName: 'Rojo Ciclón',
    soleName: 'Matte Dark',
    solePrice: 0,
    soleHex: '#1E293B',
    size: 'US 9'
};

// Catálogo de Productos
const catalogProducts = [
    {
        id: 1,
        name: 'Cyber Blade KTX',
        collection: 'Cyber',
        price: 520,
        imageColor: '#FF4E50',
        secondaryColor: '#00C9A7'
    },
    {
        id: 2,
        name: 'Minimal Phantom',
        collection: 'Minimal',
        price: 440,
        imageColor: '#1E293B',
        secondaryColor: '#FAF8F5'
    },
    {
        id: 3,
        name: 'Street Brutal 02',
        collection: 'Street',
        price: 490,
        imageColor: '#3B82F6',
        secondaryColor: '#FF4E50'
    },
    {
        id: 4,
        name: 'Cyberpunk Neon V2',
        collection: 'Cyber',
        price: 560,
        imageColor: '#00C9A7',
        secondaryColor: '#FF4E50'
    },
    {
        id: 5,
        name: 'Minimal Mono White',
        collection: 'Minimal',
        price: 420,
        imageColor: '#FAF8F5',
        secondaryColor: '#1E293B'
    },
    {
        id: 6,
        name: 'Street Asphalt X',
        collection: 'Street',
        price: 510,
        imageColor: '#475569',
        secondaryColor: '#00C9A7'
    }
];

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    renderCatalog('all');
    initCartUI();
    startCountdown();
});

// Funciones del Configurador
function setShoeModel(modelName, price) {
    currentConfig.model = modelName;
    currentConfig.basePrice = price;
    document.getElementById('preview-model-name').innerText = modelName;
    updateConfigPrice();
    
    // Actualizar botones activos
    document.querySelectorAll('.model-btn').forEach(btn => {
        if(btn.innerText.includes(modelName.split(' ')[0])) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function setShoeColor(hex, name) {
    currentConfig.colorHex = hex;
    currentConfig.colorName = name;
    document.getElementById('shoe-body').setAttribute('fill', hex);
    document.getElementById('preview-dot-color').style.backgroundColor = hex;
}

function setSoleStyle(name, hex, extraPrice) {
    currentConfig.soleName = name;
    currentConfig.soleHex = hex;
    currentConfig.solePrice = extraPrice;
    document.getElementById('shoe-sole').setAttribute('fill', hex);
    updateConfigPrice();

    document.querySelectorAll('.sole-btn').forEach(btn => {
        if(btn.innerText.includes(name.split(' ')[0])) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function setShoeSize(size) {
    currentConfig.size = size;
    document.querySelectorAll('.size-btn').forEach(btn => {
        if(btn.innerText.includes(size)) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function updateConfigPrice() {
    const total = currentConfig.basePrice + currentConfig.solePrice;
    document.getElementById('config-price').innerText = `S/. ${total}`;
}

function addCustomToCart() {
    const total = currentConfig.basePrice + currentConfig.solePrice;
    const item = {
        id: Date.now(),
        title: `Custom: ${currentConfig.model}`,
        details: `${currentConfig.colorName} | Suela: ${currentConfig.soleName} | Talla: ${currentConfig.size}`,
        price: total
    };
    cart.push(item);
    updateCartUI();
    openCart();
}

// Catálogo y Filtros
function renderCatalog(filter) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';
    
    const filtered = filter === 'all' ? catalogProducts : catalogProducts.filter(p => p.collection === filter);
    
    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'bg-k-surface border border-k-border rounded-3xl p-6 flex flex-col justify-between group hover:border-k-accent transition-all duration-300';
        card.innerHTML = `
            <div class="w-full aspect-[4/3] bg-k-dark/50 rounded-2xl flex items-center justify-center p-6 mb-6 relative overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-br from-k-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <svg class="w-full h-full drop-shadow-xl transition-transform duration-500 group-hover:scale-105" viewBox="0 0 500 300" fill="none">
                    <path d="M50 220C50 220 70 260 140 260H380C430 260 460 230 460 210C460 190 430 180 400 180H80C60 180 50 200 50 220Z" fill="${product.secondaryColor}" stroke="#FAF8F5" stroke-width="4"/>
                    <path d="M80 180L140 100H320L400 180H80Z" fill="${product.imageColor}" stroke="#FAF8F5" stroke-width="4"/>
                </svg>
                <span class="absolute top-4 left-4 px-3 py-1 rounded-full bg-k-dark/80 border border-k-border font-micro text-[10px] uppercase text-gray-300">${product.collection}</span>
            </div>
            <div>
                <h3 class="font-heading text-xl font-bold mb-2">${product.name}</h3>
                <div class="flex items-center justify-between mt-4">
                    <span class="font-heading text-2xl font-extrabold text-k-accent">S/. ${product.price}</span>
                    <button onclick="addCatalogToCart('${product.name}', ${product.price}, '${product.collection}')" class="px-4 py-2.5 rounded-lg bg-k-accent hover:bg-k-accent-alt text-white font-micro text-xs uppercase tracking-widest transition-all">
                        Agregar
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function filterCatalog(category, btnElement) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('bg-k-accent', 'text-white');
        btn.classList.add('bg-k-surface', 'text-gray-300');
    });
    btnElement.classList.remove('bg-k-surface', 'text-gray-300');
    btnElement.classList.add('bg-k-accent', 'text-white');
    renderCatalog(category);
}

function addCatalogToCart(name, price, collection) {
    cart.push({
        id: Date.now(),
        title: name,
        details: `Colección ${collection} | Talla estándar US 9`,
        price: price
    });
    updateCartUI();
    openCart();
}

function addDropToCart() {
    cart.push({
        id: Date.now(),
        title: 'Nexus Vortex Limited Ed.',
        details: 'Drop Exclusivo N°08 | Talla US 9.5',
        price: 650
    });
    updateCartUI();
    openCart();
}

// Gestión del Carrito
function initCartUI() {
    const cartBtn = document.getElementById('cart-btn');
    const closeCartBtn = document.getElementById('close-cart');
    const backdrop = document.getElementById('cart-backdrop');
    
    cartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    backdrop.addEventListener('click', closeCart);
}

function openCart() {
    const panel = document.getElementById('cart-panel');
    const backdrop = document.getElementById('cart-backdrop');
    panel.classList.remove('translate-x-full');
    backdrop.classList.remove('opacity-0', 'pointer-events-none');
}

function closeCart() {
    const panel = document.getElementById('cart-panel');
    const backdrop = document.getElementById('cart-backdrop');
    panel.classList.add('translate-x-full');
    backdrop.classList.add('opacity-0', 'pointer-events-none');
}

function updateCartUI() {
    const container = document.getElementById('cart-items-container');
    const countBadge = document.getElementById('cart-count');
    const totalBadge = document.getElementById('cart-total-badge');
    const subtotalEl = document.getElementById('cart-subtotal');
    const whatsappTotal = document.getElementById('whatsapp-total');
    
    countBadge.innerText = cart.length;
    totalBadge.innerText = cart.length;
    
    if(cart.length === 0) {
        container.innerHTML = '<p class="text-center text-gray-500 font-micro text-sm py-12">Tu carrito está vacío</p>';
        subtotalEl.innerText = 'S/. 0';
        whatsappTotal.innerText = '0';
        return;
    }
    
    container.innerHTML = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement('div');
        div.className = 'flex items-center justify-between p-4 rounded-xl bg-k-surface border border-k-border';
        div.innerHTML = `
            <div>
                <h4 class="font-heading font-bold text-sm text-white">${item.title}</h4>
                <p class="font-micro text-[11px] text-gray-400">${item.details}</p>
                <span class="font-heading font-bold text-k-accent text-sm">S/. ${item.price}</span>
            </div>
            <button onclick="removeFromCart(${index})" class="p-2 text-gray-400 hover:text-k-accent transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
            </button>
        `;
        container.appendChild(div);
    });
    
    subtotalEl.innerText = `S/. ${total}`;
    whatsappTotal.innerText = total;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function checkoutWhatsApp() {
    if(cart.length === 0) return;
    
    let message = 'Hola *KINETIX LAB*, deseo confirmar mi pedido desde la web:\n\n';
    let total = 0;
    
    cart.forEach((item, idx) => {
        message += `${idx + 1}. *${item.title}*\n   Detalles: ${item.details}\n   Precio: S/. ${item.price}\n\n`;
        total += item.price;
    });
    
    message += `*Total a Pagar: S/. ${total}*\nQuedo atento para coordinar el envío en Lima o recojo en showroom.`;
    
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/51999999999?text=${encoded}`, '_blank');
}

// Cuenta Regresiva Drops
function startCountdown() {
    let time = 3 * 24 * 3600 + 14 * 3600 + 45 * 60 + 22;
    
    setInterval(() => {
        if(time > 0) time--;
        
        const days = Math.floor(time / (3600 * 24));
        const hours = Math.floor((time % (3600 * 24)) / 3600);
        const mins = Math.floor((time % 3600) / 60);
        const secs = time % 60;
        
        const dEl = document.getElementById('countdown-days');
        const hEl = document.getElementById('countdown-hours');
        const mEl = document.getElementById('countdown-mins');
        const sEl = document.getElementById('countdown-secs');
        
        if(dEl) dEl.innerText = String(days).padStart(2, '0');
        if(hEl) hEl.innerText = String(hours).padStart(2, '0');
        if(mEl) mEl.innerText = String(mins).padStart(2, '0');
        if(sEl) sEl.innerText = String(secs).padStart(2, '0');
    }, 1000);
}