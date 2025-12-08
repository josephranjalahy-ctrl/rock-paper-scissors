function getComputerChoice() {
  let result = Math.floor((Math.random()) * 3);

  if (result == 0) return "rock";
  if (result == 1) return "paper";
  else return "scissors";
}

function getHumanChoice() {
  let answer = prompt("Enter a value").toLowerCase();

  if (answer == "rock") return "rock";
  if (answer == "paper") return "paper";
  if (answer == "scissors") return "scissors";
  else return "Not a valid answer";
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice) {
  let computerChoice = getComputerChoice();

  if (humanChoice == computerChoice) return "Tie game!";

  if (humanChoice == "rock" && computerChoice == "paper") {
    computerScore++;
    return "You lose! Paper beats rock";
  }
  if (humanChoice == "paper" && computerChoice == "rock") {
    humanScore++;
    return "You won! Paper beats rock";
  }
  if (humanChoice == "paper" && computerChoice == "scissors") {
    computerScore++;
    return "You lose! Scissors beats paper";
  }
  if (humanChoice == "rock" && computerChoice == "scissors") {
    humanScore++;
    return "You won! Rock beats scissors";
  }
  if (humanChoice == "scissors" && computerChoice == "rock") {
    computerScore++;
    return "You lose! Rock beats scissors";
  }

  else {
    humanScore++;
    return "You won! Scissors beats paper";
}
}

// Need to rewrite everything with two arguments (also initial function on line 21)
// Once done, test & ask ChatGPT if there is a shorter way

let div = document.createElement("div");

let rock = document.createElement("button");
rock.textContent = "Rock";
let paper = document.createElement("button");
paper.textContent = "Paper";
let scissors = document.createElement("button");
scissors.textContent = "Scissors";


document.body.appendChild(div);
div.appendChild(rock);
div.appendChild(paper);
div.appendChild(scissors);

rock.addEventListener('click', () => {
 console.log(playRound("rock"));
})

paper.addEventListener('click', () => {
  console.log(playRound("paper"));
})

scissors.addEventListener('click', () => {
  console.log(playRound("scissors"));
})