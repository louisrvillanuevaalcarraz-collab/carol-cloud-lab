document.addEventListener('DOMContentLoaded', () => {
    // Menú Mobile Drawer
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const closeDrawerBtn = document.getElementById('close-drawer');
    const mobileDrawer = document.getElementById('mobile-drawer');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const toggleMobileMenu = () => {
        mobileDrawer.classList.toggle('translate-x-full');
    };

    mobileMenuBtn?.addEventListener('click', toggleMobileMenu);
    closeDrawerBtn?.addEventListener('click', toggleMobileMenu);
    mobileLinks.forEach(link => link.addEventListener('click', toggleMobileMenu));

    // Filtrado de Carta Interactiva
    const filterBtns = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => {
                b.classList.remove('active', 'bg-[#E63946]', 'text-white');
                b.classList.add('bg-white/5', 'text-white/80', 'border', 'border-white/10');
            });
            btn.classList.add('active', 'bg-[#E63946]', 'text-white');
            btn.classList.remove('bg-white/5', 'text-white/80', 'border', 'border-white/10');

            const filter = btn.getAttribute('data-filter');
            menuItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'flex';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // Sidebar Degustación (Mi Menú)
    const openDegustationBtn = document.getElementById('open-degustation');
    const closeDegustationBtn = document.getElementById('close-degustation');
    const degustationSidebar = document.getElementById('degustation-sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const degustationItemsContainer = document.getElementById('degustation-items');
    const degustationCount = document.getElementById('degustation-count');
    const degustationTotal = document.getElementById('degustation-total');
    const addToDegustationBtns = document.querySelectorAll('.add-to-degustation');
    const sendDegustationWhatsapp = document.getElementById('send-degustation-whatsapp');

    let degustationList = [];

    const toggleDegustationSidebar = () => {
        degustationSidebar.classList.toggle('translate-x-full');
        sidebarOverlay.classList.toggle('hidden');
    };

    openDegustationBtn?.addEventListener('click', toggleDegustationSidebar);
    closeDegustationBtn?.addEventListener('click', toggleDegustationSidebar);
    sidebarOverlay?.addEventListener('click', toggleDegustationSidebar);

    const updateDegustationUI = () => {
        degustationCount.textContent = degustationList.length;
        if (degustationList.length === 0) {
            degustationItemsContainer.innerHTML = `<p class="text-white/50 text-center py-8">Aún no has seleccionado platos para tu experiencia.</p>`;
            degustationTotal.textContent = "S/. 0";
            return;
        }

        let total = 0;
        degustationItemsContainer.innerHTML = '';
        degustationList.forEach((item, index) => {
            total += item.price;
            const itemEl = document.createElement('div');
            itemEl.className = 'flex justify-between items-center bg-white/5 p-4 rounded-xl border border-white/10';
            itemEl.innerHTML = `
                <div>
                    <h4 class="font-['Playfair_Display'] font-bold text-sm">${item.name}</h4>
                    <span class="font-['Syne'] text-[#F9C74F] text-xs">S/. ${item.price}</span>
                </div>
                <button class="remove-item text-white/50 hover:text-[#E63946] p-1" data-index="${index}">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                </button>
            `;
            degustationItemsContainer.appendChild(itemEl);
        });

        degustationTotal.textContent = `S/. ${total}`;

        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(e.currentTarget.getAttribute('data-index'));
                degustationList.splice(idx, 1);
                updateDegustationUI();
            });
        });
    };

    addToDegustationBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const name = e.currentTarget.getAttribute('data-name');
            const price = parseFloat(e.currentTarget.getAttribute('data-price'));
            degustationList.push({ name, price });
            updateDegustationUI();
            
            // Animación feedback en botón
            const originalText = e.currentTarget.innerHTML;
            e.currentTarget.innerHTML = `<span class="text-white font-bold">¡Añadido!</span>`;
            e.currentTarget.classList.add('bg-[#E63946]');
            setTimeout(() => {
                e.currentTarget.innerHTML = originalText;
                e.currentTarget.classList.remove('bg-[#E63946]');
            }, 1000);
        });
    });

    sendDegustationWhatsapp?.addEventListener('click', () => {
        if (degustationList.length === 0) {
            alert('Por favor selecciona al menos un plato para tu menú.');
            return;
        }
        let text = `Hola AURA NIKKEI, deseo solicitar el siguiente Menú Degustación:\n\n`;
        let total = 0;
        degustationList.forEach(item => {
            text += `- ${item.name} (S/. ${item.price})\n`;
            total += item.price;
        });
        text += `\nTotal Estimado: S/. ${total}\nQuedo atento para coordinar la visita.`;
        const encoded = encodeURIComponent(text);
        window.open(`https://wa.me/51999999999?text=${encoded}`, '_blank');
    });

    // Simulador Omakase
    const omakaseGuests = document.getElementById('omakase-guests');
    const omakaseGuestsVal = document.getElementById('omakase-guests-val');
    const previewGuests = document.getElementById('preview-guests');
    
    const omakaseCourses = document.getElementById('omakase-courses');
    const omakaseCoursesVal = document.getElementById('omakase-courses-val');
    const previewCourses = document.getElementById('preview-courses');

    const pairingBtns = document.querySelectorAll('.pairing-btn');
    const previewPairing = document.getElementById('preview-pairing');
    const omakaseTotal = document.getElementById('omakase-total');
    const bookOmakaseBtn = document.getElementById('book-omakase-btn');

    let currentPairing = 'Sake Premium';
    let pairingMultiplier = 0.2;

    pairingBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            pairingBtns.forEach(b => {
                b.classList.remove('active', 'bg-[#E63946]', 'text-white');
                b.classList.add('bg-white/5', 'text-white/80', 'border', 'border-white/10');
            });
            e.currentTarget.classList.add('active', 'bg-[#E63946]', 'text-white');
            e.currentTarget.classList.remove('bg-white/5', 'text-white/80', 'border', 'border-white/10');

            const pairingType = e.currentTarget.getAttribute('data-pairing');
            if (pairingType === 'sake') {
                currentPairing = 'Sake Premium';
                pairingMultiplier = 0.2;
            } else if (pairingType === 'pisco') {
                currentPairing = 'Pisco & Piscos';
                pairingMultiplier = 0.18;
            } else {
                currentPairing = 'Sin Maridaje';
                pairingMultiplier = 0;
            }
            updateOmakaseCalculation();
        });
    });

    const updateOmakaseCalculation = () => {
        const guests = parseInt(omakaseGuests.value);
        const courses = parseInt(omakaseCourses.value);

        omakaseGuestsVal.textContent = `${guests} ${guests === 1 ? 'persona' : 'personas'}`;
        previewGuests.textContent = `${guests} ${guests === 1 ? 'persona' : 'personas'}`;

        omakaseCoursesVal.textContent = `${courses} pasos`;
        previewCourses.textContent = `${courses} pasos`;
        previewPairing.textContent = currentPairing;

        // Fórmula: base S/. 120 + cursos * S/. 30 + maridaje * 0.2 (por persona)
        const basePrice = 120;
        const coursePrice = courses * 30;
        const pairingAdd = (basePrice + coursePrice) * pairingMultiplier;
        const totalPerPerson = basePrice + coursePrice + pairingAdd;
        const finalTotal = Math.round(totalPerPerson * guests);

        omakaseTotal.textContent = `S/. ${finalTotal}`;
    };

    omakaseGuests?.addEventListener('input', updateOmakaseCalculation);
    omakaseCourses?.addEventListener('input', updateOmakaseCalculation);
    updateOmakaseCalculation();

    bookOmakaseBtn?.addEventListener('click', () => {
        const guests = omakaseGuests.value;
        const courses = omakaseCourses.value;
        const total = omakaseTotal.textContent;
        const text = `Hola AURA NIKKEI, deseo reservar la Experiencia Omakase:\n\n- Comensales: ${guests}\n- Cursos: ${courses} pasos\n- Maridaje: ${currentPairing}\n- Inversión Total: ${total}\n\nPor favor confirmar disponibilidad.`;
        const encoded = encodeURIComponent(text);
        window.open(`https://wa.me/51999999999?text=${encoded}`, '_blank');
    });

    // Módulo Reserva de Mesa
    const reservationForm = document.getElementById('reservation-form');
    reservationForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('res-name').value;
        const phone = document.getElementById('res-phone').value;
        const date = document.getElementById('res-date').value;
        const turno = document.querySelector('input[name="turno"]:checked').value;
        const zona = document.querySelector('input[name="zona"]:checked').value;

        const text = `Hola AURA NIKKEI, deseo confirmar una reserva de mesa:\n\n- Nombre: ${name}\n- Teléfono: ${phone}\n- Fecha: ${date}\n- Turno: ${turno}\n- Zona: ${zona}\n\nQuedo atento a la confirmación.`;
        const encoded = encodeURIComponent(text);
        window.open(`https://wa.me/51999999999?text=${encoded}`, '_blank');
    });
});
</script>