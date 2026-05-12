/* Estat del carret */
const STORAGE_KEY = "cart";

/* Carret en memòria (inicialitzat des de localStorage) */
let cart = loadCart();

/* Llista de productes (mock de dades) */
const products = [
    {
        id: 1,
        title: "NEW BALANCE ZAPATILLAS",
        price: 78,
        oldPrice: 120,
        image: "../../resources/product1.jpg",
        discount: "35%"
    },
    {
        id: 2,
        title: "XTI CHANCLAS MUJER ROSA",
        price: 19.99,
        oldPrice: null,
        image: "../../resources/product2.jpg"
    },
    {
        id: 3,
        title: "SKECHER DEPORTIVAS NIÑA",
        price: 41.25,
        oldPrice: 63,
        image: "../../resources/product3.jpg"
    },
    {
        id: 4,
        title: "MUNICH ZAPATILLAS NIÑO",
        price: 53.99,
        oldPrice: 64,
        image: "../../resources/product4.jpg"
    }
];

/* Cache de DOM per evitar repetir selectors */
const productsContainer = document.getElementById("productsContainer");
const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterMessage = document.getElementById("newsletterMessage");

/* Renderitza tots els productes a la UI */
function renderProducts() {
    productsContainer.innerHTML = "";

    products.forEach(product => {
        const card = createProductCard(product);
        productsContainer.appendChild(card);
    });
}

/* Crea una targeta de producte individual */
function createProductCard(product) {
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
        <div class="product-image-wrapper">

            ${product.discount ? `
                <span class="discount-badge">
                    - ${product.discount}
                </span>
            ` : ""}

            <img
                src="${product.image}"
                alt="${product.title}"
                class="product-image"
            >

        </div>

        <div class="product-info">

            <h3 class="product-title">
                ${product.title}
            </h3>

            <div class="product-bottom">

                <div class="product-price">

                    ${product.oldPrice ? `
                        <span class="old-price">
                            ${product.oldPrice}€
                        </span>
                    ` : ""}

                    <span class="new-price">
                        ${product.price}€
                    </span>

                </div>

                <button
                    class="buy-btn"
                    data-id="${product.id}"
                >
                    COMPRAR
                </button>

            </div>

        </div>
    `;

    return card;
}

/* Afegeix un producte al carret */
function addToCart(productId) {
    const product = findProductById(productId);

    if (!product) return;

    cart.push(product);

    saveCart();

    console.log("Producte afegit:", product);
}

/* Cerca un producte per ID */
function findProductById(id) {
    return products.find(p => p.id === Number(id));
}

/* Desa el carret a localStorage */
function saveCart() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

/* Carrega el carret des de localStorage amb fallback segur */
function loadCart() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (e) {
        console.error("Error carregant el carret", e);
        return [];
    }
}

/* Delegació d’esdeveniments per als botons de compra */
productsContainer.addEventListener("click", (event) => {
    const btn = event.target.closest(".buy-btn");

    if (!btn) return;

    addToCart(btn.dataset.id);
});

/* Gestió del formulari de newsletter */
newsletterForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = newsletterEmail.value.trim();

    if (!isValidEmail(email)) {
        showNewsletterMessage("Correu electrònic no vàlid", "red");
        return;
    }

    showNewsletterMessage("T’has subscrit correctament", "#4CA67D");

    newsletterForm.reset();
});

/* Validació bàsica de correu electrònic */
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

/* Mostra missatges del newsletter */
function showNewsletterMessage(message, color) {
    newsletterMessage.textContent = message;
    newsletterMessage.style.color = color;
}

/* Inicialització de l’aplicació */
function init() {
    renderProducts();
}

init();