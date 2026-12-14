/**
 * AURA NIKKEI - Cerebro JavaScript Full-Stack (Frontend Completo)
 * Maneja la carta interactiva filtrable, el carrito degustación, el simulador omakase y la integración WhatsApp.
 */

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. MENÚ MÓVIL Y NAVBAR STICKY
       ========================================================================== */
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const navbar = document.getElementById('navbar');

    let menuOpen = false;

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            menuOpen = !menuOpen;
            if (menuOpen) {
                mobileMenu.style.opacity = '1';
                mobileMenu.style.pointerEvents = 'auto';
                mobileMenu.style.transform = 'translateY(0)';
            } else {
                mobileMenu.style.opacity = '0';
                mobileMenu.style.pointerEvents = 'none';
                mobileMenu.style.transform = 'translateY(-1rem)';
            }
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuOpen = false;
                mobileMenu.style.opacity = '0';
                mobileMenu.style.pointerEvents = 'none';
                mobileMenu.style.transform = 'translateY(-1rem)';
            });
        });
    }

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.padding = '0.75rem 1.5rem';
            navbar.style.background = 'rgba(11, 15, 25, 0.95)';
        } else {
            navbar.style.padding = '1.25rem 1.5rem';
            navbar.style.background = 'rgba(11, 15, 25, 0.85)';
        }
    });


    /* ==========================================================================
       2. CARTA INTERACTIVA FILTRABLE & CARRITO DE DEGUSTACIÓN
       ========================================================================== */
    const menuItems = [
        {
            id: 1,
            name: "Tiradito Trufa & Ají Amarillo",
            category: "tiraditos",
            price: 68,
            badge: "Gluten-Free",
            desc: "Pesca del día en finos cortes, leche de tigre al ají amarillo, aceite de trufa blanca y cancha chalona crujiente.",
            svgPattern: "tiradito"
        },
        {
            id: 2,
            name: "Nigiri Hotate Brûlée",
            category: "nigiris",
            price: 52,
            badge: "Signature",
            desc: "Callo de hancha sopleteado, mantequilla spicy, toque de lima sutil y sal marina de Maras.",
            svgPattern: "nigiri"
        },
        {
            id: 3,
            name: "Pulpo anticuchero al Josper",
            category: "brasas",
            price: 76,
            badge: "Recomendado",
            desc: "Pulpo braseado a la leña, crema anticuchera refinada, causa al Josper y chimichurri nikkei.",
            svgPattern: "brasas"
        },
        {
            id: 4,
            name: "Chilcano AURA de Pisco Acholado",
            category: "cocteleria",
            price: 42,
            badge: "Autor",
            desc: "Pisco 16chass acholado, cordial de kión infusionado con limoncillo, ginger ale artesanal y bitter angostura.",
            svgPattern: "cocktail"
        },
        {
            id: 5,
            name: "Tiradito Nikkei de Salmón",
            category: "tiraditos",
            price: 64,
            badge: "Vegan-Opt",
            desc: "Salmón fresco en cortes gruesos, emulsión de shoyu, tamarindo, ají limo y hilos de wantán.",
            svgPattern: "tiradito"
        },
        {
            id: 6,
            name: "Nigiri Wagyu & Foie Gras",
            category: "nigiris",
            price: 85,
            badge: "Exclusivo",
            desc: "Láminas de Wagyu grade A5, foie gras sopleteado, reducción de Oporto y cebollino tierno.",
            svgPattern: "nigiri"
        }
    ];

    let degustationCart = [];

    const menuGrid = document.getElementById('menu-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cartCounter = document.getElementById('cart-counter');
    const cartModal = document.getElementById('cart-modal');
    const cartDrawer = document.getElementById('cart-drawer');
    const degustationCartBtn = document.getElementById('degustation-cart-btn');
    const closeCartBtn = document.getElementById('close-cart-btn');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartTotalPrice = document.getElementById('cart-total-price');
    const checkoutWhatsappBtn = document.getElementById('checkout-whatsapp-btn');

    function renderMenu(category = 'todos') {
        if (!menuGrid) return;
        menuGrid.innerHTML = '';
        
        const filtered = category === 'todos' ? menuItems : menuItems.filter(item => item.category === category);

        filtered.forEach(item => {
            const card = document.createElement('div');
            card.className = 'bg-[#161D2E] rounded-2xl border border-white/10 p-6 flex flex-col justify-between shadow-xl transition-all duration-300 hover:scale-[1.02] hover:border-[#E63946]/50 animate-fade-in';
            card.innerHTML = `
                <div>
                    <div class="flex justify-between items-start mb-4">
                        <span class="px-3 py-1 rounded-full bg-[#E63946]/10 text-[#E63946] font-['Syne'] text-[10px] font-bold uppercase tracking-widest">${item.badge}</span>
                        <span class="font-['Playfair_Display'] font-black text-xl text-white">S/. ${item.price}</span>
                    </div>
                    <h3 class="font-['Playfair_Display'] font-bold text-2xl text-white mb-2">${item.name}</h3>
                    <p class="text-sm text-[#D9D9D9] mb-6 leading-relaxed">${item.desc}</p>
                </div>
                <button class="add-to-cart-btn w-full py-3 rounded-full bg-white/5 hover:bg-[#E63946] border border-white/10 hover:border-[#E63946] text-white font-['Syne'] text-xs font-semibold uppercase tracking-widest transition-all" data-id="${item.id}">
                    Añadir a Degustación
                </button>
            `;
            menuGrid.appendChild(card);
        });

        // Eventos a botones de añadir
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.getAttribute('data-id'));
                addToCart(id);
            });
        });
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            filterButtons.forEach(b => {
                b.classList.remove('bg-[#2A9D8F]', 'border-[#2A9D8F]');
                b.classList.add('bg-transparent');
            });
            e.target.classList.remove('bg-transparent');
            e.target.classList.add('bg-[#2A9D8F]', 'border-[#2A9D8F]');
            renderMenu(e.target.getAttribute('data-category'));
        });
    });

    function addToCart(id) {
        const item = menuItems.find(i => i.id === id);
        if (!item) return;
        
        const existing = degustationCart.find(i => i.id === id);
        if (existing) {
            existing.qty += 1;
        } else {
            degustationCart.push({ ...item, qty: 1 });
        }
        updateCartUI();
        openCartDrawer();
    }

    function updateCartUI() {
        const totalItems = degustationCart.reduce((acc, curr) => acc + curr.qty, 0);
        if (cartCounter) {
            cartCounter.textContent = totalItems;
            if (totalItems > 0) {
                cartCounter.style.transform = 'scale(1)';
            } else {
                cartCounter.style.transform = 'scale(0)';
            }
        }

        if (cartItemsContainer) {
            if (degustationCart.length === 0) {
                cartItemsContainer.innerHTML = `<p class="text-sm text-[#D9D9D9] text-center py-8">Tu carrito de degustación está vacío.</p>`;
                cartTotalPrice.textContent = "S/. 0";
                return;
            }

            cartItemsContainer.innerHTML = '';
            let totalSum = 0;

            degustationCart.forEach(item => {
                const subtotal = item.price * item.qty;
                totalSum += subtotal;

                const row = document.createElement('div');
                row.className = 'flex items-center justify-between bg-white/5 p-4 rounded-xl border border-white/5';
                row.innerHTML = `
                    <div>
                        <h4 class="font-['Syne'] font-bold text-sm text-white">${item.name}</h4>
                        <span class="text-xs text-[#D9D9D9]">S/. ${item.price} x ${item.qty}</span>
                    </div>
                    <div class="flex items-center gap-3">
                        <span class="font-bold text-[#E63946]">S/. ${subtotal}</span>
                        <button class="remove-item-btn text-xs text-[#D9D9D9] hover:text-[#E63946] px-2 py-1" data-id="${item.id}">&times;</button>
                    </div>
                `;
                cartItemsContainer.appendChild(row);
            });

            cartTotalPrice.textContent = `S/. ${totalSum}`;

            document.querySelectorAll('.remove-item-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = parseInt(e.target.getAttribute('data-id'));
                    removeFromCart(id);
                });
            });
        }
    }

    function removeFromCart(id) {
        degustationCart = degustationCart.filter(item => item.id !== id);
        updateCartUI();
    }

    function openCartDrawer() {
        if (cartModal && cartDrawer) {
            cartModal.style.opacity = '1';
            cartModal.style.pointerEvents = 'auto';
            cartDrawer.style.transform = 'translateX(0)';
        }
    }

    function closeCartDrawer() {
        if (cartModal && cartDrawer) {
            cartModal.style.opacity = '0';
            cartModal.style.pointerEvents = 'none';
            cartDrawer.style.transform = 'translateX(100%)';
        }
    }

    if (degustationCartBtn) degustationCartBtn.addEventListener('click', openCartDrawer);
    if (closeCartBtn) closeCartBtn.addEventListener('click', closeCartDrawer);
    if (cartModal) {
        cartModal.addEventListener('click', (e) => {
            if (e.target === cartModal) closeCartDrawer();
        });
    }

    if (checkoutWhatsappBtn) {
        checkoutWhatsappBtn.addEventListener('click', () => {
            if (degustationCart.length === 0) {
                alert("Por favor añade platos a tu degustación antes de enviar.");
                return;
            }
            let message = "Hola AURA NIKKEI, deseo ordenar la siguiente degustación:\n\n";
            let total = 0;
            degustationCart.forEach(i => {
                message += `- ${i.name} (x${i.qty}): S/. ${i.price * i.qty}\n`;
                total += i.price * i.qty;
            });
            message += `\n*Total estimado: S/. ${total}*`;
            const phone = "51987654321";
            window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
        });
    }

    // Inicializar render de carta
    renderMenu('todos');


    /* ==========================================================================
       3. SIMULADOR INTERACTIVO OMAKASE
       ========================================================================== */
    const stepBtns = document.querySelectorAll('.step-btn');
    const pairingBtns = document.querySelectorAll('.pairing-btn');
    const minusGuestsBtn = document.getElementById('minus-guests');
    const plusGuestsBtn = document.getElementById('plus-guests');
    const guestsCountEl = document.getElementById('guests-count');
    
    const summaryStepsText = document.getElementById('summary-steps-text');
    const summaryBasePrice = document.getElementById('summary-base-price');
    const summaryPairingText = document.getElementById('summary-pairing-text');
    const summaryPairingPrice = document.getElementById('summary-pairing-price');
    const summaryGuestsText = document.getElementById('summary-guests-text');
    const totalPriceEl = document.getElementById('total-price');
    const reserveOmakaseBtn = document.getElementById('reserve-omakase-btn');

    let omakaseState = {
        steps: 7,
        basePrice: 220,
        pairingName: "Sin Maridaje",
        pairingPrice: 0,
        guests: 2
    };

    function updateOmakaseCalculation() {
        const subtotalPerPerson = omakaseState.basePrice + omakaseState.pairingPrice;
        const grandTotal = subtotalPerPerson * omakaseState.guests;

        if (summaryStepsText) summaryStepsText.textContent = `Omakase ${omakaseState.steps} Pasos`;
        if (summaryBasePrice) summaryBasePrice.textContent = `S/. ${omakaseState.basePrice * omakaseState.guests}`;
        if (summaryPairingText) summaryPairingText.textContent = omakaseState.pairingName;
        if (summaryPairingPrice) summaryPairingPrice.textContent = `S/. ${omakaseState.pairingPrice * omakaseState.guests}`;
        if (summaryGuestsText) summaryGuestsText.textContent = `${omakaseState.guests} ${omakaseState.guests === 1 ? 'persona' : 'personas'}`;
        if (guestsCountEl) guestsCountEl.textContent = omakaseState.guests;
        if (totalPriceEl) totalPriceEl.textContent = `S/. ${grandTotal}`;
    }

    stepBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            stepBtns.forEach(b => b.classList.remove('border-[#E63946]', 'bg-[#E63946]/10'));
            btn.classList.add('border-[#E63946]', 'bg-[#E63946]/10');
            omakaseState.steps = parseInt(btn.getAttribute('data-steps'));
            omakaseState.basePrice = parseInt(btn.getAttribute('data-price'));
            updateOmakaseCalculation();
        });
    });

    pairingBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            pairingBtns.forEach(b => b.classList.remove('border-[#2A9D8F]', 'bg-[#2A9D8F]/10'));
            btn.classList.add('border-[#2A9D8F]', 'bg-[#2A9D8F]/10');
            omakaseState.pairingName = btn.textContent.trim();
            omakaseState.pairingPrice = parseInt(btn.getAttribute('data-pairing-price'));
            updateOmakaseCalculation();
        });
    });

    if (minusGuestsBtn && plusGuestsBtn) {
        minusGuestsBtn.addEventListener('click', () => {
            if (omakaseState.guests > 1) {
                omakaseState.guests -= 1;
                updateOmakaseCalculation();
            }
        });
        plusGuestsBtn.addEventListener('click', () => {
            if (omakaseState.guests < 12) {
                omakaseState.guests += 1;
                updateOmakaseCalculation();
            }
        });
    }

    if (reserveOmakaseBtn) {
        reserveOmakaseBtn.addEventListener('click', () => {
            const total = (omakaseState.basePrice + omakaseState.pairingPrice) * omakaseState.guests;
            const message = `Hola AURA NIKKEI, deseo reservar la Experiencia Omakase:\n- Pasos: ${omakaseState.steps}\n- Maridaje: ${omakaseState.pairingName}\n- Comensales: ${omakaseState.guests}\n- Total Calculado: S/. ${total}`;
            window.open(`https://wa.me/51987654321?text=${encodeURIComponent(message)}`, '_blank');
        });
    }

    updateOmakaseCalculation();


    /* ==========================================================================
       4. MÓDULO DE RESERVA & WHATSAPP
       ========================================================================== */
    const reservationForm = document.getElementById('reservation-form');

    if (reservationForm) {
        // Establecer fecha mínima como hoy
        const todayStr = new Date().toISOString().split('T')[0];
        const dateInput = document.getElementById('res-date');
        if (dateInput) {
            dateInput.min = todayStr;
            dateInput.value = todayStr;
        }

        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('res-name').value;
            const phone = document.getElementById('res-phone').value;
            const date = document.getElementById('res-date').value;
            const shift = document.getElementById('res-shift').value;
            const notes = document.getElementById('res-notes').value;

            const message = `Hola AURA NIKKEI, solicito una reserva de mesa:\n\n*Nombre:* ${name}\n*Teléfono:* ${phone}\n*Fecha:* ${date}\n*Turno:* ${shift}\n*Notas:* ${notes || 'Ninguna'}`;
            const whatsappNumber = "51987654321";

            window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank');
        });
    }

});