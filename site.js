// Fill these in as material arrives.
const SITE = {
  showEmpty: false, // true shows labelled empty frames for media still to come
  links: { paper: '', arxiv: '', code: '', leapViewer: '', edinburghViewer: '' },
  media: { overview: '', orbit: '', edinburghWalk: '', world3: '', world4: '', edit: '' }, // .mp4, an image, or a YouTube or Bilibili link
};

{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Links and frames */
for (const a of $$('[data-link]')) {
  const url = SITE.links[a.dataset.link];
  if (url) { a.href = url; continue; }
  if ('quiet' in a.dataset && !SITE.showEmpty) { a.remove(); continue; }
  const s = document.createElement('span');
  s.className = 'off'; s.innerHTML = a.textContent + ' <small>(soon)</small>'; a.replaceWith(s);
}
for (const f of $$('.slot')) {
  const src = SITE.media[f.dataset.media];
  if (!src && !SITE.showEmpty) { f.remove(); continue; }
  const yt = src.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/), bv = src.match(/bilibili.*?(BV\w{10})/);
  let el;
  if (!src) { el = document.createElement('div'); el.className = 'box'; el.innerHTML = `<b>${f.dataset.name}</b><small>${f.dataset.spec}</small>`; }
  else if (yt || bv) { el = document.createElement('iframe'); el.src = yt ? `https://www.youtube-nocookie.com/embed/${yt[1]}` : `https://player.bilibili.com/player.html?bvid=${bv[1]}&autoplay=0`; el.title = f.dataset.name; el.allowFullscreen = true; el.loading = 'lazy'; }
  else if (/\.(mp4|webm)$/i.test(src)) { el = document.createElement('video'); el.src = src; el.controls = true; el.playsInline = true; el.preload = 'metadata'; }
  else { el = new Image(); el.src = src; el.alt = f.dataset.name; }
  f.prepend(el);
}
for (const s of $$('[data-needs]')) if (!SITE.showEmpty && !s.dataset.needs.split(' ').some(k => SITE.media[k])) s.remove();

/* Tiles. A name ending in .mp4 plays while it is on screen. */
const media = (f, alt) => f.endsWith('.mp4')
  ? `<video src="media/${f}" poster="media/${f.replace('.mp4', '.jpg')}" muted loop playsinline preload="none" data-auto aria-label="${alt}"></video>`
  : `<img data-zoom src="media/${f}.webp" alt="${alt}" loading="lazy">`;
const tile = (f, tag, alt, cls = '') => `<figure class="tile ${cls}">${media(f, alt)}<figcaption class="tag">${tag}</figcaption></figure>`;
$('#leapGrid').innerHTML = [
  ['leap/emerge', 'Emergence', 'The courier climbing out of the straw, stems caught on her hood'],
  ['leap/eagle.mp4', 'Eagle', 'An eagle gliding over the towers and roofs'],
  ['leap/climb.mp4', 'Climb', 'The courier climbing the outside ladder back to the top'],
  ['leap/hills', 'Hill town', 'A bell tower above the town and terraced hills'],
  ['leap/deck.mp4', 'Watch deck', 'Two keepers on the tower deck in low sun'],
  ['leap/street', 'Street', 'A street with timber jetties leading to the straw rick'],
].map(a => tile(...a)).join('');
$('#ediGrid').innerHTML = [
  ['edinburgh/bridge', 'Waverley Bridge', 'Waverley Bridge at dusk, a traveler photographing the Old Town'],
  ['edinburgh/cockburn', 'Cockburn Street', 'Turrets at the mouth of Cockburn Street'],
  ['edinburgh/parapet', 'Bridge parapet', 'The bridge walk with the gardens and the station'],
  ['edinburgh/lookback', 'Looking back', 'A lantern in the close with the Scott Monument beyond'],
].map(a => tile(...a)).join('');
$('#views').innerHTML = [
  ['Waverley Bridge', 'bridge', 'bridge', 'Both runs open on the bridge. VividWorld adds a traveler who stops to take a photograph.'],
  ['Cockburn Street', 'street', 'cockburn', 'The direct session details the shopfronts along its path.'],
  ['Looking back', 'lookback', 'lookback', 'Turning around shows open sky in one and the New Town skyline in the other.'],
].map(([n, a, b, c]) => `<div><h4>${n}</h4>${tile('compare/edi-' + a, 'Direct session', n + ', direct session')}${tile('edinburgh/' + b, 'VividWorld (Ours)', n + ', VividWorld', 'ours')}<p>${c}</p></div>`).join('');

/* Hero wall: the same files as below, so nothing extra is downloaded */
const WALL = [
  ['edinburgh/parapet', 'leap/dive', 'edinburgh/station', 'leap/tower', 'leap/hills', 'edinburgh/bridge', 'leap/street'],
  ['leap/eagle.mp4', 'edinburgh/lookback', 'leap/yard', 'edinburgh/cockburn', 'leap/emerge', 'edinburgh/station', 'leap/hills'],
  ['edinburgh/bridge', 'leap/street', 'leap/dive', 'edinburgh/parapet', 'leap/laundry.mp4', 'leap/tower', 'edinburgh/lookback'],
  ['leap/climb.mp4', 'edinburgh/cockburn', 'leap/hills', 'edinburgh/lookback', 'leap/yard', 'leap/dive', 'edinburgh/station'],
  ['leap/yard', 'edinburgh/station', 'leap/deck.mp4', 'leap/emerge', 'edinburgh/bridge', 'leap/street', 'edinburgh/parapet'],
];
$('#wall').innerHTML = WALL.map(c => `<div>${[...c, ...c.filter(f => !f.endsWith('.mp4'))].map(f => media(f, '').replace('data-zoom ', '').replace(' loading="lazy"', '')).join('')}</div>`).join('');
if (!still) $('#straw').innerHTML = Array.from({ length: 16 }, (_, i) => `<i style="left:${(i * 61.8) % 100}%;height:${10 + i * 7 % 14}px;opacity:${.25 + i % 4 * .12};--x:${(i % 5 - 2) * 50}px;--r:${200 + i * 47 % 400}deg;animation-duration:${18 + i * 5 % 17}s;animation-delay:-${i * 3.1}s"></i>`).join('');
const auto = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => { if (on && !still) v.play().catch(() => {}); else v.pause(); }), { threshold: .15 });
$$('[data-auto]').forEach(v => auto.observe(v));

/* One leap, four cameras. The four views are quadrants of one video, so they cannot drift apart. */
const CAMS = ['Side', 'Follow', 'Courtyard', 'Watch deck'], BEATS = [['Push off', .5], ['Mid-air', 1.5], ['Into the straw', 2.7]];
const v = $('#mosaic'), slider = $('#time'), FILE = 'media/leap/moment.mp4';
$('#cams').innerHTML = CAMS.map((n, i) => `<button type="button" data-cam="${i}" aria-pressed="${!i}"><canvas width="384" height="216"></canvas><span>${n}</span></button>`).join('');
$('#beats').innerHTML = BEATS.map(([n, s]) => `<button type="button" data-t="${s}">${n}</button>`).join('');
const thumbs = $$('#cams canvas').map(c => c.getContext('2d')), main = $('#main').getContext('2d');
const first = new Image();
let cam = 0, t = 1.5, playing = false, ready = false, begun = false, touched = false, source = first;
function draw() {
  const q = (g, i) => g.drawImage(source, i % 2 * 960, (i >> 1) * 540, 960, 540, 0, 0, g.canvas.width, g.canvas.height);
  q(main, cam); thumbs.forEach(q);
}
function label() { slider.value = t; $('#now').textContent = t.toFixed(1) + ' s'; }
first.onload = () => { if (!ready) draw(); }; first.src = 'media/leap/moment.jpg';
async function load() { // fetched whole, so that scrubbing is immediate
  let url = FILE;
  try {
    const r = await fetch(FILE); if (!r.ok) throw r.status;
    const rd = r.body.getReader(), parts = []; let n = 0;
    for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; $('#status').textContent = `Loading ${(n / 1e6).toFixed(1)} MB`; }
    url = URL.createObjectURL(new Blob(parts, { type: 'video/mp4' }));
  } catch { /* opened from disk: play the file directly */ }
  v.addEventListener('loadeddata', () => { v.currentTime = t; }, { once: true });
  v.addEventListener('seeked', () => { source = v; ready = true; $('#status').textContent = CAMS[cam]; draw(); if (playing) setPlay(true); }, { once: true });
  v.addEventListener('error', () => { $('#status').textContent = 'The clip could not load'; }, { once: true });
  v.src = url; v.load();
}
function setPlay(on) {
  playing = on; $('#play').textContent = on ? 'Pause' : 'Play';
  if (!ready) return;
  if (on) v.play().catch(() => { if (playing) setPlay(false); }); else v.pause();
}
function go(s) { t = s; label(); if (ready) v.currentTime = s; }
v.addEventListener('seeked', () => { if (ready) draw(); });
(function tick() { if (ready && playing) { t = v.currentTime; label(); draw(); } requestAnimationFrame(tick); })();
$('#cams').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  cam = +b.dataset.cam; $$('#cams button').forEach(x => x.setAttribute('aria-pressed', x === b));
  if (ready) $('#status').textContent = CAMS[cam]; draw();
});
$('#beats').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { touched = true; setPlay(false); go(+b.dataset.t); } });
$('#play').addEventListener('click', () => { touched = true; setPlay(!playing); });
slider.addEventListener('input', () => { touched = true; setPlay(false); go(+slider.value); });
const near = new IntersectionObserver(([e]) => { if (e.isIntersecting && !begun) { begun = true; load(); } }, { rootMargin: '900px' });
near.observe($('.screen'));
const seen = new IntersectionObserver(([e]) => { if (!e.isIntersecting) setPlay(false); else if (!still && !touched) setPlay(true); }, { threshold: .35 });
seen.observe($('.screen'));

/* Slanted comparison with one handle per seam */
const LAYERS = [['EEVEE', 'edit/eevee'], ['Cycles', 'edit/cycles']]; // add rows for more strips
const cut = $('#cut'), LEAN = 5;
let seams = [];
function slice() {
  const e = [-LEAN, ...seams, 100 + LEAN];
  $$('img', cut).forEach((im, i) => { const a = i ? e[i] : -20, b = i < seams.length ? e[i + 1] : 120; im.style.clipPath = `polygon(${a + LEAN}% 0,${b + LEAN}% 0,${b - LEAN}% 100%,${a - LEAN}% 100%)`; });
  $$('line', cut).forEach((l, i) => { l.setAttribute('x1', seams[i] + LEAN); l.setAttribute('x2', seams[i] - LEAN); });
  $$('.tag', cut).forEach((g, i) => { const a = i ? seams[i - 1] + LEAN : 0, b = i < seams.length ? seams[i] + LEAN : 100; g.style.left = (a + b) / 2 + '%'; g.style.opacity = b - a < 9 ? 0 : 1; });
  $$('button', cut).forEach((h, i) => { h.style.left = seams[i] + '%'; h.setAttribute('aria-valuenow', Math.round(seams[i])); });
}
function show(s) {
  const n = s.length; seams = s.slice(1).map((_, i) => 100 * (i + 1) / n);
  cut.innerHTML = s.map(([name, f]) => `<img src="media/${f}.webp" alt="${name}">`).join('')
    + `<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${seams.map(() => '<line y1="0" y2="100"/>').join('')}</svg>`
    + s.map(([name]) => `<span class="tag">${name}</span>`).join('')
    + seams.map((_, i) => `<button type="button" role="slider" aria-valuemin="0" aria-valuemax="100" aria-label="Seam between ${s[i][0]} and ${s[i + 1][0]}" data-i="${i}">↔</button>`).join('');
  slice();
}
const push = (i, x) => { seams[i] = Math.max(i ? seams[i - 1] + 4 : 2, Math.min(i < seams.length - 1 ? seams[i + 1] - 4 : 98, x)); slice(); };
let held = -1;
const at = e => { const r = cut.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; };
cut.addEventListener('pointerdown', e => {
  const b = e.target.closest('button'); if (!b && e.pointerType !== 'mouse') return;
  const x = at(e); held = b ? +b.dataset.i : seams.reduce((m, s, i) => Math.abs(s - x) < Math.abs(seams[m] - x) ? i : m, 0);
  cut.setPointerCapture(e.pointerId); if (!b) push(held, x);
});
cut.addEventListener('pointermove', e => { if (held >= 0) push(held, at(e)); });
for (const n of ['pointerup', 'pointercancel']) cut.addEventListener(n, () => { held = -1; });
cut.addEventListener('keydown', e => { const d = { ArrowLeft: -2, ArrowRight: 2 }[e.key], b = e.target.closest('button'); if (d && b) { e.preventDefault(); push(+b.dataset.i, seams[+b.dataset.i] + d); } });
show(LAYERS);

/* Enlarged pictures, citation */
const box = $('#zoom');
document.addEventListener('click', e => { const i = e.target.closest('[data-zoom]'); if (i) { box.firstElementChild.src = i.src; box.firstElementChild.alt = i.alt; box.showModal(); } });
box.addEventListener('click', () => box.close());
$('#copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText($('#bib').textContent); b.textContent = 'Copied'; }
  catch { getSelection().selectAllChildren($('#bib')); b.textContent = 'Selected'; }
  setTimeout(() => { b.textContent = 'Copy'; }, 1800);
});
}
