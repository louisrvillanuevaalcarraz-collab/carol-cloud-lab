/* Motor JavaScript Completo para Monolith Audio */

// Estado del Configurador Acústico
let currentConfig = {
    modelName: 'M-1 Reference',
    modelPrice: 4500,
    category: 'monitors',
    finishName: 'Nogal Peruano',
    finishPrice: 0,
    finishColor: '#2D1F17',
    powerPrice: 0,
    roomPrice: 0
};

// Carrito de compras
let cart = [];

// Catálogo de Productos
const productsData = [
    {
        id: 1,
        name: 'Monolith M-1 Reference',
        category: 'monitors',
        price: 4500,
        description: 'Monitor activo de estudio bi-amplificado con tweeter de cúpula de cobre y guía de onda optimizada.',
        specs: '32Hz - 28kHz • 150W RMS'
    },
    {
        id: 2,
        name: 'Titanium Pro Tower',
        category: 'monitors',
        price: 6800,
        description: 'Torre acústica de 3 vías con acabado en madera noble peruana y crossovers audiófilos de precisión.',
        specs: '24Hz - 30kHz • 250W RMS'
    },
    {
        id: 3,
        name: 'A-Zero Tube Amplifier',
        category: 'amplifiers',
        price: 5200,
        description: 'Amplificador valvular híbrido con circuitería Clase A y transformadores toroidales blindados.',
        specs: 'Zero Feedback • 80W por canal'
    },
    {
        id: 4,
        name: 'Sub-Bass M Active',
        category: 'monitors',
        price: 3900,
        description: 'Subwoofer activo de 12 pulgadas con cono de fibra de carbono para respuesta ultrarrápida.',
        specs: '18Hz - 120Hz • 400W RMS'
    },
    {
        id: 5,
        name: 'Panel Acústico Diffusor QRD',
        category: 'acoustics',
        price: 850,
        description: 'Difusor acústico artesanal de madera maciza para control de reflexiones tempranas en estudios.',
        specs: '60x60 cm • Madera de Nogal'
    },
    {
        id: 6,
        name: 'Vinyl Master Turntable',
        category: 'vinyls',
        price: 4100,
        description: 'Giradiscos de alta precisión con brazo de fibra de carbono y plato de aluminio balanceado.',
        specs: 'Tracción por correa • 33/45 RPM'
    }
];

document.addEventListener('DOMContentLoaded', () => {
    // Inicializar contador CountUp
    initCounters();

    // Renderizar catálogo inicial
    renderCatalog('all');

    // Efecto Navbar al hacer scroll
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Establecer fecha mínima de reserva en el input de fecha a hoy
    const dateInput = document.getElementById('book-date');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.value = today;
        dateInput.min = today;
    }
});

// Contador animado CountUp
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        let count = 0;
        const speed = target / 35;
        const updateCount = () => {
            count += speed;
            if (count < target) {
                counter.innerText = '+' + Math.floor(count);
                setTimeout(updateCount, 40);
            } else {
                counter.innerText = '+' + target;
            }
        };
        updateCount();
    });
}

// -------------------------------------------------------------
// CONFIGURADOR ACÚSTICO
// -------------------------------------------------------------
function setConfigModel(name, price, cat) {
    currentConfig.modelName = name;
    currentConfig.modelPrice = price;
    currentConfig.category = cat;

    // Actualizar UI botones de modelo
    const buttons = document.querySelectorAll('#model-selector button');
    buttons.forEach(btn => {
        btn.classList.remove('border-copper');
        btn.classList.add('border-white/10');
    });
    event.currentTarget.classList.remove('border-white/10');
    event.currentTarget.classList.add('border-copper');

    document.getElementById('step-model-name').innerText = name;
    updateConfigPrice();
}

function setConfigFinish(name, price, color) {
    currentConfig.finishName = name;
    currentConfig.finishPrice = price;
    currentConfig.finishColor = color;

    // Actualizar UI chips de acabado
    const chips = document.querySelectorAll('#finish-selector button');
    chips.forEach(chip => {
        chip.classList.remove('border-copper');
        chip.classList.add('border-white/10');
    });
    event.currentTarget.classList.remove('border-white/10');
    event.currentTarget.classList.add('border-copper');

    document.getElementById('step-finish-name').innerText = name;
    updateConfigPrice();
}

function updateConfigPrice() {
    const powerSelect = document.getElementById('power-select');
    const roomSelect = document.getElementById('room-select');

    currentConfig.powerPrice = parseInt(powerSelect.value);
    currentConfig.roomPrice = parseInt(roomSelect.value);

    const total = currentConfig.modelPrice + currentConfig.finishPrice + currentConfig.powerPrice + currentConfig.roomPrice;

    // Actualizar resumen
    document.getElementById('summary-model').innerText = currentConfig.modelName;
    document.getElementById('summary-finish').innerText = currentConfig.finishName;
    document.getElementById('summary-power').innerText = powerSelect.options[powerSelect.selectedIndex].text.split('(')[0];
    document.getElementById('summary-room').innerText = roomSelect.options[roomSelect.selectedIndex].text.split('(')[0];
    document.getElementById('total-price').innerText = 'S/. ' + total.toLocaleString('en-US');
}

function orderConfiguredProduct() {
    const total = currentConfig.modelPrice + currentConfig.finishPrice + currentConfig.powerPrice + currentConfig.roomPrice;
    const message = `¡Hola Monolith Audio! Deseo encargar un sistema personalizado:%0A%0A* Modelo: ${currentConfig.modelName} (S/. ${currentConfig.modelPrice})%0A* Acabado: ${currentConfig.finishName}%0A* Inversión Total: S/. ${total.toLocaleString('en-US')}%0A%0A¿Me confirman el tiempo de entrega en Miraflores?`;
    window.open(`https://wa.me/51999888777?text=${message}`, '_blank');
}

// -------------------------------------------------------------
// CATÁLOGO Y FILTROS
// -------------------------------------------------------------
function filterCatalog(category) {
    // Actualizar botones de filtro
    const filterBtns = document.querySelectorAll('#category-filters button');
    filterBtns.forEach(btn => {
        btn.classList.remove('bg-copper', 'text-white');
        btn.classList.add('bg-glass', 'text-cream/80');
    });
    event.currentTarget.classList.remove('bg-glass', 'text-cream/80');
    event.currentTarget.classList.add('bg-copper', 'text-white');

    renderCatalog(category);
}

function renderCatalog(category) {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';

    const filtered = category === 'all' ? productsData : productsData.filter(p => p.category === category);

    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'p-6 rounded-2xl bg-glass border border-white/10 backdrop-blur-lg flex flex-col justify-between hover:border-copper/50 transition-all duration-300 group';
        card.innerHTML = `
            <div>
                <div class="flex items-center justify-between mb-4">
                    <span class="text-[10px] font-syne uppercase px-3 py-1 rounded-full bg-midnight border border-white/10 text-gold">${product.specs}</span>
                    <span class="font-syne font-bold text-copper text-lg">S/. ${product.price.toLocaleString('en-US')}</span>
                </div>
                <h3 class="font-playfair font-bold text-2xl text-cream group-hover:text-copper transition-colors">${product.name}</h3>
                <p class="font-dm text-cream/70 text-sm mt-3 leading-relaxed">${product.description}</p>
            </div>
            <div class="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
                <span class="text-xs font-dm text-cream/50">Garantía 5 años</span>
                <button onclick="addToCart(${product.id})" class="px-5 py-2.5 rounded-full bg-midnight border border-white/15 text-cream font-dm text-xs font-medium hover:bg-copper hover:border-copper transition-all">
                    Añadir al Carrito
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// -------------------------------------------------------------
// CARRITO DE COMPRAS Y WHATSAPP
// -------------------------------------------------------------
function toggleCart() {
    const drawer = document.getElementById('cart-drawer');
    const panel = drawer.querySelector('div.absolute.top-0.right-0');
    
    if (drawer.classList.contains('pointer-events-none')) {
        drawer.classList.remove('pointer-events-none', 'opacity-0');
        panel.classList.remove('translate-x-full');
    } else {
        drawer.classList.add('opacity-0', 'pointer-events-none');
        panel.classList.add('translate-x-full');
        setTimeout(() => {
            drawer.classList.add('pointer-events-none');
        }, 300);
    }
}

function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    const existing = cart.find(item => item.id === productId);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    toggleCart(); // Abre el carrito al añadir
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateCartUI() {
    const counter = document.getElementById('cart-counter');
    const itemsContainer = document.getElementById('cart-items');
    const totalElement = document.getElementById('cart-total');

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    if (totalItems > 0) {
        counter.innerText = totalItems;
        counter.classList.remove('scale-0');
    } else {
        counter.classList.add('scale-0');
    }

    itemsContainer.innerHTML = '';

    if (cart.length === 0) {
        itemsContainer.innerHTML = '<p class="text-xs font-dm text-cream/50 text-center py-8">Tu cesta acústica está vacía.</p>';
    } else {
        cart.forEach(item => {
            const div = document.createElement('div');
            div.className = 'flex items-center justify-between p-4 rounded-xl bg-midnight border border-white/10';
            div.innerHTML = `
                <div>
                    <h4 class="font-syne font-bold text-cream text-sm">${item.name}</h4>
                    <p class="text-xs text-copper font-dm mt-1">S/. ${item.price.toLocaleString('en-US')} x ${item.quantity}</p>
                </div>
                <button onclick="removeFromCart(${item.id})" class="text-cream/40 hover:text-copper p-2" aria-label="Eliminar producto">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                </button>
            `;
            itemsContainer.appendChild(div);
        });
    }

    totalElement.innerText = 'S/. ' + totalPrice.toLocaleString('en-US');
}

function checkoutWhatsApp() {
    if (cart.length === 0) {
        alert('Tu cesta está vacía.');
        return;
    }

    let message = '¡Hola Monolith Audio! Deseo confirmar el siguiente pedido:%0A%0A';
    let total = 0;

    cart.forEach(item => {
        message += `- ${item.name} (x${item.quantity}) : S/. ${(item.price * item.quantity).toLocaleString('en-US')}%0A`;
        total += item.price * item.quantity;
    });

    message += `%0A*Total General: S/. ${total.toLocaleString('en-US')}*%0A%0A¿Me indican el método de pago y coordinación para recojo/envío en Lima?`;
    window.open(`https://wa.me/51999888777?text=${message}`, '_blank');
}

// -------------------------------------------------------------
// RESERVA DE SESIÓN DE ESCUCHA PRIVADA
// -------------------------------------------------------------
function bookSession(event) {
    event.preventDefault();
    const name = document.getElementById('book-name').value;
    const phone = document.getElementById('book-phone').value;
    const date = document.getElementById('book-date').value;
    const time = document.getElementById('book-time').value;

    const message = `¡Hola Monolith Audio! Deseo reservar una sesión de escucha privada:%0A%0A* Nombre: ${name}%0A* Teléfono: ${phone}%0A* Fecha: ${date}%0A* Horario: ${time}%0A%0AQuedo a la espera de su confirmación. ¡Gracias!`;
    window.open(`https://wa.me/51999888777?text=${message}`, '_blank');
}

// -------------------------------------------------------------
// MENÚ MÓVIL
// -------------------------------------------------------------
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    if (menu.classList.contains('translate-x-full')) {
        menu.classList.remove('translate-x-full');
    } else {
        menu.classList.add('translate-x-full');
    }
}