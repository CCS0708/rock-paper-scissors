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

function getHumanChoice() {
  let choice = prompt("Enter rock, paper, or scissors:");
  return choice.toLowerCase();
}

let humanScore = 0;
let computerScore = 0;

function playRound() {
  const humanChoice = getHumanChoice();
  const computerChoice = getComputerChoice();


  if (humanChoice === computerChoice) {
    console.log(`It's a tie!`);
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    console.log(
      `You win! ${humanChoice} beats ${computerChoice}.`);
  } else {
    computerScore++;
    console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
  }
  console.log(`Current score - You: ${humanScore}, Computer: ${computerScore}`);
}
function playGame() {
  for (let i = 0; i < 5; i++) {
    playRound();
  }
  if (humanScore > computerScore) {
    console.log(`Congratulations! You won the game with a score of ${humanScore} to ${computerScore}.`);
  } else if (computerScore > humanScore) {
    console.log(`Sorry, you lost the game. The computer won with a score of ${computerScore} to ${humanScore}.`);
  } else {
    console.log(`The game is a tie with both you and the computer scoring ${humanScore}.`);
  }
}