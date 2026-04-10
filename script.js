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

let humanScore = 0;
let computerScore = 0;

function playRound(choice) {
  const humanChoice = getHumanChoice(choice);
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
  
  if (humanScore > computerScore) {
    console.log(`Congratulations! You won the game with a score of ${humanScore} to ${computerScore}.`);
  } else if (computerScore > humanScore) {
    console.log(`Sorry, you lost the game. The computer won with a score of ${computerScore} to ${humanScore}.`);
  } else {
    console.log(`The game is a tie with both you and the computer scoring ${humanScore}.`);
  }
}

const buttons = document.querySelectorAll('button');
buttons.forEach((button) => {
  button.addEventListener('click', () => {
    playRound(button.id);
  })
})