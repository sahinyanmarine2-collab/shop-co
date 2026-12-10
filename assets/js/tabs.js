function openTab(event, tabName) {
    const contents = document.getElementsByClassName("tab-content");
    const buttons = document.getElementsByClassName("tab-btn");

    for (let i = 0; i < contents.length; i++) {
        contents[i].classList.remove("active");
    }

    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove("active");
    }

    document.getElementById(tabName).classList.add("active");
    event.currentTarget.classList.add("active");
}

const categories = [
    {
        id: 1,
        name: 'T-shirts'
    },
    {
        id: 2,
        name: 'T-Shorts'
    }
]

const products = [
    {
        id: 1,
        img: '',
        title: 'Gradient Graphic T-shirt 1',
        price: 100,
        rate: 5,
        category_id: 1
    },
    {
        id: 2,
        img: '',
        title: 'Checkered Shirt 2',
        price: 100,
        rate: 5,
        category_id: 2
    },
    {
        id: 3,
        img: '',
        title: 'Checkered Shirt 3',
        price: 100,
        rate: 5,
        category_id: 2
    },
    {
        id: 4,
        img: '',
        title: 'Checkered Shirt 4',
        price: 100,
        rate: 5,
        category_id: 2
    },
    {
        id: 5,
        img: '',
        title: 'Checkered Shirt 5',
        price: 100,
        rate: 5,
        category_id: 2
    },
    {
        id: 6,
        img: '',
        title: 'Checkered Shirt 6',
        price: 100,
        rate: 5,
        category_id: 2
    }
]

const cart = [
    { product_id: 1, count: 1 },
    { product_id: 2, count: 3 }
]

cart.forEach((item) => {
    const product = products.find(product => product.id == item.product_id)
    console.log(product.title, item.count)
})
//set data
localStorage.setItem("products", JSON.stringify(products))

//get data
let storageCategories = localStorage.getItem("categories")
storageCategories = JSON.parse(storageCategories)


function addToCart(product_id) {
    const foundIndex = cart.findIndex(item => item.product_id == product_id);
    if (foundIndex > -1) {
        cart[foundIndex].count += 1;
    } else {
        cart.push({
            product_id: product_id,
            count: 1
        });
    }
}

function removeProduct(id) {
    let products = localStorage.getItem("products");
    products = JSON.parse(products)
    localStorage.setItem("products", JSON.stringify(products.filter(item => item.id != id)))
}


removeProduct(1)