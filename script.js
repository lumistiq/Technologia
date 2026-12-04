const button = document.getElementById("clickMe");
const message = document.getElementById("message");
let clicks = 0;

button.addEventListener("click", function () {
  clicks++;
  message.textContent = "Thanks for visiting my website! You clicked " + clicks + (clicks === 1 ? " time." : " times.");
});
