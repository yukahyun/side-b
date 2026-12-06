/* ============================================================
   memory slides: edit your content here
   ------------------------------------------------------------
   spotify: the song's link (clicking the cd opens it)
   pos:  where the thing floats on a computer (left/top in %)
   mpos: where it floats on a phone
   ============================================================ */
const MEMORIES = {
  taiwan: {
    card: { num: '01', date: '10.26', stamp: 'a week of humid summer\nadventures in taiwan', printed: true, photo: 'assets/taiwan-photo.jpg' },
    background: 'assets/taiwan-hazy.webp',
    title: 'summer in taiwan',
    date: '10/2026',
    blurb: 'a trip where i woke up excited for each new day. our days were packed with new experiences, yummy cheap bites, and great company :)',
    items: [
      { name: 'the balls', img: 'assets/balls.webp', label: 'location · hayashi dept store',
        note: 'we spent so much time wandering through every floor of this department store, wanting to buy everything we saw. it was such a nice, cool break from the heat and humidity.', z: 5,
        pos: { left: '76%', top: '50%', size: 'min(210px, 30vw)' }, mpos: { left: '76%', top: '67%', size: '36vw' },
        song: { title: 'Oh, My Life', artist: 'Cosmos People', cover: 'assets/cover-ohmylife.jpg', spotify: 'https://open.spotify.com/track/3Tflpdjw8qA8WjYR3FgYmq' } },
      { name: 'the snails', img: 'assets/snails.webp', label: 'location · snail alley',
        note: 'a quiet, maze-like alley full of charming small businesses! we spent a while hunting for snail art (and real snails), and part of me felt like a little kid again.',
        pos: { left: '20%', top: '44%', size: 'min(240px, 34vw)' }, mpos: { left: '24%', top: '68%', size: '38vw' },
        song: { title: 'Maybe Maybe', artist: 'The Chairs', cover: 'assets/cover-maybe.jpg', spotify: 'https://open.spotify.com/track/55e4I1RfHjQT1XAf7glB2J' } },
      { name: 'the surfboards', img: 'assets/surfboards.webp', label: 'location · waiao beach',
        note: 'this was my first time surfing! i never knew something could feel so calming and so frightening at the same time. thankfully the waves were gentle, and i found out i have a great sense of balance!', tilt: '-20deg',
        pos: { left: '30%', top: '74%', size: 'min(380px, 44vw)' }, mpos: { left: '27%', top: '85%', size: '40vw' },
        song: { title: '海浪', artist: 'deca joins', cover: 'assets/cover-hailang.jpg', spotify: 'https://open.spotify.com/track/5EpLeWSwqOG0mZW0R4WdKQ' } },
      { name: 'the lantern', img: 'assets/lantern.webp', label: 'location · jiufen',
        note: 'we took a bus up the steep, winding mountain road to Jiufen, and arrived just in time to catch the sunset (and snap a million photos)',
        pos: { left: '29%', top: '15%', size: 'min(230px, 32vw)' }, mpos: { left: '16%', top: '24%', size: '30vw' },
        song: { title: 'Bluebird', artist: '落日飛車 Sunset Rollercoaster', cover: 'assets/cover-bluebird.jpg', spotify: 'https://open.spotify.com/track/3jgZYDYIEthcx7BrDOzPCl' } },
      { name: 'the walking man', img: 'assets/walking-signal.webp', label: 'location · bar pine松',
        note: "this was without a doubt one of the best bars i've been to. the cocktails were so interesting and well thought out, and the menu design was insanely creative.",
        pos: { left: 'max(79%, calc(50% + 330px))', top: '82%', size: 'min(240px, 32vw)' }, mpos: { left: '75%', top: '86%', size: '34vw' },
        song: { title: 'Vanilla', artist: '落日飛車 Sunset Rollercoaster', cover: 'assets/cover-vanilla.jpg', spotify: 'https://open.spotify.com/track/5GYVRgPzH63t7i0873LwYm' } },
      { name: 'the mirror', img: 'assets/mirror.webp', label: 'location · chengnan village',
        note: "the first full day of our trip. we'd just finished surfing, then had what might be the best bowl of chicken noodle soup of my life, served right in front of someone's home",
        pos: { left: '72%', top: '16%', size: 'min(230px, 30vw)' }, mpos: { left: '81%', top: '24%', size: '30vw' },
        song: { title: 'Finger', artist: 'Elephant Gym', cover: 'assets/cover-finger.jpg', spotify: 'https://open.spotify.com/track/3Of8Z34kYIFKzm025HtkiH' } }
    ]
  }
};
// the 3×3 sheet: a memory id, 'readme', or null for an empty pocket
// homepage: slides scattered like a loose pile. x/y are % of the table, r is the tilt in degrees.
// blank mounts (id null) are empty slides waiting for future memories.
const PAPERS = ['#F6F3EC', '#EDE6D6', '#F9F8F4', '#E8E6E1', '#F3EEE3', '#E4DED2', '#F7F4EE', '#ECE9E3'];
const SCATTER = [
  { id: null,     x: 17, y: 27, r: -17, z: 1, m: { x: 75, y: 16, r: 11 },  print: 'plain',   num: '05', date: 'SEP 81', look: 'sage' },
  { id: null,     x: 43, y: 15, r: 4,   z: 2, m: null,                     print: 'color',   num: '14', date: '' },
  { id: null,     x: 81, y: 21, r: -3,  z: 1, m: { x: 27, y: 52, r: -14 }, print: 'gloss',   num: '17', date: 'JAN 82', look: 'gloss' },
  { id: 'taiwan', x: 34, y: 55, r: -7,  z: 4, m: { x: 29, y: 19, r: -7 },  print: 'side' },
  { id: 'readme', x: 64, y: 47, r: 3,   z: 3, m: { x: 70, y: 45, r: 3 },   print: 'side' },
  { id: null,     x: 13, y: 79, r: 11,  z: 2, m: { x: 25, y: 84, r: 6 },   print: 'blue',    num: '20', date: '', look: 'blue' },
  { id: null,     x: 53, y: 84, r: -12, z: 3, m: { x: 72, y: 77, r: -2 },  print: 'subject', num: '', date: '' },
  { id: null,     x: 85, y: 69, r: 16,  z: 2, m: null,                     print: 'order',   num: '18', date: 'AUG 81', look: 'aged' },
];
// small per-card differences so no two mounts look machine-made: corner radius, age stain, ink offset/fade
const WEAR = [
  { rad: 7,  stain: '22% 80%', ink: [.6, -.4, -.8, .82] },
  { rad: 10, stain: '85% 15%', ink: [-.5, .3, .6, .9] },
  { rad: 6,  stain: '70% 90%', ink: [.3, .5, -.3, .75] },
  { rad: 9,  stain: '10% 20%', ink: [-.4, -.2, .9, .88] },
  { rad: 8,  stain: '90% 60%', ink: [.5, .4, -1.1, .8] },
  { rad: 11, stain: '30% 10%', ink: [-.7, .2, .4, .7] },
  { rad: 6,  stain: '60% 40%', ink: [.2, -.5, -.6, .86] },
  { rad: 9,  stain: '15% 95%', ink: [-.3, .6, 1.2, .78] },
];
function wearStyle(k, bg) {
  const w = WEAR[k % WEAR.length];
  return `background:radial-gradient(ellipse 60% 50% at ${w.stain}, rgba(170,140,90,.09), rgba(170,140,90,0) 70%), ${bg};` +
         `border-radius:${w.rad}px ${w.rad + 1}px ${w.rad - 1}px ${w.rad}px;` +
         `--ink-x:${w.ink[0]}px;--ink-y:${w.ink[1]}px;--ink-r:${w.ink[2]}deg;--ink-a:${w.ink[3]}`;
}
const PRINTS = {
  color:   '<div class="print top low"><b class="soon">COMING SOON</b></div><div class="print bot"><i class="arrow"></i><span>THIS SIDE<br>TOWARD SCREEN</span></div>',
  project: '<div class="print top flip"><span>PROJECT FROM THIS SIDE</span><span>PROJETER DE CE CÔTÉ</span></div>',
  subject: '<div class="print top low"><span>PROJECT FROM THIS SIDE</span></div><div class="print bot lines"><span>SUBJECT ____________</span><span>DATE _______________</span></div>',
  side:    '<div class="print edge"><span>THIS SIDE TOWARD SCREEN</span></div>',
  plain:   '',
  blue:    '<div class="print top low"><b class="soon">COMING SOON</b></div><div class="print bot flip"><span class="wide">COLOUR SLIDE</span></div>',
  gloss:   '<div class="print top low emboss"><span class="wide">COLOR SLIDE</span></div>',
  order:   '<div class="print bot order"><span>ORDER PRINTS FROM SLIDES</span></div>',
};
// mount looks beyond plain paper: plastic, a printed border, older card
const LOOKS = { sage: '#BEC1AE', gloss: '#F7F7F4', blue: '#F2EFE7', aged: '#E5D8BF' };

/* ============================================================ */
const $ = (id) => document.getElementById(id);
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const isPhone = () => window.matchMedia('(max-width: 760px)').matches;

/* ---------- worn paper: each card gets its own seeded texture ---------- */
const CARD_TEX = "<filter id=\"card-tex\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\">\n<feTurbulence type=\"fractalNoise\" baseFrequency=\"0.85\" numOctaves=\"3\" seed=\"5\" result=\"fine\"></feTurbulence>\n<feDiffuseLighting in=\"fine\" lighting-color=\"#FFFFFF\" surfaceScale=\"1.4\" result=\"lit\"><feDistantLight azimuth=\"45\" elevation=\"60\"></feDistantLight></feDiffuseLighting>\n<feTurbulence type=\"fractalNoise\" baseFrequency=\"0.018\" numOctaves=\"2\" seed=\"11\" result=\"mottle\"></feTurbulence>\n<feColorMatrix in=\"mottle\" type=\"matrix\" values=\"0 0 0 0 0.90  0 0 0 0 0.86  0 0 0 0 0.76  0.6 0 0 0 -0.28\" result=\"stain\"></feColorMatrix>\n<feTurbulence type=\"turbulence\" baseFrequency=\"0.04 0.9\" numOctaves=\"1\" seed=\"21\" result=\"fib\"></feTurbulence>\n<feColorMatrix in=\"fib\" type=\"matrix\" values=\"0 0 0 0 0.6  0 0 0 0 0.56  0 0 0 0 0.5  0 0 0 -1.6 0.34\" result=\"fibers\"></feColorMatrix>\n<feMerge result=\"marks\"><feMergeNode in=\"stain\"></feMergeNode><feMergeNode in=\"fibers\"></feMergeNode></feMerge>\n<feBlend in=\"marks\" in2=\"lit\" mode=\"multiply\"></feBlend>\n</filter>";
const WORN_TEX = "<filter id=\"worn-tex\" x=\"0\" y=\"0\" width=\"100%\" height=\"100%\">\n<feTurbulence type=\"fractalNoise\" baseFrequency=\"0.011\" numOctaves=\"3\" seed=\"7\" result=\"big\"></feTurbulence>\n<feColorMatrix in=\"big\" type=\"matrix\" values=\"0 0 0 0 0.93  0 0 0 0 0.9  0 0 0 0 0.84  0 0 0 2.2 -1.15\" result=\"patches\"></feColorMatrix>\n<feTurbulence type=\"fractalNoise\" baseFrequency=\"0.45 0.03\" numOctaves=\"3\" seed=\"3\" result=\"scr\"></feTurbulence>\n<feColorMatrix in=\"scr\" type=\"matrix\" values=\"0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 14 -9.6\" result=\"scratches\"></feColorMatrix>\n<feTurbulence type=\"fractalNoise\" baseFrequency=\"1.6\" numOctaves=\"1\" seed=\"11\" result=\"dust\"></feTurbulence>\n<feColorMatrix in=\"dust\" type=\"matrix\" values=\"0 0 0 0 1  0 0 0 0 0.98  0 0 0 0 0.94  0 0 0 10 -6.9\" result=\"specks\"></feColorMatrix>\n<feMerge><feMergeNode in=\"patches\"></feMergeNode><feMergeNode in=\"specks\"></feMergeNode></feMerge>\n</filter>";
(function makeTextures() {
  let out = '';
  for (let k = 0; k < 10; k++) {
    const seed = (src) => src.replace(/seed="(\d+)"/g, (_, n) => `seed="${+n + k * 17 + 3}"`);
    out += seed(CARD_TEX.replace('id="card-tex"', `id="card-tex-${k}"`)) + seed(WORN_TEX.replace('id="worn-tex"', `id="worn-tex-${k}"`));
  }
  $('fx').insertAdjacentHTML('beforeend', out);
})();
function paper(k) {
  return `<svg class="tex grain-layer" aria-hidden="true"><rect width="100%" height="100%" filter="url(#card-tex-${k})"/></svg>` +
         `<svg class="tex wear-layer" aria-hidden="true"><rect width="100%" height="100%" filter="url(#worn-tex-${k})"/></svg>`;
}
document.querySelectorAll('.card-dark, .card-light').forEach((el, i) => el.insertAdjacentHTML('afterbegin', paper(i === 0 ? 4 : 0)));

/* ---------- sound ---------- */
let ac = null;
function audio() {
  if (!ac) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; ac = new AC(); }
  if (ac.state === 'suspended') ac.resume();
  return ac;
}
function noise(c, dur) {
  const b = c.createBuffer(1, Math.floor(c.sampleRate * dur), c.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = c.createBufferSource(); s.buffer = b; return s;
}
function env(g, t, peak, a, r) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + r); }
function filtered(type, freq, q) { const f = ac.createBiquadFilter(); f.type = type; f.frequency.value = freq; if (q) f.Q.value = q; return f; }
const sfx = {
  tick() { const c = ac; if (!c || c.state !== 'running') return; const t = c.currentTime, s = noise(c, .03), f = filtered('bandpass', 5200, 2), g = c.createGain(); env(g, t, .05, .003, .03); s.connect(f).connect(g).connect(c.destination); s.start(t); s.stop(t + .035); },
  rustle() { const c = audio(); if (!c) return; const t = c.currentTime, s = noise(c, .35), f = filtered('highpass', 1800), g = c.createGain(); env(g, t, .06, .05, .33); s.connect(f).connect(g).connect(c.destination); s.start(t); s.stop(t + .36); },
  snap() { const c = audio(); if (!c) return; const t = c.currentTime; [0, .045].forEach((o, k) => { const s = noise(c, .05), f = filtered('bandpass', k ? 2400 : 3600, 1.4), g = c.createGain(); env(g, t + o, k ? .18 : .3, .003, .045); s.connect(f).connect(g).connect(c.destination); s.start(t + o); s.stop(t + o + .06); }); },
  tap() { const c = audio(); if (!c) return; const t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(950, t); o.frequency.exponentialRampToValueAtTime(480, t + .05); env(g, t, .12, .004, .07); o.connect(g).connect(c.destination); o.start(t); o.stop(t + .08); },
  whir() { const c = audio(); if (!c) return; const t = c.currentTime, o = c.createOscillator(), lp = filtered('lowpass', 600), g = c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(50, t); o.frequency.exponentialRampToValueAtTime(190, t + 1.1); env(g, t, .05, .25, 1.5); o.connect(lp).connect(g).connect(c.destination); o.start(t); o.stop(t + 1.6); const n = noise(c, 1.5), nf = filtered('lowpass', 900), ng = c.createGain(); env(ng, t, .035, .3, 1.4); n.connect(nf).connect(ng).connect(c.destination); n.start(t); n.stop(t + 1.5); },
  lightswitch() { const c = audio(); if (!c) return; const t = c.currentTime;
    [[0, 4200, .55, .012], [.009, 2300, .3, .02]].forEach(([o, fq, v, d]) => { const s = noise(c, d + .02), f = filtered('bandpass', fq, 3), g = c.createGain(); env(g, t + o, v, .001, d); s.connect(f).connect(g).connect(c.destination); s.start(t + o); s.stop(t + o + d + .02); });
    const os = c.createOscillator(), og = c.createGain(); os.type = 'sine'; os.frequency.setValueAtTime(140, t); os.frequency.exponentialRampToValueAtTime(70, t + .06); env(og, t, .35, .002, .07); os.connect(og).connect(c.destination); os.start(t); os.stop(t + .09); },
  swell() { const c = audio(); if (!c) return; const t = c.currentTime, s = noise(c, 1.6), f = c.createBiquadFilter(), g = c.createGain(); f.type = 'lowpass'; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(1600, t + 1.2); env(g, t, .07, .4, 1.5); s.connect(f).connect(g).connect(c.destination); s.start(t); s.stop(t + 1.6); }
};

/* ---------- your recorded swipe, played when a card lifts out ---------- */
const swipeSound = new Audio('assets/swipe.mp3');
swipeSound.preload = 'auto';
const dreamAudio = new Audio('assets/dream-swell.mp3');
dreamAudio.preload = 'auto'; dreamAudio.volume = .9;
function playDream() { try { dreamAudio.currentTime = 0; dreamAudio.play().catch(() => {}); } catch (e) {} }
function stopDream() { try { dreamAudio.pause(); } catch (e) {} }

function playSwipe() {
  try { swipeSound.currentTime = 0; swipeSound.volume = 0.85; const p = swipeSound.play(); if (p) p.catch(() => sfx.rustle()); }
  catch (e) { sfx.rustle(); }
}

/* ---------- the sheet ---------- */
// card labels stay on one line: shrink the handwriting until it fits
function fitStamps() {
  document.querySelectorAll('#grid .stamp.printed').forEach(placeStamp);
  const els = [...document.querySelectorAll('#grid .stamp:not(.printed)')];
  let min = Infinity;
  els.forEach((el) => {
    el.style.fontSize = '';
    let fs = parseFloat(getComputedStyle(el).fontSize);
    while (el.scrollWidth > el.clientWidth + 1 && fs > 9) { fs -= 1; el.style.fontSize = fs + 'px'; }
    min = Math.min(min, fs);
  });
  els.forEach((el) => { el.style.fontSize = min + 'px'; placeStamp(el); });   // every card uses the same size
}
// sit the caption halfway between the photo window and the bottom of the card
function placeStamp(el) {
  const card = el.parentElement, win = card.querySelector('.win');
  if (!win) return;
  const ch = card.offsetHeight, wb = win.offsetTop + win.offsetHeight;
  if (!ch) return;
  el.style.top = ((wb + ch) / 2 / ch * 100).toFixed(2) + '%'; el.style.bottom = 'auto';
}
window.addEventListener('resize', fitStamps);
if (document.fonts) document.fonts.ready.then(fitStamps);
window.addEventListener('load', () => { fitStamps(); setTimeout(fitStamps, 600); });

// tinted film showing through an empty mount's window
function film() { const f = document.createElement('div'); f.className = 'film'; f.setAttribute('aria-hidden', 'true'); return f; }

const tip = () => $('tip');
function showTip(cell, text, e) { $('grid').classList.add('focus'); tip().textContent = text; tip().classList.add('on'); moveTip(cell, e); }
function moveTip(cell, e) {
  const r = cell.getBoundingClientRect();
  const x = r.left + r.width / 2 + (e.clientX - (r.left + r.width / 2)) * .25;
  tip().style.transform = `translate(${x.toFixed(1)}px, ${(r.top - 26).toFixed(1)}px) translate(-50%, -100%)`;
}
function hideTip() { $('grid').classList.remove('focus'); tip().classList.remove('on'); }

// ---------- projector: a soft rectangle of light that grows, its edges breaking into fine dots ----------
let activeProj = null;
function projector(src) {
  const cv = $('proj'), g = cv.getContext('2d');
  const W = window.innerWidth, H = window.innerHeight;
  cv.width = W; cv.height = H; cv.className = 'proj on';
  const MW = W, MH = H;                                           // the dot mask is full size: single-pixel dots
  const mask = document.createElement('canvas'); mask.width = MW; mask.height = MH;
  const mg = mask.getContext('2d');
  const thr = new Float32Array(MW * MH); for (let i = 0; i < thr.length; i++) thr[i] = Math.random();
  const img = new Image(); img.src = src;
  // the picture is softened and colour-graded once, up front, so each frame only has to place it
  let pre = null;
  const prep = () => {
    const sc = Math.min(1, 1600 / img.naturalWidth);
    pre = document.createElement('canvas'); pre.width = Math.round(img.naturalWidth * sc); pre.height = Math.round(img.naturalHeight * sc);
    const pg = pre.getContext('2d'); pg.filter = 'saturate(.88) contrast(.86) brightness(1.06) blur(1px)'; pg.drawImage(img, 0, 0, pre.width, pre.height);
  };
  if (img.complete && img.naturalWidth) prep(); else img.onload = prep;
  let strip = null;                                               // reused pixel buffer for the dotted edges
  // the slide's own shadow on the wall: a soft grey square with the window cut out, made once and scaled
  const MSZ = 512, MPAD = 56, msh = document.createElement('canvas'); msh.width = msh.height = MSZ;
  { const m = msh.getContext('2d'), inner = MSZ - 2 * MPAD;
    m.filter = 'blur(12px)'; m.fillStyle = 'rgb(72,66,60)';
    m.beginPath(); m.roundRect(MPAD, MPAD, inner, inner, 14); m.fill();
    m.filter = 'blur(2.5px)'; m.globalCompositeOperation = 'destination-out';
    m.fillRect(MPAD + inner * .14, MPAD + inner * .22, inner * .72, inner * .5); }
  const st = { l: 0, t: 0, w: 0, h: 0, f: 3, o: 0, b: 1.4, v: 1, so: 0, am: 0 };
  let raf = 0, alive = true, tween = null;
  function draw() {
    g.clearRect(0, 0, W, H);
    if (!pre || st.w < 2) return;
    // the picture, fitted the same way as the page background (cover, 50% 62%)
    const iw = pre.width, ih = pre.height, sc = Math.max(st.w / iw, st.h / ih);
    const sw = st.w / sc, sh = st.h / sc, sx = (iw - sw) * .5, sy = (ih - sh) * .62;
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = st.o;
    if (st.b > 1.4) g.filter = `blur(${(st.b - 1).toFixed(2)}px)`;    // extra blur only while it's still small and focusing
    g.drawImage(pre, sx, sy, sw, sh, st.l, st.t, st.w, st.h);
    g.filter = 'none'; g.globalAlpha = 1;
    // a soft hot spot: light is brightest in the middle and falls off toward the edges
    g.globalCompositeOperation = 'source-atop';
    const cx = st.l + st.w / 2, cy = st.t + st.h / 2, rr = Math.hypot(st.w, st.h) / 2;
    const hot = g.createRadialGradient(cx, cy, rr * .15, cx, cy, rr);
    hot.addColorStop(0, 'rgba(255,246,228,.10)'); hot.addColorStop(1, `rgba(70,55,40,${(.22 * st.v).toFixed(3)})`);
    g.fillStyle = hot; g.fillRect(st.l, st.t, st.w, st.h);
    // edge mask: solid inside, breaking into many fine dots across the feather
    const l = st.l, t = st.t, r = st.l + st.w, b = st.t + st.h, f = Math.max(1, st.f);
    mg.clearRect(0, 0, MW, MH);
    mg.fillStyle = '#000';
    if (r - l > 2 * f && b - t > 2 * f) mg.fillRect(Math.ceil(l + f), Math.ceil(t + f), Math.floor(r - l - 2 * f), Math.floor(b - t - 2 * f));
    const x0 = Math.max(0, Math.floor(l)), x1 = Math.min(MW, Math.ceil(r)), y0 = Math.max(0, Math.floor(t)), y1 = Math.min(MH, Math.ceil(b));
    const band = (bx0, by0, bx1, by1) => {
      bx0 = Math.max(bx0, x0); by0 = Math.max(by0, y0); bx1 = Math.min(bx1, x1); by1 = Math.min(by1, y1);
      const bw = bx1 - bx0, bh = by1 - by0; if (bw <= 0 || bh <= 0) return;
      if (!strip || strip.width < bw || strip.height < bh) strip = mg.createImageData(Math.max(bw, strip ? strip.width : 0), Math.max(bh, strip ? strip.height : 0));
      const id = strip, d = id.data, SW = id.width;
      d.fill(0, 0, SW * bh * 4);
      for (let y = by0; y < by1; y++) {
        const dy = Math.min(y + .5 - t, b - y - .5);
        for (let x = bx0; x < bx1; x++) {
          const dd = Math.min(dy, x + .5 - l, r - x - .5);
          if (dd <= 0) continue;
          const sN = dd / f, o = ((y - by0) * SW + (x - bx0)) * 4 + 3;
          if (sN >= 1 || thr[y * MW + x] < Math.sqrt(sN) * sN ** .05) d[o] = 255;   // dense inside, thinning toward the edge
        }
      }
      mg.putImageData(id, bx0, by0, 0, 0, bw, bh);
    };
    const fi = Math.ceil(f) + 1;
    band(x0, y0, x1, Math.ceil(t) + fi);                   // top
    band(x0, Math.floor(b) - fi, x1, y1);                  // bottom
    band(x0, Math.ceil(t) + fi, Math.ceil(l) + fi, Math.floor(b) - fi);   // left
    band(Math.floor(r) - fi, Math.ceil(t) + fi, x1, Math.floor(b) - fi);  // right
    g.globalCompositeOperation = 'destination-in';
    g.drawImage(mask, 0, 0);
    // behind the picture: the slide's shadow around it, and the dimmer room outside the beam of light
    g.globalCompositeOperation = 'destination-over';
    if (st.so > .005) {
      const mw = st.w / .72, mh = st.h / .5, pad = mw * MPAD / (MSZ - 2 * MPAD), padh = mh * MPAD / (MSZ - 2 * MPAD);
      g.globalAlpha = st.so;
      g.drawImage(msh, st.l - .14 * mw - pad, st.t - .22 * mh - padh, mw + 2 * pad, mh + 2 * padh);
      g.globalAlpha = 1;
    }
    if (st.am > .005) {
      const beam = g.createRadialGradient(cx - st.w * .2, cy - st.h * .2, rr * .6, cx, cy, Math.max(W, H) * .9);
      beam.addColorStop(0, 'rgba(60,55,50,0)'); beam.addColorStop(1, `rgba(60,55,50,${st.am.toFixed(3)})`);
      g.fillStyle = beam; g.fillRect(0, 0, W, H);
    }
    g.globalCompositeOperation = 'source-over';
  }
  const ease = (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  function loop(now) {
    if (!alive) return;
    if (tween) {
      const k = tween.dur ? Math.min(1, (now - tween.start) / tween.dur) : 1, e = ease(k);
      for (const key in tween.to) st[key] = tween.from[key] + (tween.to[key] - tween.from[key]) * e;
      if (k >= 1) { const done = tween.done; tween = null; done(); }
    }
    draw(); raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);
  const api = {
    set(r, f, o, b) { Object.assign(st, r, { f, o, b }); },
    to(target, dur) {
      return new Promise((done) => {
        if (tween) tween.done();
        const from = {}; for (const key in target) from[key] = st[key];
        tween = { from, to: target, dur, start: performance.now(), done };
      });
    },
    dark() { if (tween) { const d = tween.done; tween = null; d(); } Object.assign(st, { so: 0, am: 0, o: Math.max(st.o, .95), v: .4 }); cv.classList.add('lit-dark'); },
    stop() { alive = false; cancelAnimationFrame(raf); if (tween) tween.done(); tween = null; cv.className = 'proj'; g.clearRect(0, 0, W, H); },
  };
  if (activeProj) activeProj.stop();
  activeProj = api;
  return api;
}

let landed = 0;
function buildGrid() {
  const grid = $('grid');
  SCATTER.forEach((spot, k) => {
    const id = spot.id;
    const cell = document.createElement('div');
    cell.className = 'cell' + (spot.m ? '' : ' desk-only');
    cell.style.setProperty('--x', spot.x + '%'); cell.style.setProperty('--y', spot.y + '%'); cell.style.setProperty('--r', spot.r + 'deg');
    if (spot.m) { cell.style.setProperty('--mx', spot.m.x + '%'); cell.style.setProperty('--my', spot.m.y + '%'); cell.style.setProperty('--mr', spot.m.r + 'deg'); }
    cell.style.zIndex = spot.z;
    // where this slide starts on landing: floating somewhere in 3D space above the table
    const rnd = (a, b) => a + Math.random() * (b - a);
    cell.style.setProperty('--sx', rnd(-260, 260).toFixed(0) + 'px');
    cell.style.setProperty('--sy', rnd(-320, -60).toFixed(0) + 'px');
    cell.style.setProperty('--sz', rnd(180, 520).toFixed(0) + 'px');
    cell.style.setProperty('--rx', rnd(-55, 55).toFixed(0) + 'deg');
    cell.style.setProperty('--ry', rnd(-65, 65).toFixed(0) + 'deg');
    cell.style.setProperty('--r0', rnd(-90, 90).toFixed(0) + 'deg');
    cell.style.setProperty('--delay', (rnd(0, 380) + k * 70).toFixed(0) + 'ms');
    const dur = rnd(2200, 2900), delay = parseFloat(cell.style.getPropertyValue('--delay'));
    cell.style.setProperty('--dur', dur.toFixed(0) + 'ms');
    landed = Math.max(landed, delay + dur);
    if (!id) cell.classList.add('is-blank');
    const paperBg = PAPERS[k % PAPERS.length];

    if (!id) {                                       // an empty mount: printed, numbered, no photo yet
      const blank = document.createElement('div');
      blank.className = 'slide card-light blank' + (spot.look ? ' m-' + spot.look : ''); blank.setAttribute('aria-hidden', 'true');
      blank.style.cssText = wearStyle(k, LOOKS[spot.look] || paperBg);
      const extras = (spot.look === 'sage' || spot.look === 'gloss') ? '<i class="rim"></i><i class="rivets"></i>' : '';
      blank.innerHTML = paper(k) + extras + PRINTS[spot.print] + `<div class="labels stamped"><span>${spot.num || ''}</span><span>MM/YY</span></div>`;
      cell.append(film(), blank); grid.append(cell); return;
    }

    const btn = document.createElement('button');
    btn.type = 'button';
    let inner = '';
    if (id === 'readme') {                         // a folded note in the same grid paper as the handwritten letter
      btn.className = 'slide folded';
      btn.setAttribute('aria-label', 'Open read me');
      inner = '<img src="assets/readme-fold.webp" alt="" draggable="false">';
    } else {
      btn.className = 'slide card-light';
      btn.style.cssText = wearStyle(k, paperBg);
      inner = paper(k) + PRINTS[spot.print];
      const c = MEMORIES[id].card;
      btn.setAttribute('aria-label', 'Open memory: ' + MEMORIES[id].title);
      inner += `<div class="labels stamped" aria-hidden="true"><span>${c.num}</span><span>${c.date}</span></div><div class="win"><img src="${c.photo}" alt=""><span class="holo"></span></div><p class="stamp${c.printed ? ' printed' : ''}" aria-hidden="true">${c.stamp}</p>`;
    }
    btn.innerHTML = inner;
    // a mount with an open window: the film sits behind it and both move together on hover
    let mover = btn;
    if (btn.classList.contains('holed')) {
      mover = document.createElement('div'); mover.className = 'mount';
      const f = film(); f.addEventListener('click', () => btn.click());
      mover.append(f, btn); cell.append(mover);
    } else cell.append(btn);
    grid.append(cell);

    const holo = btn.querySelector('.holo');
    const reset = () => { if (cell.dataset.busy) return; mover.style.transform = ''; btn.classList.remove('up'); cell.classList.remove('lifted'); };
    cell.addEventListener('pointermove', (e) => {
      if (cell.dataset.busy || e.pointerType !== 'mouse') return;
      const r = cell.getBoundingClientRect();
      const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      const y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      if (!btn.classList.contains('up')) sfx.tick();
      cell.classList.add('lifted'); btn.classList.add('up');
      mover.style.transform = `translateY(-10px) perspective(800px) rotateX(${((.5 - y) * 12).toFixed(2)}deg) rotateY(${((x - .5) * 14).toFixed(2)}deg) scale(1.06)`;
      if (holo) holo.style.background = `radial-gradient(circle at ${Math.round(x * 100)}% ${Math.round(y * 100)}%, rgba(255,255,255,.55), rgba(255,255,255,0) 38%)`;
    });
    cell.addEventListener('pointerleave', () => { reset(); hideTip(); });
    // hover focus: the rest of the pile goes soft and a small label floats above this one
    const tipText = id === 'readme' ? 'read me' : MEMORIES[id].title;
    cell.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !cell.dataset.busy) showTip(cell, tipText, e); });
    cell.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !cell.dataset.busy) moveTip(cell, e); });
    btn.addEventListener('click', () => {
      if (id === 'readme') openReadme();
      else enterMemory(id, cell, btn, k);
    });
  });
}

/* ---------- read me ---------- */
function openReadme() { playSwipe(); $('readme').hidden = false; $('readme-close').focus(); }
function closeReadme() { sfx.tap(); $('readme').hidden = true; }
$('readme-close').addEventListener('click', closeReadme);
$('readme').addEventListener('click', (e) => { if (e.target === $('readme') || e.target === $('readme').firstElementChild) closeReadme(); });

/* ---------- memory scene ---------- */
let current = null, track = -1, busy = false, lastCell = null, lastBtn = null;

function setRect(el, r) { el.style.left = r.l + 'px'; el.style.top = r.t + 'px'; el.style.width = r.w + 'px'; el.style.height = r.h + 'px'; }

async function enterMemory(id, cell, btn, k) {
  if (busy) return; busy = true;
  const m = MEMORIES[id]; current = m; lastCell = cell; lastBtn = btn;
  playSwipe();
  document.body.classList.remove('on-home'); hideTip();
  playDream();                                        // starts with 1.4s of quiet, so the swell begins as the card lands
  $('hazy').src = m.background;                       // load the street early so it's ready under the dots
  cell.dataset.busy = '1'; cell.classList.add('lifted');
  btn.style.transform = 'translateY(-14px) scale(1.08)';
  await wait(420);

  // the flying slide is a copy of the card: same paper tone, printing and tilt
  const br = btn.getBoundingClientRect(), bw = btn.offsetWidth * 1.08, bh = btn.offsetHeight * 1.08;
  const tilt = getComputedStyle(cell).getPropertyValue(isPhone() ? '--mr' : '--r').trim() || '0deg';
  const fly = $('fly');
  fly.querySelectorAll('.tex, .print').forEach((t) => t.remove());
  fly.insertAdjacentHTML('afterbegin', paper(k));
  btn.querySelectorAll('.print').forEach((pr) => fly.append(pr.cloneNode(true)));
  fly.style.background = btn.style.background; fly.style.borderRadius = btn.style.borderRadius;
  $('fly-num').textContent = m.card.num; $('fly-date').textContent = m.card.date; $('fly-stamp').textContent = m.card.stamp; $('fly-stamp').className = 'stamp' + (m.card.printed ? ' printed' : ''); $('fly-img').src = m.card.photo;
  const gs = cell.querySelector('.stamp'); if (gs) { $('fly-stamp').style.fontSize = gs.style.fontSize; $('fly-stamp').style.top = gs.style.top; $('fly-stamp').style.bottom = gs.style.bottom; }
  fly.className = 'flyslide card-light'; fly.style.transition = 'none';
  setRect(fly, { l: br.left + br.width / 2 - bw / 2, t: br.top + br.height / 2 - bh / 2, w: bw, h: bh });
  fly.style.transform = `rotate(${tilt})`;
  $('memory').hidden = false; $('memory').classList.remove('closing');
  btn.style.visibility = 'hidden';
  void fly.offsetWidth; fly.style.transition = '';
  const vw = window.innerWidth, vh = window.innerHeight, S = Math.min(380, vw * .62, vh * .62);
  const C = { l: (vw - S) / 2, t: (vh - S) / 2, w: S, h: S };
  setRect(fly, C); fly.style.transform = 'rotate(0deg)'; fly.classList.add('centered');
  // the rest of the homepage fades to white as the card flies in
  $('veil').classList.add('on');
  await wait(860);
  // the slide is held up to the light: a small rectangle of the place appears on the wall behind it
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pw0 = S * 1.05, ph0 = pw0 / 1.42;
  const P = projector(m.background);
  const pl = C.l + S / 2 - pw0 / 2 - S * .5, pt = C.t + S / 2 - ph0 / 2 - S * .36;
  P.set({ l: pl + 26, t: pt + 18, w: pw0 * .96, h: ph0 * .96 }, .5, 0, 7);   // crisp edges to begin with
  (async () => {
    if (reduce) { await P.to({ l: pl, t: pt, w: pw0, h: ph0, o: .82, b: 1.4, so: .3, am: .08 }, 0); return; }
    await P.to({ o: .34, b: 6, so: .12, am: .03 }, 160);      // the light catches the slide, flickering
    await P.to({ o: .14, so: .05, am: .01 }, 110);
    await P.to({ o: .55, b: 5, so: .2, am: .05 }, 220);
    await P.to({ o: .42, so: .16, am: .04 }, 120);
    await P.to({ l: pl, t: pt, w: pw0, h: ph0, o: .82, b: 1.3, so: .3, am: .08 }, 1100);   // it drifts with the hand and comes into focus
  })();

  // timed to the soundtrack: the slide is lowered on the first swell while the projection grows,
  // its edges breaking into fine dots, until it fills the room and becomes the place itself.
  $('mem-title').textContent = m.title; $('mem-date').textContent = m.date; $('mem-blurb').textContent = m.blurb;
  setTrack(-1, true);
  await wait(1700);
  // click: the room lights go off. The wall goes black, the slide is gone, only its picture is left glowing
  sfx.lightswitch();
  $('veil').classList.add('dark');
  fly.style.transition = 'none'; fly.style.visibility = 'hidden'; fly.style.display = 'none';
  P.dark();
  await wait(reduce ? 0 : 650);
  // the objects of the place appear inside the projection, small, and float outward with it as it grows
  const items = $('items'), scene = $('scene');
  buildItems(m);
  scene.classList.add('early'); scene.hidden = false;
  items.style.transition = 'none'; items.style.transformOrigin = '0 0';
  items.style.transform = `translate(${pl}px, ${pt}px) scale(${pw0 / vw}, ${ph0 / vh})`;
  void items.offsetWidth;
  items.style.transition = reduce ? 'none' : 'transform 3.4s cubic-bezier(.65,0,.35,1)';
  items.style.transform = '';
  const grow = P.to({ l: 0, t: 0, w: vw, h: vh, f: Math.min(vw, vh) * .22, o: 1, b: .6 }, reduce ? 0 : 3400);   // it grows to fill the dark room
  await wait(reduce ? 0 : 2300);
  const h = $('hazy'); h.classList.add('slow', 'on');          // and slowly becomes the place itself
  await wait(450);
  scene.classList.remove('early'); void scene.offsetWidth; scene.classList.add('loaded');   // the player and tag arrive last
  await grow; await wait(1800);
  items.style.transition = '';
  P.stop();
  fly.classList.add('gone');
  h.classList.add('dolly');
  $('explore').focus({ preventScroll: true });
  busy = false;
}

// grains: an SVG noise mask whose threshold moves, so an element appears or breaks up in fine dots
let grainN = 0;
function grain(el, mode, dur, seed) {
  return new Promise((done) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { done(); return; }
    const id = 'gr' + (++grainN);
    const f = $('dis').cloneNode(true);
    f.id = id; f.querySelector('feTurbulence').setAttribute('seed', String(seed || grainN * 7));
    const fn = f.querySelector('feFuncA'); fn.removeAttribute('id');
    $('fx').append(f);
    const set = (c) => fn.setAttribute('intercept', String(1 - 14 * c));  // grains whose noise is below c are hidden
    set(mode === 'in' ? .92 : .18);
    el.style.filter = `url(#${id})`;
    const start = performance.now();
    (function frame(now) {
      const t = Math.min(1, (now - start) / dur);
      set(mode === 'in' ? .92 - t * .74 : .18 + t * .74);
      if (t < 1) { requestAnimationFrame(frame); return; }
      if (mode === 'in') el.style.filter = '';
      f.remove(); done();
    })(start);
  });
}

function crumble(el, dur) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.classList.add('gone'); return; }
  grain(el, 'out', dur || 1000, 7).then(() => { el.style.transition = 'none'; el.classList.add('gone'); el.style.visibility = 'hidden'; el.style.filter = ''; });
}

// the background appears one fine grain at a time
async function dreamIn(src) {
  const cv = $('dream');
  const W = Math.round(window.innerWidth), H = Math.round(window.innerHeight);
  try { await src.decode(); } catch (e) {}
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !src.naturalWidth) return;
  cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  const iw = src.naturalWidth, ih = src.naturalHeight, sc = Math.max(W / iw, H / ih);
  const dw = iw * sc, dh = ih * sc;
  g.drawImage(src, (W - dw) * .5, (H - dh) * .62, dw, dh);   // same framing as the real background
  const img = g.getImageData(0, 0, W, H), px = img.data, n = W * H;
  const thr = new Float32Array(n);
  for (let q = 0; q < n; q++) { thr[q] = Math.random(); px[q * 4 + 3] = 0; }
  g.putImageData(img, 0, 0);
  cv.className = 'dream on';
  const DUR = 1300, SOFT = .12, start = performance.now();
  await new Promise((done) => {
    (function frame(now) {
      const t = Math.min(1, (now - start) / DUR) * (1 + SOFT);
      for (let q = 0; q < n; q++) {
        const a = (t - thr[q]) / SOFT;                    // each grain fades in over a short moment
        px[q * 4 + 3] = a >= 1 ? 255 : a <= 0 ? 0 : a * 255;
      }
      g.putImageData(img, 0, 0);
      if (t < 1 + SOFT) requestAnimationFrame(frame); else done();
    })(start);
  });
}

async function exitMemory() {
  stopDream();
  document.body.classList.add('on-home');
  if (busy) return; busy = true;
  sfx.tap(); stopSpotify();
  $('memory').classList.add('closing');
  await wait(700);
  $('dream').className = 'dream'; if (activeProj) { activeProj.stop(); activeProj = null; }
  const f = $('fly'); f.style.filter = ''; f.style.visibility = ''; f.style.transition = ''; f.style.transform = ''; f.style.opacity = ''; f.style.display = '';
  $('memory').hidden = true; $('scene').hidden = true; $('scene').classList.remove('loaded');
  $('veil').classList.remove('on', 'dark'); $('scene').classList.remove('early'); $('items').style.transform = ''; $('items').style.transition = ''; $('hazy').className = 'hazy'; $('zoom').className = 'zoom'; $('zoom').removeAttribute('style');
  $('items').innerHTML = '';
  if (lastBtn) { lastBtn.style.visibility = ''; lastBtn.style.transform = ''; lastBtn.classList.remove('up'); }
  if (lastCell) { delete lastCell.dataset.busy; lastCell.classList.remove('lifted'); }
  current = null; busy = false;
  if (lastBtn) lastBtn.focus({ preventScroll: true });
}
$('explore').addEventListener('click', exitMemory);
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (!$('readme').hidden) closeReadme();
  else if (current) exitMemory();
});

/* ---------- floating things ---------- */
const DRIFT = [
  { dx: 23, ax: 34, dy: 13, ay: 20, sw: 9, rot: 3 }, { dx: 29, ax: 26, dy: 17, ay: 26, sw: 12, rot: 2.2 },
  { dx: 19, ax: 40, dy: 11, ay: 16, sw: 10, rot: 3.6 }, { dx: 31, ax: 22, dy: 19, ay: 28, sw: 14, rot: 1.6 },
  { dx: 26, ax: 30, dy: 15, ay: 22, sw: 11, rot: 2.8 }, { dx: 21, ax: 36, dy: 12, ay: 18, sw: 8, rot: 3.2 },
  { dx: 27, ax: 28, dy: 16, ay: 24, sw: 13, rot: 2.4 }
];
function buildItems(m) {
  const wrap = $('items'); wrap.innerHTML = '';
  const phone = isPhone();
  m.items.forEach((it, i) => {
    const p = phone ? it.mpos : it.pos, d = DRIFT[i % DRIFT.length];
    const el = document.createElement('div');
    el.className = 'mitem';
    el.style.left = p.left; el.style.top = p.top; el.style.width = p.size;
    if (it.tilt) el.style.rotate = it.tilt;
    el.style.zIndex = it.z || 3;
    const songLabel = `${it.song.title} — ${it.song.artist}`;
    el.innerHTML = `
      <div class="mitem-in">
        <div class="dx" style="animation-duration:${d.dx}s;animation-delay:${-i * 4.3}s;--ax:${d.ax}px">
          <div class="dy" style="animation-duration:${d.dy}s;animation-delay:${-i * 2.9}s;--ay:${d.ay}px">
            <div class="sw" style="animation-duration:${d.sw}s;animation-delay:${-i * 1.7}s;--rot:${d.rot}deg">
              <div class="mwrap">
                <button class="mbtn" type="button" aria-label="Play ${songLabel} (${it.name})"><img src="${it.img}" alt=""></button>
              </div>
            </div>
          </div>
        </div>
      </div>`;
    const b = el.querySelector('.mbtn');
    b.addEventListener('pointerenter', () => { if (!el.classList.contains('hot')) sfx.tick(); el.classList.add('hot'); });
    b.addEventListener('pointerleave', () => el.classList.remove('hot'));
    b.addEventListener('focus', () => el.classList.add('hot'));
    b.addEventListener('blur', () => el.classList.remove('hot'));
    b.addEventListener('click', () => { if (track !== i) setTrack(i); });
    wrap.append(el);
  });
  // each object gathers out of fine dots, one after another in a loose random order
  const order = [...wrap.children].sort(() => Math.random() - .5);
  order.forEach((el, n) => {
    const inner = el.querySelector('.mitem-in');
    inner.classList.add('dotin');
    setTimeout(() => { inner.style.opacity = '1'; grain(inner, 'in', 1100 + Math.random() * 400, 11 + n * 5); }, 150 + n * 180 + Math.random() * 120);
  });
}

/* ---------- spotify player (inside the tag) ---------- */
let spApi = null, spCtl = null, spWanted = null;
window.onSpotifyIframeApiReady = (api) => { spApi = api; if (spWanted) playSpotify(spWanted); };
const spUri = (link) => { const m = String(link || '').match(/track[/:]([A-Za-z0-9]{22})/); return m ? 'spotify:track:' + m[1] : ''; };
function playSpotify(link) {
  const uri = spUri(link);
  $('sp-wrap').hidden = !uri;
  if (!uri) { if (spCtl) spCtl.pause(); return; }
  spWanted = link;
  if (!spApi) return;                       // script still loading; plays when ready
  if (!spCtl) {
    spApi.createController($('sp-embed'), { uri, width: '100%', height: 80 }, (c) => {
      spCtl = c;
      c.addListener('ready', () => c.play());
    });
  } else {
    spCtl.loadUri(uri);
    setTimeout(() => spCtl.play(), 350);
  }
}
function stopSpotify() { spWanted = null; if (spCtl) spCtl.pause(); }

/* ---------- cd player + tag ---------- */
let flipT1 = null, flipT2 = null, discT = null;
// shrink the player + tag just enough that the tag (with room for the spotify player) fits on short screens
function fitPlayer() {
  const col = document.querySelector('.playercol');
  if (!col || isPhone()) { if (col) col.style.scale = ''; return; }
  col.style.scale = '';
  const r = col.getBoundingClientRect();
  const spare = $('sp-wrap').hidden ? 92 : 0;        // keep space for the player so nothing jumps when it appears
  const need = r.height + spare, room = window.innerHeight - r.top - 16;
  col.style.scale = need > room ? String(Math.max(.6, room / need)) : '';
}
window.addEventListener('resize', fitPlayer);

function fillTag(i) {
  if (i < 0) { $('tag-idle').hidden = false; $('tag-playing').hidden = true; $('sp-wrap').hidden = true; fitPlayer(); return; }
  const it = current.items[i];
  $('np-label').textContent = it.label || ''; $('np-label').hidden = !it.label; $('np-note').textContent = it.note;
  $('tag-idle').hidden = true; $('tag-playing').hidden = false;
  // the story eases in once the tag has turned around
  ['np-label', 'np-note'].forEach((id) => { const el = $(id); el.classList.remove('story-in'); void el.offsetWidth; el.classList.add('story-in'); });
  fitPlayer();
}
function setTrack(i, silent) {
  track = i;
  document.querySelectorAll('.mitem').forEach((el, k) => el.classList.toggle('sel', k === i));
  clearTimeout(flipT1); clearTimeout(flipT2); clearTimeout(discT);
  const disc = $('disc'), link = $('disc-link');
  if (i < 0) {
    disc.hidden = true; $('sheen').hidden = true; link.hidden = true; $('spindle').hidden = false;
    fillTag(-1);
    return;
  }
  const it = current.items[i];
  if (!silent) sfx.rustle();
  // the tag spins on its string; the words change while it's edge-on
  const flip = $('tag-flip');
  flip.classList.remove('flip'); void flip.offsetWidth; flip.classList.add('flip');
  playSpotify(it.song.spotify);
  flipT1 = setTimeout(() => fillTag(i), 340);
  flipT2 = setTimeout(() => flip.classList.remove('flip'), 760);
  // the cd rolls in from the right, inside the hole
  disc.hidden = true; void disc.offsetWidth;
  $('disc-img').src = it.song.cover;
  disc.hidden = false; $('sheen').hidden = false; $('spindle').hidden = true;
  link.hidden = !it.song.spotify;
  link.href = it.song.spotify || '#';
  link.setAttribute('aria-label', `Open ${it.song.title} by ${it.song.artist} on Spotify`);
  discT = setTimeout(() => { sfx.snap(); setTimeout(sfx.whir, 140); }, 860);
}

buildGrid(); fitStamps();
setTimeout(() => $('grid').classList.add('settled'), window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : landed + 150);
