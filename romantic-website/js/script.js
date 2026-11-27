(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Content (edit freely) ---------- */
const COMPLIMENTS = [
  ['✿', 'Your smile has a way of making ordinary moments feel extraordinary.'],
  ['❤', 'Your kindness is one of the most beautiful things about you.'],
  ['❀', 'You have a beauty that goes beyond what eyes can see.'],
  ['✦', 'Your presence makes everything feel a little brighter.'],
  ['❁', 'There is something genuinely special about the way you are.'],
  ['♡', 'The way you laugh makes people around you feel at ease.']
];
const QUOTES = [
  'Some people make the world beautiful simply by being a part of it.',
  'Your smile is a little piece of sunshine on an ordinary day.',
  "Beauty isn't always something you see. Sometimes it's something you feel.",
  'If flowers could talk, they would probably tell you how beautiful you are.',
  'Some souls have a way of making everything around them bloom.'
];
const MESSAGE = "I don't know if words can ever fully describe how beautiful someone can be.\n\nBut I hope this little corner of the internet reminds you that your smile, your kindness, your personality, and everything that makes you who you are is genuinely special.\n\nNever stop being the wonderful person you are.\n\nKeep smiling, keep shining, and keep blooming. 🌸";

/* ---------- SVG flowers ---------- */
const ring = (n, rx, ry, d, fill, o = 1) => Array.from({ length: n }, (_, i) =>
  `<ellipse cx="50" cy="${50 - d}" rx="${rx}" ry="${ry}" fill="${fill}" opacity="${o}" stroke="#0002" stroke-width=".6" transform="rotate(${i * 360 / n} 50 50)"/>`).join('');
const rose = (a, b) => ring(8, 15, 19, 27, a) + ring(6, 12, 15, 21, b) + ring(5, 9, 11, 14, a, .95) + ring(3, 6, 8, 7, b) + `<circle cx="50" cy="50" r="4" fill="${a}"/>`;
const FLOWERS = {
  red: { name: 'Red Rose', msg: "Like a rose, your beauty is timeless, but it's your heart that makes you truly special.", svg: rose('#c2183f', '#e0365f') },
  pink: { name: 'Pink Rose', msg: 'Soft and graceful, you make even the quietest rooms feel warm.', svg: rose('#ff8fb4', '#ffc2d6') },
  sun: { name: 'Sunflower', msg: 'Just like a sunflower follows the sun, your smile seems to bring light wherever you go.', svg: ring(16, 6, 16, 28, '#ffc928') + ring(16, 5, 13, 22, '#ffb300') + '<circle cx="50" cy="50" r="15" fill="#5b3416"/><circle cx="50" cy="50" r="8" fill="#3b210d"/>' },
  tulip: { name: 'Tulip', msg: "Simple, graceful, and effortlessly beautiful. That's what makes you special.", svg: '<path d="M26 22Q22 66 50 78Q78 66 74 22Q62 38 50 14Q38 38 26 22Z" fill="#ff6f91" stroke="#0002"/><path d="M50 14Q36 40 42 74Q50 78 58 74Q64 40 50 14Z" fill="#ff9bb3"/>' },
  cherry: { name: 'Cherry Blossom', msg: "Some beautiful moments don't last forever, but their memories stay beautiful.", svg: ring(5, 13, 16, 30, '#ffc2d6') + ring(5, 6, 9, 36, '#ff8fb4', .6) + '<circle cx="50" cy="50" r="5" fill="#ffe08a"/>' },
  lav: { name: 'Lavender', msg: 'Your presence feels peaceful, like a quiet evening surrounded by flowers.', svg: Array.from({ length: 7 }, (_, i) => `<ellipse cx="${44 + (i % 2) * 12}" cy="${88 - i * 11}" rx="6" ry="8" fill="${i % 2 ? '#9b7fe0' : '#b9a4e8'}"/>`).join('') + '<ellipse cx="50" cy="8" rx="5" ry="8" fill="#8f6fd8"/>' },
  daisy: { name: 'Daisy', msg: 'Sometimes the simplest things hold the most beautiful magic. Just like you.', svg: ring(14, 5, 19, 29, '#fff') + '<circle cx="50" cy="50" r="10" fill="#ffcf40"/>' },
  lily: { name: 'Lily', msg: 'Elegant without trying, you carry a calm that people remember.', svg: ring(6, 8, 26, 24, '#ffd1e3') + ring(3, 5, 20, 20, '#ff8fb4') + '<g fill="#ff9f1c"><circle cx="50" cy="38" r="2.5"/><circle cx="42" cy="46" r="2.5"/><circle cx="58" cy="46" r="2.5"/></g>' }
};
const svg = (k, cls = '') => `<svg viewBox="0 0 100 100" class="${cls}" aria-hidden="true">${FLOWERS[k].svg}</svg>`;

/* bouquet for welcome */
$('#bouquet').innerHTML = `<svg viewBox="0 0 300 320">
 <g fill="#3f9e5f"><ellipse cx="80" cy="150" rx="14" ry="48" transform="rotate(-50 80 150)"/><ellipse cx="220" cy="150" rx="14" ry="48" transform="rotate(50 220 150)"/><ellipse cx="150" cy="95" rx="12" ry="42"/></g>
 <path d="M100 205L150 310L200 205Z" fill="#ffe3ee" stroke="#ffc2d6"/><path d="M118 250Q150 275 182 250" stroke="#e8648b" stroke-width="8" fill="none" stroke-linecap="round"/>
 ${[['pink', 95, 95, 90], ['red', 120, 22, 100], ['pink', 20, 110, 90], ['red', 190, 100, 90], ['cherry', 45, 175, 70], ['daisy', 185, 175, 70], ['red', 100, 130, 100]]
   .map(([k, x, y, s]) => `<svg x="${x}" y="${y}" width="${s}" height="${s}" viewBox="0 0 100 100">${FLOWERS[k].svg}</svg>`).join('')}</svg>`;

/* ---------- Particle canvas (petals, hearts, glows) ---------- */
const cv = $('#fx'), ctx = cv.getContext('2d');
let W, H, parts = [];
const resize = () => { const d = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
addEventListener('resize', resize); resize();
const COLS = ['#ffc2d6', '#ff8fb4', '#f06292', '#e1bee7', '#fff3ea'];
const rnd = (a, b) => a + Math.random() * (b - a);
const ambient = (top = false) => ({ ambient: 1, t: ['p', 'p', 'p', 'h', 'g'][Math.floor(rnd(0, 5))], x: rnd(0, W), y: top ? rnd(-40, -10) : rnd(0, H), vx: rnd(-.3, .3), vy: rnd(.4, 1.1), r: rnd(5, 11), rot: rnd(0, 6), vr: rnd(-.03, .03), c: COLS[Math.floor(rnd(0, 5))], a: rnd(.4, .9), ph: rnd(0, 6) });
if (!reduce) for (let i = 0; i < (W < 500 ? 22 : 38); i++) parts.push(ambient());
function burst(x, y, n = 40) {
  for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), s = rnd(2, 7);
    parts.push({ t: ['p', 'h', 'g'][i % 3], x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2, r: rnd(5, 12), rot: rnd(0, 6), vr: rnd(-.2, .2), c: COLS[i % 5], a: 1, life: 1, g: .12 }); }
}
function frame() {
  ctx.clearRect(0, 0, W, H);
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i];
    p.ph += .02; p.x += p.vx + (p.ambient ? Math.sin(p.ph) * .5 : 0); p.y += p.vy; p.rot += p.vr;
    if (p.g) { p.vy += p.g; p.vx *= .985; p.life -= .012; if (p.life <= 0) { parts.splice(i, 1); continue; } }
    else if (p.y > H + 20) Object.assign(p, ambient(true));
    ctx.globalAlpha = p.a * (p.life ?? 1); ctx.fillStyle = p.c;
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
    if (p.t === 'p') { ctx.beginPath(); ctx.ellipse(0, 0, p.r * .55, p.r, 0, 0, 6.28); ctx.fill(); }
    else if (p.t === 'h') { ctx.font = p.r * 2 + 'px serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('♥', 0, 0); }
    else { ctx.shadowColor = p.c; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(0, 0, p.r * .3, 0, 6.28); ctx.fill(); }
    ctx.restore();
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
const burstAt = (el, n) => { const b = el.getBoundingClientRect(); burst(b.left + b.width / 2, b.top + b.height / 2, reduce ? 8 : n); };

/* ---------- Navigation ---------- */
let current = 'welcome', typeToken = 0;
function show(id) {
  $('#' + current).classList.remove('on');
  current = id; const s = $('#' + id); s.classList.add('on'); s.scrollTop = 0;
  $$('.rv', s).forEach(e => e.classList.remove('vis')); setTimeout(() => $$('.rv', s).forEach(e => io.observe(e)), 50);
  if (id === 'msg') typeText(); else typeToken++;
  if (id !== 'gift') resetGift();
  if (id === 'quotes') setQuote(qi);
}
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } }), { threshold: .15 });
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (g) show(g.dataset.go);
  const b = e.target.closest('.btn,.card,.back,.btn-round'); if (b) ripple(b, e);
});
function ripple(el, e) {
  const r = el.getBoundingClientRect(), d = Math.max(r.width, r.height) / 2, s = document.createElement('span');
  s.className = 'ripple'; s.style.cssText = `width:${d}px;height:${d}px;left:${(e.clientX || r.left + r.width / 2) - r.left - d / 2}px;top:${(e.clientY || r.top + r.height / 2) - r.top - d / 2}px`;
  if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
  el.style.overflow = 'hidden'; el.appendChild(s); setTimeout(() => s.remove(), 650);
}

/* Welcome */
$('#open').addEventListener('click', e => {
  burst(innerWidth / 2, innerHeight / 2, reduce ? 10 : 90);
  for (let i = 0; i < 40; i++) setTimeout(() => burst(rnd(0, W), rnd(0, H * .6), 3), i * 25);
  $('#open').style.transform = 'scale(1.15)';
  setTimeout(() => { $('#open').style.transform = ''; show('home'); }, 750);
  if (localStorage.getItem('music') === '1') playSong();
});
$('#explore').addEventListener('click', () => $('#cards').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }));

/* Compliments */
$('#compliments').innerHTML = COMPLIMENTS.map(([i, t], n) => `<div class="cmp glass tilt rv" style="--i:${n}" tabindex="0" role="button" aria-label="${t}"><i>${i}</i>${t}</div>`).join('');
$('#compliments').addEventListener('click', e => { const c = e.target.closest('.cmp'); if (!c) return; c.classList.remove('tap'); void c.offsetWidth; c.classList.add('tap'); burstAt(c, 12); });

/* Quotes */
let qi = 0; const qEl = $('#quote');
function setQuote(i) { qi = (i + QUOTES.length) % QUOTES.length; qEl.classList.remove('in'); setTimeout(() => { qEl.textContent = '“' + QUOTES[qi] + '”'; qEl.classList.add('in'); }, 300); }
$('#prev').onclick = () => setQuote(qi - 1); $('#next').onclick = () => setQuote(qi + 1);
$('#rand').onclick = () => { let n; do n = Math.floor(rnd(0, QUOTES.length)); while (n === qi); setQuote(n); burstAt($('.qcard'), 14); };

/* Garden + popup */
const grid = $('#gardenGrid'), pop = $('#pop');
grid.innerHTML = Object.entries(FLOWERS).map(([k, f], i) => `<button class="fl rv" style="--i:${i}" data-k="${k}" aria-label="${f.name}: open message">${svg(k)}<div class="stem"></div><span>${f.name}</span></button>`).join('');
grid.addEventListener('click', e => {
  const b = e.target.closest('.fl'); if (!b) return; const f = FLOWERS[b.dataset.k];
  b.classList.remove('bloom'); void b.offsetWidth; b.classList.add('bloom'); burstAt($('svg', b), 26);
  $('#popArt').innerHTML = svg(b.dataset.k); $('#popName').textContent = f.name; $('#popText').textContent = f.msg;
  setTimeout(() => { pop.hidden = false; requestAnimationFrame(() => pop.classList.add('show')); $('#popClose').focus(); }, 450);
});
function closePop() { pop.classList.remove('show'); setTimeout(() => pop.hidden = true, 350); }
$('#popClose').onclick = closePop; pop.addEventListener('click', e => { if (e.target === pop) closePop(); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !pop.hidden) closePop(); });

/* Gift */
const gift = $('#giftBox'), gMsg = $('#giftMsg'), gBtn = $('#openGift'), gTitle = $('#giftTitle'); let gTimers = [];
function resetGift() { gTimers.forEach(clearTimeout); gift.className = 'gift'; gMsg.classList.remove('show'); gBtn.style.display = ''; gTitle.style.display = ''; }
gBtn.addEventListener('click', () => {
  gBtn.style.display = 'none'; gift.classList.add('shake');
  gTimers = [
    setTimeout(() => { gift.classList.remove('shake'); gift.classList.add('open'); burstAt(gift, 110); }, 750),
    setTimeout(() => burstAt(gift, 60), 1300),
    setTimeout(() => { gTitle.style.display = 'none'; gMsg.classList.add('show'); }, 1500)
  ];
});

/* Typewriter */
function typeText() {
  const el = $('#typed'), tok = ++typeToken; el.textContent = '';
  if (reduce) { el.textContent = MESSAGE; return; }
  let i = 0; (function step() { if (tok !== typeToken) return; el.textContent = MESSAGE.slice(0, ++i); if (i < MESSAGE.length) setTimeout(step, MESSAGE[i - 1] === '\n' ? 350 : 38); })();
}

/* Music (your own file: assets/music/song.mp3) */
const audio = $('#song'), mBtn = $('#music'), toastEl = $('#toast');
function toast(t) { toastEl.textContent = t; toastEl.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:80;background:#000a;padding:12px 18px;border-radius:20px;max-width:90%;text-align:center;font-size:.9rem'; clearTimeout(toast.t); toast.t = setTimeout(() => toastEl.style.cssText = 'display:none', 3500); }
function setUI(on) { mBtn.classList.toggle('playing', on); mBtn.setAttribute('aria-pressed', on); mBtn.setAttribute('aria-label', on ? 'Pause song' : 'Play romantic song'); }
function playSong() {
  const t = parseFloat(localStorage.getItem('musicTime')); if (t && !audio.currentTime) audio.addEventListener('loadedmetadata', () => audio.currentTime = t, { once: true });
  audio.play().then(() => { setUI(true); localStorage.setItem('music', '1'); }).catch(() => { setUI(false); toast('Add your song as assets/music/song.mp3 to enable music 🎶'); });
}
mBtn.addEventListener('click', () => { if (audio.paused) playSong(); else { audio.pause(); setUI(false); localStorage.setItem('music', '0'); } });
audio.addEventListener('error', () => setUI(false));
addEventListener('pagehide', () => localStorage.setItem('musicTime', audio.currentTime || 0));

/* 3D tilt + soft parallax (pointer devices) */
document.addEventListener('pointermove', e => {
  const t = e.target.closest?.('.tilt'); $$('.tilt').forEach(x => { if (x !== t) x.style.transform = ''; });
  if (t && e.pointerType === 'mouse' && !reduce) { const r = t.getBoundingClientRect(); t.style.transform = `perspective(600px) rotateY(${((e.clientX - r.left) / r.width - .5) * 14}deg) rotateX(${-((e.clientY - r.top) / r.height - .5) * 14}deg)`; }
});
$$('.screen').forEach(s => s.addEventListener('scroll', () => { s.style.backgroundPosition = `50% ${s.scrollTop * .15}px`; }, { passive: true }));

/* Image fallback helper: any <img data-fallback> */
document.addEventListener('error', e => { const i = e.target; if (i.tagName === 'IMG' && i.dataset.fallback && i.src !== i.dataset.fallback) i.src = i.dataset.fallback; }, true);
setQuote(0);
})();
