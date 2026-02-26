let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
  const num = Math.floor(Math.random() * 3);
  return num === 0 ? "rock" : num === 1 ? "paper" : "scissors";
}

function getHumanChoice() {
  return prompt('Select choice: "Rock" | "Paper" | "Scissors" ', "rock");
}

function playRound(humanChoice, computerChoice) {
  const normalizedHumanChoice = humanChoice.toLowerCase().trim();
  console.log("Your Choice: ", normalizedHumanChoice);
  console.log("Computer's Choice: ", computerChoice);

  if (normalizedHumanChoice === computerChoice) {
    console.log("It's a Tie!");
  } else if (
    (normalizedHumanChoice === "rock" && computerChoice == "scissors") ||
    (normalizedHumanChoice === "paper" && computerChoice === "rock") ||
    (normalizedHumanChoice === "scissors" && computerChoice === "paper")
  ) {
    console.log("You Won!");
    humanScore++;
  } else {
    console.log("You Lost!");
    computerScore++;
  }
}

function playGame() {
  Array(5)
    .fill()
    .forEach((_) => playRound(getHumanChoice(), getComputerChoice()));

  console.log(`Scores:\n\tYou: ${humanScore} \t Computer: ${computerScore}`);
}

playGame();
