const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

canvas.width = 400;
canvas.height = 600;

let frames = 0;
let gravity = 0.5;
let jump = -10;
let gameOver = false;

// Bird
const bird = {
  x: 50,
  y: 150,
  width: 30,
  height: 30,
  velocity: 0,
  draw() {
    ctx.fillStyle = 'yellow';
    ctx.fillRect(this.x, this.y, this.width, this.height);
  },
  update() {
    this.velocity += gravity;
    this.y += this.velocity;

    if (this.y + this.height >= canvas.height) {
      gameOver = true;
    }

    if (this.y <= 0) {
      this.y = 0;
      this.velocity = 0;
    }
  },
  flap() {
    this.velocity = jump;
  }
};

// Pipes
const pipes = [];
const pipeWidth = 50;
const pipeGap = 120;
const pipeSpeed = 2;

function createPipe() {
  const topHeight = Math.floor(Math.random() * (canvas.height / 2));
  pipes.push({
    x: canvas.width,
    top: topHeight,
    bottom: canvas.height - topHeight - pipeGap
  });
}

function drawPipes() {
  ctx.fillStyle = 'green';
  pipes.forEach(pipe => {
    ctx.fillRect(pipe.x, 0, pipeWidth, pipe.top);
    ctx.fillRect(pipe.x, canvas.height - pipe.bottom, pipeWidth, pipe.bottom);
  });
}

function updatePipes() {
  pipes.forEach(pipe => {
    pipe.x -= pipeSpeed;

    // Collision detection
    if (
      bird.x < pipe.x + pipeWidth &&
      bird.x + bird.width > pipe.x &&
      (bird.y < pipe.top || bird.y + bird.height > canvas.height - pipe.bottom)
    ) {
      gameOver = true;
    }
  });

  // Remove off-screen pipes
  if (pipes.length && pipes[0].x + pipeWidth < 0) {
    pipes.shift();
  }

  if (frames % 90 === 0) {
    createPipe();
  }
}

// Game loop
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  bird.draw();
  drawPipes();
}

function update() {
  bird.update();
  updatePipes();
}

function loop() {
  if (!gameOver) {
    update();
    draw();
    frames++;
    requestAnimationFrame(loop);
  } else {
    ctx.fillStyle = 'black';
    ctx.font = '30px Arial';
    ctx.fillText('Game Over', canvas.width / 2 - 75, canvas.height / 2);
  }
}

document.addEventListener('keydown', e => {
  if (e.code === 'Space' || e.code === 'ArrowUp') {
    bird.flap();
    if (gameOver) {
      // Restart the game
      location.reload();
    }
  }
});

loop();