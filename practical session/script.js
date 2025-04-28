let playerScore = 0;
let computerScore = 0;
function play(playerChoice) {
    const choices = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    let result = "";

    if (playerChoice === computerChoice) {
        result = "It's a Draw!";
    } else if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        result = "You Win!";
        playerScore++;
        localStorage.setItem("playerScore", playerScore);
    } else {
        result = "You Lose!";
        computerScore++;
        localStorage.setItem("computerScore", computerScore);
    }

    document.getElementById("result").innerHTML = `
      You chose <strong>${playerChoice}</strong><br>
      Computer chose <strong>${computerChoice}</strong><br><br>
      <span style="color: #28a745">${result}</span>
    `;
    playerScore = parseInt(localStorage.getItem("playerScore")) || 0;
    computerScore = parseInt(localStorage.getItem("computerScore")) || 0;
    document.getElementById("choices").style.display = "none";
    document.getElementById("after-game-buttons").style.display = "block";
    if (result === "You Win!") {
        document.getElementById("next-btn").hidden = false;
    } else {
        document.getElementById("next-btn").hidden = true;
    }
    document.getElementById("player-score").value = playerScore;
    document.getElementById("computer-score").value = computerScore;
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    document.getElementById("result").innerHTML = "";
    document.getElementById("choices").style.display = "block";
    document.getElementById("after-game-buttons").style.display = "none";
    document.getElementById("next-btn").hidden = true;
    document.getElementById("player-score").value = 0;
    document.getElementById("computer-score").value = 0;
    localStorage.setItem("playerScore", 0);
    localStorage.setItem("computerScore", 0);
}

// function nextRound() {
//     alert("Next round coming soon!");
// }


const rulesBtn = document.getElementById('rules-btn');
const rulesBox = document.getElementById('rules-box');
const closeBtn = document.getElementById('close-btn');

rulesBtn.addEventListener('click', () => {
    rulesBox.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
    rulesBox.style.display = 'none';
});  