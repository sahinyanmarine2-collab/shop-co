const modal = document.getElementById("modal");
const openBtn = document.querySelector(".open-btn");
const closeX = document.querySelector(".close-x");
const closeBtn = document.querySelector(".close-btn");

//Open
openBtn.addEventListener("click", () => {
    modal.classList.add("active");
});

//Close
closeX.addEventListener("click", () => {
    modal.classList.remove("active");
});

//Close button
closeBtn.addEventListener("click", () => {
    modal.classList.remove("active");
});

modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});