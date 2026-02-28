let winners = {};

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * 3)];
}

function getHumanChoice() {
  const choices = ["rock", "paper", "scissors"];
  const input = prompt(
    'Select choice: "Rock" | "Paper" | "Scissors" ',
    "rock",
  ).toLowerCase();
  return choices.includes(input) ? input : getHumanChoice();
}

function playRound(humanChoice, computerChoice) {
  console.log("Your Choice: ", humanChoice);
  console.log("Computer's Choice: ", computerChoice);

  winners = getUpdatedWinners(
    winners,
    checkWinner(humanChoice, computerChoice),
  );
}

function getUpdatedWinners(currentWinners, winner) {
  return {
    ...currentWinners,
    [winner]: (currentWinners[winner] ?? 0) + 1,
  };
}

function checkWinner(humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    return "tie";
  } else if (
    (humanChoice === "rock" && computerChoice == "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    return "human";
  } else {
    return "computer";
  }
}

function playGame() {
  Array(5)
    .fill()
    .forEach((_) => playRound(getHumanChoice(), getComputerChoice()));

  console.log(winners);
}

playGame();
