let score = 0;
const scoreText = document.getElementById("score");
const gameArea = document.getElementById("gameArea");

function spawnEnemy() {
  const enemy = document.createElement("div");
  enemy.classList.add("enemy");

  let x = Math.random() * 460;
  let y = Math.random() * 460;

  enemy.style.left = x + "px";
  enemy.style.top = y + "px";

  enemy.onclick = () => {
    score++;
    scoreText.innerText = score;
    enemy.remove();
  };

  gameArea.appendChild(enemy);

  // remove after 2 seconds if not clicked
  setTimeout(() => {
    enemy.remove();
  }, 2000);
}

// spawn enemy every 800ms
setInterval(spawnEnemy, 800);