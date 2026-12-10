const searchInput = document.getElementById("searchInput");

if (searchInput) {
    searchInput.addEventListener("keydown", (e) => {

        if (e.key === "Enter") {

            const text = searchInput.value.trim();

            window.location.href =
                `category.html?search=${encodeURIComponent(text)}`;
        }

    });
}