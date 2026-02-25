function getComputerChoice() {
  num = Math.floor(Math.random() * 3);
  let choice = num == 0 ? "Rock" : num == 1 ? "Paper" : "Scissors";
  return choice;
}

Array(5)
  .fill()
  .forEach((_) => console.log("Machine Choice = ", getComputerChoice()));
