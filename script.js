let secretNumber = Math.floor(Math.random() * 11);
let attemptsLeft = 3;

const input = document.getElementById("guessInput");
const button = document.getElementById("checkBtn");
const message = document.getElementById("message");
const attemptsText = document.getElementById("attempts");

button.addEventListener("click", checkGuess);

function checkGuess() {
  const guess = Number(input.value);

  if (guess === "" || guess < 0 || guess > 10) {
    message.textContent = "❗ Enter a number between 0 and 10";
    return;
  }

  attemptsLeft--;
  attemptsText.textContent = attemptsLeft;

  if (guess === secretNumber) {
    message.textContent = "🎉 Correct! You Win!";
    message.className = "win";
    resetGame();
  } 
  else if (attemptsLeft === 0) {
    message.textContent = "❌ You lost! Number was ${secretNumber}";
    message.className = "lose";
    resetGame();
  } 
  else if (guess < secretNumber) {
    message.textContent = "⬆ Too Low!";
  } 
  else {
    message.textContent = "⬇ Too High!";
  }

  input.value = "";
}

function resetGame() {
  setTimeout(() => {
    secretNumber = Math.floor(Math.random() * 11);
    attemptsLeft = 3;
    attemptsText.textContent = attemptsLeft;
    message.textContent = "";
    message.className = "";
  }, 2000);
}