const searchInput = document.getElementById("searchBrand");

const brands = document.querySelectorAll(".brand");

searchInput.addEventListener("input", function () {

    let value = searchInput.value.toLowerCase();

    brands.forEach(function (brand) {

        let brandName = brand.querySelector("h1")
            .innerText
            .toLowerCase();

        if (brandName.includes(value)) {
            brand.style.display = "flex";
        } else {
            brand.style.display = "none";
        }

    });

});