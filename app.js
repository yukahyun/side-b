/* ============================================================
   memory slides: edit your content here
   ------------------------------------------------------------
   spotify: the song's link (clicking the cd opens it)
   pos:  where the thing floats on a computer (left/top in %)
   mpos: where it floats on a phone
   ============================================================ */
const MEMORIES = {
  sapporo: {
    card: { num: '02', date: '02.26', stamp: 'snowboarding in japan', printed: true, photo: 'assets/sapporo-photo.jpg', pos: '50% 50%' },
    background: 'assets/sapporo-hazy.webp',
    match: true,      // the background is the same frame as the card photo: line them up exactly
    title: 'snowboarding in japan',
    date: '02.2026',
    blurb: '',
    cat: false,       // no cat on this page's cd player
    phoneH: 920,
    items: [
      // songs, places and stories still to come: each object turns the tag but plays nothing yet
      { name: 'the car', img: 'assets/sapporo-car.webp', label: '', note: '', z: 5,
        song: { title: 'Can You Understand', artist: 'Mind Combined, PEEJAY, JINBO the SuperFreak', cover: 'https://i.scdn.co/image/ab67616d00001e02032def96150e601d1d5963c3', spotify: 'https://open.spotify.com/track/79TRgOuTN7HkVSPQniV7Sb' },
        pos: { left: '23%', top: '72%', size: 'min(360px, 34vw)' }, mpos: { left: '28%', top: '71%', size: '48vw' } },
      { name: 'the vending machines', img: 'assets/sapporo-vending.webp', label: '', note: '', z: 4,
        pos: { left: 'max(76%, calc(50% + 320px))', top: '76%', size: 'min(400px, 38vw)' }, mpos: { left: '72%', top: '88%', size: '50vw' } },
      { name: 'the marbles', img: 'assets/sapporo-marbles.webp', label: '', note: '', z: 3,
        song: { title: 'Teenage Blue', artist: 'Dreamgirl', cover: 'https://i.scdn.co/image/ab67616d00001e02b25c40c873df70e28499c495', spotify: 'https://open.spotify.com/track/6oWXWkwHKREYlBNuBCitFP' },
        pos: { left: '74%', top: '22%', size: 'min(250px, 26vw)' }, mpos: { left: '85%', top: '18%', size: '28vw' } },
      { name: 'the lemon drink', img: 'assets/sapporo-lemon.webp', label: '', note: '', z: 2, tilt: '8deg',
        pos: { left: '24%', top: '27%', size: 'min(300px, 24vw)' }, mpos: { left: '13%', top: '18%', size: '40vw' } },
      { name: 'the bear', img: 'assets/sapporo-bear.webp', label: '', note: '', z: 4, tilt: '-6deg',
        pos: { left: 'max(88%, calc(50% + 420px))', top: '46%', size: 'min(190px, 15vw)' }, mpos: { left: '76%', top: '73%', size: '30vw' } },
    ],
  },
  taiwan: {
    card: { num: '01', date: '10.26', stamp: 'summer days in taiwan', printed: true, photo: 'assets/taiwan-photo.jpg' },
    background: 'assets/taiwan-hazy.webp',
    phoneH: 1000,     // on phones the page scrolls a little so the tag can stay readable above the lower objects
    title: 'summer days in taiwan',
    date: '10.2026',
    blurb: 'pushed off the start of fall by spending a hot, humid week in taiwan. my days were filled with cheap yummy bites, fun adventures, and great company :) it was quite a healing trip, and the perfect way to close out my summer.',
    items: [
      { name: 'the balls', img: 'assets/balls.webp', label: 'location · hayashi dept store',
        note: 'we spent so much time wandering through every floor of this department store, wanting to buy everything we saw. it was such a nice, cool break from the heat and humidity.', z: 5,
        pos: { left: '76%', top: '50%', size: 'min(210px, 30vw)' }, mpos: { left: '76%', top: '69%', size: '36vw' },
        song: { title: 'Oh, My Life', artist: 'Cosmos People', cover: 'assets/cover-ohmylife.jpg', spotify: 'https://open.spotify.com/track/3Tflpdjw8qA8WjYR3FgYmq' } },
      { name: 'the snails', img: 'assets/snails.webp', label: 'location · snail alley',
        note: 'a quiet, maze-like alley full of charming small businesses! we spent a while hunting for snail art (and real snails), and part of me felt like a little kid again.',
        pos: { left: '20%', top: '44%', size: 'min(240px, 34vw)' }, mpos: { left: '24%', top: '70%', size: '38vw' },
        song: { title: 'Maybe Maybe', artist: 'The Chairs', cover: 'assets/cover-maybe.jpg', spotify: 'https://open.spotify.com/track/55e4I1RfHjQT1XAf7glB2J' } },
      { name: 'the surfboards', img: 'assets/surfboards.webp', label: 'location · waiao beach',
        note: 'this was my first time surfing! i never knew something could feel so calming and so frightening at the same time. thankfully the waves were gentle, and i found out i have a great sense of balance!', tilt: '-20deg',
        pos: { left: '30%', top: '74%', size: 'min(380px, 44vw)' }, mpos: { left: '27%', top: '88%', size: '40vw' },
        song: { title: '海浪', artist: 'deca joins', cover: 'assets/cover-hailang.jpg', spotify: 'https://open.spotify.com/track/5EpLeWSwqOG0mZW0R4WdKQ' } },
      { name: 'the lantern', img: 'assets/lantern.webp', label: 'location · jiufen',
        note: 'we took a bus up the steep, winding mountain road to Jiufen, and arrived just in time to catch the sunset (and snap a million photos)',
        pos: { left: '29%', top: '15%', size: 'min(230px, 32vw)' }, mpos: { left: '16%', top: '18%', size: '30vw' },
        song: { title: 'Bluebird', artist: '落日飛車 Sunset Rollercoaster', cover: 'assets/cover-bluebird.jpg', spotify: 'https://open.spotify.com/track/3jgZYDYIEthcx7BrDOzPCl' } },
      { name: 'the walking man', img: 'assets/walking-signal.webp', label: 'location · bar pine松',
        note: "this was without a doubt one of the best bars i've been to. the cocktails were so interesting and well thought out, and the menu design was insanely creative.",
        pos: { left: 'max(79%, calc(50% + 330px))', top: '82%', size: 'min(240px, 32vw)' }, mpos: { left: '75%', top: '89%', size: '34vw' },
        song: { title: 'Vanilla', artist: '落日飛車 Sunset Rollercoaster', cover: 'assets/cover-vanilla.jpg', spotify: 'https://open.spotify.com/track/5GYVRgPzH63t7i0873LwYm' } },
      { name: 'the mirror', img: 'assets/mirror.webp', label: 'location · chengnan village',
        note: "the first full day of our trip. we'd just finished surfing, then had what might be the best bowl of chicken noodle soup of my life, served right in front of someone's home",
        pos: { left: '72%', top: '16%', size: 'min(230px, 30vw)' }, mpos: { left: '84%', top: '18%', size: '30vw' },
        song: { title: 'Finger', artist: 'Elephant Gym', cover: 'assets/cover-finger.jpg', spotify: 'https://open.spotify.com/track/3Of8Z34kYIFKzm025HtkiH' } }
    ]
  }
};
// the 3×3 sheet: a memory id, 'readme', or null for an empty pocket
// homepage: slides scattered like a loose pile. x/y are % of the table, r is the tilt in degrees.
// blank mounts (id null) are empty slides waiting for future memories.
const PAPERS = ['#F6F3EC', '#EDE6D6', '#F9F8F4', '#E8E6E1', '#F3EEE3', '#E4DED2', '#F7F4EE', '#ECE9E3'];
// slides in focus whose memory page isn't built yet: shown on the pile, not openable
const UPCOMING = {
  paris: { title: 'sur la seine', card: { num: '03', date: '10.25', stamp: 'sur la seine', printed: true, photo: 'assets/paris-photo.jpg', pos: '50% 44%', bw: true } },
};
const SCATTER = [
  { id: null,     x: 17, y: 27, r: -17, z: 1, m: { x: 75, y: 16, r: 11 },  print: 'plain',   num: '05', date: 'SEP 81', look: 'sage' },
  { id: null,     x: 43, y: 15, r: 4,   z: 2, m: null,                     print: 'color',   num: '14', date: '' },
  { id: 'paris',  x: 81, y: 21, r: -3,  z: 1, m: { x: 27, y: 52, r: -14 }, print: 'side' },
  { id: 'taiwan', x: 34, y: 55, r: -7,  z: 4, m: { x: 29, y: 19, r: -7 },  print: 'side' },
  { id: 'readme', x: 64, y: 47, r: 3,   z: 3, m: { x: 70, y: 45, r: 3 },   print: 'side' },
  { id: null,     x: 13, y: 79, r: 11,  z: 2, m: { x: 25, y: 84, r: 6 },   print: 'blue',    num: '20', date: '', look: 'blue' },
  { id: 'sapporo', x: 53, y: 84, r: -12, z: 3, m: { x: 72, y: 77, r: -2 }, print: 'side' },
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
let muted = false; try { muted = localStorage.getItem('sideb-muted') === '1'; } catch (e) {}
function audio() {
  if (muted) return null;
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
  swell() { const c = audio(); if (!c) return; const t = c.currentTime, s = noise(c, 1.6), f = c.createBiquadFilter(), g = c.createGain(); f.type = 'lowpass'; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(1600, t + 1.2); env(g, t, .07, .4, 1.5); s.connect(f).connect(g).connect(c.destination); s.start(t); s.stop(t + 1.6); }
};

/* ---------- your recorded swipe, played when a card lifts out ---------- */
const swipeSound = new Audio('assets/swipe.mp3');
swipeSound.preload = 'auto';
const dreamAudio = new Audio('assets/dream-swell.mp3');
dreamAudio.preload = 'auto'; dreamAudio.volume = .9;
function playDream() { if (muted) return; try { dreamAudio.currentTime = 0; dreamAudio.play().catch(() => {}); } catch (e) {} }
function stopDream() { try { dreamAudio.pause(); } catch (e) {} }

function playSwipe() {
  if (muted) return;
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
    if (id) { btn.dataset.id = id; btn.dataset.k = k; }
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
      const mem = MEMORIES[id] || UPCOMING[id], c = mem.card;
      btn.setAttribute('aria-label', UPCOMING[id] ? mem.title + ' (coming soon)' : 'Open memory: ' + mem.title);
      inner += `<div class="labels stamped" aria-hidden="true"><span>${c.num}</span><span>${c.date}</span></div><div class="win"><img src="${c.photo}" alt="" style="${c.pos ? `object-position:${c.pos};` : ''}${c.bw ? 'filter:grayscale(1) contrast(.6) brightness(1.2) blur(.4px)' : ''}"><span class="holo"></span></div><p class="stamp${c.printed ? ' printed' : ''}" aria-hidden="true">${c.stamp}</p>`;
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
    const tipText = id === 'readme' ? 'read me' : UPCOMING[id] ? 'coming soon' : MEMORIES[id].title;
    cell.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse' && !cell.dataset.busy) showTip(cell, tipText, e); });
    cell.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !cell.dataset.busy) moveTip(cell, e); });
    btn.addEventListener('click', () => {
      dismissHint();
      if (id === 'readme') openReadme();
      else if (UPCOMING[id]) { sfx.tap(); cell.classList.remove('nudge'); void cell.offsetWidth; cell.classList.add('nudge'); }
      else enterMemory(id, cell, btn, k);
    });
  });
}

function paintSound() {
  const b = $('sound'); b.setAttribute('aria-pressed', String(!muted));
  b.textContent = muted ? 'sound off' : 'sound on'; b.classList.toggle('off', muted);
}
$('sound').addEventListener('click', () => {
  muted = !muted; try { localStorage.setItem('sideb-muted', muted ? '1' : '0'); } catch (e) {}
  if (muted) stopDream(); else sfx.tap();
  paintSound();
});
paintSound();

// first visit: a quiet line telling people the slides open (phones have no hover to hint it)
let hintSeen = false; try { hintSeen = localStorage.getItem('sideb-hint') === '1'; } catch (e) {}
function showHint() { if (!hintSeen) $('hint').classList.add('on'); }
function dismissHint() { if (hintSeen) return; hintSeen = true; $('hint').classList.remove('on'); try { localStorage.setItem('sideb-hint', '1'); } catch (e) {} }

/* ---------- read me ---------- */
function openReadme() { playSwipe(); $('readme').hidden = false; $('readme-close').focus(); }
function closeReadme() { sfx.tap(); $('readme').hidden = true; }
$('readme-close').addEventListener('click', closeReadme);
$('readme').addEventListener('click', (e) => { if (e.target === $('readme') || e.target === $('readme').firstElementChild) closeReadme(); });

/* ---------- memory scene ---------- */
let current = null, track = -1, busy = false, lastCell = null, lastBtn = null;

function setRect(el, r) { el.style.left = r.l + 'px'; el.style.top = r.t + 'px'; el.style.width = r.w + 'px'; el.style.height = r.h + 'px'; }

async function enterMemory(id, cell, btn, k, fromHistory) {
  if (busy) return; busy = true;
  if (!fromHistory) history.pushState({ mem: id }, '', '#' + id);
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
  $('fly-num').textContent = m.card.num; $('fly-date').textContent = m.card.date; $('fly-stamp').textContent = m.card.stamp; $('fly-stamp').className = 'stamp' + (m.card.printed ? ' printed' : ''); $('fly-img').src = m.card.photo; $('fly-img').style.objectPosition = m.card.pos || ''; $('fly-img').style.filter = m.card.bw ? 'grayscale(1) contrast(.6) brightness(1.2) blur(.4px)' : '';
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

  // the slide grows until its photo window fills the whole screen, then the photo melts into the place
  $('mem-title').textContent = m.title; $('mem-date').textContent = m.date; $('mem-blurb').textContent = m.blurb; $('mem-blurb').hidden = !m.blurb;
  document.querySelector('.cat').hidden = m.cat === false;
  $('idle-hint').textContent = m.hint || '(click an object to relive a piece of this trip)';
  setTrack(-1, true);
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  await wait(reduce ? 0 : 120);
  const big = Math.max(vw / .72, vh / .5) * 1.02;                       // the window is 72% x 50% of the card
  // grow with a transform (scaling one painted layer) rather than resizing the card every frame:
  // resizing re-lays-out and re-paints the paper textures each frame, which stutters on phones
  const from = fly.getBoundingClientRect(), sc = big / from.width;
  const dx = (vw / 2 - big / 2) - from.left, dy = (vh / 2 - big * .47) - from.top;   // window centred on screen
  fly.style.transformOrigin = '0 0'; fly.style.willChange = 'transform';
  fly.style.transition = reduce ? 'none' : 'transform 1.3s cubic-bezier(.7,0,.25,1), box-shadow .4s ease';
  fly.classList.remove('centered');
  void fly.offsetWidth;
  const photo = $('fly-img');
  // where the photo will sit once the card has grown, so the background can land on it 1:1
  const p0 = photo.getBoundingClientRect();
  const pr = { left: from.left + dx + (p0.left - from.left) * sc, top: from.top + dy + (p0.top - from.top) * sc, width: p0.width * sc, height: p0.height * sc };
  fly.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sc})`;
  bgBox = m.match ? photoBox(photo, pr) : null;
  const h = $('hazy');
  const ready = prepDream(h, bgBox);                    // heavy prep happens now, while the zoom runs on its own
  await wait(reduce ? 0 : 1320);
  placeHazy();
  // the photo dissolves, grain by grain, into the page's own dreamy background
  $('dream').style.zIndex = '7';                                   // the grains form on top of the photo
  await runDream(await ready, 1200);
  h.classList.add('on', 'instant');
  fly.style.visibility = 'hidden';
  $('dream').className = 'dream'; $('dream').style.zIndex = '';
  buildItems(m);
  $('scene').hidden = false; void $('scene').offsetWidth; $('scene').classList.add('loaded');
  fly.classList.add('gone'); fly.style.visibility = 'hidden';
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

// the rectangle the card photo's picture fills on screen (object-fit: cover + its object-position)
let bgBox = null;
function photoBox(img, rect) {
  const r = rect || img.getBoundingClientRect(), iw = img.naturalWidth, ih = img.naturalHeight;
  if (!iw || !r.width) return null;
  const sc = Math.max(r.width / iw, r.height / ih), w = iw * sc, h = ih * sc;
  const [px, py] = getComputedStyle(img).objectPosition.split(' ').map((v) => parseFloat(v) / 100);
  return { l: r.left + (r.width - w) * px, t: r.top + (r.height - h) * py, w, h };
}
function placeHazy() {
  const h = $('hazy').style;
  if (bgBox) Object.assign(h, { left: bgBox.l + 'px', top: bgBox.t + 'px', width: bgBox.w + 'px', height: bgBox.h + 'px', right: 'auto', bottom: 'auto', objectFit: 'fill' });
  else ['left', 'top', 'width', 'height', 'right', 'bottom', 'objectFit'].forEach((k) => (h[k] = ''));
}
window.addEventListener('resize', () => { if (bgBox) { bgBox = null; placeHazy(); } });

// the background appears one fine grain at a time
// prepare the grain dissolve (decode, draw, read pixels) ahead of time; the slow part runs while the card is still growing
async function prepDream(src, box) {
  const cv = $('dream');
  const k = window.innerWidth < 800 ? 2 : 1;            // phones: half resolution, a quarter of the pixels to update
  const W = Math.round(window.innerWidth / k), H = Math.round(window.innerHeight / k);
  try { await src.decode(); } catch (e) {}
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !src.naturalWidth) return null;
  const work = document.createElement('canvas'); work.width = W; work.height = H;
  const g = work.getContext('2d', { willReadFrequently: true });
  g.setTransform(1 / k, 0, 0, 1 / k, 0, 0);
  const iw = src.naturalWidth, ih = src.naturalHeight, sc = Math.max(W * k / iw, H * k / ih);
  const dw = iw * sc, dh = ih * sc;
  if (box) g.drawImage(src, box.l, box.t, box.w, box.h);   // exactly over the card photo
  else g.drawImage(src, (W * k - dw) * .5, (H * k - dh) * .62, dw, dh);   // same framing as the real background
  const img = g.getImageData(0, 0, W, H), px = img.data, n = W * H;
  const thr = new Float32Array(n);
  for (let q = 0; q < n; q++) { thr[q] = Math.random(); px[q * 4 + 3] = 0; }
  return { cv, W, H, img, px, n, thr };
}
async function runDream(d, dur) {
  if (!d) return;
  const { cv, W, H, img, px, n, thr } = d;
  cv.width = W; cv.height = H;
  const g = cv.getContext('2d');
  g.putImageData(img, 0, 0);
  cv.className = 'dream on';
  const DUR = dur || 1300, SOFT = .12, start = performance.now();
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
async function dreamIn(src, dur) { return runDream(await prepDream(src, bgBox), dur); }

async function exitMemory() {
  stopDream();
  document.body.classList.add('on-home');
  if (busy) return; busy = true;
  sfx.tap(); stopSpotify();
  $('memory').classList.add('closing');
  await wait(700);
  $('dream').className = 'dream'; $('fly-img').style.filter = ''; $('fly-img').style.transition = ''; $('fly-img').style.objectPosition = '';
  const f = $('fly'); f.style.filter = ''; f.style.borderRadius = ''; f.style.visibility = ''; f.style.transition = ''; f.style.opacity = ''; f.style.transform = ''; f.style.transformOrigin = ''; f.style.willChange = '';
  $('memory').hidden = true; $('scene').hidden = true; $('scene').classList.remove('loaded');
  $('veil').classList.remove('on'); $('hazy').className = 'hazy'; bgBox = null; placeHazy(); $('zoom').className = 'zoom'; $('zoom').removeAttribute('style');
  $('items').innerHTML = '';
  if (lastBtn) { lastBtn.style.visibility = ''; lastBtn.style.transform = ''; lastBtn.classList.remove('up'); }
  if (lastCell) { delete lastCell.dataset.busy; lastCell.classList.remove('lifted'); }
  current = null; busy = false;
  if (lastBtn) lastBtn.focus({ preventScroll: true });
}
// leaving goes through the browser history, so the back button / swipe and this link do the same thing
// 'more memories' leaves directly (it doesn't rely on history.back, which a music player's frame can swallow)
function leaveMemory() { history.replaceState(null, '', location.pathname + location.search); exitMemory(); }
$('explore').addEventListener('click', leaveMemory);
window.addEventListener('popstate', () => {
  const want = history.state && history.state.mem;
  const go = () => {
    if (busy) return setTimeout(go, 200);
    if (current && !want) exitMemory();
    else if (!current && want) openById(want);
  };
  go();
});
function openById(id) {
  const btn = document.querySelector(`#grid [data-id="${id}"]`);
  if (!btn || !MEMORIES[id]) return false;
  btn.closest('.cell').dataset.busy = '1';
  enterMemory(id, btn.closest('.cell'), btn, +btn.dataset.k, true);
  return true;
}
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (!$('readme').hidden) closeReadme();
  else if (current) leaveMemory();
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
  $('scene').classList.toggle('tall', phone && !!m.phoneH);
  $('scene').style.setProperty('--scene-h', (m.phoneH || 0) + 'px');
  $('memory').scrollTop = 0;
  m.items.forEach((it, i) => {
    const p = phone ? it.mpos : it.pos, d = DRIFT[i % DRIFT.length];
    const el = document.createElement('div');
    el.className = 'mitem';
    el.style.setProperty('--depth', depthOf(m.items, i).toFixed(2));
    el.style.left = p.left; el.style.top = p.top; el.style.width = p.size;
    if (it.tilt) el.style.rotate = it.tilt;
    el.style.zIndex = it.z || 3;
    const songLabel = it.song ? `${it.song.title} — ${it.song.artist}` : it.name;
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
    b.addEventListener('pointerleave', () => { el.classList.remove('hot'); });
    b.addEventListener('focus', () => { el.classList.add('hot'); });
    b.addEventListener('blur', () => { el.classList.remove('hot'); });
    b.addEventListener('click', () => { if (track !== i) setTrack(i); });
    wrap.append(el);
  });
  // each object gathers out of fine dots, one after another in a loose random order
  const order = [...wrap.children].sort(() => Math.random() - .5);
  order.forEach((el, n) => {
    const inner = el.querySelector('.mitem-in');
    inner.classList.add('dotin');
    setTimeout(() => { inner.style.opacity = '1'; grain(inner, 'in', 900 + Math.random() * 300, 11 + n * 5); }, 500 + n * 260 + Math.random() * 120);
  });
  startFloat();
}

/* ---------- floating: depth, wandering drift, parallax ---------- */
// near objects (higher z) are sharp and move more; far ones are smaller, softer and slower
function depthOf(items, i) {
  const zs = items.map((it) => it.z || 3), lo = Math.min(...zs), hi = Math.max(...zs);
  if (hi === lo) return .4;
  return 1 - ((items[i].z || 3) - lo) / (hi - lo);             // 0 = nearest, 1 = farthest
}
let floatRAF = 0, look = { x: 0, y: 0 }, lookTo = { x: 0, y: 0 };
window.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  lookTo.x = e.clientX / innerWidth - .5; lookTo.y = e.clientY / innerHeight - .5;
});
window.addEventListener('deviceorientation', (e) => {              // phones that share tilt without asking
  if (e.gamma == null) return;
  lookTo.x = Math.max(-.5, Math.min(.5, e.gamma / 50)); lookTo.y = Math.max(-.5, Math.min(.5, (e.beta - 45) / 60));
});
function startFloat() {
  cancelAnimationFrame(floatRAF);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const els = [...$('items').children].map((el, i) => {
    const r = (a, b) => a + Math.random() * (b - a);
    const depth = parseFloat(el.style.getPropertyValue('--depth')) || 0;
    // a few slow waves at unrelated speeds per object, so the path never quite repeats
    const wave = () => [r(.035, .07), r(.09, .15), r(.17, .26)].map((f) => ({ f, p: r(0, 6.28) }));
    return { el, node: el.querySelector('.dx'), depth, wx: wave(), wy: wave(), wr: wave(), amp: 1.15 - depth * .55 };
  });
  const t0 = performance.now();
  // now and then one memory slips: it dims and blurs for a few seconds, then comes back. never two at once
  const FADE = 5.5;
  let fading = null, fadeAt = 9 + Math.random() * 6;
  (function frame(now) {
    if (!els.length || !els[0].node.isConnected) return;
    const t = (now - t0) / 1000;
    look.x += (lookTo.x - look.x) * .04; look.y += (lookTo.y - look.y) * .04;
    const sum = (w) => w[0] && (Math.sin(t * 6.28 * w[0].f + w[0].p) * .6 + Math.sin(t * 6.28 * w[1].f + w[1].p) * .3 + Math.sin(t * 6.28 * w[2].f + w[2].p) * .1);
    for (const o of els) {
      const near = 1 - o.depth;
      const x = sum(o.wx) * 30 * o.amp - look.x * (10 + near * 46);
      const y = sum(o.wy) * 24 * o.amp - look.y * (8 + near * 34);
      const rot = sum(o.wr) * 3.2;
      o.node.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
    }
    // a small wave: 2–3 memories slip one after another, each a beat behind the last
    const busy = (o) => o.el.classList.contains('hot') || o.el.classList.contains('sel');
    if (!fading && t > fadeAt) {
      const pool = els.filter((o) => !busy(o)).sort(() => Math.random() - .5);
      const n = Math.min(pool.length, 2 + (Math.random() < .5 ? 1 : 0));
      if (n) { let at = t; fading = pool.slice(0, n).map((o) => ({ o, start: (at += (o === pool[0] ? 0 : 1.1 + Math.random() * .7)) })); }
      else fadeAt = t + 3;
    }
    if (fading) {
      let live = 0;
      for (const f of fading) {
        const k = (t - f.start) / FADE;
        if (k >= 1 || busy(f.o)) { f.o.el.style.setProperty('--fade', '0'); if (k < 1) f.start = -1e9; continue; }
        live++;
        f.o.el.style.setProperty('--fade', k <= 0 ? '0' : (Math.sin(Math.PI * k) ** 2).toFixed(3));
      }
      if (!live) { fading = null; fadeAt = t + 12 + Math.random() * 14; }
    }
    floatRAF = requestAnimationFrame(frame);
  })(t0);
}

/* ---------- spotify player (inside the tag) ---------- */
let spApi = null, spCtl = null, spWanted = null;
window.onSpotifyIframeApiReady = (api) => { spApi = api; if (spWanted) playSpotify(spWanted); };
const spUri = (link) => { const m = String(link || '').match(/track[/:]([A-Za-z0-9]{22})/); return m ? 'spotify:track:' + m[1] : ''; };
// the player is created as soon as a trip opens, so a tap on an object only has to swap the song and press play
let wantPlay = false, wantT = null;
// each song gets a fresh player: switching songs inside one player navigates its frame, and browsers count those
// navigations as history, so the back button would step through songs instead of leaving the trip
function freshEmbed() {
  if (spCtl) { try { spCtl.destroy(); } catch (e) {} spCtl = null; }
  $('sp-wrap').replaceChildren(Object.assign(document.createElement('div'), { id: 'sp-embed' }));
  return $('sp-embed');
}
function makeController(uri, cb) {
  spApi.createController(freshEmbed(), { uri, width: '100%', height: 80 }, (c) => {
    spCtl = c;
    c.addListener('ready', () => { if (wantPlay) c.play(); });
    // keep nudging play until it actually starts (the embed sometimes ignores the first request while loading)
    c.addListener('playback_update', (e) => {
      const d = e && e.data; if (!d) return;
      if (!d.isPaused) wantPlay = false;
      else if (wantPlay && !d.isBuffering) c.play();
    });
    if (cb) cb(c);
  });
}
function prepSpotify(link) {
  const uri = spUri(link);
  if (!uri || spCtl) return;
  if (!spApi) { spWanted = null; return; }
  makeController(uri);
}
function playSpotify(link) {
  const uri = spUri(link);
  $('sp-wrap').hidden = !uri;
  if (!uri) { if (spCtl) spCtl.pause(); return; }
  spWanted = link;
  wantPlay = true; clearTimeout(wantT); wantT = setTimeout(() => { wantPlay = false; }, 5000);
  if (!spApi) return;                       // script still loading; plays when ready
  makeController(uri, (c) => c.play());
}
function stopSpotify() { spWanted = null; wantPlay = false; if (spCtl) spCtl.pause(); }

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
  col.style.scale = need > room ? String(Math.max(.8, room / need)) : '';
}
window.addEventListener('resize', fitPlayer);

function fillTag(i) {
  if (i < 0) { $('tag-idle').hidden = false; $('tag-playing').hidden = true; $('sp-wrap').hidden = true; fitPlayer(); return; }
  const it = current.items[i];
  $('np-label').textContent = it.label || ''; $('np-label').hidden = !it.label; $('np-note').textContent = it.note || '(the story for this one is on its way)';
  $('np-head').hidden = !it.song;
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
  if (!it.song) {                                      // no song picked yet: just turn the tag, leave the player empty
    stopSpotify(); $('sp-wrap').hidden = true;
    flipT1 = setTimeout(() => fillTag(i), 340);
    flipT2 = setTimeout(() => flip.classList.remove('flip'), 760);
    disc.hidden = true; $('sheen').hidden = true; link.hidden = true; $('spindle').hidden = false;
    return;
  }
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
setTimeout(() => {
  $('grid').classList.add('settled');
  showHint();
  const id = location.hash.slice(1);                          // a shared link to one trip opens it, with the slides underneath
  if (id && MEMORIES[id]) { history.replaceState(null, '', location.pathname + location.search); history.pushState({ mem: id }, '', '#' + id); openById(id); }
}, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : landed + 150);
