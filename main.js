let humanScore = 0;
let computerScore = 0;
let humanSelect;

let div = document.getElementById("output");
let rockbtn = document.getElementById("rock");
let paperbtn = document.getElementById("paper");
let scsrbtn = document.getElementById("scissors");

function getComputerChoice() {
    let x = Math.floor(Math.random() * 3);
    return ["rock", "paper", "scissors"][x];
}

function playRound() {
    if (humanScore >= 5 || computerScore >= 5) {
        return; // Game already over, ignore clicks
    }

    let computerSelect = getComputerChoice();

    // Show both choices
    div.textContent = `You chose: ${humanSelect}, Computer chose: ${computerSelect}`;

    if (humanSelect === computerSelect) {
        div.textContent += "\nIt's a tie!";
    } else if (
        (humanSelect === "rock" && computerSelect === "scissors") ||
        (humanSelect === "paper" && computerSelect === "rock") ||
        (humanSelect === "scissors" && computerSelect === "paper")
    ) {
        div.textContent += "\nYou win this round!";
        humanScore++;
    } else {
        div.textContent += "\nComputer wins this round!";
        computerScore++;
    }

    div.textContent += `\nScore — You: ${humanScore}  Computer: ${computerScore}`;

    // Check if game over
    if (humanScore === 5 || computerScore === 5) {
        if (humanScore > computerScore) {
            div.textContent += "\n You won the game!";
        } else {
            div.textContent += "\n Computer won the game :(";
        }

        // Disable buttons after game ends
        rockbtn.disabled = true;
        paperbtn.disabled = true;
        scsrbtn.disabled = true;
    }
}

function playRoundRock() { humanSelect = "rock"; playRound(); }
function playRoundScissors() { humanSelect = "scissors"; playRound(); }
function playRoundPaper() { humanSelect = "paper"; playRound(); }

rockbtn.addEventListener("click", playRoundRock);
paperbtn.addEventListener("click", playRoundPaper);
scsrbtn.addEventListener("click", playRoundScissors);
