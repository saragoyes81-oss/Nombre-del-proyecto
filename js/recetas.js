document.addEventListener("DOMContentLoaded", () => {

    const images = [
        "images/slide1.jpg",
        "images/slide2.jpg",
        "images/slide3.jpg"
    ];

    let index = 0;
    const sliderImage = document.getElementById("slider-image");

    function showImage() {
        sliderImage.src = images[index];
    }

    document.getElementById("next").addEventListener("click", () => {
        index = (index + 1) % images.length;
        showImage();
    });

    document.getElementById("prev").addEventListener("click", () => {
        index = (index - 1 + images.length) % images.length;
        showImage();
    });

    setInterval(() => {
        index = (index + 1) % images.length;
        showImage();
    }, 4000);

});
