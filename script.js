/* ================================
   Part 2: JavaScript Functions
================================ */

// Global variable (for scope demo)
let animationCount = 0;

// Function with parameter & return value
function incrementCount(value) {
  let localVar = value + 1; // local scope variable
  return localVar;
}

// Reusable function to toggle class
function toggleAnimation(element, className) {
  element.classList.toggle(className);
}

// ================================
// Part 3: Combining CSS + JS
// ================================

// Animate box on button click
const box = document.querySelector('.box');
const animateBoxBtn = document.getElementById('animateBoxBtn');

animateBoxBtn.addEventListener('click', () => {
  animationCount = incrementCount(animationCount); // function call
  toggleAnimation(box, 'animate'); // trigger CSS animation
  console.log("Box animation triggered " + animationCount + " times");
});

// Card flip on click
const flipCard = document.getElementById('flipCard');
flipCard.addEventListener('click', () => {
  toggleAnimation(flipCard, 'flipped');
});

// Modal open/close
const modal = document.getElementById('modal');
const openModalBtn = document.getElementById('openModalBtn');
const closeModalBtn = document.getElementById('closeModalBtn');

openModalBtn.addEventListener('click', () => {
  modal.style.display = "flex";
});

closeModalBtn.addEventListener('click', () => {
  modal.style.display = "none";
});
