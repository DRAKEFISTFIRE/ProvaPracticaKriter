/* =========================
   DATOS PRODUCTOS
========================= */

const products = [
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


let cart = JSON.parse(localStorage.getItem("cart")) || [];



const productsContainer = document.getElementById("productsContainer");
const newsletterForm = document.getElementById("newsletterForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterMessage = document.getElementById("newsletterMessage");



function renderProducts(){

    productsContainer.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("article");

        card.classList.add("product-card");

        card.innerHTML = `

            <div class="product-image-wrapper">

                ${
                    product.descompte
                    ? `
                        <span class="discount-badge">
                            - ${product.discount}
                        </span>
                    `
                    : ""
                }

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

                    ${
                        product.oldPrice
                        ? `
                            <span class="old-price">
                                ${product.oldPrice}€
                            </span>
                        `
                        : ""
                    }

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
        `;

        productsContainer.appendChild(card);

    });

}



function addToCart(productId){

    const product = products.find(
        item => item.id === Number(productId)
    );

    if(!product) return;

    cart.push(product);

    saveCart();

    console.log("Producto añadido:", product);

}

function saveCart(){

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}



productsContainer.addEventListener("click", event => {

    if(
        event.target.classList.contains("buy-btn")
    ){

        const id = event.target.dataset.id;

        addToCart(id);

    }

});


newsletterForm.addEventListener("submit", event => {

    event.preventDefault();

    const email = newsletterEmail.value.trim();

    const emailRegex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailRegex.test(email)){

        newsletterMessage.textContent =
            "Correo electrónico no válido";

        newsletterMessage.style.color = "red";

        return;

    }

    newsletterMessage.textContent =
        "Te has suscrito correctamente";

    newsletterMessage.style.color =
        "#4CA67D";

    newsletterForm.reset();

});

/* =========================
   INIT
========================= */

function init(){

    renderProducts();

}

init();