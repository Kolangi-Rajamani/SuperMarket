// ===============================
// Super Market JavaScript
// sample.js
// ===============================

// Store cart items
let cart = [];
let cartCount = 0;

// -------------------------------
// Welcome Message
// -------------------------------
// window.addEventListener("load", function () {
//     alert("Welcome to Super Market!");
// });

// -------------------------------
// Shop Now Button
// -------------------------------
const shopBtn = document.querySelector(".hero button");

shopBtn.addEventListener("click", function () {
    document.querySelector(".products").scrollIntoView({
        behavior: "smooth"
    });
});

// -------------------------------
// Add To Cart
// -------------------------------
const addButtons = document.querySelectorAll(".product button");

// Create Cart Counter
const cartDisplay = document.createElement("div");

cartDisplay.innerHTML = "🛒 Cart : 0";

cartDisplay.style.position = "fixed";
cartDisplay.style.top = "20px";
cartDisplay.style.right = "20px";
cartDisplay.style.background = "green";
cartDisplay.style.color = "white";
cartDisplay.style.padding = "10px 20px";
cartDisplay.style.borderRadius = "10px";
cartDisplay.style.fontWeight = "bold";
cartDisplay.style.zIndex = "1000";

document.body.appendChild(cartDisplay);

// Add products
addButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const product =
            button.parentElement.querySelector("h3").textContent;

        cart.push(product);

        cartCount++;

        cartDisplay.innerHTML = `🛒 Cart : ${cartCount}`;

        alert(product + " added to cart!");
    });

});

// -------------------------------
// Category Click
// -------------------------------
const categories = document.querySelectorAll(".category");

categories.forEach(function (category) {

    category.addEventListener("click", function () {

        const categoryName =
            category.querySelector("h3").textContent;

        alert(categoryName + " Category Selected");

    });

});
const cartItems = document.querySelectorAll(".cart-item");

const itemCount =
document.querySelector(".summary-row:nth-child(2) span:last-child");

const subtotal =
document.querySelector(".summary-row:nth-child(3) span:last-child");

const delivery =
document.querySelector(".summary-row:nth-child(4) span:last-child");

const total =
document.querySelector(".total span:last-child");

const checkout =
document.querySelector(".checkout");

// Delivery Charge
const deliveryCharge = 40;



// ==========================
// Update Cart
// ==========================

function updateCart() {

    let totalItems = 0;

    let subTotal = 0;

    document.querySelectorAll(".cart-item").forEach(function(item){

        const quantity =
        item.querySelector("input");

        const priceBox =
        item.querySelector(".price");

        const unitPrice =
        Number(item.dataset.price);

        const qty =
        Number(quantity.value);

        totalItems += qty;

        const itemTotal =
        unitPrice * qty;

        subTotal += itemTotal;

        priceBox.innerHTML = "₹" + itemTotal;

    });

    itemCount.innerHTML = totalItems;

    subtotal.innerHTML = "₹" + subTotal;

    total.innerHTML = "₹" + (subTotal + deliveryCharge);

}

// ==========================
// Quantity Buttons
// ==========================

document.querySelectorAll(".cart-item").forEach(function(item){

    const minus =
    item.querySelector(".quantity button:first-child");

    const plus =
    item.querySelector(".quantity button:last-child");

    const input =
    item.querySelector("input");

    // Plus Button

    plus.addEventListener("click",function(){

        input.value++;

        updateCart();

    });

    // Minus Button

    minus.addEventListener("click",function(){

        if(input.value > 1){

            input.value--;

        }

        updateCart();

    });

    // Manual Input

    input.addEventListener("change",function(){

        if(input.value < 1){

            input.value = 1;

        }

        updateCart();

    });

});

// ==========================
// Remove Product
// ==========================

document.querySelectorAll(".remove").forEach(function(button){

    button.addEventListener("click",function(){

        if(confirm("Remove this product?")){

            button.parentElement.remove();

            updateCart();

        }

    });

});

// ==========================
// Checkout
// ==========================

checkout.addEventListener("click",function(){

    if(document.querySelectorAll(".cart-item").length===0){

        alert("Your Cart is Empty!");

    }

    else{

        alert("Order Placed Successfully!");

    }

});

// ==========================
// Initial Load
// ==========================

updateCart();

const form = document.querySelector("form");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    const email =
        document.querySelector('input[type="email"]').value.trim();

    const password =
        document.querySelector('input[type="password"]').value.trim();

    if (email === "" || password === "") {

        alert("Please fill all fields.");

        return;
    }

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Enter a valid email address.");

        return;
    }

    if (password.length < 6) {

        alert("Password must contain at least 6 characters.");

        return;
    }

    alert("Login Successful!");

    // Redirect after successful login
    // window.location.href = "";

});

// -------------------------------
// Contact Information
// -------------------------------
const contactSection = document.querySelector(".contact");

contactSection.addEventListener("click", function () {

    console.log("Contact Section Opened");

});

// -------------------------------
// Weekend Offer Popup
// -------------------------------
// setTimeout(function () {

//     alert("🎉 Weekend Offer: Flat 30% OFF!");

// });

// -------------------------------
// Footer Current Year
// -------------------------------
const footer = document.querySelector("footer p");

const year = new Date().getFullYear();

footer.innerHTML =
`© ${year} Super Market. All Rights Reserved.`;

// -------------------------------
// Search Function (Optional)
// -------------------------------
function searchProducts() {

    const input =
        document.getElementById("search").value.toLowerCase();

    const products =
        document.querySelectorAll(".product");

    products.forEach(function (product) {

        const name =
            product.querySelector("h3").textContent.toLowerCase();

        if (name.includes(input)) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

}

// -------------------------------
// Navigation Active Effect
// -------------------------------
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {

            item.style.color = "white";

        });

        this.style.color = "yellow";

    });

});

// -------------------------------
// Product Hover Effect
// -------------------------------
const products = document.querySelectorAll(".product");

products.forEach(function (product) {

    product.addEventListener("mouseenter", function () {

        product.style.transform = "scale(1.05)";
        product.style.transition = "0.3s";

    });

    product.addEventListener("mouseleave", function () {

        product.style.transform = "scale(1)";

    });

});

// -------------------------------
// Show Cart Items
// -------------------------------
cartDisplay.addEventListener("click", function () {

    if (cart.length === 0) {

        alert("Cart is Empty");

    } else {

        alert("Cart Items:\n\n" + cart.join("\n"));

    }

});
