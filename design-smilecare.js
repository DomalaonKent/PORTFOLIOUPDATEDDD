/* ===== Particle constellation background ===== */
const canvas = document.getElementById('constellation-canvas');
const ctx = canvas.getContext('2d');
let W, H, dots;

function resize(){
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}

function initDots(){
  dots = Array.from({length:55}, () => ({
    x: Math.random()*W,
    y: Math.random()*H,
    vx: (Math.random()-.5)*.18,
    vy: (Math.random()-.5)*.18,
    r: Math.random()*2.5+.8
  }));
}

function draw(){
  ctx.clearRect(0,0,W,H);
  for(let i=0;i<dots.length;i++){
    for(let j=i+1;j<dots.length;j++){
      const dx=dots[i].x-dots[j].x, dy=dots[i].y-dots[j].y, dist=Math.sqrt(dx*dx+dy*dy);
      if(dist<160){
        ctx.beginPath();
        ctx.strokeStyle = `rgba(27,79,191,${(1-dist/160)*.28})`;
        ctx.lineWidth=.6;
        ctx.moveTo(dots[i].x,dots[i].y);
        ctx.lineTo(dots[j].x,dots[j].y);
        ctx.stroke();
      }
    }
  }
  dots.forEach(d=>{
    ctx.beginPath();
    ctx.fillStyle='rgba(27,79,191,0.5)';
    ctx.arc(d.x,d.y,d.r,0,Math.PI*2);
    ctx.fill();
    d.x+=d.vx; d.y+=d.vy;
    if(d.x<0||d.x>W) d.vx*=-1;
    if(d.y<0||d.y>H) d.vy*=-1;
  });
  requestAnimationFrame(draw);
}

resize();
initDots();
draw();
window.addEventListener('resize', () => { resize(); initDots(); });

/* ===== Reveal on scroll ===== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));