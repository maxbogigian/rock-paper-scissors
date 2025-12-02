let humanScore = 0;
let computerScore = 0;

function getComputerChoice() {
    let x = Math.floor(Math.random() * 3) + 1;
    if ( x == 1) {
        return "rock";
    } else if (x == 2) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice() {
    let x = prompt("rock, paper, or scissors?");
    return x.toLowerCase();
}


function playRound() {

    let humanSelect = getHumanChoice();
    let computerSelect = getComputerChoice();
         console.log("you chose:" + humanSelect);
         console.log("Computer chose:" + computerSelect);
      if (humanSelect == "rock" && computerSelect == "rock") {
         console.log("its a tie");
      } else if (humanSelect == "rock" && computerSelect == "paper") {
         console.log("paper wins");
         computerScore++;
      } else if (humanSelect == "rock" && computerSelect == "scissors") {
         console.log("rock wins");
         humanScore++;
      } else if (humanSelect == "paper" && computerSelect == "rock") {
         console.log("paper wins")
         humanScore++;
      } else if (humanSelect == "paper" && computerSelect == "paper") {
         console.log("its a tie")
      } else if (humanSelect == "paper" && computerSelect == "scissors") {
         console.log("scissors wins")
         computerScore++;
      } else if (humanSelect == "scissors" && computerSelect == "rock") {
         console.log("rock wins")
         computerScore++;
      } else if (humanSelect == "scissors" && computerSelect =="paper") {
         console.log("scissors wins")
        humanScore++;
      } else {
        console.log("its a tie")
      }
}

function playGame() {
    for (let i = 1; i<5; i++) {
        playRound();
    }

    console.log("Final Score: Human: " + humanScore + " Computer: " + computerScore)
}

playGame();