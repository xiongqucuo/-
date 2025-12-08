document.addEventListener("DOMContentLoaded", function () {
    const banner = document.querySelector(".banner");
    const images = banner.querySelectorAll("img");
    const prevButton = document.querySelector(".prev");
    const nextButton = document.querySelector(".next");
    const dotsContainer = document.querySelector(".dots");

    let currentIndex = 0;
    let isTransitioning = false;
    const firstClone = images[0].cloneNode(true);
    const lastClone = images[images.length - 1].cloneNode(true);
    banner.appendChild(firstClone);
    banner.insertBefore(lastClone, images[0]);

    const totalImages = images.length + 2;
    const bannerWidth = 100;
    banner.style.transform = `translateX(-${bannerWidth}%)`;
    for (let i = 0; i < images.length; i++) {
        const dot = document.createElement("div");
        dot.classList.add("dot");
        if (i === currentIndex) dot.classList.add("active");
        dot.dataset.index = i;
        dotsContainer.appendChild(dot);
    }

    const updateDots = () => {
        dotsContainer.querySelectorAll(".dot").forEach((dot, index) => {
            dot.classList.toggle("active", index === currentIndex);
        });
    };

    const moveToIndex = (index) => {
        if (isTransitioning) return;
        isTransitioning = true;

        banner.style.transition = "transform 0.5s ease-in-out";
        currentIndex = index;
        banner.style.transform = `translateX(-${(currentIndex + 1) * bannerWidth}%)`;
        
        banner.addEventListener(
            "transitionend",
            () => {
                isTransitioning = false;
                if (currentIndex === -1) {
                    banner.style.transition = "none";
                    currentIndex = images.length - 1;
                    banner.style.transform = `translateX(-${(currentIndex + 1) * bannerWidth}%)`;
                } else if (currentIndex === images.length) {
                    banner.style.transition = "none";
                    currentIndex = 0;
                    banner.style.transform = `translateX(-${(currentIndex + 1) * bannerWidth}%)`;
                }
                updateDots();
            },
            { once: true }
        );
    };

    const moveNext = () => moveToIndex(currentIndex + 1);
    const movePrev = () => moveToIndex(currentIndex - 1);

    nextButton.addEventListener("click", moveNext);
    prevButton.addEventListener("click", movePrev);

    dotsContainer.addEventListener("click", (e) => {
        if (e.target.classList.contains("dot")) {
            const index = parseInt(e.target.dataset.index, 10);
            moveToIndex(index);
        }
    });

    let autoPlay = setInterval(moveNext, 3000);

    
    const carousel = document.querySelector(".carousel");
    carousel.addEventListener("mouseover", () => clearInterval(autoPlay));
    carousel.addEventListener("mouseout", () => {
        autoPlay = setInterval(moveNext, 2000);
    });
});
