document.addEventListener("DOMContentLoaded", () => {
    const configurator = document.getElementById("configurator");
    const catalogue = document.getElementById("catalogue");
    const cartDrawer = document.getElementById("cart-drawer");
    const reservationDrawer = document.getElementById("reservation-drawer");
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");

    const addCartItem = (product, price) => {
        const item = document.createElement("li");
        item.textContent = `${product} - S/. ${price}`;
        cartItems.appendChild(item);
        updateCartTotal();
    };

    const updateCartTotal = () => {
        const items = cartItems.querySelectorAll("li");
        let total = 0;
        items.forEach(item => {
            const price = item.textContent.split(" - S/. ")[1];
            total += parseFloat(price);
        });
        cartTotal.textContent = `Total: S/. ${total}`;
    };

    const clearCart = () => {
        cartItems.innerHTML = "";
        updateCartTotal();
    };

    const updatePrice = () => {
        const model = document.getElementById("config-model").value;
        const battery = document.getElementById("sim-range").value;
        const frame = document.getElementById("config-frame").value;
        const accessories = document.getElementById("config-accessories").value;
        const basePrice = {
            Urban Lite: 30000,
            Terra Gravel: 35000,
            Carbon Pro: 40000
        };
        let totalPrice = basePrice[model] + (battery / 100 * 10000);
        if (frame === "Titanio" || frame === "Carbono") {
            totalPrice += 5000;
        }
        if (accessories === "Sensor de Presión" || accessories === "Sensor de Temperatura" || accessories === "Cámara de Vuelo") {
            totalPrice += 2000;
        }
        document.getElementById("sim-total").textContent = `S/. ${totalPrice}`;
    };

    const openConfigurator = () => {
        configurator.style.display = "block";
    };

    const closeConfigurator = () => {
        configurator.style.display = "none";
    };

    const openCatalogue = () => {
        catalogue.style.display = "block";
    };

    const closeCatalogue = () => {
        catalogue.style.display = "none";
    };

    const openCart = () => {
        cartDrawer.style.display = "block";
    };

    const clearCart = () => {
        cartDrawer.style.display = "none";
    };

    const submitReservation = () => {
        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;
        const whatsapp = document.getElementById("whatsapp").checked;

        const reservationMessage = `Hola ${name}, reservaste una prueba de bicicleta el ${date} a las ${time}.`;

        if (whatsapp) {
            window.location.href = `https://api.whatsapp.com/send?phone=51987654321&text=${encodeURIComponent(reservationMessage)}`;
        } else {
            alert(reservationMessage);
        }

        closeReservationDrawer();
    };

    const openReservationDrawer = () => {
        reservationDrawer.style.display = "block";
    };

    const closeReservationDrawer = () => {
        reservationDrawer.style.display = "none";
    };
});