const cells = document.querySelectorAll(".cell");
const inputPlayer1 = document.getElementById("player1Input");
const inputPlayer2 = document.getElementById("player2Input");

const players = document.getElementById("players");

const Player1 = document.getElementById("player1");
const Player2 = document.getElementById("player2");

const title = document.getElementById("title");
const game = document.getElementById("game");
const formContainer = document.getElementById("formContainer");

const turnMessage = document.getElementById("turnMessage");

const restartBtn = document.getElementById("restartBtn");

let gameStart = false;
let currentPlayer = "X";

title.classList.add("opacity");
game.classList.add("opacity");
restartBtn.classList.add("opacity");
restartBtn.style.cursor = "default";

cells.forEach((cell) => cell.addEventListener("click", handleClick));

function startGame() {
  if (inputPlayer1.value.trim() === "" || inputPlayer2.value.trim() === "") {
    alert("Please enter names for both players.");
    return;
  } else {
    title.classList.remove("opacity");
    game.classList.remove("opacity");
    restartBtn.classList.remove("opacity");

    Player1.innerHTML = inputPlayer1.value;
    Player2.innerHTML = inputPlayer2.value;

    formContainer.style.display = "none";
    restartBtn.style.cursor = "pointer";
    cells.forEach((cell) => cell.classList.add("active"));

    gameStart = true;
  }
}

function handleClick(e) {
  if (gameStart) {
    if (e.target.innerHTML !== "") return;

    e.target.innerHTML = currentPlayer;
    e.target.style.color = currentPlayer === "X" ? "red" : "blue";
    e.target.style.textShadow =
      currentPlayer === "X"
        ? "0 0 20px rgba(0,0,255,.7)"
        : "0 0 20px rgba(255,0,255,.7)";

    currentPlayer = currentPlayer === "X" ? "O" : "X";

    const color = currentPlayer === "X" ? "red" : "blue";
    turnMessage.style.fontSize = "25px";
    turnMessage.style.marginTop = "10px";
    turnMessage.innerHTML = `It's <span style=" font-size:40px;color:${color}">${currentPlayer}</span>'s turn`;

    const winner = checkWinner();
    if (winner) {
      const winnerName = winner === "X" ? Player1.innerHTML : Player2.innerHTML;

      turnMessage.style.marginTop = "20px";
      const screenWidth = window.innerWidth;
      turnMessage.style.textAlign = "center";

      if (screenWidth < 500) {
        turnMessage.style.fontSize = "40px";
      } else {
        turnMessage.style.fontSize = "80px";
      }
      turnMessage.innerHTML = `<span style="color:green">${winnerName}</span> wins! 🎉`;
      players.style.display = "none";

      gameStart = false;

      document.getElementById("win").play();

      cells.forEach((cell) => cell.classList.remove("active"));
      return;
    }
  }
}

const winning = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function checkWinner() {
  for (let combo of winning) {
    const [a, b, c] = combo;

    if (
      cells[a].innerHTML !== "" &&
      cells[a].innerHTML === cells[b].innerHTML &&
      cells[a].innerHTML === cells[c].innerHTML
    ) {
      return cells[a].innerHTML;
    }
  }

  return null;
}

// function restartGame(){
//     if(gameStart){
//             location.reload();
//     }
// }

function restartGame() {
  cells.forEach((cell) => {
    cell.innerHTML = "";
    cell.style.color = "";
    cell.style.textShadow = "";
    cell.classList.remove("active");
  });

  title.classList.add("opacity");
  game.classList.add("opacity");
  restartBtn.classList.add("opacity");

  formContainer.style.display = "block";

  Player1.innerHTML = "";
  Player2.innerHTML = "";

  inputPlayer1.value = "";
  inputPlayer2.value = "";

  gameStart = false;
  currentPlayer = "X";
  turnMessage.innerHTML = "";
}
