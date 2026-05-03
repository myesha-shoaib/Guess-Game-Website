let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
  let input = document.getElementById("guessInput");
  let userGuess = Number(input.value);
  let message = document.getElementById("message");
  let attemptsText = document.getElementById("attempts");

  if (input.value === "" || userGuess < 1 || userGuess > 100) {
    message.innerHTML = "⚠️ Enter a number from 1 to 100";
    return;
  }

  attempts++;

  if (userGuess === randomNumber) {
    message.innerHTML = `🎉 Great! Correct in ${attempts} attempts`;
  } else if (userGuess > randomNumber) {
    message.innerHTML = "📉 Too High! Try a smaller number";
  } else {
    message.innerHTML = "📈 Too Low! Try a bigger number";
  }

  attemptsText.innerHTML = `Attempts: ${attempts}`;
  input.value = "";
  input.focus();
}

function resetGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;

  document.getElementById("message").innerHTML = "Start guessing...";
  document.getElementById("attempts").innerHTML = "Attempts: 0";
  document.getElementById("guessInput").value = "";
}