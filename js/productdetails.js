const params = new URLSearchParams(window.location.search);

const productId = Number(
    params.get("id")
);

let currentProduct = null;
let selectedSize = "";

// FETCH PRODUCTS

fetch("assets/json/products.json")
    .then(res => res.json())
    .then(data => {

        let allProducts = [];

        for (let i = 0; i < 10; i++) {

            data.forEach((item, index) => {

                allProducts.push({

                    ...item,

                    id: i * data.length + index

                });

            });

        }

        const product = allProducts.find(

            item => item.id === productId

        );


        if (!product) {

            document.body.innerHTML =
                "<h1>Product not found</h1>";

            return;

        }

        currentProduct = product;

        renderProduct(product);

    });



// RENDER PRODUCT

function renderProduct(product) {

    document.getElementById(
        "productName"
    ).innerText =
        product.name;


    document.getElementById(
        "productPrice"
    ).innerText =
        `$${product.price}`;


    document.getElementById(
        "productRate"
    ).innerText =
        `${product.rate}/5`;


    document.getElementById(
        "productDesc"
    ).innerText =
        `This ${product.name} offers comfort and style with premium quality.`;


    const mainImg =
        document.getElementById(
            "mainImg"
        );

    mainImg.src =
        `assets/images/${product.img}`;


    // THUMBNAILS

    const thumbnails =
        document.querySelector(
            ".thumbnails"
        );

    thumbnails.innerHTML = `

<img class="thumb active"
src="assets/images/${product.img}">

<img class="thumb"
src="assets/images/${product.img}">

<img class="thumb"
src="assets/images/${product.img}">

`;


    // THUMB CLICK

    const thumbs =
        document.querySelectorAll(
            ".thumb"
        );

    thumbs.forEach(img => {

        img.addEventListener("click", () => {

            // animation reset
            mainImg.classList.remove("animate");

            setTimeout(() => {

                mainImg.src = img.src;

                mainImg.classList.add("animate");

            }, 100);



            thumbs.forEach(item => {

                item.classList.remove("active");

            });

            img.classList.add("active");

        });

    });

    // COLORS

    const colorBox =
        document.getElementById(
            "colors"
        );

    colorBox.innerHTML = "";

    product.color.forEach(
        (clr, index) => {

            colorBox.innerHTML += `

<button
class="color ${index === 0 ? "active" : ""}"

style="
background:${clr};
">

${index === 0 ? "✓" : ""}

</button>

`;

        });



    const colorBtns =
        document.querySelectorAll(
            ".color"
        );

    colorBtns.forEach(btn => {

        btn.onclick = () => {

            colorBtns.forEach(item => {

                item.classList.remove(
                    "active"
                );

                item.innerText = "";

            });

            btn.classList.add(
                "active"
            );

            btn.innerText = "✓";

        };

    });



    // SIZE

    const sizeBox =
        document.getElementById(
            "sizes"
        );

    sizeBox.innerHTML = `

<button>Small</button>

<button>Medium</button>

<button class="active">
${product.size}
</button>

<button>X-Large</button>

`;

}



// TABS

const tabs =
    document.querySelectorAll(
        ".tab-btn"
    );

const panes =
    document.querySelectorAll(
        ".tab-pane"
    );

tabs.forEach(tab => {

    tab.onclick = (e) => {

        e.preventDefault();

        tabs.forEach(btn => {

            btn.classList.remove(
                "active"
            );

        });

        panes.forEach(pane => {

            pane.classList.remove(
                "active"
            );

        });

        tab.classList.add(
            "active"
        );

        panes[
            tab.dataset.tab
        ].classList.add(
            "active"
        );

    };

});




// QUANTITY

let quantity = 1;

const qty =
    document.getElementById(
        "qty"
    );

const plusBtn =
    document.getElementById(
        "plusBtn"
    );

const minusBtn =
    document.getElementById(
        "minusBtn"
    );


plusBtn.onclick = () => {

    quantity++;

    qty.innerText =
        quantity;

};


minusBtn.onclick = () => {

    if (quantity > 1) {

        quantity--;

        qty.innerText =
            quantity;

    }

};




// ADD TO CART

function addToCart() {

    let cart =
        JSON.parse(
            localStorage.getItem(
                "cart"
            )
        ) || [];


    let product = {

        id:
            currentProduct.id,

        name:
            currentProduct.name,

        price:
            Number(
                currentProduct.price
            ),
        img: currentProduct.img,

        quantity:
            quantity,

        size:
            currentProduct.size,

        color:
            currentProduct.color[0]

    };


    let existing =
        cart.find(
            item =>
                item.id === product.id
        );


    if (existing) {

        existing.quantity +=
            quantity;

    }

    else {

        cart.push(
            product
        );

    }


    localStorage.setItem(

        "cart",

        JSON.stringify(
            cart
        )

    );


    window.location.href =
        "cart.html";

}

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