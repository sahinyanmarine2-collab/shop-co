let user = JSON.parse(localStorage.getItem("currentUser"));

if (!user) {
    window.location.href = "sign.html";
}

// ==========================
// SHOW USER DATA
// ==========================
document.getElementById("fullName").innerText =
    user.firstName + " " + user.lastName;

document.getElementById("email").innerText =
    user.email;

document.getElementById("balance").innerText =
    "$" + (user.balance || 0);

document.getElementById("cardName").innerText =
    user.cardName;

document.getElementById("cardDate").innerText =
    user.cardDate;

document.getElementById("cardNumber").innerText =
    user.cardNumber;

// ==========================
// LAST PURCHASE
// ==========================
let lastTotal = Number(localStorage.getItem("lastTotal")) || 0;

if (document.getElementById("lastPurchase")) {
    document.getElementById("lastPurchase").innerText =
        "-$" + lastTotal;
}

// ==========================
// ORDERS
// ==========================
let ordersBox = document.getElementById("ordersBox");

function renderOrders() {

    ordersBox.innerHTML = "";

    (user.orders || []).forEach(order => {

        ordersBox.innerHTML += `
            <div class="order">
                <p>Order ID: ${order.id}</p>
                <p>Total: $${order.total}</p>
                <p>Date: ${order.date}</p>

                <button onclick="deleteOrder(${order.id})">
                    Delete
                </button>
            </div>
        `;
    });
}

renderOrders();

// ==========================
// DELETE ORDER
// ==========================


// ==========================
// LOGOUT
// ==========================
document.getElementById("logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("currentUser");
    window.location.href = "sign.html";
}); function deleteOrder(id) {

    let order = user.orders.find(o => o.id === id);

    if (!order) return;

    // վերադարձնում ենք գումարը
    user.balance = Number(user.balance) + Number(order.total);

    // ջնջում ենք order-ը
    user.orders = user.orders.filter(o => o.id !== id);

    localStorage.setItem("currentUser", JSON.stringify(user));

    // refresh
    user = JSON.parse(localStorage.getItem("currentUser"));

    document.getElementById("balance").innerText =
        "$" + user.balance;

    renderOrders();
}


///photo
const imgInput = document.getElementById("imgInput");
const profileImg = document.getElementById("profileImg");

// load saved image
const savedImg = localStorage.getItem("profileImage");

if (savedImg) {
    profileImg.src = savedImg;
}

// upload image
imgInput.addEventListener("change", function () {

    const file = this.files[0];
    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        const imgData = e.target.result;

        profileImg.src = imgData;

        localStorage.setItem("profileImage", imgData);
    };

    reader.readAsDataURL(file);
});