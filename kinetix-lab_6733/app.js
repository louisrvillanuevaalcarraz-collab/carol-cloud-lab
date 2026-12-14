// KINETIX LAB - Lógica Interactiva

let cart = [];

// Estado del Configurador
let currentConfig = {
    model: 'Cyber Runner',
    basePrice: 450,
    soleColor: '#00C9A7',
    finishName: 'Matte Carbon',
    finishPrice: 0,
    size: 'US 8.5'
};

// Contador animado en Hero
document.addEventListener("DOMContentLoaded", () => {
    const stats = document.querySelectorAll("[data-target]");
    stats.forEach(stat => {
        const target = +stat.getAttribute("data-target");
        let count = 0;
        const speed = target / 50;
        const updateCount = () => {
            count += speed;
            if (count < target) {
                stat.innerText = "+" + Math.floor(count).toLocaleString();
                setTimeout(updateCount, 20);
            } else {
                stat.innerText = "+" + target.toLocaleString();
            }
        };
        updateCount();
    });

    // Cuenta regresiva Drops
    startCountdown(3, 14, 45, 30);
});

function startCountdown(days, hours, minutes, seconds) {
    let totalSecs = days * 86400 + hours * 3600 + minutes * 60 + seconds;
    setInterval(() => {
        if (totalSecs <= 0) return;
        totalSecs--;
        const d = Math.floor(totalSecs / 86400);
        const h = Math.floor((totalSecs % 86400) / 3600);
        const m = Math.floor((totalSecs % 3600) / 60);
        const s = totalSecs % 60;

        document.getElementById('drop-days').innerText = String(d).padStart(2, '0');
        document.getElementById('drop-hours').innerText = String(h).padStart(2, '0');
        document.getElementById('drop-mins').innerText = String(m).padStart(2, '0');
        document.getElementById('drop-secs').innerText = String(s).padStart(2, '0');
    }, 1000);
}

// Configurador de Zapatillas
function setShoeModel(name, price, type) {
    currentConfig.model = name;
    currentConfig.basePrice = price;
    document.getElementById('conf-model-name').innerText = name;
    updateConfigPrice();
    
    // Actualizar clases botones modelo
    document.querySelectorAll('.conf-btn-model').forEach(btn => {
        btn.classList.remove('border-accent', 'bg-accent/10', 'text-white');
        btn.classList.add('border-surfaceBorder', 'bg-primaryBg', 'text-gray-400');
        if(btn.innerText.toLowerCase().includes(type) || btn.innerText.includes(name.split(' ')[0])) {
            btn.classList.add('border-accent', 'bg-accent/10', 'text-white');
            btn.classList.remove('border-surfaceBorder', 'bg-primaryBg', 'text-gray-400');
        }
    });
}

function setSoleColor(color, btnElement) {
    currentConfig.soleColor = color;
    document.getElementById('svg-sole').setAttribute('fill', color);
    
    // Estilo selector colores
    document.querySelectorAll('#configurador .rounded-full').forEach(el => {
        el.style.border = '2px solid transparent';
    });
    btnElement.style.border = '2px solid white';
}

function setFinish(name, price, bodyColor, btnElement) {
    currentConfig.finishName = name;
    currentConfig.finishPrice = price;
    document.getElementById('svg-body').setAttribute('fill', bodyColor);
    updateConfigPrice();

    document.querySelectorAll('.conf-btn-finish').forEach(btn => {
        btn.classList.remove('border-accent', 'bg-accent/10', 'text-white');
        btn.classList.add('border-surfaceBorder', 'bg-primaryBg', 'text-gray-400');
    });
    btnElement.classList.add('border-accent', 'bg-accent/10', 'text-white');
    btnElement.classList.remove('border-surfaceBorder', 'bg-primaryBg', 'text-gray-400');
}

function setSize(size, btnElement) {
    currentConfig.size = size;
    document.querySelectorAll('.conf-btn-size').forEach(btn => {
        btn.classList.remove('border-accent', 'bg-accent/10', 'text-white');
        btn.classList.add('border-surfaceBorder', 'bg-primaryBg', 'text-gray-400');
    });
    btnElement.classList.add('border-accent', 'bg-accent/10', 'text-white');
    btnElement.classList.remove('border-surfaceBorder', 'bg-primaryBg', 'text-gray-400');
}

function updateConfigPrice() {
    const total = currentConfig.basePrice + currentConfig.finishPrice;
    document.getElementById('conf-price').innerText = `S/. ${total}`;
}

function addConfiguredToCart() {
    const total = currentConfig.basePrice + currentConfig.finishPrice;
    const item = {
        name: `${currentConfig.model} (${currentConfig.finishName})`,
        price: total,
        details: `Talla: ${currentConfig.size} | Suela personalizada`
    };
    cart.push(item);
    updateCartUI();
    toggleCart();
}

// Catálogo y Carrito
function filterCatalog(category, btn) {
    document.querySelectorAll('.cat-filter-btn').forEach(b => {
        b.classList.remove('bg-accent', 'text-white');
        b.classList.add('bg-surface', 'border', 'border-surfaceBorder', 'text-gray-400');
    });
    btn.classList.add('bg-accent', 'text-white');
    btn.classList.remove('bg-surface', 'border', 'border-surfaceBorder', 'text-gray-400');

    const cards = document.querySelectorAll('.product-card');
    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}

function addToCart(name, price, category) {
    cart.push({ name, price, details: `Colección: ${category} | Talla Estándar US 9` });
    updateCartUI();
    toggleCart();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

function updateCartUI() {
    const count = cart.length;
    document.getElementById('cart-badge').innerText = count;
    document.getElementById('cart-count-title').innerText = count;

    const container = document.getElementById('cart-items-container');
    if (count === 0) {
        container.innerHTML = '<p class="font-body text-sm text-gray-500 text-center py-8">Tu carrito está vacío.</p>';
        document.getElementById('cart-total-price').innerText = 'S/. 0';
        return;
    }

    let html = '';
    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        html += `
            <div class="flex justify-between items-center p-4 rounded-xl bg-surface border border-surfaceBorder">
                <div>
                    <h4 class="font-heading text-sm font-bold">${item.name}</h4>
                    <p class="font-micro text-[10px] text-gray-400">${item.details}</p>
                    <span class="font-heading text-sm font-bold text-accent">S/. ${item.price}</span>
                </div>
                <button onclick="removeFromCart(${index})" class="p-2 text-gray-400 hover:text-accent">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                </button>
            </div>
        `;
    });
    container.innerHTML = html;
    document.getElementById('cart-total-price').innerText = `S/. ${total}`;
}

function toggleCart() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-overlay');
    drawer.classList.toggle('translate-x-full');
    overlay.classList.toggle('hidden');
}

function checkoutWhatsApp() {
    if (cart.length === 0) {
        alert('Agrega al menos un par al carrito antes de proceder.');
        return;
    }

    let total = 0;
    let message = '🔥 *NUEVO PEDIDO - KINETIX LAB LIMA* 🔥\n\nHola, deseo ordenar los siguientes pares:\n';
    cart.forEach((item, idx) => {
        total += item.price;
        message += `\n${idx + 1}. *${item.name}*\n   - Detalles: ${item.details}\n   - Precio: S/. ${item.price}`;
    });
    message += `\n\n*TOTAL A PAGAR: S/. ${total}*\nQuedo atento para coordinar el pago y envío en Lima/Perú.`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/51999999999?text=${encoded}`, '_blank');
}