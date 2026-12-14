// app.js – lógica de filtro, catálogo y calculadora
document.addEventListener('DOMContentLoaded', () => {
  // ---------- DATA ----------
  const products = [
    { id: 1, name: 'Ethiopia Yirgacheffe', origin: 'Ethiopia', roast: 'Light', price: 12, img: 'https://images.unsplash.com/photo-1529651737245-9a4d2b3d5c0b?auto=format&fit=crop&w=400&q=80' },
    { id: 2, name: 'Colombia Supremo', origin: 'Colombia', roast: 'Medium', price: 10, img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=400&q=80' },
    { id: 3, name: 'Guatemala Antigua', origin: 'Guatemala', roast: 'Dark', price: 11, img: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=400&q=80' },
    { id: 4, name: 'Ethiopia Sidamo', origin: 'Ethiopia', roast: 'Medium', price: 13, img: 'https://images.unsplash.com/photo-1546527868-0c6b9f3d2c5d?auto=format&fit=crop&w=400&q=80' },
    { id: 5, name: 'Colombia Excelso', origin: 'Colombia', roast: 'Dark', price: 9, img: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=400&q=80' },
    { id: 6, name: 'Guatemala Huehuetenango', origin: 'Guatemala', roast: 'Light', price: 12, img: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=400&q=80' },
  ];

  // ---------- RENDER ----------
  const grid = document.getElementById('productGrid');
  const renderProducts = (list) => {
    grid.innerHTML = '';
    list.forEach(p => {
      const card = document.createElement('div');
      card.className = 'glass p-3 flex flex-col justify-between h-full';
      card.innerHTML = `
        <img src="${p.img}" alt="${p.name}" class="w-full h-32 object-cover rounded mb-2" />
        <h4 class="font-subtitle text-primary text-sm">${p.name}</h4>
        <p class="text-xs text-[#CCCCCC] mb-1">${p.origin} • ${p.roast}</p>
        <div class="flex items-center justify-between mt-auto">
          <span class="font-mono text-primary">$${p.price}/100g</span>
          <button class="btn-primary text-xs" data-id="${p.id}">Añadir</button>
        </div>
      `;
      grid.appendChild(card);
    });
  };
  renderProducts(products);

  // ---------- FILTER LOGIC ----------
  let activeOrigin = 'all';
  const activeRoasts = new Set();

  const filterButtons = document.querySelectorAll('.filter-btn');
  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      activeOrigin = btn.dataset.origin;
      filterButtons.forEach(b => b.classList.remove('bg-primary/10'));
      btn.classList.add('bg-primary/10');
      applyFilters();
    });
  });

  const roastChips = document.querySelectorAll('#roastFilters .chip');
  roastChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const roast = chip.dataset.roast;
      if (activeRoasts.has(roast)) {
        activeRoasts.delete(roast);
        chip.classList.remove('chip-selected');
      } else {
        activeRoasts.add(roast);
        chip.classList.add('chip-selected');
      }
      applyFilters();
    });
  });

  function applyFilters() {
    const filtered = products.filter(p => {
      const originMatch = activeOrigin === 'all' || p.origin === activeOrigin;
      const roastMatch = activeRoasts.size === 0 || activeRoasts.has(p.roast);
      return originMatch && roastMatch;
    });
    renderProducts(filtered);
  }

  // ---------- SCROLL BUTTON ----------
  document.getElementById('exploreBtn').addEventListener('click', () => {
    document.getElementById('catalogSection').scrollIntoView({ behavior: 'smooth' });
  });

  // ---------- SUBSCRIPTION CALCULATOR ----------
  const priceResult = document.getElementById('priceResult');
  const freqSelect = document.getElementById('freqSelect');
  const gramSelect = document.getElementById('gramSelect');

  const freqMultiplier = {
    weekly: 4,
    biweekly: 2,
    monthly: 1,
  };

  document.getElementById('subscriptionForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const grams = parseInt(gramSelect.value, 10);
    const multiplier = freqMultiplier[freqSelect.value];
    const basePricePerGram = 0.025; // $0.025 per gram (example)
    const total = (grams * basePricePerGram * multiplier).toFixed(2);
    priceResult.textContent = `Precio mensual estimado: $${total} USD`;    
  });

  // ---------- WHATSAPP BUTTON (dynamic summary) ----------
  // En este demo, el botón está estático pero podría rellenarse con los ítems del carrito.
});