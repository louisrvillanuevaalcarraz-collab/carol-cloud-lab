/**
 * KINETIC LAB - Cerebro Lógico JavaScript
 * Modulador de planificador, carrito lateral, filtros y envío a WhatsApp
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. NAVBAR SCROLL EFFECT & MOBILE MENU ---
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileClose = document.getElementById('mobile-close');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('py-3', 'bg-abyss/95');
            navbar.classList.remove('py-4');
        } else {
            navbar.classList.remove('py-3', 'bg-abyss/95');
            navbar.classList.add('py-4');
        }
    });

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.remove('opacity-0', 'pointer-events-none');
    });

    mobileClose.addEventListener('click', () => {
        mobileMenu.classList.add('opacity-0', 'pointer-events-none');
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('opacity-0', 'pointer-events-none');
        });
    });

    // --- 2. CONTADORES ANIMADOS EN HERO ---
    const counters = document.querySelectorAll('.counter');
    let animated = false;

    const runCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            let count = 0;
            const speed = target / 30;

            const updateCount = () => {
                count += speed;
                if (count < target) {
                    counter.innerText = Math.ceil(count);
                    setTimeout(updateCount, 40);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY;
        if (scrollPos > 100 && !animated) {
            runCounters();
            animated = true;
        }
    });

    // --- 3. PLANIFICADOR INTERACTIVO DE MEMBRESÍA ---
    const objectiveChips = document.querySelectorAll('.objective-chip');
    const frequencySlider = document.getElementById('frequency-slider');
    const frequencyDisplay = document.getElementById('frequency-display');
    const addonCrio = document.getElementById('addon-crio');
    const totalPriceElement = document.getElementById('total-price');
    const btnAddMembership = document.getElementById('btn-add-membership');

    let membershipState = {
        objective: 'Híbrido',
        basePrice: 420,
        frequency: 3,
        crioAddon: false
    };

    objectiveChips.forEach(chip => {
        chip.addEventListener('click', () => {
            objectiveChips.forEach(c => c.classList.remove('active', 'border-solar', 'bg-solar/10'));
            chip.classList.add('active', 'border-solar', 'bg-solar/10');
            membershipState.objective = chip.getAttribute('data-objective');
            membershipState.basePrice = parseInt(chip.getAttribute('data-price'));
            calculateMembershipPrice();
        });
    });

    frequencySlider.addEventListener('input', (e) => {
        membershipState.frequency = parseInt(e.target.value);
        frequencyDisplay.innerText = `${membershipState.frequency} Días / Semana`;
        calculateMembershipPrice();
    });

    addonCrio.addEventListener('change', (e) => {
        membershipState.crioAddon = e.target.checked;
        calculateMembershipPrice();
    });

    function calculateMembershipPrice() {
        // Multiplicador por frecuencia (base 3 días)
        let freqMultiplier = membershipState.frequency / 3;
        let calculated = Math.round(membershipState.basePrice * freqMultiplier);
        
        if (membershipState.crioAddon) {
            calculated += 120;
        }

        totalPriceElement.innerText = calculated;
        membershipState.finalPrice = calculated;
    }

    // Inicializar cálculo
    calculateMembershipPrice();

    // --- 4. CARRITO LATERAL (DRAWER) & GESTIÓN ---
    let cart = [];
    const btnCartToggle = document.getElementById('btn-cart-toggle');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartClose = document.getElementById('cart-close');
    const cartCounter = document.getElementById('cart-counter');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const cartEmptyState = document.getElementById('cart-empty-state');
    const cartWhatsappCheckout = document.getElementById('cart-whatsapp-checkout');

    function openCart() {
        cartDrawer.classList.remove('translate-x-full');
        cartOverlay.classList.remove('opacity-0', 'pointer-events-none');
    }

    function closeCart() {
        cartDrawer.classList.add('translate-x-full');
        cartOverlay.classList.add('opacity-0', 'pointer-events-none');
    }

    btnCartToggle.addEventListener('click', openCart);
    cartClose.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    function addToCart(name, price, type = 'Servicio') {
        cart.push({ id: Date.now(), name, price, type });
        updateCartUI();
        openCart();
    }

    function removeFromCart(id) {
        cart = cart.filter(item => item.id !== id);
        updateCartUI();
    }

    function updateCartUI() {
        cartCounter.innerText = cart.length;
        if (cart.length > 0) {
            cartCounter.classList.remove('scale-0');
        } else {
            cartCounter.classList.add('scale-0');
        }

        if (cart.length === 0) {
            cartEmptyState.style.display = 'block';
            cartItemsContainer.innerHTML = '';
            cartItemsContainer.appendChild(cartEmptyState);
            cartTotalPrice.innerText = '0';
            return;
        }

        cartEmptyState.style.display = 'none';
        cartItemsContainer.innerHTML = '';

        let total = 0;
        cart.forEach(item => {
            total += item.price;
            const itemEl = document.createElement('div');
            itemEl.className = 'p-4 rounded-xl bg-abyss border border-white/10 flex items-center justify-between gap-4';
            itemEl.innerHTML = `
                <div>
                    <span class="text-[10px] font-dm text-solar uppercase tracking-wider block">${item.type}</span>
                    <h4 class="font-syne font-bold text-whisper text-sm">${item.name}</h4>
                    <span class="font-syne font-bold text-solar text-xs">S/. ${item.price}</span>
                </div>
                <button type="button" class="text-fog hover:text-red-400 p-1" onclick="window.removeCartItem(${item.id})" aria-label="Eliminar">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                </button>
            `;
            cartItemsContainer.appendChild(itemEl);
        });

        cartTotalPrice.innerText = total;
    }

    // Exponer función de eliminar globalmente para el botón generado
    window.removeCartItem = (id) => {
        removeFromCart(id);
    };

    // Añadir membresía desde el planificador
    btnAddMembership.addEventListener('click', () => {
        let planName = `Membresía ${membershipState.objective} (${membershipState.frequency} días/sem)`;
        if (membershipState.crioAddon) {
            planName += ' + Crioterapia Ilimitada';
        }
        addToCart(planName, membershipState.finalPrice, 'Membresía');
    });

    // Añadir desde catálogo
    const catalogAddButtons = document.querySelectorAll('.btn-add-item');
    catalogAddButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const name = btn.getAttribute('data-name');
            const price = parseInt(btn.getAttribute('data-price'));
            addToCart(name, price, 'Programa / Sesión');
        });
    });

    // Checkout directo a WhatsApp desde el carrito
    cartWhatsappCheckout.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Tu carrito está vacío.');
            return;
        }

        let message = `¡Hola Kinetic Lab! Me gustaría inscribirme a los siguientes servicios:%0A`;
        let total = 0;
        cart.forEach((item, index) => {
            message += `${index + 1}. *${item.name}* - S/. ${item.price}%0A`;
            total += item.price;
        });
        message += `%0A*Total a Pagar: S/. ${total}*%0AQuedo a la espera de las indicaciones de pago. ¡Gracias!`;

        const whatsappUrl = `https://wa.me/51999888777?text=${message}`;
        window.open(whatsappUrl, '_blank');
    });

    // --- 5. FILTROS DE CATÁLOGO ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const catalogCards = document.querySelectorAll('.catalog-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => {
                b.classList.remove('bg-solar', 'text-abyss');
                b.classList.add('bg-gloom/80', 'border', 'border-white/15', 'text-whisper');
            });
            btn.classList.add('bg-solar', 'text-abyss');
            btn.classList.remove('bg-gloom/80', 'border', 'border-white/15', 'text-whisper');

            const filter = btn.getAttribute('data-filter');

            catalogCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // --- 6. FORMULARIO DE EVALUACIÓN FÍSICA Y ENVÍO DINÁMICO A WHATSAPP ---
    const evalForm = document.getElementById('eval-form');
    evalForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('eval-name').value.trim();
        const phone = document.getElementById('eval-phone').value.trim();
        const date = document.getElementById('eval-date').value;
        const time = document.getElementById('eval-time').value;
        const notes = document.getElementById('eval-notes').value.trim();

        const message = `¡Hola Kinetic Lab! Deseo agendar mi *Evaluación Física Gratuita*:%0A%0A` +
                        `- *Nombre:* ${name}%0A` +
                        `- *Teléfono:* ${phone}%0A` +
                        `- *Fecha:* ${date}%0A` +
                        `- *Horario:* ${time}%0A` +
                        `- *Objetivo/Lesión:* ${notes || 'Ninguna especificada'}`;

        const whatsappUrl = `https://wa.me/51999888777?text=${message}`;
        window.open(whatsappUrl, '_blank');
    });

});
</script>