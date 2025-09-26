const cells = document.querySelectorAll(".cell");
const ScoreXInput = document.querySelector(".point_one");
const ScoreOInput = document.querySelector(".point_two");

let curPlayer = "X";
let gameActive = true;
let ScoreX = 0;
let ScoreO = 0;

ScoreXInput.value = ScoreX;
ScoreOInput.value = ScoreO;

function checkWin() {
  // winning patter

  const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // rows
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // columns
    [0, 4, 8],
    [2, 4, 6], // diagonals
  ];

  // check if any pattern is fully X or fully O

  for (let pattern of winPatterns) {
    const [a, b, c] = pattern;

    if (
      cells[a].textContent != "" &&
      cells[a].textContent === cells[b].textContent &&
      cells[a].textContent === cells[c].textContent
    ) {
      return true;
    } 
    
}
return false;
}

function isBoardFull() {
  for (let cell of cells) {
    if (cell.textContent === "") {
      return false;
    }
  }
  return true;
}
  
// handle win

function handleWin() {
  if (curPlayer === "X") {
    ScoreX++;
    ScoreXInput.value = ScoreX;
  } else {
    ScoreO++;
    ScoreOInput.value = ScoreO;
  }

  alert(`${curPlayer} wins!`);

  resetBoard();
}

function resetBoard() {
  for (let cell of cells) {
    cell.textContent = "";
  }

  gameActive = true;
  curPlayer = "X";
}
function handleDraw() {
  alert("It's a draw!");
  resetBoard();
}

cells.forEach((cell) => {
  cell.addEventListener("click", () => {
    const index = cell.getAttribute("data-index");



    if (cell.textContent != "" || !gameActive) {
      return;
    }

    cell.textContent = curPlayer;

    if (checkWin()) {
      handleWin();
    } else if (isBoardFull()) {
      handleDraw();
    }
    else{
        if(curPlayer === 'X'){
            curPlayer = 'O';
        }
        else{
            curPlayer = 'X';
        }
    } 

     
    
  });
});


