// ==================================================
// Bear Ninja Hunter - Revisited (CA9)
// Phase 1: Variables + Cached DOM Elements
// Author: Kelly Daniel
// ==================================================

// ----- Constants -----
const validChoices = ["bear", "ninja", "hunter"];

// ----- Game State Variables -----
let playerWins = 0;
let computerWins = 0;
let playerSelection = "";
let computerSelection = "";
let resultMessage = "";

// ----- Cached DOM Elements -----
const bearBtn = document.getElementById("bearBtn");
const ninjaBtn = document.getElementById("ninjaBtn");
const hunterBtn = document.getElementById("hunterBtn");
const playAgainBtn = document.getElementById("playAgainBtn");

const resultsBox = document.getElementById("results-box");
const playerChoiceText = document.getElementById("player-choice");
const computerChoiceText = document.getElementById("computer-choice");
const roundResultText = document.getElementById("round-result");

const scoreboard = document.getElementById("scoreboard");
const playerWinsText = document.getElementById("playerWins");
const computerWinsText = document.getElementById("computerWins");

const playAgainSection = document.getElementById("play-again");

/// ===== Add Event Listeners for Buttons =====
bearBtn.addEventListener("click", function () {
  playRound("bear");
});

ninjaBtn.addEventListener("click", function () {
  playRound("ninja");
});

hunterBtn.addEventListener("click", function () {
  playRound("hunter");
});
playAgainBtn.addEventListener("click", function () {
  resetBoard();
});
// ==================================================
// Function: playRound()
// Runs one single game round when player clicks a button
// ==================================================
function playRound(playerChoice) {
  // Store player selection
  playerSelection = playerChoice;

  // Randomize computer selection
  const computerIndex = Math.floor(Math.random() * validChoices.length);
  computerSelection = validChoices[computerIndex];

  // Determine winner using switch (same logic as CA7)
  switch (playerSelection) {
    case "bear":
      if (computerSelection === "bear") {
        resultMessage = "It's a tie!";
      } else if (computerSelection === "ninja") {
        resultMessage = "You win!";
        playerWins++;
      } else {
        resultMessage = "You lose!";
        computerWins++;
      }
      break;

    case "ninja":
      if (computerSelection === "ninja") {
        resultMessage = "It's a tie!";
      } else if (computerSelection === "hunter") {
        resultMessage = "You win!";
        playerWins++;
      } else {
        resultMessage = "You lose!";
        computerWins++;
      }
      break;

    case "hunter":
      if (computerSelection === "hunter") {
        resultMessage = "It's a tie!";
      } else if (computerSelection === "bear") {
        resultMessage = "You win!";
        playerWins++;
      } else {
        resultMessage = "You lose!";
        computerWins++;
      }
      break;
  }

  // Noiced capitalize is needed for display only per prof images
  const displayPlayer =
    playerSelection.charAt(0).toUpperCase() + playerSelection.slice(1);
  const displayComputer =
    computerSelection.charAt(0).toUpperCase() + computerSelection.slice(1);

  // Update results text in results box
  playerChoiceText.textContent = "You chose " + displayPlayer;
  computerChoiceText.textContent = "Computer chose " + displayComputer;
  roundResultText.textContent = resultMessage;

  //  Update the win counters
  playerWinsText.textContent = playerWins;
  computerWinsText.textContent = computerWins;

  //  Show the results and scoreboard
  resultsBox.hidden = false;
  scoreboard.hidden = false;

  //  Then show the Play Again section
  playAgainSection.hidden = false;

  // Hide choice buttons, Play again only option
  bearBtn.disabled = true;
  ninjaBtn.disabled = true;
  hunterBtn.disabled = true;
}
// ==================================================
// Function: resetBoard()
// Resets ONLY the screen so player can pick again.
// Win totals DO NOT reset here.
// ==================================================
function resetBoard() {
  // Hide the results and scoreboard sections
  resultsBox.hidden = true;
  scoreboard.hidden = true;

  // Hide the Play Again button
  playAgainSection.hidden = true;

  // Re-enable the choice buttons
  bearBtn.disabled = false;
  ninjaBtn.disabled = false;
  hunterBtn.disabled = false;
}
