// Fill these in as material arrives.
const SITE = {
  showEmpty: false, // true shows labelled empty frames for media still to come
  links: { paper: 'https://arxiv.org/abs/2612.46643' }, // the arXiv page or a PDF
  media: { overview: '', edinburghWalk: '', world3: '', world4: '' }, // .mp4, an image, or a YouTube or Bilibili link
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
const fill = (id, list) => { $(id).innerHTML = list.map(a => tile(...a)).join(''); };
fill('#ediGrid', [
  ['motion/traveler.mp4', 'Traveler', 'A traveler on the bridge raising her phone'],
  ['motion/gull.mp4', 'Gull', 'A herring gull flying past the dome'],
  ['motion/mile.mp4', 'Street sweeper', 'A street sweeper at work on the wet High Street'],
  ['motion/passage.mp4', 'The close', 'Moving toward the lamplit passage of the close'],
  ['motion/giles.mp4', 'St Giles’ Cathedral', 'Moving along High Street, looking up to the crown'],
  ['motion/skyline.mp4', 'The town', 'Rising over the leaves to the skyline'],
]);
fill('#leapGrid', [
  ['motion/leap.mp4', 'Leaper', 'The actor falling into the straw rick'],
  ['motion/eagle.mp4', 'Eagle', 'An eagle flying from the tower over the roofs'],
  ['motion/wind.mp4', 'Washing line', 'Washing moving in the wind between two houses'],
  ['motion/lookout.mp4', 'Bell tower', 'The bell tower above the roofs, the hills behind'],
  ['motion/market.mp4', 'Market stall', 'A stall by the arch, seen while moving past'],
  ['motion/town.mp4', 'The town', 'The view rising above the watchtower and the roofs'],
]);
const auto = new IntersectionObserver(es => es.forEach(({ target: v, isIntersecting: on }) => { if (on && !still) v.play().catch(() => {}); else v.pause(); }), { threshold: .15 });
$$('[data-auto]').forEach(v => auto.observe(v));
/* Play, pause and drag for the longer films. They have no sound. */
function player(box, v, full) {
  box.insertAdjacentHTML('beforeend', `<div class="bar"><button type="button" class="pp" aria-label="Play"></button><input type="range" min="0" max="1000" value="0" aria-label="Position"><output>0:00</output>${full ? '<button type="button" class="fs" aria-label="Full screen"></button>' : ''}</div>`);
  const pp = $('.pp', box), bar = $('input', box), out = $('output', box), watch = full ? box : box.closest('section');
  let mine = still, drag = false; // mine: the visitor has paused it, so scrolling must not start it again
  const time = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const paint = () => { const d = v.duration || 0; if (!drag) bar.value = d ? v.currentTime / d * 1000 : 0; bar.style.setProperty('--p', bar.value / 10 + '%'); out.textContent = d ? `${time(v.currentTime)} / ${time(d)}` : '0:00'; };
  const run = () => { if (!v.paused) { paint(); requestAnimationFrame(run); } };
  const toggle = () => { if (v.paused) { mine = false; v.play().catch(() => {}); } else { mine = true; v.pause(); } };
  const face = () => { box.classList.toggle('on', !v.paused); pp.setAttribute('aria-label', v.paused ? 'Play' : 'Pause'); };
  v.addEventListener('play', () => { face(); run(); }); for (const e of ['pause', 'seeked', 'loadedmetadata']) v.addEventListener(e, () => { face(); paint(); });
  pp.onclick = toggle; if (full) v.onclick = toggle;
  bar.oninput = () => { drag = true; if (v.duration) v.currentTime = bar.value / 1000 * v.duration; paint(); };
  bar.onchange = () => { drag = false; };
  if (full) $('.fs', box).onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else if (box.requestFullscreen) box.requestFullscreen(); else v.webkitEnterFullscreen?.(); };
  new IntersectionObserver(([e]) => { if (e.isIntersecting && !mine) v.play().catch(() => {}); else if (!e.isIntersecting && !v.paused) v.pause(); }, { threshold: full ? .15 : 0 }).observe(watch);
}
player($('#player'), $('#player video'), true);

/* Slanted comparison: one handle, drag anywhere */
const LEAN = 4;
function wipe(cut, layers, from) {
  let x = 50, held = false, raf = 0;
  cut.innerHTML = layers.map(([n, f]) => f ? `<img src="${f}" alt="${n}">` : `<canvas role="img" aria-label="${n}"></canvas>`).join('') + '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><line y1="0" y2="100"/></svg>'
    + layers.map(([n]) => `<span class="tag">${n}</span>`).join('') + `<button type="button" role="slider" aria-valuemin="0" aria-valuemax="100" aria-label="${layers[0][0]} to ${layers[1][0]}">↔</button>`;
  const [, over] = $$('img,canvas', cut), line = $('line', cut), h = $('button', cut), [l, r] = $$('.tag', cut);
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
const WORLDS = [['Edinburgh', 'media/block/edinburgh.webp', 'media/edinburgh/bridge.webp'], ['Leap of Faith', 'media/block/leap.webp', 'media/leap/dive.webp']];
$('#worlds').innerHTML = WORLDS.map(([n], i) => `<button type="button" data-i="${i}">${n}</button>`).join('');
function world(i, sweep) {
  const [, a, b] = WORLDS[i]; wipe($('#cut'), [['Blockout', a], ['Finished world', b]], sweep ? 100 : null);
  $$('#worlds button').forEach((x, k) => x.setAttribute('aria-pressed', k === i));
}
$('#worlds').addEventListener('click', e => { const b = e.target.closest('button'); if (b) world(+b.dataset.i, true); });
world(0);
new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); world(0, true); } }, { threshold: .5 }).observe($('#cut'));

/* A row of tabs that shows one item at a time */
function pick(tabs, names, show) {
  tabs.innerHTML = names.map((n, i) => `<button type="button" data-i="${i}">${n}</button>`).join('');
  const go = i => { show(i); $$('button', tabs).forEach((x, k) => x.setAttribute('aria-pressed', k === i)); };
  tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i); }); go(0);
}
/* 3D pieces, one at a time. The first one loads when its section comes into view, the others when they are picked. */
// The line below the walkable worlds names only the controls of the current mode.
const keys = s => [...s].map(k => `<kbd>${k}</kbd>`).join(' ');
const HOW = matchMedia('(hover: none)').matches
  ? { Overview: 'Drag to rotate, pinch to zoom.', Walk: 'Drag to look around. Use the stick to walk.', Fly: 'Drag to look around. Use the stick to move and the arrows to go up or down.' }
  : { Overview: 'Drag to rotate, scroll to zoom.', Walk: `Drag to look around. Walk with ${keys('WASD')} or the arrow keys.`, Fly: `Drag to look around. Move with ${keys('WASD')} or the arrow keys, ${keys('E')} up, ${keys('Q')} down.` };
function how(frame) {
  const show = m => { $('#how').innerHTML = HOW[m] || HOW.Overview; };
  show('Overview');
  frame.onload = () => frame.contentDocument.addEventListener('click', () => show($('nav [aria-pressed=true]', frame.contentDocument)?.textContent));
}
function shelf(row, stage, items, places) {
  row.innerHTML = items.map((p, i) => `<button type="button" data-i="${i}"><img src="${p.thumb || p.poster}" alt="" loading="lazy"><span>${p.label}${places ? `<small>${p.world}</small>` : ''}</span></button>`).join('');
  const go = (i, open) => {
    const p = items[i]; $$('button', row).forEach((b, k) => b.setAttribute('aria-pressed', k === i));
    if (open) { stage.innerHTML = `<iframe src="${p.src}" title="${p.label} in 3D" allow="fullscreen"></iframe>`; if (places) how($('iframe', stage)); return; }
    stage.innerHTML = `<img src="${p.poster}" alt="${p.label}"><button type="button">Open in 3D</button>`;
    $('button', stage).onclick = () => go(i, true);
  };
  row.onclick = e => { const b = e.target.closest('button'); if (b) go(+b.dataset.i, true); };
  go(0);
  if (!navigator.connection?.saveData) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); if (!$('iframe', stage)) go(0, true); } }, { rootMargin: '200px' }).observe(stage);
}
fetch('viewer/pieces/pieces.json').then(r => r.json()).then(all => {
  // the pieces shown on the page, in this order. The folder holds more.
  const V = 'viewer/pieces/', names = { church: 'Church', 'high-street': 'The close' };
  const get = ids => ids.map(id => all.find(p => p.id === id)).filter(Boolean).map(p => ({ label: names[p.id] || p.label, world: p.world, poster: V + (p.poster || `posters/${p.id}.webp`), thumb: p.thumb && V + p.thumb, src: `${V}index.html?p=${p.id}` }));
  const moving = get(['gull', 'eagle', 'leaper']);
  shelf($('#scenes'), $('#stage'), get(['bridge', 'high-street', 'watchtower', 'market-lane']), true);
  shelf($('#objects'), $('#stage2'), get(['church', 'market', 'traveler']));
  shelf($('#moving'), $('#stage3'), moving);
}).catch(() => {
  if (location.protocol !== 'file:') { $('#explore').remove(); return; }
  for (const s of ['#stage', '#stage2', '#stage3']) $(s).innerHTML = '<p class="note">3D does not load from a local file. Open <a href="http://localhost:8000">http://localhost:8000</a> instead.</p>';
});
const ASKS = [
  ['Sky', 'sky', 'Show the dawn light in the flat gray sky'],
  ['Wall', 'wall', 'Make the patchy surface read as sandstone'],
  ['Road', 'road', 'Let the wet road reflect sky and lamps'],
  ['Shop display', 'shop', 'Replace the plain boxes with real goods'],
];
pick($('#requests'), ASKS.map(([n, , q]) => `<b>${n}</b><span><i>Supervisor agent:</i> “${q}”</span>`), i => {
  const f = ASKS[i][1]; wipe($('#cut2'), [['Earlier round', `media/revision/${f}-before.webp`], ['Later round', `media/revision/${f}-after.webp`]]);
});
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

/* Navigation: the dot of the section on screen is marked. On a phone the line gets a ground once the title has left. */
{ const nav = $('#nav'), links = $$('a', nav), head = $('header h1');
  const parts = [['#edinburgh', 1], ['#leap', 1], ['#method', 2], ['#explore', 3], ['#bibtex', 4]].map(([q, i]) => [$(q), i]);
  let busy = false;
  const mark = () => { busy = false;
    nav.classList.toggle('on', head.getBoundingClientRect().bottom < 40);
    const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
    const now = end ? 4 : parts.filter(([s]) => s.getBoundingClientRect().top < innerHeight * .4).pop()?.[1] ?? 0;
    links.forEach((a, i) => i === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); };
  const ask = () => { if (!busy) { busy = true; requestAnimationFrame(mark); } };
  let rest; const wake = (ms = 1100) => { nav.classList.add('awake'); clearTimeout(rest); rest = setTimeout(() => nav.classList.remove('awake'), ms); }; // clear while the page moves
  wake(2600); addEventListener('scroll', () => { ask(); wake(); }, { passive: true }); addEventListener('resize', ask); mark(); }
}
