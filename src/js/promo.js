/* Llista de productes en promoció */
const promo = [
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

/* Contenidor on es renderitzen les promocions */
const promoContainer = document.getElementById("promoContainer");

/* Renderitza totes les targetes de promoció */
function renderPromos() {
    promoContainer.innerHTML = "";

    promo.forEach(product => {
        const card = createPromoCard(product);
        promoContainer.appendChild(card);
    });
}

/* Crea una targeta individual de promoció */
function createPromoCard(product) {
    const card = document.createElement("article");
    card.className = "promo-card";

    card.innerHTML = `
        <div class="product-image-wrapper">

            ${product.discount ? `
                <span class="discount-badge">
                    -${product.discount}
                </span>
            ` : ""}

            <img
                src="${product.image}"
                alt="${product.title}"
                class="promo-image"
            >

        </div>

        <div class="promo-info">

            <h3 class="promo-title">
                ${product.title}
            </h3>

            <div class="promo-bottom">

                <div class="promo-price">

                    ${product.oldPrice ? `
                        <span class="old-price">
                            ${product.oldPrice}€
                        </span>
                    ` : ""}

                    <span class="new-price">
                        ${product.price}€
                    </span>

                </div>

                <button class="buy-btn">
                    COMPRAR
                </button>

            </div>

        </div>
    `;

    return card;
}

/* Inicialització del mòdul de promocions */
renderPromos();