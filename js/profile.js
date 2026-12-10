let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (currentUser) {
    window.location.href = "account.html";
}

const balance =
    document.getElementById("balance");

// ete arajin angam e
if (!localStorage.getItem("balance")) {
    localStorage.setItem("balance", "1000");
}

balance.innerText =
    "$" +
    localStorage.getItem(
        "balance"
    );

//Cart 
const cardName = document.getElementById("cardName");
const cardNumber = document.getElementById("cardNumber");
const cardDate = document.getElementById("cardDate");

const userName = document.getElementById("userName");
const showNumber = document.getElementById("showNumber");
const showDate = document.getElementById("showDate");


// Քարտապանի անուն
cardName.addEventListener("input", () => {

    userName.innerText =
        cardName.value || "USER NAME";

});


// Քարտի համար
cardNumber.addEventListener("input", () => {

    let value =
        cardNumber.value;

    showNumber.innerText =
        value || "**** **** **** ****";

});


// Ամիս / Տարի
cardDate.addEventListener("input", () => {

    showDate.innerText =
        cardDate.value || "MM/YY";

});
//create

const createBtn = document.getElementById("createBtn");

createBtn.addEventListener("click", () => {

    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    const cardName = document.getElementById("cardName").value;
    const cardDate = document.getElementById("cardDate").value;
    const cardNumber = document.getElementById("cardNumber").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // duplicate check
    let exists = users.find(u => u.email === email);

    if (exists) {
        alert("Այս email-ով արդեն գրանցված ես ❌");
        return;
    }

    const user = {
        firstName,
        lastName,
        email,
        password,
        cardName,
        cardDate,
        cardNumber,
        balance: 1000
    };

    users.push(user);

    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(user));

    window.location.href = "account.html";
});

