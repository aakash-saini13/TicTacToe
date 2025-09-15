const mainDiv = document.querySelector(".gameDiv");
const boxes = document.querySelectorAll(".box");
const winnnerStr = document.getElementById("h2");
const btn = document.getElementById("reset");
let currentPlayer = "X";
let winingCondition = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 7],
  [2, 4, 6],
];
function startGame(e) {
  if (e.target.className !== "gameDiv") {
    if (e.target.textContent == "X" || e.target.textContent == "O") {
      e.target.style.cursor = "not-allowed";
      return;
    }
    e.target.textContent = currentPlayer;
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    winner();
  }
}

mainDiv.addEventListener("click", startGame);
function winner() {
  winingCondition.forEach((item) => {
    let indx0 = item[0];
    let indx1 = item[1];
    let indx2 = item[2];

    let val0 = boxes[indx0].innerText;
    let val1 = boxes[indx1].innerText;
    let val2 = boxes[indx2].innerText;
    if (val0 !== "" && val1 !== "" && val2 !== "")
      if (val0 === val1 && val2 === val0) {
        winnnerStr.innerText = "Winner is " + val0;
        mainDiv.removeEventListener("click", startGame);
      }
  });
}
btn.addEventListener("click", () => {
    winnnerStr.innerText = ""
    currentPlayer = "X"
  boxes.forEach(item=>{
    item.innerText = ""
  })
  startGame();
});
