const hero = document.getElementById("hero");
const contentHero = document.getElementById("content-hero");
const navigation = document.getElementById("navigation");
const bentoGrid = document.getElementById("bento-grid");
const interactiveSimulator = document.getElementById("interactive-simulator");
const catalogue = document.getElementById("catalogue");
const drawer = document.getElementById("drawer");
const cartBtn = document.getElementById("cart-btn");
const cartDrawer = document.getElementById("cart-drawer");
const form = document.getElementById("form");

document.addEventListener("DOMContentLoaded", () => {
    hero.addEventListener("load", () => {
        contentHero.classList.add("hidden");
    });

    navigation.addEventListener("load", () => {
        navigation.classList.add("open");
    });

    bentoGrid.addEventListener("load", () => {
        bentoGrid.classList.add("open");
    });

    interactiveSimulator.addEventListener("load", () => {
        interactiveSimulator.classList.add("open");
    });

    catalogue.addEventListener("load", () => {
        catalogue.classList.add("open");
    });

    cartBtn.addEventListener("click", () => {
        cartDrawer.classList.add("open");
    });

    cartDrawer.addEventListener("click", () => {
        cartDrawer.classList.remove("open");
    });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Formulario enviado correctamente");
    });

    document.getElementById("form-name").addEventListener("input", (e) => {
        console.log(e.target.value);
    });

    document.getElementById("form-email").addEventListener("input", (e) => {
        console.log(e.target.value);
    });
});