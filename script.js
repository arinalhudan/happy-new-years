const music = document.getElementById("music");

function startMusic() {
  music.play().then(() => {
    alert("Musik berhasil dinyalakan! 🎵");
  }).catch(() => {
    alert("Musik belum bisa diputar. Coba tekan tombolnya lagi.");
  });
}

function enterLobby() {
  showSection("lobby");
}

function showSection(id) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(id).classList.add("active");

  if (id === "final") {
    launchFireworks();
  }
}

function createFlowers() {
  const container = document.getElementById("flowers");
  const symbols = ["🌸", "🌷", "✨", "💗"];

  setInterval(() => {
    const flower = document.createElement("span");
    flower.className = "flower";
    flower.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    flower.style.left = Math.random() * 100 + "vw";
    flower.style.animationDuration = (5 + Math.random() * 6) + "s";
    flower.style.fontSize = (15 + Math.random() * 20) + "px";

    container.appendChild(flower);

    setTimeout(() => flower.remove(), 11000);
  }, 500);
}

createFlowers();

// ANIMASI KEMBANG API
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

let particles = [];

function launchFireworks() {
  for (let i = 0; i < 8; i++) {
    const x = Math.random() * canvas.width;
    const y = Math.random() * canvas.height * 0.6;

    for (let j = 0; j < 45; j++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 + 1;

      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 80,
        color: ["#ff8dbb", "#ffe58a", "#ffffff", "#bba1ff"][
          Math.floor(Math.random() * 4)
        ]
      });
    }
  }
}

function animateFireworks() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.025;
    p.life--;

    ctx.globalAlpha = Math.max(0, p.life / 80);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.globalAlpha = 1;
  particles = particles.filter(p => p.life > 0);

  requestAnimationFrame(animateFireworks);
}

animateFireworks();

setInterval(() => {
  if (document.getElementById("final").classList.contains("active")) {
    launchFireworks();
  }
}, 1800);
