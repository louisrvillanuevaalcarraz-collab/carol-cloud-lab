// Catálogo de Productos Hi-Fi
const products = [
    {
        id: 1,
        name: "Monolith One Reference",
        category: "Monitores",
        price: 4500,
        description: "Monitor de estudio activo de 2 vías con cúpula de berilio y madera de roble nativo.",
        specs: "20Hz - 40kHz | 150W RMS"
    },
    {
        id: 2,
        name: "Titan 3-Way Tower",
        category: "Monitores",
        price: 7800,
        description: "Torre de alta fidelidad para salas grandes con respuesta de frecuencia ultra plana.",
        specs: "30Hz - 35kHz | 300W RMS"
    },
    {
        id: 3,
        name: "Aegis Valvular KT88",
        category: "Amplificadores",
        price: 3400,
        description: "Amplificador integrado a tubos con circuitería punto a punto y transformadores toroidales.",
        specs: "Clase A pura | 45W x canal"
    },
    {
        id: 4,
        name: "Pulse Solid-State Amp",
        category: "Amplificadores",
        price: 2900,
        description: "Amplificador de estado sólido con damping factor superior a 800 para control total de graves.",
        specs: "Clase A/B | 200W x canal"
    },
    {
        id: 5,
        name: "Acoustic Diffuser QRD 1D",
        category: "Acústica",
        price: 850,
        description: "Panel difusor acústico de madera de nogal diseñado mediante secuencia cuadrática.",
        specs: "Rango efectivo: 400Hz - 4kHz"
    },
    {
        id: 6,
        name: "Bass Trap Corner Pro",
        category: "Acústica",
        price: 650,
        description: "Trampa de graves de alta densidad con membrana absorbente sintonizada.",
        specs: "Absorción desde 50Hz"
    },
    {
        id: 7,
        name: "Turntable Monolith Direct",
        category: "Vinilos",
        price: 4100,
        description: "Tocadiscos de tracción directa con plato de aluminio masivo y brazo de fibra de carbono.",
        specs: "Wow & Flutter < 0.02%"
    },
    {
        id: 8,
        name: "Phono Preamp Tube Stage",
        category: "Vinilos",
        price: 1850,
        description: "Preamplificador de fono MM/MC con etapa de ganancia valvular seleccionada.",
        specs: "SNR > 92dB | RIAA preciso"
    }
];

// Estado de la Aplicación
let cart = [];

// Configuración Acústica State
let configState = {
    speakerModel: "Monolith One",
    speakerPrice: 4500,
    finishName: "Roble Nativo Andino",
    finishAdd: 0,
    ampModel: "Clase A/B 150W",
    ampPrice: 1200,
    roomSize: 25
};

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar Catálogo
    renderCatalog('all');
    
    // Configurar Eventos del Configurador
    setupConfigurator();
    
    // Configurar Carrito
    setupCart();

    // Configurar Formulario de Sesiones
    setupBookingForm();

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('bg-[#0B0F19]/90', 'backdrop-blur-md', 'border-b', 'border-white/10');
        } else {
            navbar.classList.remove('bg-[#0B0F19]/90', 'backdrop-blur-md', 'border-b', 'border-white/10');
        }
    });

    // Mobile menu toggle
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
});

// Renderizar Catálogo de Productos
function renderCatalog(filter) {
    const grid = document.getElementById('products-grid');
    grid.innerHTML = '';

    const filtered = filter === 'all' ? products : products.filter(p => p.category === filter);

    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'glass-card p-6 rounded-2xl flex flex-col justify-between group fade-in';
        card.innerHTML = `
            <div>
                <div class="flex justify-between items-start mb-4">
                    <span class="px-3 py-1 rounded-full bg-white/[0.07] text-[#FFB800] font-mono text-xs border border-white/10">${product.category}</span>
                    <span class="font-mono text-xs text-[#A0A4B2]">${product.specs}</span>
                </div>
                <h3 class="font-syne font-bold text-xl text-white mb-2 group-hover:text-[#FFB800] transition-colors">${product.name}</h3>
                <p class="font-jakarta text-sm text-[#A0A4B2] mb-6">${product.description}</p>
            </div>
            <div class="pt-4 border-t border-white/10 flex items-center justify-between">
                <span class="font-syne font-extrabold text-2xl text-white">S/. ${product.price.toLocaleString()}</span>
                <button onclick="addToCart(${product.id})" class="px-4 py-2.5 rounded-xl bg-[#FFB800] text-[#0B0F19] font-dm font-bold text-sm hover:scale-105 transition-all shadow-lg shadow-[#FFB800]/20 flex items-center gap-2">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path></svg>
                    Añadir
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Filtros de categoría
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-btn').forEach(b => {
            b.classList.remove('bg-[#FFB800]', 'text-[#0B0F19]', 'font-bold');
            b.classList.add('bg-white/[0.07]', 'text-white', 'border', 'border-white/10');
        });
        e.target.classList.remove('bg-white/[0.07]', 'text-white', 'border', 'border-white/10');
        e.target.classList.add('bg-[#FFB800]', 'text-[#0B0F19]', 'font-bold');
        
        renderCatalog(e.target.dataset.filter);
    });
});

// Lógica del Configurador Acústico
function setupConfigurator() {
    // Parlantes
    document.querySelectorAll('.config-speaker-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.config-speaker-btn').forEach(b => {
                b.classList.remove('border-[#FFB800]', 'bg-[#FFB800]/10');
                b.classList.add('border-white/10', 'bg-white/[0.02]');
            });
            const target = e.currentTarget;
            target.classList.remove('border-white/10', 'bg-white/[0.02]');
            target.classList.add('border-[#FFB800]', 'bg-[#FFB800]/10');
            
            configState.speakerModel = target.dataset.model;
            configState.speakerPrice = parseInt(target.dataset.price);
            updateConfiguratorSummary();
        });
    });

    // Acabados
    document.querySelectorAll('.config-finish-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.config-finish-btn').forEach(b => {
                b.classList.remove('border-[#FFB800]');
                b.classList.add('border-white/10');
            });
            const target = e.currentTarget;
            target.classList.remove('border-white/10');
            target.classList.add('border-[#FFB800]');
            
            configState.finishName = target.dataset.finish;
            configState.finishAdd = parseInt(target.dataset.add);
            updateConfiguratorSummary();
        });
    });

    // Amplificadores
    document.querySelectorAll('.config-amp-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            document.querySelectorAll('.config-amp-btn').forEach(b => {
                b.classList.remove('border-[#FFB800]', 'bg-[#FFB800]/10');
                b.classList.add('border-white/10', 'bg-white/[0.02]');
            });
            const target = e.currentTarget;
            target.classList.remove('border-white/10', 'bg-white/[0.02]');
            target.classList.add('border-[#FFB800]', 'bg-[#FFB800]/10');
            
            configState.ampModel = target.dataset.amp;
            configState.ampPrice = parseInt(target.dataset.price);
            updateConfiguratorSummary();
        });
    });

    // Tamaño de sala
    const roomRange = document.getElementById('room-size-range');
    const roomVal = document.getElementById('room-size-val');
    roomRange.addEventListener('input', (e) => {
        configState.roomSize = e.target.value;
        roomVal.textContent = `${configState.roomSize} m²`;
        document.getElementById('summary-room').textContent = `${configState.roomSize} m²`;
    });

    // Botón WhatsApp Configurador
    document.getElementById('config-whatsapp-btn').addEventListener('click', () => {
        const total = configState.speakerPrice + configState.finishAdd + configState.ampPrice;
        const msg = `Hola MONOLITH AUDIO, deseo cotizar la siguiente configuración personalizada:\n\n- Parlante: ${configState.speakerModel} (S/. ${configState.speakerPrice})\n- Acabado: ${configState.finishName} (+S/. ${configState.finishAdd})\n- Amplificador: ${configState.ampModel} (S/. ${configState.ampPrice})\n- Tamaño de sala: ${configState.roomSize} m²\n\n*Inversión Total Estimada: S/. ${total.toLocaleString()}*`;
        window.open(`https://wa.me/51999999999?text=${encodeURIComponent(msg)}`, '_blank');
    });
}

function updateConfiguratorSummary() {
    const total = configState.speakerPrice + configState.finishAdd + configState.ampPrice;
    
    document.getElementById('summary-speaker').textContent = `${configState.speakerModel} (S/. ${configState.speakerPrice.toLocaleString()})`;
    document.getElementById('summary-finish').textContent = `${configState.finishName} (+S/. ${configState.finishAdd.toLocaleString()})`;
    document.getElementById('summary-amp').textContent = `${configState.ampModel} (S/. ${configState.ampPrice.toLocaleString()})`;
    document.getElementById('total-price').textContent = `S/. ${total.toLocaleString()}`;
}

// Lógica del Carrito y Drawer
function setupCart() {
    const cartBtn = document.getElementById('cart-btn');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartPanel = document.getElementById('cart-panel');
    const cartBackdrop = document.getElementById('cart-backdrop');
    const closeCartBtn = document.getElementById('close-cart-btn');

    cartBtn.addEventListener('click', () => openCart());
    closeCartBtn.addEventListener('click', () => closeCart());
    cartBackdrop.addEventListener('click', () => closeCart());

    // Botón WhatsApp Carrito
    document.getElementById('cart-whatsapp-btn').addEventListener('click', () => {
        if (cart.length === 0) return;
        let total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
        let msg = `Hola MONOLITH AUDIO, deseo realizar el siguiente pedido desde la web:\n\n`;
        cart.forEach(item => {
            msg += `- ${item.name} (${item.quantity}x) - S/. ${(item.price * item.quantity).toLocaleString()}\n`;
        });
        msg += `\n*Total a Pagar: S/. ${total.toLocaleString()}*`;
        window.open(`https://wa.me/51999999999?text=${encodeURIComponent(msg)}`, '_blank');
    });
}

function openCart() {
    const cartDrawer = document.getElementById('cart-drawer');
    const cartPanel = document.getElementById('cart-panel');
    cartDrawer.classList.remove('pointer-events-none');
    cartDrawer.classList.remove('opacity-0');
    cartPanel.classList.remove('translate-x-full');
}

function closeCart() {
    const cartDrawer = document.getElementById('cart-drawer');
    const cartPanel = document.getElementById('cart-panel');
    cartDrawer.classList.add('opacity-0');
    cartPanel.classList.add('translate-x-full');
    setTimeout(() => {
        cartDrawer.classList.add('pointer-events-none');
    }, 300);
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);
    
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartUI();
    openCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateCartUI() {
    const badge = document.getElementById('cart-badge');
    const container = document.getElementById('cart-items-container');
    const totalPriceEl = document.getElementById('cart-total-price');

    let totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
    let totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

    if (totalCount > 0) {
        badge.textContent = totalCount;
        badge.classList.remove('scale-0');
    } else {
        badge.classList.add('scale-0');
    }

    totalPriceEl.textContent = `S/. ${totalPrice.toLocaleString()}`;

    if (cart.length === 0) {
        container.innerHTML = `<p class="text-center font-jakarta text-[#A0A4B2] py-12">Tu carrito está vacío.</p>`;
        return;
    }

    container.innerHTML = '';
    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'flex items-center justify-between p-4 rounded-xl bg-white/[0.03] border border-white/10';
        div.innerHTML = `
            <div>
                <h4 class="font-syne font-bold text-white text-sm">${item.name}</h4>
                <div class="font-jakarta text-xs text-[#A0A4B2] mt-1">S/. ${item.price.toLocaleString()} x ${item.quantity}</div>
            </div>
            <div class="flex items-center gap-3">
                <span class="font-syne font-bold text-[#FFB800]">S/. ${(item.price * item.quantity).toLocaleString()}</span>
                <button onclick="removeFromCart(${item.id})" class="text-[#A0A4B2] hover:text-red-400 p-1">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
            </div>
        `;
        container.appendChild(div);
    });
}

// Lógica de Reserva de Sesiones
function setupBookingForm() {
    const form = document.getElementById('booking-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('booking-name').value;
        const date = document.getElementById('booking-date').value;
        const time = document.getElementById('booking-time').value;
        const genre = document.getElementById('booking-genre').value;

        const msg = `Hola MONOLITH AUDIO, deseo reservar una sesión de escucha privada en el showroom de Miraflores:\n\n- Nombre: ${name}\n- Fecha: ${date}\n- Horario: ${time}\n- Preferencia Musical: ${genre}`;
        window.open(`https://wa.me/51999999999?text=${encodeURIComponent(msg)}`, '_blank');
    });
}