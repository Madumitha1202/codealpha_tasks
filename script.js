const images = document.querySelectorAll(".gallery img");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.querySelector(".close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

let currentIndex = 0;

// Open image
images.forEach((image, index) => {
    image.addEventListener("click", () => {
        currentIndex = index;
        showImage();
        lightbox.style.display = "flex";
    });
});

// Display selected image
function showImage() {
    lightboxImg.src = images[currentIndex].src;
}

// Next image
nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    showImage();
});

// Previous image
prevBtn.addEventListener("click", () => {
    currentIndex =
        (currentIndex - 1 + images.length) % images.length;
    showImage();
});

// Close lightbox
closeBtn.addEventListener("click", () => {

    lightbox.style.display = "none";
});

// Keyboard Controls

document.addEventListener("keydown", (event) => {

    if (lightbox.style.display === "flex") {

        if (event.key === "ArrowRight") {
            currentIndex = (currentIndex + 1) % images.length;
            showImage();
        }

        if (event.key === "ArrowLeft") {
            currentIndex =
                (currentIndex - 1 + images.length) % images.length;
            showImage();
        }

        if (event.key === "Escape") {
            lightbox.style.display = "none";
        }

    }

});
function filterImages(category) {
    images.forEach((image) => {
        if (category === "all" ||
            image.classList.contains(category)) {
            image.style.display = "block";
        } else {
            image.style.display = "none";
        }
    });
}