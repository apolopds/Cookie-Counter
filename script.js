let score = 0; // starting score
const scoreText = document.getElementById("score");
const message = document.getElementById("message");
const cookie = document.getElementById("cookie");
const resetBtn = document.getElementById("resetBtn");

// Function to increase score
function addPoint() {
  score++;

  // Conditional: show message every 10 clicks
  if (score % 10 === 0) {
    message.textContent = "🎉 Great job! You reached " + score + " clicks!";
  } else {
    message.textContent = "Keep clicking the cookie!";
  }

  // Loop: show progress in console (example use)
  for (let i = 1; i <= score; i += 10) {
    console.log("Progress check: " + i);
  }

  // Update the text on the page (DOM Manipulation)
  scoreText.textContent = "Score: " + score;
}

// Reset button function
function resetGame() {
  score = 0;
  scoreText.textContent = "Score: 0";
  message.textContent = "Counter reset. Click za cookie again!";
}

// Event listeners (when you click)
cookie.addEventListener("click", addPoint);
resetBtn.addEventListener("click", resetGame);