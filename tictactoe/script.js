
if (localStorage.getItem('playerScore') === null) {
  localStorage.setItem('playerScore', 0);
}
if (localStorage.getItem('computerScore') === null) {
  localStorage.setItem('computerScore', 0);
}
if (localStorage.getItem('roundOver') === null) {
  localStorage.setItem('roundOver', false);
}

let playerScore = parseInt(localStorage.getItem('playerScore')) || 0;
let computerScore = parseInt(localStorage.getItem('computerScore')) || 0;


document.getElementById("player-score").value = playerScore;
document.getElementById("computer-score").value = computerScore;


if (localStorage.getItem('roundOver') === 'true') {
  const lastPlayerChoice = localStorage.getItem('lastPlayerChoice');
  const lastComputerChoice = localStorage.getItem('lastComputerChoice');
  const lastResultText = localStorage.getItem('lastResultText');
  const ringsShown = localStorage.getItem('ringsShown') === 'true';
  const symbols = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
  };

  const resultHTML = `
    <div class="game-result">
      <div class="choice player-choice">
          <p>YOU PICKED</p>
          <div class="icon circle player-color">
              ${symbols[lastPlayerChoice]}
          </div>
      </div>

      <div class="result-message">
          <h2>${lastResultText}</h2>
          <p>AGAINST PC</p>
      </div>

      <div class="choice pc-choice">
          <p>PC PICKED</p>
          <div class="icon circle pc-color">
              ${symbols[lastComputerChoice]}
          </div>
      </div>
    </div>
    <div id="after-game-buttons">
      <button id="play-again-btn" onclick="resetGame()">Play Again</button>
    </div>
  `;

  document.getElementById("result").innerHTML = resultHTML;
  document.getElementById("result").style.display = "flex";
  document.getElementById("result").style.flexDirection = "column";
  document.getElementById("result").style.alignItems = "center";
  document.getElementById("choices").style.display = "none";
  document.querySelector(".lines").style.display = "none";
  document.getElementById("after-game-buttons").style.display = "block";

  if (lastResultText === "YOU WIN") {
    document.getElementById("next-btn").style.display = "block";
  } else {
    document.getElementById("next-btn").style.display = "none";
  }
  if (ringsShown) {
    setTimeout(() => {
      if (lastResultText === "YOU WIN") {
        addWinnerRings('.player-choice .circle');
      } else if (lastResultText === "YOU LOST") {
        addWinnerRings('.pc-choice .circle');
      }
    }, 100);
  }
}

function addWinnerRings(targetClassName) {
  const container = document.querySelector(targetClassName);

  if (container) {
    const parent = container.parentElement;  
    parent.insertAdjacentHTML('afterbegin', `
      <div class="winner-ring ring3"></div>
      <div class="winner-ring ring2"></div>
      <div class="winner-ring ring1"></div>
    `);
  }
}
function play(playerChoice) {
  const choices = ['rock', 'paper', 'scissors'];
  const symbols = {
    rock: "✊",
    paper: "✋",
    scissors: "✌️"
  };
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  let resultText = "";

  if (playerChoice === computerChoice) {
    resultText = "TIE UP";
  } else if (
    (playerChoice === 'rock' && computerChoice === 'scissors') ||
    (playerChoice === 'paper' && computerChoice === 'rock') ||
    (playerChoice === 'scissors' && computerChoice === 'paper')
  ) {
    resultText = "YOU WIN";
    playerScore++;
    localStorage.setItem("playerScore", playerScore);
  } else {
    resultText = "YOU LOST";
    computerScore++;
    localStorage.setItem("computerScore", computerScore);
  }
  
  localStorage.setItem('roundOver', true);
  localStorage.setItem('lastPlayerChoice', playerChoice);
  localStorage.setItem('lastComputerChoice', computerChoice);
  localStorage.setItem('lastResultText', resultText);

  
  localStorage.setItem('ringsShown', resultText === 'YOU WIN' || resultText === 'YOU LOST');

  const resultHTML = `
  <div class="game-result">
      <div class="choice player-choice">
          <p>YOU PICKED</p>
          <div class="icon circle player-color">
              ${symbols[playerChoice]}
          </div>
      </div>

      <div class="result-message">
          <h2>${resultText}</h2>
          <p>AGAINST PC</p>
      </div>

      <div class="choice pc-choice">
          <p>PC PICKED</p>
          <div class="icon circle pc-color">
              ${symbols[computerChoice]}
          </div>
      </div>
  </div>
  <div id="after-game-buttons">
      <button id="play-again-btn" onclick="resetGame()">Play Again</button>
  </div>
  `;
  document.getElementById("result").innerHTML = resultHTML;
  setTimeout(() => {
    if (resultText === "YOU WIN") {
      addWinnerRings('.player-choice .circle');
    } else if (resultText === "YOU LOST") {
      addWinnerRings('.pc-choice .circle');
    }
  }, 100); 
  document.getElementById("result").style.display = "flex";
  document.getElementById("result").style.flexDirection = "column";
  document.getElementById("result").style.alignItems = "center";
  document.getElementById("choices").style.display = "none";
  document.querySelector(".lines").style.display = "none";
  document.getElementById("after-game-buttons").style.display = "block";
  if (resultText === "YOU WIN") {
    document.getElementById("next-btn").style.display = "block";
  } else {
    document.getElementById("next-btn").style.display = "none";
  }
  document.getElementById("player-score").value = playerScore;
  document.getElementById("computer-score").value = computerScore;
}
function resetGame() {
  playerScore = 0;
  computerScore = 0;
  document.getElementById("result").innerHTML = "";
  document.getElementById("choices").style.display = "block";
  document.querySelector(".lines").style.display = "block";
  document.getElementById("after-game-buttons").style.display = "none";
  document.getElementById("next-btn").style.display = "none";
  document.getElementById("player-score").value = 0;
  document.getElementById("computer-score").value = 0;
  localStorage.setItem("playerScore", 0);
  localStorage.setItem("computerScore", 0);
  localStorage.setItem('roundOver', false);
  localStorage.removeItem('lastPlayerChoice');
  localStorage.removeItem('lastComputerChoice');
  localStorage.removeItem('lastResultText');
}

const rulesBtn = document.getElementById('rules-btn');
const rulesBox = document.getElementById('rules-box');
const closeBtn = document.getElementById('close-btn');

rulesBtn.addEventListener('click', () => {
  rulesBox.style.display = 'block';
});

closeBtn.addEventListener('click', () => {
  rulesBox.style.display = 'none';
});  