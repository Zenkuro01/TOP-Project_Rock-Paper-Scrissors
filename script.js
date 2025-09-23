const optionButtons = document.querySelectorAll(".option-btn");

optionButtons.forEach((button) => {
  button.addEventListener("click", (e) => {
    playRound(e.target.id.toUpperCase(), getComputerChoice());
  });
});

const playerScoreElement = document.querySelector("#player-score");
const computerScoreElement = document.querySelector("#computer-score");
let playerScoreValue = 0;
let computerScoreValue = 0;

const computerChoiceElement = document.querySelector("#computer");
console.log(computerChoiceElement.innerText);

/*
 * ROCK > SCISSORS
 * PAPER > ROCK
 * SCISSORS > PAPER
 */

function playRound(playerChoice, computerChoice) {
  let winner = null;

  // Update computer choice icon
  switch (computerChoice) {
    case `ROCK`:
      computerChoiceElement.innerText = "👊";
      break;

    case `PAPER`:
      computerChoiceElement.innerText = "🖐️";
      break;

    case `SCISSORS`:
      computerChoiceElement.innerText = "✌️";
      break;
  }

  // The logic behind the game
  if (playerChoice === `ROCK`) {
    if (computerChoice === `PAPER`) {
      winner = `COMPUTER`;
    } else if (computerChoice === `SCISSORS`) {
      winner = `PLAYER`;
    }
  } else if (playerChoice === `PAPER`) {
    if (computerChoice === `ROCK`) {
      winner = `PLAYER`;
    } else if (computerChoice === `SCISSORS`) {
      winner = `COMPUTER`;
    }
  } else if (playerChoice === `SCISSORS`) {
    if (computerChoice === `ROCK`) {
      winner = `COMPUTER`;
    } else if (computerChoice === `PAPER`) {
      winner = `PLAYER`;
    }
  }

  // Increment the winner's score
  if (winner === `PLAYER`) {
    playerScoreValue++;
    playerScoreElement.innerText = playerScoreValue;
  } else if (winner === `COMPUTER`) {
    computerScoreValue++;
    computerScoreElement.innerText = computerScoreValue;
  }

  // Announce winner
  if (playerScoreValue === 5 || computerScoreValue === 5) {
    const winnerElement = document.querySelector(".winner");
    const gameContainer = document.querySelector(".game-container");

    winnerElement.classList.toggle("hidden");
    winnerElement.innerText = `You won!`;

    gameContainer.classList.toggle("hidden");

    if (playerScoreValue === 5) {
      winnerElement.innerText = `You win!`;
    } else if (computerScoreValue === 5) {
      winnerElement.innerText = `You lose...`;
      winnerElement.classList.toggle("lost");
    }
  }
}

function getComputerChoice() {
  const choice = Math.floor(Math.random() * 3);

  switch (choice) {
    case 0:
      return `ROCK`;
    case 1:
      return `PAPER`;
    case 2:
      return `SCISSORS`;
    default:
      return undefined;
  }
}
