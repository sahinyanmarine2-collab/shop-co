
const signInBtn = document.getElementById("signInBtn");

signInBtn.addEventListener("click", () => {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u =>
        u.email === email && u.password === password
    );

    if (user) {

        localStorage.setItem("currentUser", JSON.stringify(user));

        window.location.href = "account.html";

    } else {
        alert("Wrong Email or Password ❌");
    }
});