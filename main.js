var swiper = new Swiper(".mySwiper", {
    loop: true,
    navigation: {
        nextEl: "#next",
        prevEl: "#prev",
    },
});



const cartIcon = document.querySelector(".cart-icon");
const cartTab = document.querySelector(".cart-tab");
const closeBtn = document.querySelector(".close-btn");
const cardList = document.querySelector(".card-list");
const cartList = document.querySelector(".cart-list");
const cartTotal = document.querySelector(".cart-total");
const cartvalue = document.querySelector(".cart-value");
const hamburger = document.querySelector(".hamburger");
const itemMenu = document.querySelector(".mobile-menu")
const closeBar = document.querySelector(".fa-bars")

cartIcon.addEventListener("click", () => cartTab.classList.add("cart-tab-active"));
closeBtn.addEventListener("click", () => cartTab.classList.remove("cart-tab-active"));
hamburger.addEventListener("click", () => itemMenu.classList.toggle("mobile-menu-active"))
hamburger.addEventListener("click" , () => closeBar.classList.toggle("fa-xmark"))

let productList = [];
let cartProduct = [];

const updataTotals = () => {
    let totalPrice = 0;
    let totalQuantity = 0;

    
    document.querySelectorAll(".item").forEach(item => {
        const quantity = parseInt(item .querySelector('.quantity-value').textContent)
        const price = parseFloat(item.querySelector(".item-total").textContent.replace('$',''))

        totalPrice += price;
        totalQuantity += quantity
    })

    cartTotal.textContent = `$${totalPrice.toFixed(2)}`;
    cartvalue.textContent = totalQuantity;
}

const showCards = () => {
    productList.forEach(product => {
        const orderCard = document.createElement('div')
        orderCard.classList.add("order-card");

        orderCard.innerHTML = `
        <div class="card-image">
            <img src="${product.image}">
        </div>
        <h4>${product.name}</h4>
        <h4 class="price">${product.Price}</h4>
        <a href="#" class="btn cart-btn">Add to Cart</a>
        `
        cardList.appendChild(orderCard)

        const cartBtn = orderCard.querySelector(".cart-btn");
        cartBtn.addEventListener("click", (e) => {
            e.preventDefault()
            // alert("hi")
            addToCart(product)
        })
    })
};

const addToCart = (product) => {

    const existingProduct = cartProduct.find(item => item.id === product.id);
    if (existingProduct) {
        alert("item already in your cart! ")
        return;
    }
    cartProduct.push(product)
    let quantity = 1;
    let price = parseFloat(product.Price.replace('$', ''));

    const cartItem = document.createElement('div')
    cartItem.classList.add("item")

    cartItem.innerHTML = `
        <div class="item-image">
            <img src="${product.image}">
        </div>
            <div class="detail">
                <h4>${product.name}</h4>
                <h4 class="item-total">${product.Price}</h4>
            </div>
                <div class="flex">
                    <a href="#" class="quantity-btn minus">
                        <i class="fa-solid fa-minus"></i>
                    </a>
                        <h4 class="quantity-value">${quantity}</h4>
                            <a href="#" class="quantity-btn plus">
                                <i class="fa-solid fa-plus"></i>
                            </a>
                </div>
    `
    cartList.appendChild(cartItem);
    updataTotals();

    const plusBtn = cartItem.querySelector('.plus');
    const quantityValue = cartItem.querySelector(".quantity-value");
    const itemTotal = cartItem.querySelector(".item-total");
    const minusBtn = cartItem.querySelector(".minus")

    plusBtn.addEventListener("click", (e) => {
        e.preventDefault();
        quantity++;
        quantityValue.textContent = quantity;
        itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
        updataTotals();
    })
    minusBtn.addEventListener("click", (e) => {
        e.preventDefault();

        if (quantity > 1) {
            quantity--;
            quantityValue.textContent = quantity;
            itemTotal.textContent = `$${(price * quantity).toFixed(2)}`;
            updataTotals();

        }
        else{
            cartItem.classList.add("slide-out")
            setTimeout(() => {
                cartItem.remove();
                cartProduct = cartProduct.filter(item => item.id !== product.id);
                updataTotals();
            }, 300);
        };
    });
};

const initApp = () => {
    fetch("product.json").then
        (response => response.json()).then
        (data => {
            productList = data;
            // console.log(productList);
            showCards()
        })
}
initApp()
