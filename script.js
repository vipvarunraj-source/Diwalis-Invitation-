/* =========================
   Diwali interactive script
   - continuous flower rain
   - corner flower surprise on submit
   - sparkle effect
   - realistic fireworks: bottom rockets, corner bursts, center bursts
   - invitation download
   ========================= */

/* ---------- Elements ---------- */
const flowersLayer = document.getElementById('flowers');
const downloadBtn = document.getElementById('downloadBtn');
const wishMessage = document.getElementById('wishMessage');

/* ---------- Submit (user action) ---------- */
function submitName() {
  const nameInput = document.getElementById('username');
  const name = nameInput.value.trim();
  if (!name) return alert('தயவுசெய்து உங்கள் பெயரை உள்ளிடவும்!');

  wishMessage.textContent = `✨ ${name} மற்றும் உங்கள் குடும்பத்தினருக்கும்🪔🎇இனிய தீபாவளி நல்வாழ்த்துக்கள்! 👨‍👩‍👧‍👦❤️🎇`;
  downloadBtn.style.display = 'inline-block';
  downloadBtn.dataset.name = name;

  // visual effects on submit
  surpriseFlowers();     // corner flower burst
  sparkleEffect();       // sparkle around message
  startFireworks();      // start fireworks show
}

/* ---------- Continuous flowers (top -> bottom) ---------- */
function createFlower() {
  const icons = ['🌸', '🌺', '🌼', '💮', '🌻', '❤️', '🎉'];
  const el = document.createElement('div');
  el.className = 'flower';
  el.textContent = icons[Math.floor(Math.random() * icons.length)];

  // random position & size
  const left = Math.random() * 100; // vw
  el.style.left = left + 'vw';
  const size = 18 + Math.random() * 18; // px
  el.style.fontSize = size + 'px';

  // choose fall or slight float path: set animation
  const dur = 4 + Math.random() * 4; // 4-8s
  el.style.animation = `fallDown ${dur}s linear forwards`;
  el.style.opacity = 0.95;

  flowersLayer.appendChild(el);
  setTimeout(() => el.remove(), (dur + 1) * 1000);
}
// continuous drop every 1 second (use consistent interval)
setInterval(createFlower, 1000);

/* ---------- Surprise corner flowers (burst) ---------- */
function surpriseFlowers() {
  // create many flowers from four corners
  const corners = [
    { x: 10, y: -60, anim: 'fallDown' },                 // top-left
    { x: 90, y: -60, anim: 'fallDown' },                 // top-right
    { x: 10, y: null, anim: 'riseUp' },                  // bottom-left (rise)
    { x: 90, y: null, anim: 'riseUp' }                   // bottom-right (rise)
  ];

  corners.forEach(c => {
    const count = 10 + Math.floor(Math.random() * 10); // 10-20 burst
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.className = 'flower';
      const icons = ['🌸', '🌺', '🌼', '💮', '🌻', '❤️'];
      el.textContent = icons[Math.floor(Math.random() * icons.length)];

      // horizontal jitter around corner
      const offset = (Math.random() - 0.5) * 60; // px or vw range
      el.style.left = `calc(${c.x}vw + ${offset}px)`;

      // if bottom burst: place near bottom
      if (c.anim === 'riseUp') {
        el.style.top = 'auto';
        el.style.bottom = '-60px';
        el.style.animation = `riseUp ${3 + Math.random() * 3}s linear forwards`;
      } else {
        el.style.top = (Math.random() * 60 - 30) + 'px'; // small random top offset
        el.style.animation = `fallDown ${3 + Math.random() * 3}s linear forwards`;
      }

      // random size
      el.style.fontSize = (18 + Math.random() * 26) + 'px';
      flowersLayer.appendChild(el);
      setTimeout(() => el.remove(), 8000);
    }
  });
}

/* ---------- Sparkle effect ---------- */
function sparkleEffect() {
  const rect = wishMessage.getBoundingClientRect();
  for (let i = 0; i < 18; i++) {
    const sp = document.createElement('div');
    sp.className = 'sparkle';
    sp.textContent = '✨';
    // random position around the message
    const x = rect.left + rect.width / 2 + (Math.random() * rect.width - rect.width / 2);
    const y = rect.top + rect.height / 2 + (Math.random() * rect.height - rect.height / 2);
    sp.style.left = x + 'px';
    sp.style.top = y + 'px';
    document.body.appendChild(sp);
    setTimeout(() => sp.remove(), 1200);
  }
}
downloadBtn.addEventListener('click', () => {
  const name = downloadBtn.dataset.name || '';
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.src = 'wb.png';

  img.onload = () => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0);

    // ✅ use canvas.width instead of offCanvas
    const fontSize = Math.floor(canvas.width / 40); 
    ctx.font = `bold ${fontSize}px 'Nirmala UI', 'Arial Unicode MS'`;
    ctx.fillStyle = "gold";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "black";
    ctx.shadowBlur = 8;

    const lines = [
      `${name}✨மற்றும் உங்கள் குடும்பத்தினருக்கும்👨‍👩‍👧‍👦❤️`,
      `🪔🪔இனிய தீபாவளி நல்வாழ்த்துக்கள்🎇🎇`
    ];

    const lineHeight = fontSize * 2; 
    const totalHeight = lines.length * lineHeight;
    const startY = (canvas.height / 1.9) - (totalHeight /1.9);

    ctx.lineWidth = 3;
    lines.forEach((line, i) => {
      ctx.strokeStyle = 'rgba(0,0,0,0.6)';
      ctx.strokeText(line, canvas.width /2, startY + i * lineHeight);
      ctx.fillText(line, canvas.width / 2, startY + i * lineHeight);
    });

    const imageDataUrl = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = imageDataUrl;
    link.download = `Diwali_Wish_${name.replace(/\s/g, '_')}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  img.onerror = () => {
    console.error('Failed to load the base image.');
  };
});

/* =========================
   Fireworks system
   - Particle: sparks after explosion (glow)
   - Rocket: launches upward, explodes into particles
   - center bursts & corner bursts functions
   ========================= */

const canvas = document.getElementById('crackers');
const ctx = canvas.getContext('2d');
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor(x, y, color, vx, vy, size, life) {
    this.x = x; this.y = y;
    this.vx = vx; this.vy = vy;
    this.color = color;
    this.size = size;
    this.life = life; // frames
    this.age = 0;
  }
  update() {
    this.vy += 0.02; // gravity
    this.x += this.vx;
    this.y += this.vy;
    this.age++;
    this.life--;
  }
  draw() {
    const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, Math.max(2, this.size * 6));
    g.addColorStop(0, this.color);
    g.addColorStop(0.6, this.color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(this.x, this.y, Math.max(1, this.size), 0, Math.PI * 2);
    ctx.fill();
  }
}

class Rocket {
  // optionally pass initial vx, vy. default launches upward.
  constructor(x, y, vx, vy, color) {
    this.x = x ?? Math.random() * canvas.width;
    this.y = y ?? canvas.height;
    this.vx = (vx !== undefined) ? vx : (Math.random() - 0.5) * 1.5;
    this.vy = (vy !== undefined) ? vy : -(4 + Math.random() * 3);
    this.color = color || randomColor();
    this.exploded = false;
    this.trail = [];
    this.age = 0;
  }
  update() {
    // trail store
    this.trail.push({ x: this.x, y: this.y });
    if (this.trail.length > 6) this.trail.shift();

    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.05; // gravity effect on rocket slows it

    // explosion condition: when vertical velocity becomes non-negative OR rocket reaches near top/center
    if (!this.exploded && (this.vy >= 0 || this.age > 120 || this.y < canvas.height * 0.25)) {
      this.explode();
      this.exploded = true;
    }
    this.age++;
  }
  draw() {
    // draw trail
    for (let i = this.trail.length - 1; i > 0; i--) {
      const p1 = this.trail[i];
      const p2 = this.trail[i - 1];
      ctx.beginPath();
      const alpha = (i / this.trail.length) * 0.6;
      ctx.strokeStyle = hexToRgba(this.color, alpha);
      ctx.lineWidth = 2;
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.stroke();
    }
    // rocket head
    ctx.beginPath();
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x - 1.5, this.y - 6, 3, 8);
  }
  explode() {
    // create many particles
    const count = 60 + Math.floor(Math.random() * 80);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = (Math.random() * 4) * (0.6 + Math.random() * 0.8);
      const vx = Math.cos(angle) * speed;
      const vy = Math.sin(angle) * speed;
      const size = 1 + Math.random() * 2.5;
      const life = 60 + Math.floor(Math.random() * 80);
      fireworks.push(new Particle(this.x, this.y, randomColor(), vx, vy, size, life));
    }
  }
}

/* helpers */
function randomColor() {
  const colors = ['#ff0033', '#ff9900', '#ffcc00', '#66ff66', '#66ccff', '#cc66ff', '#ff66cc', '#ffffff'];
  return colors[Math.floor(Math.random() * colors.length)];
}
function hexToRgba(hex, alpha) {
  // hex like #rrggbb
  const c = hex.replace('#', '');
  const r = parseInt(c.substring(0, 2), 16);
  const g = parseInt(c.substring(2, 4), 16);
  const b = parseInt(c.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${alpha})`;
}

/* particle arrays and control */
let fireworks = [], rockets = [], started = false;
let intervals = []; // to store interval ids

/* spawn functions */
function spawnAnar() {
  const x = Math.random() * canvas.width;
  const y = canvas.height - 40;
  for (let i = 0; i < 40; i++) {
    const vx = (Math.random() - 0.5) * 2;
    const vy = - (1 + Math.random() * 3);
    const size = 1 + Math.random() * 2;
    const life = 40 + Math.random() * 40;
    fireworks.push(new Particle(x, y, randomColor(), vx, vy, size, life));
  }
}
function spawnChakra() {
  const x = Math.random() * canvas.width;
  const y = canvas.height - 50;
  for (let i = 0; i < 80; i++) {
    const angle = Math.random() * Math.PI * 2;
    const vx = Math.cos(angle) * 2;
    const vy = Math.sin(angle) * 2;
    fireworks.push(new Particle(x, y, randomColor(), vx, vy, 1.5, 50 + Math.random() * 40));
  }
}
function spawnCenterFireworks() {
  const x = canvas.width / 2;
  const y = canvas.height / 2;
  const colors = [randomColor(), randomColor(), randomColor()];
  for (let c = 0; c < 3; c++) {
    for (let i = 0; i < 120; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5 * (0.7 + Math.random() * 0.8);
      fireworks.push(new Particle(x + (Math.random() - 0.5) * 30, y + (Math.random() - 0.5) * 30, colors[c], Math.cos(angle) * speed, Math.sin(angle) * speed, 2 + Math.random() * 2, 80 + Math.random() * 80));
    }
  }
}
function spawnCornerBurst(x, y) {
  // many small particles from corner
  for (let i = 0; i < 80; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 2 + Math.random() * 3;
    const vx = Math.cos(angle) * speed * (0.4 + Math.random() * 1.2);
    const vy = Math.sin(angle) * speed * (0.4 + Math.random() * 1.2);
    fireworks.push(new Particle(x, y, randomColor(), vx, vy, 1 + Math.random() * 2, 60 + Math.random() * 60));
  }
}
function launchCornerBursts() {
  // four corners: places slightly in from edges
  spawnCornerBurst(60, 60); // top-left
  spawnCornerBurst(canvas.width - 60, 60); // top-right
  spawnCornerBurst(60, canvas.height - 60); // bottom-left
  spawnCornerBurst(canvas.width - 60, canvas.height - 60); // bottom-right
}

/* start fireworks show (called once on submit) */
function startFireworks() {
  if (started) return;
  started = true;

  // bottom-center rockets every ~1.2s
  intervals.push(setInterval(() => rockets.push(new Rocket(canvas.width / 2 + (Math.random() * 200 - 100), canvas.height)), 1200));

  // center big bursts occasionally
  intervals.push(setInterval(spawnCenterFireworks, 5000));

  // anar & chakra mix
  intervals.push(setInterval(spawnAnar, 4000));
  intervals.push(setInterval(spawnChakra, 6000));

  // corner bursting fireworks every few seconds
  intervals.push(setInterval(launchCornerBursts, 3500));

  // animate loop
  animate();
}

/* main animation loop */
function animate() {
  // dark translucent overlay to produce trails
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // update & draw rockets
  for (let i = rockets.length - 1; i >= 0; i--) {
    const r = rockets[i];
    r.update();
    r.draw();
    if (r.exploded) rockets.splice(i, 1);
  }

  // update & draw particles (fireworks)
  for (let i = fireworks.length - 1; i >= 0; i--) {
    const p = fireworks[i];
    p.update();
    p.draw();
    if (p.life <= 0) fireworks.splice(i, 1);
  }

  requestAnimationFrame(animate);
}
