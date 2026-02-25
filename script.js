function getComputerChoice() {
  const num = Math.floor(Math.random() * 3);
  return num === 0 ? "rock" : num === 1 ? "paper" : "scissors";
}

function getHumanChoice() {
  return prompt('Select choice: "Rock" | "Paper" | "Scissors" ', "rock");
  // while (choice != "rock" && choice !== "paper" && choice !== "scissors") {
  //   alert('Choice not valid!\nPlease type "Rock", "Paper", or "Scissors"');
  //   choice = prompt('Select choice: "Rock" | "Paper" | "Scissors" ', "rock");
  // }
  // return choice;
}

console.log(getHumanChoice());
