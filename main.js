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
  let childWidth = carousel.children[0].offsetWidth; //scrool width = width of one of carousel child element (carousel would scrool by this width)
  const maxPosition = carousel.children.length - 1; // maximum amount of scrools

  // control the left and right scrool positions of the carousel
  if (e.currentTarget.classList.contains("btn-next")) {
    currentPosition++; // if the events current target (prevBtn/nextBtn) has a class of "btn-next or btn-prev", increase the value of the currentPosition variable by 1, thus making the carousel scroll to the child with index 1.
    currentPosition > maxPosition
      ? (currentPosition = maxPosition)
      : currentPosition; // to ensure the scroll doesnt go beyond the total amound of child elements in the carousel
  } else {
    currentPosition--;
    currentPosition < 0 ? (currentPosition = 0) : currentPosition;
  }

  // implement the scrooling (left or right, depending on the result of the conditiional statement) of carousel child elements whenever the prev or nect buttons are clicked
  carousel.scrollTo({
    left: currentPosition * childWidth,
    behavior: "smooth",
  });
  updateDots(currentPosition); // Ensures the dots black background moves simulteanousely with the carousel, thus when the next btn is clicked
};

nextBtns.forEach((nextBtn) => {
  nextBtn.addEventListener("click", clickHandler);
});
prevBtns.forEach((prevbtn) => {
  prevbtn.addEventListener("click", clickHandler);
});

carousel.addEventListener("scrollend", () => {
  console.log(carousel.scrollLeft);
  currentPosition = Math.round(carousel.scrollLeft / carousel.clientWidth);
  updateDots(currentPosition);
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
