let rand = Math.floor(Math.random() * 100) + 1; // Random number between 1 and 100
let count = 5;
let res = document.getElementById("result");
let chance = document.getElementById("Chance");

document.getElementById("guessButton").addEventListener("click", () => {
  let userInput = document.getElementById("userGuess"); // Input element
  let num = parseInt(userInput.value); // Fetch input value on each click

  if (isNaN(num) || num < 1 || num > 100) {
    res.innerHTML = "Enter a valid number between 1 and 100.";
    userInput.value = ""; // Clear input field
    return;
  }

  count--; // Decrement the attempt counter
  chance.innerText = count; // Update the UI for remaining attempts

  if (num === rand) {
    res.textContent = "Congratulations! You guessed the number.";
    disable(); // Disable input and button after a correct guess
  } else if (count > 0) {
    const hint = num > rand ? "higher" : "lower"; // Ternary logic for hint
    res.innerText = `Your guess is ${hint}. Try again!`;
  }

  if (count === 0 && num !== rand) {
    res.textContent = `Game Over! The correct number was ${rand}.`;
    disable();
  }

  userInput.value = ""; // Clear the input field after processing
});

console.log("Num is:", rand);

document.getElementById("replay").addEventListener("click", () => {
  location.reload(); // Reload the page to reset the game
});

function disable() {

    const userInput = document.getElementById("userGuess");
    const guessButton = document.getElementById("guessButton");
  
    // Disable input and button
    userInput.disabled = true;
    guessButton.disabled = true;
  
    // Add the .not-allowed class for the "not-allowed" cursor
    userInput.classList.add("not-allowed");
    guessButton.classList.add("not-allowed");
}
