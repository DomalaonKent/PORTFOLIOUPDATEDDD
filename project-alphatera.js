// project-alphatera.js — Alphatera Construction Supply Case Study

// ── CONSTELLATION ──
const canvas = document.getElementById('constellation-canvas');
const ctx = canvas.getContext('2d');
let W, H, dots;

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}

function initDots() {
  dots = Array.from({ length: 55 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.18,
    vy: (Math.random() - 0.5) * 0.18,
    r: Math.random() * 2.5 + 0.8,
  }));
}

function draw() {
  ctx.clearRect(0, 0, W, H);
  for (let i = 0; i < dots.length; i++) {
    for (let j = i + 1; j < dots.length; j++) {
      const dx = dots[i].x - dots[j].x;
      const dy = dots[i].y - dots[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 160) {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(181,69,27,${(1 - dist / 160) * 0.3})`;
        ctx.lineWidth = 0.6;
        ctx.moveTo(dots[i].x, dots[i].y);
        ctx.lineTo(dots[j].x, dots[j].y);
        ctx.stroke();
      }
    }
  }
  dots.forEach(d => {
    ctx.beginPath();
    ctx.fillStyle = 'rgba(181,69,27,0.5)';
    ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fill();
    d.x += d.vx;
    d.y += d.vy;
    if (d.x < 0 || d.x > W) d.vx *= -1;
    if (d.y < 0 || d.y > H) d.vy *= -1;
  });
  requestAnimationFrame(draw);
}

resize();
initDots();
draw();
window.addEventListener('resize', () => { resize(); initDots(); });