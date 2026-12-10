
const box = document.getElementById("products");
const prevBtn = document.getElementById("prevbtn");
const nextBtn = document.getElementById("nextbtn");
const pagesBox = document.querySelector(".product-pages");

const priceRange = document.getElementById("priceRange");
const priceValue = document.getElementById("priceValue");


let allProducts = [];
let filteredProducts = [];

let currentPage = 1;
const perPage = 9;

let maxPrice = 500;

// CART COUNT
function updateCartCount() {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    let total = 0;

    cart.forEach(item => total += item.quantity);

    const countEl = document.getElementById("cartCount");

    if (countEl) {
        countEl.innerText = total;
    }
}

// CART ICON
const cartIcon = document.getElementById("cartIcon");

if (cartIcon) {

    cartIcon.addEventListener("click", () => {
        window.location.href = "cart.html";
    });

}

// URL PARAMS
const params = new URLSearchParams(window.location.search);
const searchText = params.get("search");

const selectedType = params.get("type");
const isSalePage = params.get("sale") === "true";

// FETCH PRODUCTS
fetch("assets/json/products.json")

    .then(res => res.json())

    .then(data => {

        // products multiply
        allProducts = data;

        filterProducts();

        updateCartCount();
    });

// PRICE RANGE
if (priceRange) {

    priceRange.addEventListener("input", function () {

        maxPrice = Number(this.value);

        priceValue.innerText = `$${maxPrice}`;

        currentPage = 1;

        filterProducts();
    });

}

// FILTER PRODUCTS
function filterProducts() {

    filteredProducts = [...allProducts];
    if (isSalePage) {
        filteredProducts = filteredProducts.filter(
            item => item.discount
        );
    }
    if (searchText) {
        filteredProducts = filteredProducts.filter(item =>
            item.name.toLowerCase().includes(searchText.toLowerCase())
        );
    }

    // CATEGORY FILTER
    if (selectedType) {

        filteredProducts = filteredProducts.filter(item =>
            item.type === selectedType
        );

    }

    // PRICE FILTER
    // PRICE FILTER
    filteredProducts = filteredProducts.filter(item =>
        item.price <= maxPrice
    );


    // SORT

    let sortType = sortSelect.value;
    if (sortType === "popular") {

        sortSelect.addEventListener("change", () => {

            currentPage = 1;

            filterProducts();

        });

    }
    if (sortType === "low") {

        filteredProducts.sort((a, b) =>
            a.price - b.price
        );

    }

    else if (sortType === "high") {

        filteredProducts.sort((a, b) =>
            b.price - a.price
        );

    }

    renderProducts();

    renderPages();
}
// RENDER PRODUCTS
function renderProducts() {

    box.innerHTML = "";
    if (filteredProducts.length === 0) {

        box.innerHTML = `
        <div class="no-products">
            <h2>No Products Found</h2>
            <p>We couldn't find any products matching your filters.</p>
            <span>Try changing the category, color, size, or price range.</span>
        </div>
    `;

        return;
    }

    const start = (currentPage - 1) * perPage;

    const end = start + perPage;

    const pageProducts = filteredProducts.slice(start, end);

    pageProducts.forEach(item => {

        box.innerHTML += `

            <a href="/productdetails.html?id=${item.id}">

                <div class="product-card"
                    data-id="${item.id}"
                    data-name="${item.name}"
                    data-price="${item.price}"
                    data-img="assets/images/${item.img}">

                    <div class="product-img">

                        <img src="assets/images/${item.img}">

                        <button class="cart-btn">🛒</button>

                    </div>

                    <h4>${item.name}</h4>

                    <div class="product-price">

    ${item.oldprice && item.oldprice > item.price
                ? `<span class="old-price">$${item.oldprice}</span>`
                : ""
            }

    <span class="new-price">$${item.price}</span>

    ${item.oldprice && item.oldprice > item.price
                ? `<span class="discount-badge">
            -${Math.round((1 - item.price / item.oldprice) * 100)}%
        </span>`
                : ""
            }

</div>

                </div>

            </a>

        `;
    });

    addCartClick();
}

// PAGINATION
function renderPages() {

    const totalPages = Math.ceil(filteredProducts.length / perPage);

    pagesBox.innerHTML = "";

    for (let i = 1; i <= totalPages; i++) {

        pagesBox.innerHTML += `
            <span class="${i === currentPage ? "active" : ""}" data-page="${i}">
                ${i}
            </span>
        `;
    }

    document.querySelectorAll(".product-pages span")

        .forEach(span => {

            span.addEventListener("click", function () {

                currentPage = Number(this.dataset.page);

                renderProducts();

                renderPages();
            });

        });
}

// NEXT BUTTON
nextBtn.onclick = function () {

    const totalPages = Math.ceil(filteredProducts.length / perPage);

    if (currentPage < totalPages) {

        currentPage++;

        renderProducts();

        renderPages();
    }
};

// PREV BUTTON
prevBtn.onclick = function () {

    if (currentPage > 1) {

        currentPage--;

        renderProducts();

        renderPages();
    }
};

// ADD TO CART
function addCartClick() {

    const buttons =
        document.querySelectorAll(".cart-btn");

    buttons.forEach(btn => {

        btn.addEventListener(
            "click", function (e) {

                e.preventDefault();
                e.stopPropagation();

                const card =
                    this.closest(".product-card");


                const product = {

                    id: card.dataset.id,

                    name: card.dataset.name,

                    price: Number(
                        card.dataset.price
                    ),

                    img: card.dataset.img,

                    quantity: 1
                };


                let cart =
                    JSON.parse(
                        localStorage.getItem(
                            "cart"
                        )
                    ) || [];


                // name-ով ստուգենք
                const existing =
                    cart.find(item =>

                        item.name ===
                        product.name

                    );


                if (existing) {

                    existing.quantity += 1;

                }

                else {

                    cart.push(product);

                }


                localStorage.setItem(
                    "cart",
                    JSON.stringify(cart)
                );

                updateCartCount();

                btn.innerText = "Added ✓";

                setTimeout(() => {
                    btn.innerText = "🛒";
                }, 1000);
            });

    });

}

// CATEGORY FILTER CHECKBOX
const items = document.querySelectorAll(".filter-item");

items.forEach((item) => {

    const checkbox = item.querySelector("input");

    // page load
    if (localStorage.getItem("selectedCategory") === checkbox.value) {

        checkbox.checked = true;
    }

    item.addEventListener("click", function () {

        document.querySelectorAll(".filter-list input")

            .forEach((inp) => {
                inp.checked = false;
            });

        checkbox.checked = true;

        localStorage.setItem("selectedCategory", checkbox.value);

        const link = this.dataset.link;

        setTimeout(() => {

            window.location.href = link;

        }, 200);

    });

});
// COLOR FILTER
const colorBtns = document.querySelectorAll(".color");

colorBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        // active class
        colorBtns.forEach(item => {
            item.classList.remove("active");
        });

        btn.classList.add("active");

        let selectedColor = btn.dataset.color;

        // FILTER
        filteredProducts = allProducts.filter(product =>
            product.color.includes(selectedColor)
        );

        currentPage = 1;

        renderProducts();

        renderPages();

    });

});
// SORT
const sortSelect = document.getElementById("sortSelect");

sortSelect.addEventListener("change", () => {

    let sortType = sortSelect.value;

    if (sortType === "low") {

        filteredProducts.sort((a, b) =>
            a.price - b.price
        );

    }

    else if (sortType === "high") {

        filteredProducts.sort((a, b) =>
            b.price - a.price
        );

    }

    currentPage = 1;

    renderProducts();

    renderPages();

});
//SIZE

const sizeButtons = document.querySelectorAll(".sizes button")

sizeButtons.forEach(button => {

    button.addEventListener("click", function () {
        sizeButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        const selectedSize = button.textContent.trim();

        filteredProducts = allProducts.filter(product => {
            console.log(product.size === selectedSize);
            return product.size === selectedSize
        });


        // currentProducts = filterProducts;
        currentPage = 1;
        renderProducts();
        renderPages();
    });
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


//Filter for Media
const filterBtn = document.getElementById("filterBtn");
const filters = document.getElementById("filters");

filterBtn.addEventListener("click", () => {
    filters.classList.toggle("active");
});
// CLOSE FILTER
const closeFilter = document.getElementById("closeFilter");

if (closeFilter) {
    closeFilter.addEventListener("click", () => {
        filters.classList.remove("active");
    });
}

//APPLY BTN
const applyBtn = document.querySelector(".apply-btn");

applyBtn.addEventListener("click", () => {
    currentPage = 1;
    filterProducts();

    if (window.innerWidth <= 500) {
        filters.classList.remove("active");
    }
});

// =========================
// SEARCH
// =========================

const searchBtn = document.getElementById("searchBtn");
const searchBox = document.getElementById("searchBox");
const searchInput = document.getElementById("searchInput");

if (searchBtn && searchBox) {

    searchBtn.addEventListener("click", () => {

        searchBox.classList.toggle("active");

        if (searchBox.classList.contains("active")) {
            searchInput.focus();
        }

    });

}


// SEARCH ENTER
if (searchInput) {

    searchInput.addEventListener("keydown", (e) => {

        if (e.key === "Enter") {

            const value = searchInput.value.trim();

            if (value !== "") {

                window.location.href =
                    `category.html?search=${encodeURIComponent(value)}`;

            }

        }

    });

}


// =========================
// HAMBURGER MENU
// =========================

const menuBtn = document.querySelector(".mobile-menu");
const mobileMenu = document.getElementById("mobileMenu");

if (menuBtn && mobileMenu) {

    menuBtn.addEventListener("click", () => {

        mobileMenu.classList.toggle("active");

    });

}


// CLOSE MENU WHEN LINK CLICKED

if (mobileMenu) {

    mobileMenu.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {
            mobileMenu.classList.remove("active");
        });

    });

}