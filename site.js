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
const tile = (f, tag, alt, cls = '') => `<figure class="tile ${cls}">${media(f, alt)}<figcaption>${tag}</figcaption></figure>`;
$('#leapGrid').innerHTML = [
  ['leap/emerge', 'Out of the straw', 'The courier climbing out of the straw, stems caught on her hood', 'big'],
  ['leap/eagle.mp4', 'Eagle over the towers', 'An eagle gliding over the towers and roofs'],
  ['leap/hills', 'Hill town', 'A bell tower above the town and terraced hills'],
  ['leap/climb.mp4', 'Back up the ladder', 'The courier climbing the outside ladder back to the top'],
  ['leap/deck.mp4', 'Watch deck', 'Two keepers on the tower deck in low sun'],
  ['leap/street', 'Under the jetties', 'A street with timber jetties leading to the straw rick'],
  ['leap/yard', 'Courtyard', 'The courier falling toward the straw rick, seen from the courtyard'],
  ['leap/laundry.mp4', 'Laundry line', 'Washing moving in the wind between two houses'],
  ['leap/tower', 'Grain tower', 'The tower ladder and chimney smoke over the roofs'],
].map(a => tile(...a)).join('');
$('#ediGrid').innerHTML = [
  ['edinburgh/bridge', 'Waverley Bridge', 'Waverley Bridge at dusk, a traveler photographing the Old Town', 'big'],
  ['edinburgh/cockburn', 'Cockburn Street', 'Turrets at the mouth of Cockburn Street'],
  ['edinburgh/parapet', 'Bridge parapet', 'The bridge walk with the gardens and the station'],
  ['edinburgh/lookback', 'Looking back', 'A lantern in the close with the Scott Monument beyond'],
  ['edinburgh/station', 'Station side', 'Lamplight on the wet bridge beside the station'],
  ['edinburgh/vault', 'Vaulted passage', 'A lamplit stone passage off the close'],
  ['edinburgh/junction', 'Junction', 'Wet road markings where the bridge meets Cockburn Street'],
].map(a => tile(...a)).join('');
$('#views').innerHTML = [['bridge', 'bridge', 'Waverley Bridge'], ['street', 'cockburn', 'Cockburn Street'], ['lookback', 'lookback', 'Looking back']]
  .map(([a, b, n]) => `<div>${tile('compare/edi-' + a, 'Direct session', n + ', direct session')}${tile('edinburgh/' + b, 'VividWorld', n + ', VividWorld', 'ours')}</div>`).join('');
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
function label() { slider.value = t;  }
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

/* Slanted comparison: one handle, drag anywhere */
const LEAN = 4;
function wipe(cut, layers, from) {
  let x = 50, held = false, raf = 0;
  cut.innerHTML = layers.map(([n, f]) => `<img src="${f}" alt="${n}">`).join('') + '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line y1="0" y2="100"/></svg>'
    + layers.map(([n]) => `<span class="tag">${n}</span>`).join('') + `<button type="button" role="slider" aria-valuemin="0" aria-valuemax="100" aria-label="${layers[0][0]} to ${layers[1][0]}">↔</button>`;
  const [, over] = $$('img', cut), line = $('line', cut), h = $('button', cut), [l, r] = $$('.tag', cut);
  const set = p => { x = Math.max(0, Math.min(100, p)); over.style.clipPath = `polygon(${x + LEAN}% 0,120% 0,120% 100%,${x - LEAN}% 100%)`; line.setAttribute('x1', x + LEAN); line.setAttribute('x2', x - LEAN); h.style.left = x + '%'; h.setAttribute('aria-valuenow', Math.round(x)); l.style.opacity = x < 16 ? 0 : 1; r.style.opacity = x > 84 ? 0 : 1; };
  const at = e => { const b = cut.getBoundingClientRect(); return (e.clientX - b.left) / b.width * 100; };
  cut.onpointerdown = e => { if (e.pointerType !== 'mouse' && !e.target.closest('button')) return; cancelAnimationFrame(raf); held = true; cut.setPointerCapture(e.pointerId); set(at(e)); };
  cut.onpointermove = e => { if (held) set(at(e)); };
  cut.onpointerup = cut.onpointercancel = () => { held = false; };
  h.onkeydown = e => { const d = { ArrowLeft: -3, ArrowRight: 3 }[e.key]; if (d) { e.preventDefault(); cancelAnimationFrame(raf); set(x + d); } };
  if (still || from == null) return set(50);
  set(from); const t0 = performance.now() + 700; // the blockout first, then the world sweeps in
  const step = n => { const k = Math.max(0, Math.min(1, (n - t0) / 1900)); set(from + (42 - from) * (1 - (1 - k) ** 3)); if (k < 1) raf = requestAnimationFrame(step); };
  raf = requestAnimationFrame(step);
}
const WORLDS = [
  ['Leap of Faith', 'a 4d segment about the leap of faith', 'media/block/leap.webp', 'media/leap/dive.webp'],
  ['Edinburgh', 'an explorable 4D reconstruction of Edinburgh Old Town after the rain, starting from Waverley Bridge, with historically authentic architecture and photorealistic atmosphere.', 'media/block/edinburgh.webp', 'media/edinburgh/bridge.webp'],
];
$('#worlds').innerHTML = WORLDS.map(([n], i) => `<button type="button" data-i="${i}">${n}</button>`).join('');
function world(i) {
  const [, p, a, b] = WORLDS[i]; $('#prompt').textContent = `“${p}”`; $('#prompt').className = p.length > 80 ? 'long' : ''; wipe($('#cut'), [['Blockout', a], ['Finished world', b]], 100);
  $$('#worlds button').forEach((x, k) => x.setAttribute('aria-pressed', k === i));
}
$('#worlds').addEventListener('click', e => { const b = e.target.closest('button'); if (b) world(+b.dataset.i); });
world(0);
wipe($('#cut2'), [['EEVEE', 'media/edit/eevee.webp'], ['Cycles', 'media/edit/cycles.webp']]);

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
