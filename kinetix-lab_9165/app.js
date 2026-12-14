// Estado global
const state = {
  cart: [],
  products: [],
  theme: 'dark',
};

// Utilidades
function formatPrice(p) { return `S/. ${p}`; }
function updatePriceDisplay() {
  const modelPrice = Number(document.querySelector('#selectModel').selectedOptions[0].dataset.price);
  const solePrice = Number(document.querySelector('#selectSole').selectedOptions[0].dataset.price);
  const finishPrice = Number(document.querySelector('#selectFinish').selectedOptions[0].dataset.price);
  const total = modelPrice + solePrice + finishPrice;
  document.getElementById('priceDisplay').textContent = formatPrice(total);
}
function renderCart() {
  const list = document.getElementById('cartItems');
  list.innerHTML = '';
  let total = 0;
  state.cart.forEach((item, idx) => {
    const li = document.createElement('li');
    li.className = 'flex justify-between items-center p-2 bg-white/5 rounded-md';
    li.innerHTML = `<span>${item.name} (${item.size})</span><span>${formatPrice(item.price)}</span><button data-idx="${idx}" class="text-red-400 hover:text-red-200">✕</button>`;
    list.appendChild(li);
    total += item.price;
  });
  document.getElementById('cartTotal').textContent = formatPrice(total);
  const checkout = document.getElementById('checkoutBtn');
  const msg = encodeURIComponent(state.cart.map(i=>`- ${i.name} (${i.size}) ${formatPrice(i.price)}`).join('\n'));
  checkout.href = `https://wa.me/51999999999?text=${msg}`;
}
function openCart() { document.getElementById('cartDrawer').style.transform = 'translateX(0)'; }
function closeCart() { document.getElementById('cartDrawer').style.transform = 'translateX(100%)'; }

// Configurador
function initConfigurator() {
  document.getElementById('selectModel').addEventListener('change', (e) => {
    const img = e.target.selectedOptions[0].dataset.img;
    document.getElementById('previewImg').src = img;
    updatePriceDisplay();
  });
  document.getElementById('selectSole').addEventListener('change', updatePriceDisplay);
  document.getElementById('selectFinish').addEventListener('change', updatePriceDisplay);
  document.getElementById('addToCartBtn').addEventListener('click', () => {
    const modelEl = document.getElementById('selectModel');
    const model = modelEl.value;
    const name = modelEl.selectedOptions[0].textContent.split(' – ')[0];
    const size = document.getElementById('selectSize').value;
    const price = Number(modelEl.selectedOptions[0].dataset.price) +
                  Number(document.getElementById('selectSole').selectedOptions[0].dataset.price) +
                  Number(document.getElementById('selectFinish').selectedOptions[0].dataset.price);
    const item = { id: Date.now(), name, size, price };
    state.cart.push(item);
    // animación fly to cart
    const img = document.getElementById('previewImg');
    const clone = img.cloneNode();
    clone.style.position = 'fixed';
    const rect = img.getBoundingClientRect();
    clone.style.left = rect.left + 'px';
    clone.style.top = rect.top + 'px';
    clone.style.width = rect.width + 'px';
    clone.style.height = rect.height + 'px';
    clone.style.zIndex = 1000;
    clone.style.animation = 'flyToCart 0.8s forwards ease-in-out';
    document.body.appendChild(clone);
    setTimeout(() => clone.remove(), 800);
    renderCart();
    openCart();
  });
}

// Catálogo
function loadProducts() {
  // Datos estáticos de ejemplo
  state.products = [
    { id:1, name:'Cyber Pulse', collection:'Cyber', img:'https://images.unsplash.com/photo-1616628180862-2c9f7c5d6c3e?auto=format&fit=crop&w=400&q=80', price:320 },
    { id:2, name:'Minimal Mist', collection:'Minimal', img:'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80', price:280 },
    { id:3, name:'Street Fury', collection:'Street', img:'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=400&q=80', price:300 },
    { id:4, name:'Cyber Nova', collection:'Cyber', img:'https://images.unsplash.com/photo-1600180758895-9b3a0d7c8e5c?auto=format&fit=crop&w=400&q=80', price:340 },
    { id:5, name:'Minimal Zen', collection:'Minimal', img:'https://images.unsplash.com/photo-1585386959984-a415522b0c9b?auto=format&fit=crop&w=400&q=80', price:260 },
    { id:6, name:'Street Edge', collection:'Street', img:'https://images.unsplash.com/photo-1585386959984-a415522b0c9b?auto=format&fit=crop&w=400&q=80', price:310 },
  ];
  renderProducts('all');
}
function renderProducts(filter) {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = '';
  const items = state.products.filter(p => filter === 'all' || p.collection === filter);
  items.forEach(p => {
    const card = document.createElement('div');
    card.className = 'card bg-white/5 rounded-xl p-2 hover:scale-105 transition-transform cursor-pointer';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.name}" class="rounded-md w-full h-32 object-cover mb-2" />
      <h3 class="font-heading text-primary text-sm">${p.name}</h3>
      <p class="text-sm mb-2">${p.collection}</p>
      <p class="font-bold text-primary">${formatPrice(p.price)}</p>
      <button class="mt-2 w-full px-3 py-1 bg-primary text-black rounded-md hover:bg-primary/80" data-id="${p.id}">Añadir</button>
    `;
    grid.appendChild(card);
    card.querySelector('button').addEventListener('click', () => {
      const item = { id: Date.now(), name: p.name, size: 'N/A', price: p.price };
      state.cart.push(item);
      renderCart();
      openCart();
    });
  });
}
function initFilters() {
  document.querySelectorAll('.chip').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.chip').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const col = btn.dataset.collection;
      renderProducts(col);
    });
  });
}

// Carrito eventos
function initCart() {
  document.getElementById('closeCart').addEventListener('click', closeCart);
  document.getElementById('cartItems').addEventListener('click', e => {
    if (e.target.tagName === 'BUTTON') {
      const idx = e.target.dataset.idx;
      state.cart.splice(idx,1);
      renderCart();
    }
  });
}

// Tema
function initTheme() {
  const toggle = document.getElementById('themeToggle');
  const icon = document.getElementById('themeIcon');
  const apply = () => {
    document.body.dataset.theme = state.theme;
    if (state.theme === 'dark') {
      icon.setAttribute('d','M12 3v1m0 16v1m8.66-11.66l-.71.71M5.05 18.95l-.71.71M21 12h-1M4 12H3m15.66 5.66l-.71-.71M5.05 5.05l-.71-.71');
    } else {
      icon.setAttribute('d','M12 3c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4zm0 14c-4.42 0-8 3.58-8 8h16c0-4.42-3.58-8-8-8z');
    }
  };
  toggle.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    apply();
  });
  apply();
}

// Countdown
function initCountdown() {
  const target = new Date();
  target.setDate(target.getDate() + 5); // 5 días desde ahora
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  function update() {
    const now = new Date();
    const diff = target - now;
    if (diff <= 0) {
      daysEl.textContent = hoursEl.textContent = minutesEl.textContent = secondsEl.textContent = '00';
      clearInterval(interval);
      return;
    }
    const d = Math.floor(diff / (1000*60*60*24));
    const h = Math.floor((diff / (1000*60*60)) % 24);
    const m = Math.floor((diff / (1000*60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    daysEl.textContent = String(d).padStart(2,'0');
    hoursEl.textContent = String(h).padStart(2,'0');
    minutesEl.textContent = String(m).padStart(2,'0');
    secondsEl.textContent = String(s).padStart(2,'0');
  }
  update();
  const interval = setInterval(update, 1000);
}

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
  initConfigurator();
  loadProducts();
  initFilters();
  initCart();
  initTheme();
  initCountdown();
});