// ==========================================
// ELITE JERSEY STORE
// SCRIPT.JS
// PART 1
// ==========================================

// ----------------------------
// CART
// ----------------------------

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ----------------------------
// SAVE CART
// ----------------------------

function saveCart(){

    localStorage.setItem("cart", JSON.stringify(cart));

}

// ----------------------------
// UPDATE CART COUNT
// ----------------------------

function updateCartCount(){

    const count = document.getElementById("cartCount");

    if(!count) return;

    let totalItems = 0;

    cart.forEach(item=>{

        totalItems += item.quantity;

    });

    count.textContent = totalItems;

}

// ----------------------------
// ADD TO CART
// ----------------------------

function addToCart(name, price){

    const item = cart.find(product=>product.name===name);

    if(item){

        item.quantity++;

    }

    else{

        cart.push({

            name:name,

            price:price,

            quantity:1

        });

    }

    saveCart();

    updateCartCount();

    loadCart();

    showNotification(name + " added to cart");

}

// ----------------------------
// REMOVE ITEM
// ----------------------------

function removeItem(name){

    cart = cart.filter(item=>item.name!==name);

    saveCart();

    updateCartCount();

    loadCart();

}

// ----------------------------
// CHANGE QUANTITY
// ----------------------------

function changeQuantity(name, amount){

    const item = cart.find(product=>product.name===name);

    if(!item) return;

    item.quantity += amount;

    if(item.quantity<=0){

        removeItem(name);

        return;

    }

    saveCart();

    updateCartCount();

    loadCart();

}

// ----------------------------
// EMPTY CART
// ----------------------------

function emptyCart(){

    cart=[];

    saveCart();

    updateCartCount();

    loadCart();

}

const emptyButton=document.querySelector(".empty-cart");

if(emptyButton){

    emptyButton.addEventListener("click",emptyCart);

}

// ----------------------------
// LOAD CART
// ----------------------------

function loadCart(){

    const cartItems=document.getElementById("cart-items");

    const total=document.getElementById("total");

    const subtotal=document.getElementById("subtotal");

    const grandTotal=document.getElementById("grandTotal");

    if(!cartItems) return;

    cartItems.innerHTML="";

    let cartTotal=0;

    cart.forEach(item=>{

        const itemTotal=item.price*item.quantity;

        cartTotal+=itemTotal;

        cartItems.innerHTML+=`

        <div class="cart-item">

            <div>

                <h4>${item.name}</h4>

                <small>₦${item.price.toLocaleString()}</small>

            </div>

            <div class="qty-controls">

                <button onclick="changeQuantity('${item.name}',-1)">-</button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity('${item.name}',1)">+</button>

            </div>

            <strong>

            ₦${itemTotal.toLocaleString()}

            </strong>

            <button class="remove-btn"

            onclick="removeItem('${item.name}')">

            ×

            </button>

        </div>

        `;

    });

    const delivery = cart.length>0 ? 2500 : 0;

    const finalTotal = cartTotal + delivery;

    if(total){

        total.textContent = cartTotal.toLocaleString();

    }

    if(subtotal){

        subtotal.textContent = "₦"+cartTotal.toLocaleString();

    }

    if(grandTotal){

        grandTotal.textContent = "₦"+finalTotal.toLocaleString();

    }

}
// ==========================================
// SCRIPT.JS
// PART 2
// ==========================================

// ----------------------------
// CART DRAWER
// ----------------------------

const cartDrawer = document.querySelector(".cart-drawer");
const cartIcon = document.querySelector(".cart-icon");
const closeCart = document.querySelector(".close-cart");

if (cartIcon && cartDrawer) {

    cartIcon.addEventListener("click", function (e) {

        e.preventDefault();

        cartDrawer.classList.add("active");

    });

}

if (closeCart && cartDrawer) {

    closeCart.addEventListener("click", function () {

        cartDrawer.classList.remove("active");

    });

}

// ----------------------------
// SEARCH PRODUCTS
// ----------------------------

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const value = this.value.toLowerCase();

        const cards = document.querySelectorAll(".product-card");

        cards.forEach(card => {

            const title = card.querySelector("h3").textContent.toLowerCase();

            if (title.includes(value)) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}

// ----------------------------
// FILTER LEAGUES
// ----------------------------

const leagueFilter = document.getElementById("leagueFilter");

if (leagueFilter) {

    leagueFilter.addEventListener("change", function () {

        const league = this.value;

        const cards = document.querySelectorAll(".product-card");

        cards.forEach(card => {

            if (
                league === "all" ||
                card.dataset.league === league
            ) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}

// ----------------------------
// SORT PRODUCTS
// ----------------------------

const sortProducts = document.getElementById("sortProducts");

if (sortProducts) {

    sortProducts.addEventListener("change", function () {

        const grid = document.querySelector(".product-grid");

        if (!grid) return;

        const cards = [...grid.querySelectorAll(".product-card")];

        if (this.value === "az") {

            cards.sort((a, b) => {

                return a.querySelector("h3").textContent.localeCompare(

                    b.querySelector("h3").textContent

                );

            });

        }

        if (this.value === "low") {

            cards.sort((a, b) => {

                return 15000 - 15000;

            });

        }

        if (this.value === "high") {

            cards.reverse();

        }

        cards.forEach(card => grid.appendChild(card));

    });

}

// ----------------------------
// WISHLIST
// ----------------------------

document.querySelectorAll(".wishlist").forEach(btn => {

    btn.addEventListener("click", function () {

        this.classList.toggle("liked");

        this.textContent = this.classList.contains("liked") ? "❤" : "♡";

    });

});

// ----------------------------
// NOTIFICATION
// ----------------------------

function showNotification(message) {

    let notify = document.createElement("div");

    notify.className = "notification";

    notify.textContent = message;

    document.body.appendChild(notify);

    setTimeout(() => {

        notify.classList.add("show");

    }, 100);

    setTimeout(() => {

        notify.classList.remove("show");

        setTimeout(() => {

            notify.remove();

        }, 300);

    }, 2000);

}

// ----------------------------
// CHECKOUT
// ----------------------------

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty.");

        return;

    }

    window.location.href = "checkout.html";

}

// ----------------------------
// INITIALIZE
// ----------------------------

window.addEventListener("DOMContentLoaded", function () {

    updateCartCount();

    loadCart();

});