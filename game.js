const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Player (Bart)
const player = {
  x: 400,
  y: 300,
  width: 50,
  height: 100,
  speed: 5,
  img: new Image()
};
player.img.src = '/mnt/data/ef31e244-b02d-452e-bae2-432ae14bf517.png'; // Bart uploaded image

// Chaser (Homer)
const homer = {
  x: 100,
  y: 100,
  width: 80,
  height: 120,
  speed: 2,
  img: new Image()
};
homer.img.src = '/mnt/data/640f1d3c-62b0-4b35-8093-f659b4cda7fb.png'; // Homer uploaded image

let keys = {};

document.addEventListener('keydown', (e) => { keys[e.key] = true; });
document.addEventListener('keyup', (e) => { keys[e.key] = false; });

function update() {
  // Player movement
  if (keys['ArrowUp'] && player.y > 0) player.y -= player.speed;
  if (keys['ArrowDown'] && player.y < canvas.height - player.height) player.y += player.speed;
  if (keys['ArrowLeft'] && player.x > 0) player.x -= player.speed;
  if (keys['ArrowRight'] && player.x < canvas.width - player.width) player.x += player.speed;

  // Homer follows Bart
  let dx = player.x - homer.x;
  let dy = player.y - homer.y;
  let distance = Math.sqrt(dx * dx + dy * dy);
  homer.x += (dx / distance) * homer.speed;
  homer.y += (dy / distance) * homer.speed;

  // Collision detection
  if (
    player.x < homer.x + homer.width &&
    player.x + player.width > homer.x &&
    player.y < homer.y + homer.height &&
    player.y + player.height > homer.y
  ) {
    alert('Homer got you! Game Over!');
    player.x = 400;
    player.y = 300;
    homer.x = 100;
    homer.y = 100;
  }
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(player.img, player.x, player.y, player.width, player.height);
  ctx.drawImage(homer.img, homer.x, homer.y, homer.width, homer.height);
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

// Wait for both images to load
let imagesLoaded = 0;
player.img.onload = homer.img.onload = () => {
  imagesLoaded++;
  if (imagesLoaded === 2) gameLoop();
};
