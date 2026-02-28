let winners = {};
const scoresDisplay = document.getElementById("scores");
console.log(scoresDisplay);

function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  return choices[Math.floor(Math.random() * 3)];
}

function playRound(humanChoice) {
  const computerChoice = getComputerChoice();

  console.log("Your Choice: ", humanChoice);
  console.log("Computer's Choice: ", computerChoice);

  winners = getUpdatedWinners(
    winners,
    checkWinner(humanChoice, computerChoice),
  );

  console.log(winners);
  displayResults(winners);
  setTimeout(() => {
    checkGameOver(winners);
  }, 10);
}

function getUpdatedWinners(currentWinners, winner) {
  // console.log("Round result: ", winner);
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

function checkGameOver(data) {
  const totalGames = (data.human ?? 0) + (data.computer ?? 0) + (data.tie ?? 0);

  if (totalGames >= 5) {
    let message = "Game Over! ";
    if (data.human > data.computer) message += "You won the series!";
    else if (data.computer > data.human)
      message += "The Computer won the series!";
    else message += "It's a draw!";

    alert(message);
    winners = {};
    displayResults(winners);
  }
}

function displayResults(data) {
  scoresDisplay.textContent =
    `Human: ${data.human ?? 0} | ` +
    `Computer: ${data.computer ?? 0} | ` +
    `Ties: ${data.tie ?? 0}`;
}
