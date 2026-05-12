const promo = [
    {
        id: 1,
        title: "NEW BALANCE ZAPATILLAS",
        price: 78,
        oldPrice: 120,
        image: "static/resources/product1.jpg",
        descompte: true,
        discount: "35%"
    },
    {
        id: 2,
        title: "XTI CHANCLAS MUJER ROSA",
        price: 19.99,
        oldPrice: null,
        image: "static/resources/product2.jpg",
        descompte: false
    },
    {
        id: 3,
        title: "SKECHER DEPORTIVAS NIÑA",
        price: 41.25,
        oldPrice: 63,
        image: "static/resources/product3.jpg",
        descompte: false
    },
    {
        id: 4,
        title: "MUNICH ZAPATILLAS NIÑO",
        price: 53.99,
        oldPrice: 64,
        image: "static/resources/product4.jpg",
        descompte: false
    }
];


const promoContainer = document.getElementById("promoContainer");

function renderPromos() {

    promoContainer.innerHTML = "";

    promo.forEach(product => {

        const card = document.createElement("article");
        card.classList.add("promo-card");

        card.innerHTML = `
            <div class="product-image-wrapper">

                ${product.descompte ? `
                    <span class="discount-badge">
                        -${product.discount}
                    </span>
                ` : ""}

                <img src="${product.image}" class="promo-image">

            </div>

            <div class="promo-info">

                <h3 class="promo-title">
                    ${product.title}
                </h3>

                <div class="promo-bottom">

                    <div class="promo-price">

                        ${product.oldPrice ? `
                            <span class="old-price">${product.oldPrice}€</span>
                        ` : ""}

                        <span class="new-price">${product.price}€</span>

                    </div>

                    <button class="buy-btn">
                        COMPRAR
                    </button>

                </div>

            </div>
        `;

        promoContainer.appendChild(card);
    });
}

renderPromos();