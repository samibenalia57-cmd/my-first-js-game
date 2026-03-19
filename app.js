const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const healthEl = document.getElementById("health");
const diffEl = document.getElementById("difficulty");

let score = 0;
let health = 100;
let gameActive = true;
let enemies = [];

// تعريف اللاعب (يتبع الماوس)
let player = { x: 200, y: 450, r: 15 };

// إضافة عدو جديد كل فترة
function spawnEnemy() {
    if(!gameActive) return;
    enemies.push({
        x: Math.random() * canvas.width,
        y: -20,
        r: 10 + Math.random() * 15,
        speed: Math.random() * diffEl.value + 2
    });
    setTimeout(spawnEnemy, 1000 / diffEl.value);
}

function update() {
    if (!gameActive) return;

    enemies.forEach((enemy, index) => {
        enemy.y += enemy.speed;

        // فحص التصادم (منطق الدوائر)
        let dx = player.x - enemy.x;
        let dy = player.y - enemy.y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < player.r + enemy.r) {
            enemies.splice(index, 1);
            health -= 20;
            healthEl.style.width = health + "%";
            if (health <= 0) gameOver();
        }

        // مسح الأعداء خارج الشاشة وزيادة النقاط
        if (enemy.y > canvas.height) {
            enemies.splice(index, 1);
            score++;
            scoreEl.innerText = score;
        }
    });
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // رسم اللاعب
    ctx.beginPath();
    ctx.arc(player.x, player.y, player.r, 0, Math.PI * 2);
    ctx.fillStyle = "#3498db";
    ctx.fill();
    ctx.closePath();

    // رسم الأعداء
    enemies.forEach(enemy => {
        ctx.beginPath();
        ctx.arc(enemy.x, enemy.y, enemy.r, 0, Math.PI * 2);
        ctx.fillStyle = "#e67e22";
        ctx.fill();
        ctx.closePath();
    });

    update();
    if(gameActive) requestAnimationFrame(draw);
}

// التحكم بالماوس (حركة سلسة جداً)
canvas.addEventListener("mousemove", (e) => {
    let rect = canvas.getBoundingClientRect();
    player.x = e.clientX - rect.left;
});

function gameOver() {
    gameActive = false;
    alert("انتهت اللعبة! مجموع نقاطك: " + score);
}

function resetGame() {
    location.reload(); // أسهل طريقة لإعادة التشغيل في الويب
}

spawnEnemy();
draw();