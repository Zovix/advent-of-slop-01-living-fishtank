// Day 1: Living fishtank.
// A small interactive tank: swimming fish, plants, bubbles, feeding, day/night, and "add fish".

const OWNER = 'Zovix';
const REPO = 'advent-of-slop-01-living-fishtank';

type FishType = {
  name: string;
  width: number;
  height: number;
  render: (size: number) => string;
};

const fishTypes: FishType[] = [
  {
    name: 'Comet',
    width: 96,
    height: 34,
    render: (s) => `
      <svg viewBox="0 0 96 34" width="${s}" height="${(s * 34) / 96}" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="cg-${s}" x1="0" x2="1"><stop offset="0" stop-color="#7dd3fc"/><stop offset="1" stop-color="#2563eb"/></linearGradient></defs>
        <path d="M4 17 Q 30 4 62 10 L 92 4 L 82 17 L 92 30 L 62 24 Q 30 30 4 17 Z" fill="url(#cg-${s})"/>
        <circle cx="14" cy="15" r="3.4" fill="#0b1530"/>
        <circle cx="14.8" cy="14" r="1.1" fill="#fff"/>
      </svg>`,
  },
  {
    name: 'Orbfish',
    width: 60,
    height: 52,
    render: (s) => `
      <svg viewBox="0 0 60 52" width="${s}" height="${(s * 52) / 60}" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 26 Q 10 6 30 6 Q 50 6 54 26 Q 50 46 30 46 Q 10 46 6 26 Z" fill="#f97316"/>
        <path d="M54 26 L 78 10 L 72 26 L 78 42 Z" fill="#fb923c" transform="translate(-14 0)"/>
        <path d="M18 10 Q 30 2 44 10" stroke="#fde68a" stroke-width="3" fill="none" stroke-linecap="round"/>
        <circle cx="18" cy="22" r="4.2" fill="#1c1207"/>
        <circle cx="19.2" cy="20.8" r="1.4" fill="#fff"/>
        <path d="M24 33 Q 34 38 44 32" stroke="#c2410c" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      </svg>`,
  },
  {
    name: 'Dart',
    width: 92,
    height: 40,
    render: (s) => `
      <svg viewBox="0 0 92 40" width="${s}" height="${(s * 40) / 92}" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 20 L 46 4 L 88 20 L 46 36 Z" fill="#14b8a6"/>
        <path d="M46 4 L 56 0 L 60 8 Z" fill="#0f766e"/>
        <path d="M88 20 L 96 8 L 94 20 L 96 32 Z" fill="#0f766e" transform="translate(-8 0)"/>
        <circle cx="16" cy="18" r="3" fill="#04211d"/>
        <circle cx="16.8" cy="17.2" r="1" fill="#fff"/>
        <path d="M30 36 L 40 44 L 44 32 Z" fill="#0f766e"/>
      </svg>`,
  },
  {
    name: 'Prism',
    width: 58,
    height: 56,
    render: (s) => `
      <svg viewBox="0 0 58 56" width="${s}" height="${(s * 56) / 58}" xmlns="http://www.w3.org/2000/svg">
        <path d="M29 2 L 52 28 L 29 54 L 6 28 Z" fill="#a855f7"/>
        <path d="M29 2 L 38 28 L 29 54 L 20 28 Z" fill="#d8b4fe"/>
        <path d="M2 28 L 6 28 L 29 54 L 22 30 Z" fill="#7e22ce" opacity="0.0"/>
        <path d="M52 20 L 56 8 L 58 24 Z" fill="#7e22ce"/>
        <circle cx="14" cy="24" r="3.6" fill="#1b0b29"/>
        <circle cx="14.9" cy="23.1" r="1.2" fill="#fff"/>
        <path d="M22 38 Q 32 44 42 36" stroke="#6b21a8" stroke-width="2" fill="none" stroke-linecap="round"/>
      </svg>`,
  },
  {
    name: 'Lantern',
    width: 64,
    height: 54,
    render: (s) => `
      <svg viewBox="0 0 64 54" width="${s}" height="${(s * 54) / 64}" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 27 Q 12 6 32 6 Q 52 6 58 27 Q 52 48 32 48 Q 12 48 4 27 Z" fill="#e11d48"/>
        <path d="M12 18 Q 32 10 52 18" stroke="#fca5a5" stroke-width="3.4" fill="none" stroke-linecap="round"/>
        <path d="M10 30 Q 32 24 54 30" stroke="#ef4444" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M13 40 Q 32 36 51 40" stroke="#fecaca" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <path d="M58 27 L 74 12 L 70 27 L 74 42 Z" fill="#9f1239" transform="translate(-12 0)"/>
        <circle cx="15" cy="22" r="4" fill="#1a0509"/>
        <circle cx="15.9" cy="21" r="1.3" fill="#fff"/>
      </svg>`,
  },
  {
    name: 'Reef',
    width: 84,
    height: 46,
    render: (s) => `
      <svg viewBox="0 0 84 46" width="${s}" height="${(s * 46) / 84}" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 23 L 34 6 Q 50 2 66 10 L 82 4 L 78 23 L 82 42 L 66 36 Q 50 44 34 40 L 2 23 Z" fill="#84cc16"/>
        <path d="M34 6 L 40 2 L 46 9 Z" fill="#3f6212"/>
        <path d="M2 23 Q 10 18 16 21" stroke="#ecfccb" stroke-width="3" fill="none" stroke-linecap="round"/>
        <path d="M26 18 Q 40 14 52 19" stroke="#365314" stroke-width="2.6" fill="none" stroke-linecap="round"/>
        <circle cx="14" cy="21" r="3.4" fill="#0d1a02"/>
        <circle cx="14.9" cy="20.1" r="1.1" fill="#fff"/>
      </svg>`,
  },
];

type Fish = {
  el: HTMLDivElement;
  type: FishType;
  x: number; // center x in tank px
  y: number; // center y in tank px
  vx: number;
  size: number;
  wobblePhase: number;
  wobbleSpeed: number;
  wobbleAmp: number;
  style: 'wander' | 'drift' | 'hover';
  verticalSpeed: number;
  targetY: number;
  nextRetarget: number;
  nextFlip: number;
};

const app = document.querySelector<HTMLElement>('#app');
if (app === null) throw new Error('Missing #app in index.html');

const style = document.createElement('style');
style.textContent = `
  :root { color-scheme: light; }
  body { margin: 0; min-height: 100dvh; font-family: system-ui, -apple-system, sans-serif; background: #e9f3f7; color: #14313f; display: flex; flex-direction: column; }
  .wrap { flex: 1; display: flex; flex-direction: column; width: 100%; margin: 0; padding: 0.75rem 0.9rem 1rem; box-sizing: border-box; }
  h1 { font-size: 1.35rem; letter-spacing: -0.02em; margin: 0.15rem 0 0.15rem; line-height: 1.15; }
  .sub { margin: 0 0 0.6rem; opacity: 0.75; font-size: 0.85rem; }
  .tank-shell { position: relative; border-radius: 1rem; padding: 0.6rem; background: linear-gradient(180deg,#ffffff,#dbe7ee); box-shadow: 0 18px 40px -18px rgba(20,60,90,.45), inset 0 1px 0 #fff; box-sizing: border-box; display: flex; margin-bottom: 0.6rem; }
  .tank { position: relative; flex: 1; height: calc(100dvh - 170px); min-height: 320px; overflow: hidden; border-radius: 0.75rem; cursor: pointer; background: linear-gradient(180deg, #f3f9fc 0%, #e8f2f7 100%); transition: background 1.2s ease; }
  .tank.night { background: linear-gradient(180deg, #10192e 0%, #0c1526 100%); }
  .water { position: absolute; left: 0; right: 0; bottom: 0; top: 5%; overflow: hidden; border-radius: 0; background: linear-gradient(180deg, #7cd0e8 0%, #3fa7c9 55%, #1f6b93 100%); transition: background 1.2s ease; pointer-events: none; }
  .tank.night .water { background: linear-gradient(180deg, #16264a 0%, #0d1c38 60%, #081226 100%); }
  .wave { position: absolute; top: calc(5% - 16px); left: 0; width: 200%; height: 34px; z-index: 1; opacity: .95; animation: wave 7s linear infinite; pointer-events: none; }
  .wave path { fill: #7cd0e8; transition: fill 1.2s; }
  .tank.night .wave path { fill: #16264a; }
  @keyframes wave { from { transform: translateX(0); } to { transform: translateX(-50%); } }
  .rock { position: absolute; bottom: 18px; border-radius: 50% 45% 40% 45% / 60% 55% 45% 40%; background: linear-gradient(160deg, #cbd5d1 0%, #8fa39b 55%, #5f7168 100%); box-shadow: inset -4px -6px 8px rgba(0,0,0,.18), inset 3px 4px 6px rgba(255,255,255,.45); z-index: 2; }
  .tank.night .rock { filter: brightness(.5) saturate(.7); }
  .tank.night { background: linear-gradient(180deg, #16233f 0%, #0c1a33 60%, #081226 100%); }
  .tank.night::after { content:''; position:absolute; inset:0; background: radial-gradient(ellipse 65% 55% at 50% -10%, rgba(255,238,170,.55), transparent 70%); pointer-events:none; transition: opacity 1.2s; }
  .lamp { position:absolute; top:0; left:50%; transform:translateX(-50%); width:120px; height:34px; border-radius:0 0 14px 14px; background:linear-gradient(180deg,#d9e2e8,#8fa3af); z-index:6; transition: background 1.2s; }
  .tank.night .lamp { background:linear-gradient(180deg,#3a3f4a,#1e2430); box-shadow: 0 0 26px 8px rgba(255,230,140,.45); }
  .sand { position:absolute; left:0; right:0; bottom:0; height:46px; background: radial-gradient(ellipse at 50% 120%, #e7d9a8 0%, #cbb978 65%, #b39d5e 100%); z-index:2; transition: filter 1.2s; }
  .tank.night .sand { filter: brightness(.55) saturate(.8); }
  .plant { position:absolute; bottom:40px; transform-origin: bottom center; z-index:3; animation: sway 4.5s ease-in-out infinite alternate; }
  @keyframes sway { from { transform: rotate(-5deg); } to { transform: rotate(6deg); } }
  .bubble { position:absolute; bottom:12px; border-radius:50%; background: radial-gradient(circle at 35% 30%, rgba(255,255,255,.95), rgba(255,255,255,.25) 60%, transparent 75%); border:1px solid rgba(255,255,255,.5); pointer-events:none; z-index:4; }
  .fish { position:absolute; z-index:5; touch-action:none; will-change:transform; transition: filter 1.2s; filter: saturate(1); }
  .tank.night .fish { filter: brightness(.62) saturate(.75); }
  .fish.gulp { animation: gulp .45s ease; }
  @keyframes gulp { 40% { filter: brightness(1.7) saturate(1.4); } }
  .pellet { position:absolute; width:12px; height:12px; border-radius:50% 50% 50% 50% / 60% 60% 40% 40%; background: radial-gradient(circle at 35% 30%, #ffe28a, #e8a33d); z-index:5; box-shadow:0 0 6px rgba(0,0,0,.2); }
  .controls { display:flex; gap:.6rem; flex-wrap:wrap; margin-top:.6rem; align-items:center; }
  button.ctl { font: inherit; font-weight:600; padding:.5rem .9rem; border-radius:.65rem; border:1px solid #c3d4dd; background:#fff; color:#134; cursor:pointer; box-shadow: 0 2px 0 #c3d4dd; transition: transform .08s, box-shadow .08s; }
  button.ctl:active { transform: translateY(2px); box-shadow:none; }
  button.primary { background:#0e7490; color:#eaf7fa; border-color:#0a5a6e; box-shadow: 0 2px 0 #0a5a6e; }
  .hint { font-size:.78rem; opacity:.6; margin-left:auto; }
  .count { font-variant-numeric: tabular-nums; opacity:.75; font-size:.85rem; }
  @media (prefers-reduced-motion: reduce) { .plant { animation:none; } }
`;
document.head.append(style);

app.innerHTML = `
  <div class="wrap">
    <h1>Living fishtank</h1>
    <p class="sub">Day 1 of Advent of AI Slop — click the tank to feed the fish, flip it to night, add a fish.</p>
    <div class="tank-shell">
      <div class="tank" id="tank">
        <div class="lamp"></div>
        <svg class="wave" viewBox="0 0 2400 34" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 17 Q 30 2 60 17 T 120 17 T 180 17 T 240 17 T 300 17 T 360 17 T 420 17 T 480 17 T 540 17 T 600 17 T 660 17 T 720 17 T 780 17 T 840 17 T 900 17 T 960 17 T 1020 17 T 1080 17 T 1140 17 T 1200 17 T 1260 17 T 1320 17 T 1380 17 T 1440 17 T 1500 17 T 1560 17 T 1620 17 T 1680 17 T 1740 17 T 1800 17 T 1860 17 T 1920 17 T 1980 17 T 2040 17 T 2100 17 T 2160 17 T 2220 17 T 2280 17 T 2340 17 T 2400 17 L 2400 34 L 0 34 Z"/>
        </svg>
        <div class="water" id="water"></div>
        <div class="sand"></div>
      </div>
    </div>
    <div class="controls">
      <button class="ctl" id="night">Flip to night</button>
      <button class="ctl" id="add">Add a fish</button>
      <span class="count" id="count"></span>
      <span class="hint" id="hint">Click the tank to feed</span>
    </div>
  </div>
`;

const tank = document.getElementById('tank') as HTMLDivElement;
const countEl = document.getElementById('count') as HTMLSpanElement;

// --- plants ---
function addPlant(leftPct: number, hue: string, h: number): void {
  const p = document.createElement('div');
  p.className = 'plant';
  p.style.left = `${leftPct}%`;
  const leaves = [0, 1, 2].map((i) => {
    const rot = (i - 1) * 22;
    return `<div style="position:absolute;bottom:0;left:50%;width:6px;height:${h}px;margin-left:-3px;border-radius:6px 6px 0 0;background:linear-gradient(180deg,${hue},#065f46);transform-origin:bottom center;transform:rotate(${rot}deg)"></div>`;
  }).join('');
  p.innerHTML = `<div style="position:relative;width:10px;height:${h}px">${leaves}</div>`;
  p.style.animationDelay = `${(leftPct % 3) * 0.6}s`;
  tank.append(p);
}
addPlant(8, '#34d399', 74);
addPlant(20, '#4ade80', 52);
addPlant(82, '#2dd4bf', 88);
addPlant(92, '#6ee7b7', 46);
addVine(32, 150);
addFan(70, 84);

function addVine(leftPct: number, height: number): void {
  const v = document.createElement('div');
  v.className = 'plant';
  v.style.left = `${leftPct}%`;
  v.style.bottom = '36px';
  const stems = 3;
  let inner = '';
  for (let i = 0; i < stems; i++) {
    const h = height * (0.6 + Math.random() * 0.5);
    inner += `<div style="position:absolute;bottom:0;left:${i * 10 - 10}px;width:5px;height:${h}px;border-radius:4px;background:linear-gradient(180deg,#10b981,#065f46);transform-origin:bottom center;transform:rotate(${(i - 1) * 7}deg)"></div>`;
    for (let j = 1; j <= 4; j++) {
      const ly = (h / 5) * j;
      const rot = (j % 2 === 0 ? 1 : -1) * (32 + Math.random() * 18);
      inner += `<div style="position:absolute;bottom:${ly}px;left:${i * 10 - 14}px;width:16px;height:7px;border-radius:50% 0 50% 50%;background:#34d399;transform:rotate(${rot}deg);transform-origin:center"></div>`;
    }
  }
  v.innerHTML = `<div style="position:relative;width:30px;height:${height}px">${inner}</div>`;
  v.style.animationDelay = '0.9s';
  tank.append(v);
}

function addFan(leftPct: number, height: number): void {
  const f = document.createElement('div');
  f.className = 'plant';
  f.style.left = `${leftPct}%`;
  f.style.bottom = '38px';
  let leaves = '';
  for (let i = -3; i <= 3; i++) {
    const rot = i * 22;
    const len = height * (1 - Math.abs(i) * 0.13);
    leaves += `<div style="position:absolute;bottom:0;left:50%;width:7px;height:${len}px;margin-left:-3.5px;border-radius:7px 7px 0 0;background:linear-gradient(180deg,#a3e635,#4d7c0f);transform-origin:bottom center;transform:rotate(${rot}deg)"></div>`;
  }
  f.innerHTML = `<div style="position:relative;width:10px;height:${height}px">${leaves}</div>`;
  f.style.animationDelay = '1.7s';
  tank.append(f);
}

function addRock(leftPct: number, width: number, height: number): void {
  const r = document.createElement('div');
  r.className = 'rock';
  r.style.left = `${leftPct}%`;
  r.style.width = `${width}px`;
  r.style.height = `${height}px`;
  tank.append(r);
}
addRock(5, 90, 34);
addRock(44, 60, 26);
addRock(72, 74, 30);
addRock(90, 55, 22);

// --- bubbles ---
function spawnBubble(x: number, size: number): void {
  const b = document.createElement('div');
  b.className = 'bubble';
  b.style.left = `${x}%`;
  b.style.width = `${size}px`;
  b.style.height = `${size}px`;
  tank.append(b);
  const drift = (Math.random() - 0.5) * 40;
  const start = performance.now();
  const dur = 2600 + Math.random() * 2200;
  const tick = (t: number) => {
    const k = Math.min(1, (t - start) / dur);
    b.style.transform = `translate(${Math.sin(k * 6) * drift * 0.4}px, ${-k * (tank.clientHeight - 20)}px)`;
    b.style.opacity = String(1 - k * 0.8);
    if (k < 1) requestAnimationFrame(tick);
    else b.remove();
  };
  requestAnimationFrame(tick);
}
setInterval(() => spawnBubble(4 + Math.random() * 90, 6 + Math.random() * 12), 700);

// --- fish ---
const fish: Fish[] = [];
let fishSeq = 0;

function tankRect(): { w: number; h: number } {
  return { w: tank.clientWidth, h: tank.clientHeight };
}

function pickType(exclude?: FishType): FishType {
  const pool = fishTypes.filter((t) => t !== exclude);
  return pool[Math.floor(Math.random() * pool.length)] ?? fishTypes[0]!;
}

function spawnFish(edge: 'left' | 'right' | 'random' | 'top' = 'random', forcedType?: FishType): Fish {
  const { w, h } = tankRect();
  const type = forcedType ?? pickType(fish[fish.length - 1]?.type);
  const size = 46 + Math.random() * 34;
  const el = document.createElement('div');
  el.className = 'fish';
  el.innerHTML = type.render(size);
  const dir = Math.random() < 0.5 ? 1 : -1;
  const waterTop = h * 0.05;
  const x = edge === 'random' ? Math.random() * w : edge === 'left' ? 10 : edge === 'right' ? w - 10 : w / 2;
  const y = edge === 'top' ? 26 : waterTop + 26 + Math.random() * (h - waterTop - 100);
  const roll = Math.random();
  const style: Fish['style'] = roll < 0.45 ? 'wander' : roll < 0.8 ? 'drift' : 'hover';
  const vxBase = style === 'wander' ? 40 + Math.random() * 40 : style === 'drift' ? 20 + Math.random() * 25 : 15 + Math.random() * 18;
  const verticalSpeed = style === 'wander' ? 45 + Math.random() * 35 : style === 'drift' ? 18 + Math.random() * 18 : 0;
  const now = performance.now();
  const f: Fish = {
    el,
    type,
    x,
    y,
    vx: edge === 'top' ? dir * 65 : dir * vxBase,
    size,
    wobblePhase: Math.random() * Math.PI * 2,
    wobbleSpeed: 1.2 + Math.random() * 2.2,
    wobbleAmp: 6 + Math.random() * 14,
    style,
    verticalSpeed,
    targetY: y,
    nextRetarget: now + (style === 'hover' ? Infinity : style === 'wander' ? 1500 + Math.random() * 2500 : 4500 + Math.random() * 6000),
    nextFlip: now + (style === 'hover' ? 10000 + Math.random() * 15000 : style === 'wander' ? 2500 + Math.random() * 5000 : 5000 + Math.random() * 8000),
  };
  el.style.left = '0';
  el.style.top = '0';
  tank.append(el);
  fish.push(f);
  updateCount();
  return f;
}

function updateCount(): void {
  countEl.textContent = `${fish.length} fish`;
}

function render(f: Fish): void {
  const facing = f.vx >= 0 ? -1 : 1;
  f.el.style.transform = `translate(${f.x - f.size / 2}px, ${f.y - f.size / 2}px) scaleX(${facing})`;
}

for (const t of fishTypes) spawnFish('random', t);

// --- pellets / feeding ---
type Pellet = { el: HTMLDivElement; x: number; y: number };
const pellets: Pellet[] = [];

function feed(clickX?: number): void {
  const { w, h } = tankRect();
  if (fish.length === 0) return;
  const p = document.createElement('div');
  p.className = 'pellet';
  const x = Math.max(24, Math.min(w - 24, clickX ?? w * 0.15 + Math.random() * w * 0.7));
  p.style.left = '0px';
  p.style.top = '0px';
  tank.append(p);
  pellets.push({ el: p, x, y: 8 });
}

// --- animation loop ---
let last = performance.now();
function loop(now: number): void {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  const { w, h } = tankRect();
  for (const f of fish) {
    // every fish chases the pellet closest to it
    let nearest: Pellet | null = null;
    let nearestDist = Infinity;
    for (const p of pellets) {
      const d = Math.hypot(p.x - f.x, p.y - f.y);
      if (d < nearestDist) { nearestDist = d; nearest = p; }
    }
    if (nearest) {
      const tx = nearest.x;
      const ty = nearest.y + 8;
      const dx = tx - f.x;
      const dy = ty - f.y;
      const dist = Math.hypot(dx, dy);
      const speed = 110;
      if (dist < 16) {
        nearest.el.remove();
        const idx = pellets.indexOf(nearest);
        if (idx >= 0) pellets.splice(idx, 1);
        f.el.classList.remove('gulp');
        void f.el.offsetWidth;
        f.el.classList.add('gulp');
        f.vx = (dx >= 0 ? 1 : -1) * (15 + Math.random() * 45);
      } else {
        f.x += (dx / dist) * speed * dt;
        f.y += (dy / dist) * speed * dt;
        f.vx = dx >= 0 ? 1 : -1;
      }
    } else {
      // restore speed after a chase (chase sets vx to a sign only)
      if (Math.abs(f.vx) < 5) {
        f.vx = (f.vx >= 0 ? 1 : -1) * (15 + Math.random() * 45);
      }
      // sometimes reconsider the direction, not always
      if (now >= f.nextFlip) {
        const flipChance = f.style === 'wander' ? 0.75 : f.style === 'drift' ? 0.45 : 0.12;
        if (Math.random() < flipChance) {
          f.vx = -f.vx;
        }
        f.nextFlip = now + (f.style === 'hover' ? 10000 + Math.random() * 15000 : f.style === 'wander' ? 2500 + Math.random() * 5000 : 5000 + Math.random() * 8000);
      }
      f.x += f.vx * dt;
      f.wobblePhase += f.wobbleSpeed * dt;
      const margin = h * 0.08;
      if (f.verticalSpeed > 0 && (now >= f.nextRetarget || Math.abs(f.y - f.targetY) < 6)) {
        f.targetY = margin + Math.random() * Math.max(20, h - 66 - margin);
        f.nextRetarget = now + (f.style === 'wander' ? 1500 + Math.random() * 2500 : 4500 + Math.random() * 6000);
      }
      const dy = f.targetY - f.y;
      const maxStep = f.verticalSpeed * dt;
      f.y += Math.max(-maxStep, Math.min(maxStep, dy));
      f.y += Math.sin(f.wobblePhase) * f.wobbleAmp * dt;
      if (f.x < -20) { f.x = -20; f.vx = Math.abs(f.vx); }
      if (f.x > w + 20) { f.x = w + 20; f.vx = -Math.abs(f.vx); }
      if (f.y < margin) { f.y = margin; }
      if (f.y > h - 66) { f.y = h - 66; }
    }
    render(f);
  }
  for (let i = pellets.length - 1; i >= 0; i--) {
    const p = pellets[i]!;
    p.y += 46 * dt;
    p.el.style.transform = `translate(${p.x}px, ${p.y}px)`;
    if (p.y > h - 55) {
      // fell to the bottom: remove
      p.el.remove();
      pellets.splice(i, 1);
    }
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// --- controls ---
tank.addEventListener('pointerdown', (e) => {
  const rect = tank.getBoundingClientRect();
  feed(e.clientX - rect.left);
});
document.getElementById('night')!.addEventListener('click', (e) => {
  tank.classList.toggle('night');
  (e.currentTarget as HTMLButtonElement).textContent = tank.classList.contains('night') ? 'Flip to day' : 'Flip to night';
});
document.getElementById('add')!.addEventListener('click', () => {
  spawnFish('top');
});
window.addEventListener('resize', () => {
  const { w, h } = tankRect();
  for (const f of fish) {
    f.x = Math.max(0, Math.min(w, f.x));
    f.y = Math.max(h * 0.08, Math.min(h - 66, f.y));
    render(f);
  }
});

updateCount();
