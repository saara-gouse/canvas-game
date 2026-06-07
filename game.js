const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const TILE = 48;

const maze = [
  "############",
  "#P....T....#",
  "#.#######..#",
  "#.....#....#",
  "#.###.#.##.#",
  "#...T.#...E#",
  "############"
];

canvas.width = maze[0].length * TILE;
canvas.height = maze.length * TILE;

let player = {
  x: 0,
  y: 0
};

let treasures = [];
let exit = null;
let score = 0;

const scoreElement = document.getElementById("score");

// Parse map
for (let y = 0; y < maze.length; y++) {
  for (let x = 0; x < maze[y].length; x++) {

    const tile = maze[y][x];

    if (tile === "P") {
      player.x = x;
      player.y = y;
    }

    if (tile === "T") {
      treasures.push({ x, y });
    }

    if (tile === "E") {
      exit = { x, y };
    }
  }
}

function drawGrid() {
  for (let y = 0; y < maze.length; y++) {
    for (let x = 0; x < maze[y].length; x++) {

      const tile = maze[y][x];

      if (tile === "#") {
        ctx.fillStyle = "#1e3a8a";
      } else {
        ctx.fillStyle = "#374151";
      }

      ctx.fillRect(
        x * TILE,
        y * TILE,
        TILE,
        TILE
      );

      ctx.strokeStyle = "#111";
      ctx.strokeRect(
        x * TILE,
        y * TILE,
        TILE,
        TILE
      );
    }
  }
}

function drawTreasures() {
  treasures.forEach(t => {

    ctx.fillStyle = "gold";

    ctx.beginPath();

    ctx.arc(
      t.x * TILE + TILE / 2,
      t.y * TILE + TILE / 2,
      12,
      0,
      Math.PI * 2
    );

    ctx.fill();

    ctx.strokeStyle = "#ffec99";
    ctx.stroke();
  });
}

function drawExit() {

  ctx.fillStyle = "#dc2626";

  ctx.fillRect(
    exit.x * TILE + 8,
    exit.y * TILE + 8,
    TILE - 16,
    TILE - 16
  );

  ctx.fillStyle = "white";
  ctx.fillRect(
    exit.x * TILE + 28,
    exit.y * TILE + 22,
    4,
    4
  );
}

function drawPlayer() {

  ctx.fillStyle = "#22c55e";

  ctx.beginPath();

  ctx.arc(
    player.x * TILE + TILE / 2,
    player.y * TILE + TILE / 2,
    TILE / 3,
    0,
    Math.PI * 2
  );

  ctx.fill();

  // eyes
  ctx.fillStyle = "black";

  ctx.beginPath();
  ctx.arc(
    player.x * TILE + 18,
    player.y * TILE + 20,
    2,
    0,
    Math.PI * 2
  );
  ctx.fill();

  ctx.beginPath();
  ctx.arc(
    player.x * TILE + 30,
    player.y * TILE + 20,
    2,
    0,
    Math.PI * 2
  );
  ctx.fill();
}

function draw() {

  ctx.clearRect(
    0,
    0,
    canvas.width,
    canvas.height
  );

  drawGrid();
  drawTreasures();
  drawExit();
  drawPlayer();
}

function checkTreasure() {

  treasures = treasures.filter(t => {

    const collected =
      t.x === player.x &&
      t.y === player.y;

    if (collected) {
      score++;
      scoreElement.textContent = score;
    }

    return !collected;
  });
}

function checkWin() {

  const standingOnExit =
    player.x === exit.x &&
    player.y === exit.y;

  if (
    standingOnExit &&
    treasures.length === 0
  ) {

    setTimeout(() => {
      alert("You collected all treasures!");
    }, 100);
  }
}

function movePlayer(dx, dy) {

  const nx = player.x + dx;
  const ny = player.y + dy;

  if (
    nx < 0 ||
    ny < 0 ||
    nx >= maze[0].length ||
    ny >= maze.length
  ) {
    return;
  }

  if (maze[ny][nx] === "#") {
    return;
  }

  player.x = nx;
  player.y = ny;

  checkTreasure();
  checkWin();
  draw();
}

document.addEventListener("keydown", e => {

  switch (e.key) {

    case "ArrowLeft":
      movePlayer(-1, 0);
      break;

    case "ArrowRight":
      movePlayer(1, 0);
      break;

    case "ArrowUp":
      movePlayer(0, -1);
      break;

    case "ArrowDown":
      movePlayer(0, 1);
      break;
  }
});

draw();