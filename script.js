const imageContainer = document.querySelector(".image-container");
const prevButton = document.getElementById("prev");
const nextButton = document.getElementById("next");

let x = 0;
let timer;

prevButton.addEventListener("click", () => {
    x += 45;
    clearTimeout(timer);
    updatePhotos();
})

nextButton.addEventListener("click", () => {
    x -= 45;
    clearTimeout(timer);
    updatePhotos();
})

updatePhotos();
function updatePhotos() {
    imageContainer.style.transform = `perspective(1000px) rotateY(${x}deg)`;
    timer = setTimeout(() => {
        x -= 45;
        updatePhotos();
    }, 3000);
}