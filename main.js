"use strict";
// GLOBAL VARIABLES - Variables that can be accessed and used by any function, conditional or block
const carousel = document.getElementById("carousel");
const prevBtns = document.querySelectorAll(".btn-prev");
const nextBtns = document.querySelectorAll(".btn-next");
const dots = document.querySelectorAll(".dot");
let currentPosition = 0;

const updateDots = (index) => {
  dots.forEach((dot, i) => {
    if (i === index) {
      dot.classList.remove("bg-gray-300");
      dot.classList.add("bg-black");
    } else {
      dot.classList.remove("bg-black");
      dot.classList.add("bg-gray-300");
    }
  });
};

// MAKING THE CAROUSEL
const clickHandler = function (e) {
  if (e.currentTarget.classList.contains("btn-next")) {
    scroller("next");
  } else {
    scroller("prev");
  }
};

const scroller = (direction) => {
  let childWidth = carousel.children[0].offsetWidth;
  const maxScroll = carousel.children.length;

  if (direction === "next") {
    currentPosition = (currentPosition + 1) % maxScroll;
  } else {
    currentPosition = (currentPosition - 1 + 2) % maxScroll;
  }

  carousel.scrollTo({
    left: currentPosition * childWidth,
    behavior: "smooth",
  });
  updateDots(currentPosition);
};

nextBtns.forEach((nextBtn) => {
  nextBtn.addEventListener("click", clickHandler);
});
prevBtns.forEach((prevbtn) => {
  prevbtn.addEventListener("click", clickHandler);
});

carousel.addEventListener("scrollend", () => {
  currentPosition = Math.round(carousel.scrollLeft / carousel.clientWidth);
  updateDots(currentPosition);
});

let autoplay = setInterval(() => scroller("next"), 3000);

carousel.addEventListener("mouseenter", () => {
  clearInterval(autoplay);
});

carousel.addEventListener("mouseleave", () => {
  autoplay = setInterval(() => scroller("next"), 3000);
});

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    currentPosition = index;
    const width = carousel.children[0].offsetWidth;
    carousel.scrollTo({
      left: currentPosition * width,
      behavior: "smooth",
    });

    updateDots(index);
  });
});
