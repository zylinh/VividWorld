// Fill these in as material arrives. A path or URL turns the empty frame or button live.
const SITE = {
  showEmpty: false, // true shows labelled empty frames for material still to come
  links: { paper: '', arxiv: '', code: '', leapViewer: '', edinburghViewer: '' },
  media: { overview: '', edinburghWalk: '', orbit: '', world3: '', world4: '', edit: '' }, // .mp4, an image, or a YouTube or Bilibili link
};

{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Links and frames that wait for material */
for (const a of $$('[data-link]')) {
  const url = SITE.links[a.dataset.link];
  if (url) { a.href = url; continue; }
  if (!SITE.showEmpty) { a.remove(); continue; }
  const s = document.createElement('span');
  s.className = 'off'; s.innerHTML = a.textContent + ' <small>soon</small>'; a.replaceWith(s);
}
for (const f of $$('.slot')) {
  const src = SITE.media[f.dataset.media];
  if (!src && !SITE.showEmpty) { f.remove(); continue; }
  let el;
  const yt = src.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/), bv = src.match(/bilibili.*?(BV\w{10})/);
  if (!src) { el = document.createElement('div'); el.className = 'box'; el.innerHTML = `<b>${f.dataset.name}</b><small>${f.dataset.spec}</small>`; }
  else if (yt || bv) { el = document.createElement('iframe'); el.src = yt ? `https://www.youtube-nocookie.com/embed/${yt[1]}` : `https://player.bilibili.com/player.html?bvid=${bv[1]}&autoplay=0`; el.title = f.dataset.name; el.allowFullscreen = true; el.loading = 'lazy'; }
  else if (/\.(mp4|webm)$/i.test(src)) { el = document.createElement('video'); el.src = src; el.controls = true; el.playsInline = true; el.preload = 'metadata'; }
  else { el = new Image(); el.src = src; el.alt = f.dataset.name; }
  f.prepend(el);
}
for (const s of $$('[data-needs]')) if (!SITE.showEmpty && !s.dataset.needs.split(' ').some(k => SITE.media[k])) s.remove();

/* Pictures */
const pic = (src, alt, cap = '', cls = '') => `<figure class="${cls}"><img data-zoom src="media/${src}.webp" alt="${alt}" loading="lazy">${cap && `<figcaption>${cap}</figcaption>`}</figure>`;
$('#leapShots').innerHTML = [
  ['leap/emerge', 'The courier climbing out of the straw, stems caught on her hood', '', 'wide'],
  ['leap/yard', 'The courier falling toward the straw rick, seen from the courtyard'],
  ['leap/hills', 'A bell tower above the town and terraced hills'],
  ['leap/tower', 'The tower ladder and chimney smoke over the roofs'],
  ['leap/street', 'A street with timber jetties leading to the straw rick'],
].map(a => pic(...a)).join('');
$('#ediShots').innerHTML = [
  ['edinburgh/cockburn', 'Mouth of Cockburn Street'],
  ['edinburgh/station', 'Lamplight on the wet bridge'],
  ['edinburgh/parapet', 'Along the bridge parapet'],
  ['edinburgh/lookback', 'Looking back to the Scott Monument'],
].map(([f, n]) => pic(f, n, n)).join('');
$('#ediPairs').innerHTML = [
  ['bridge', 'bridge', 'Waverley Bridge', 'Waverley Bridge, with the traveler'],
  ['street', 'cockburn', 'Up Cockburn Street', 'Mouth of Cockburn Street'],
  ['lookback', 'lookback', 'Looking back, open sky past the street', 'Looking back, the New Town skyline'],
].map(([a, b, ca, cb]) => pic('compare/edi-' + a, ca, `<b>Direct session</b><br>${ca}`) + pic('edinburgh/' + b, cb, `<b>VividWorld</b><br>${cb}`)).join('');

/* One leap, four cameras. The four views are quadrants of one video, so they cannot drift apart. */
const CAMS = ['Side', 'Follow', 'Courtyard', 'Watch deck'], BEATS = [['Push off', .5], ['Mid-air', 1.5], ['Into the straw', 2.7]];
const v = $('#mosaic'), slider = $('#time'), FILE = 'media/leap/moment.mp4';
$('#cams').innerHTML = CAMS.map((n, i) => `<button type="button" data-cam="${i}" aria-pressed="${!i}"><canvas width="320" height="180"></canvas><span>${n}</span></button>`).join('');
$('#beats').innerHTML = BEATS.map(([n, s]) => `<button type="button" data-t="${s}">${n}<span>${s.toFixed(1)} s</span></button>`).join('');
const thumbs = $$('#cams canvas').map(c => c.getContext('2d')), main = $('#main').getContext('2d');
const first = new Image();
let cam = 0, t = 1.5, playing = false, ready = false, begun = false, touched = false, source = first;
function draw() {
  const q = (g, i) => g.drawImage(source, i % 2 * 960, (i >> 1) * 540, 960, 540, 0, 0, g.canvas.width, g.canvas.height);
  q(main, cam); thumbs.forEach(q);
}
function label() { slider.value = t; $('#now').textContent = t.toFixed(1) + ' s'; }
first.onload = () => { if (!ready) draw(); }; first.src = 'media/leap/moment.jpg';
async function load() { // fetched whole, so that seeking works on any host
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
const near = new IntersectionObserver(([e]) => { if (e.isIntersecting && !begun) { begun = true; load(); } }, { rootMargin: '600px' });
near.observe($('.screen'));
const seen = new IntersectionObserver(([e]) => { if (!e.isIntersecting) setPlay(false); else if (!still && !touched) setPlay(true); }, { threshold: .35 });
seen.observe($('.screen'));

/* Wipes, enlarged pictures, citation */
$('#wipe').addEventListener('input', e => e.target.parentElement.style.setProperty('--p', e.target.value + '%'));
const box = $('#zoom');
document.addEventListener('click', e => { const i = e.target.closest('[data-zoom]'); if (i) { box.firstElementChild.src = i.src; box.firstElementChild.alt = i.alt; box.showModal(); } });
box.addEventListener('click', () => box.close());
$('#copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText($('#bib').textContent); b.textContent = 'Copied'; }
  catch { getSelection().selectAllChildren($('#bib')); b.textContent = 'Selected, press copy'; }
  setTimeout(() => { b.textContent = 'Copy BibTeX'; }, 1800);
});
}
