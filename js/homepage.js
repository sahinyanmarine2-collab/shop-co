function goToProduct() {
    window.location.href = "productdetails.html";
}

function goCategory() {
    window.location.href = "category.html";
}

// BRANDS
const brandsBtn = document.getElementById("brandsBtn");
const brandsTabs = document.getElementById("brandsTabs");
const brandTabs = document.querySelectorAll(".brand-tab");
const brandContents = document.querySelectorAll(".brand-content");

brandsBtn.addEventListener("click", function () {
    brandsTabs.classList.toggle("show");
});

brandTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {

        brandTabs.forEach(btn => btn.classList.remove("active"));
        brandContents.forEach(content => content.classList.remove("active"));

        tab.classList.add("active");

        const brandId = tab.getAttribute("data-brand");
        document.getElementById(brandId).classList.add("active");
    });
});


// LOGO
const logo = document.getElementById("logoPage");

logo.addEventListener("click", (e) => {
    e.preventDefault();

    const currentPage = window.location.pathname.split("/").pop();

    if (currentPage === "homepage.html") {
        location.reload();
    } else {
        window.location.href = "homepage.html";
    }
});


// WELCOME USER
const data = localStorage.getItem("user");

if (data) {
    const user = JSON.parse(data);

    document.getElementById("welcome").innerText =
        `Welcome ${user.firstName}`;
}


// =======================
// SEARCH SYSTEM
// =======================

const searchInput = document.getElementById("searchInput");

const allSections = document.querySelectorAll(
    ".hero, .brands, .brands-info, .new-arrivals, .top-sales, .dress-style, .customers, .newsletter"
);

function showOnly(selector) {
    allSections.forEach(section => {
        section.style.display = "none";
    });

    const el = document.querySelector(selector);
    if (el) el.style.display = "block";
}

function showAll() {
    allSections.forEach(section => {
        section.style.display = "block";
    });
}

// ENTER PRESS SEARCH
searchInput.addEventListener("keyup", (e) => {

    if (e.key === "Enter") {

        let value = searchInput.value.toLowerCase().trim();

        // UI SECTION SEARCH
        if (value === "top") {
            showOnly(".top-sales");
        }
        else if (value === "new") {
            showOnly(".new-arrivals");
        }
        else if (value === "browse") {
            showOnly(".dress-style");
        }
        else if (value === "our") {
            showOnly(".customers");
        }

        // PRODUCT SEARCH → CATEGORY PAGE
        else if (value !== "") {
            window.location.href =
                `category.html?search=${encodeURIComponent(value)}`;
        }

        // EMPTY → SHOW ALL
        else {
            showAll();
        }
    }
});


// CLEAR SEARCH → SHOW ALL
searchInput.addEventListener("input", () => {
    if (searchInput.value.trim() === "") {
        showAll();
    }
});

//MOBILE PHONE
const mobileMenu = document.getElementById("mobileMenu");
const headerNav = document.getElementById("headerNav");

mobileMenu.addEventListener("click", function () {
    headerNav.classList.toggle("active");
});

//SEARCH 
const searchBtn = document.getElementById("searchBtn");
const searchBox = document.getElementById("searchBox");

searchBtn.addEventListener("click", () => {
    searchBox.classList.toggle("active");
});