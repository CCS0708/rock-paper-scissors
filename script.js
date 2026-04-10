function getComputerChoice() {
  const random = Math.random();
  if (random < 0.33) {
    return "rock";
  } else if (random < 0.66) {
    return "paper";
  } else {
    return "scissors";
  }
}

function getHumanChoice(choice) {
  // let choice = prompt("Enter rock, paper, or scissors:");

  return choice.toLowerCase();
}



function playRound(choice) {
  const humanChoice = getHumanChoice(choice);
  const computerChoice = getComputerChoice();

  const resultDisplay = document.querySelector('.result-display');
  const scoreDiv = document.querySelector('.score');

  if (humanChoice === computerChoice) {
    resultDisplay.textContent = (`It's a tie!`);
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    resultDisplay.textContent = (
      `You win! ${humanChoice} beats ${computerChoice}.`);
  } else {
    computerScore++;
    resultDisplay.textContent = (`You lose! ${computerChoice} beats ${humanChoice}.`);
  }
  scoreDiv.textContent = (`Current score - You: ${humanScore}, Computer: ${computerScore}`);

  checkWinner();
}
function checkWinner() {
  if (!(humanScore >= 5 || computerScore >= 5)) {
    return;
  }

  const winnerDiv = document.querySelector('.winner');
  
  if (humanScore > computerScore) {
    winnerDiv.textContent = (`Congratulations! You won the game with a score of ${humanScore} to ${computerScore}.`);
  } else if (computerScore > humanScore) {
    winnerDiv.textContent = (`Sorry, you lost the game. The computer won with a score of ${computerScore} to ${humanScore}.`);
  } else {
    winnerDiv.textContent = (`The game is a tie with both you and the computer scoring ${humanScore}.`);
  }
}
let humanScore = 0;
let computerScore = 0;

const buttons = document.querySelectorAll('button');
buttons.forEach((button) => {
  button.addEventListener('click', () => {
    playRound(button.id);
  })
})