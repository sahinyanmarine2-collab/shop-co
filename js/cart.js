const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function renderCart() {

    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach(function (item) {


        total += Number(item.price || 0) * item.quantity;

        cartItems.innerHTML += `

        <div class="cart-item">

            <img class="cart-img"
     src="${item.img || item.image}"
     alt="${item.name}">

            <div class="cart-info">

                <h3>${item.name}</h3>

                <p>Size: ${item.size || "Large"}</p>

                <p>Color: ${item.color || "Default"}</p>

                <h4>$${item.price}</h4>

            </div>

            <img class="delete-btn"
            src="assets/images/delete.png"
            data-id="${item.id}"
            alt="delete">

            <div class="qty-box">

                <img class="minus-btn"
                src="assets/images/minus.png"
                data-id="${item.id}">

                <span>${item.quantity}</span>

                <img class="plus-btn"
                src="assets/images/plus.png"
                data-id="${item.id}">

            </div>

        </div>

        `;

    });

    cartTotal.innerText = total;

    document.getElementById("subtotal").innerText = total;

    // PLUS
    document.querySelectorAll(".plus-btn")
        .forEach(function (btn) {

            btn.onclick = function () {

                const id = this.dataset.id;

                cart.forEach(function (item) {

                    if (String(item.id) === String(id)) {

                        item.quantity++;

                    }

                });

                localStorage.setItem(
                    "cart",
                    JSON.stringify(cart)
                );

                renderCart();

            };

        });

    // MINUS
    document.querySelectorAll(".minus-btn")
        .forEach(function (btn) {

            btn.onclick = function () {

                const id = this.dataset.id;

                cart.forEach(function (item) {

                    if (String(item.id) === String(id)) {

                        item.quantity--;

                    }

                });

                cart = cart.filter(function (item) {

                    return item.quantity > 0;

                });

                localStorage.setItem(
                    "cart",
                    JSON.stringify(cart)
                );

                renderCart();

            };

        });

    // DELETE
    document.querySelectorAll(".delete-btn")
        .forEach(function (btn) {

            btn.onclick = function () {

                const id = this.dataset.id;

                cart = cart.filter(function (item) {

                    return String(item.id) !== String(id);

                });

                localStorage.setItem(
                    "cart",
                    JSON.stringify(cart)
                );

                renderCart();

            };

        });

}

renderCart();


// PROMOCODE

const promoInput =
    document.getElementById("promoCode");

const applyBtn =
    document.getElementById("applyBtn");

applyBtn.addEventListener("click", () => {

    let total =
        Number(cartTotal.innerText);

    if (
        promoInput.value.trim()
        === "Sale20"
    ) {

        let discount =
            total * 0.20;

        document.getElementById(
            "discount"
        ).innerText =
            discount.toFixed(0);

        total -= discount;

        cartTotal.innerText =
            total.toFixed(0);

    }

});


// CHECKOUT

checkoutBtn.addEventListener("click", () => {

    let user = JSON.parse(localStorage.getItem("currentUser"));
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (!user) {
        window.location.href = "sign.html";
        return;
    }

    let total = 0;

    cart.forEach(item => {
        total += Number(item.price) * item.quantity;
    });

    if (user.balance < total) {
        alert("Քարտի գումարը բավարար չէ");
        return;
    }

    // հանում ենք գումարը
    user.balance -= total;

    // ստեղծում ենք order
    let order = {
        id: Date.now(),
        items: cart,
        total: total,
        date: new Date().toLocaleString()
    };

    // եթե չկա orders array → սարքում ենք
    if (!user.orders) {
        user.orders = [];
    }

    // ավելացնում ենք order
    user.orders.push(order);

    // save user
    localStorage.setItem("currentUser", JSON.stringify(user));

    // clear cart
    localStorage.setItem("cart", JSON.stringify([]));

    // գնալ account
    window.location.href = "account.html";
});
//logo
const logo = document.getElementById("logoPage");

logo.addEventListener("click", () => {

    const currentPage =
        window.location.pathname.split("/").pop();

    if (currentPage === "homepage.html") {

        location.reload();

    }

    else {

        window.location.href = "homepage.html";

    }

});

// ==========================
// MOBILE MENU
// ==========================

const headerContainer = document.querySelector(".header-container");
const headerNav = document.querySelector(".header-nav");

headerContainer.addEventListener("click", function (e) {

    if (window.innerWidth <= 768) {

        // hamburger
        if (
            e.target === headerContainer ||
            e.target.closest(".mobile-hamburger")
        ) {

            headerNav.classList.toggle("active");

        }

    }

});

// ==========================
// MOBILE SEARCH
// ==========================

const searchBox =
    document.querySelector(".search-box");

const searchIcon =
    searchBox.querySelector("img");

searchIcon.addEventListener("click", function () {

    if (window.innerWidth <= 768) {

        searchBox.classList.toggle("active");

    }

});