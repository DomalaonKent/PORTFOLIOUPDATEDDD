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

/* ══ SCROLLABLE MONITOR MOCKUPS v2 — drag only ══ */
(function(){
  document.querySelectorAll('.screen-viewport').forEach(function(vp){
    var img = vp.querySelector('img');
    var thumb = vp.querySelector('.mock-scrollbar-thumb');
    var currentTop = 0;
    var maxScroll = 0;
    var isDragging = false;
    var startY = 0;
    var startTop = 0;

    function calcMax(){
      var naturalH = img.naturalHeight;
      var naturalW = img.naturalWidth;
      if(!naturalW) return;
      var imgH = naturalH * (img.clientWidth / naturalW);
      maxScroll = Math.max(0, imgH - vp.clientHeight);
      updateThumb();
    }

    function updateThumb(){
      if(!thumb) return;
      var naturalH = img.naturalHeight;
      var naturalW = img.naturalWidth;
      if(!naturalW) return;
      var imgH = naturalH * (img.clientWidth / naturalW);
      var trackH = vp.clientHeight - 8;
      var thumbH = Math.max(30, trackH * (vp.clientHeight / imgH));
      var scrollRatio = maxScroll > 0 ? (-currentTop / maxScroll) : 0;
      thumb.style.height = thumbH + 'px';
      thumb.style.top = (4 + scrollRatio * (trackH - thumbH)) + 'px';
    }

    function setTop(v){
      currentTop = Math.min(0, Math.max(-maxScroll, v));
      img.style.top = currentTop + 'px';
      updateThumb();
    }

    if(img.complete && img.naturalHeight) calcMax();
    img.addEventListener('load', calcMax);
    window.addEventListener('resize', function(){ calcMax(); });

    /* mouse drag */
    vp.addEventListener('mousedown', function(e){
      isDragging = true;
      startY = e.clientY;
      startTop = currentTop;
      vp.classList.add('dragging');
      e.preventDefault();
    });
    window.addEventListener('mousemove', function(e){
      if(!isDragging) return;
      var dy = e.clientY - startY;
      setTop(startTop + dy * 2.5);
    });
    window.addEventListener('mouseup', function(){
      if(isDragging){ isDragging = false; vp.classList.remove('dragging'); }
    });

    /* touch drag */
    vp.addEventListener('touchstart', function(e){
      isDragging = true;
      startY = e.touches[0].clientY;
      startTop = currentTop;
    }, {passive:true});
    vp.addEventListener('touchmove', function(e){
      if(!isDragging) return;
      var dy = e.touches[0].clientY - startY;
      setTop(startTop + dy * 2.5);
      e.preventDefault();
    }, {passive:false});
    vp.addEventListener('touchend', function(){ isDragging = false; });
  });
})();

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));