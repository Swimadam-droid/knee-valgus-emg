/* Site engine. You don't need to edit this file: all the words live in the content folder.
   Each page is content/<name>.md, written in Markdown. Settings and the nav are in content/site.md. */
{
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const app = document.getElementById('app');
let S = null, cur = 'home', trRO = null;

async function get(path) {
  const r = await fetch(path + '?v=' + Date.now(), {cache: 'no-store'});
  if (!r.ok) throw new Error(path + ' (' + r.status + ')');
  return r.text();
}

function parseSettings(txt) {
  const s = {pages: []};
  let inPages = false;
  for (const raw of txt.split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    if (/^pages\s*:/i.test(line)) { inPages = true; continue; }
    if (inPages && line.includes('=')) {
      const [label, id] = line.split('=').map(x => x.trim());
      if (label && id) s.pages.push({label, id: id.replace(/\.md$/, '')});
      continue;
    }
    const m = line.match(/^([a-z]+)\s*:\s*(.*)$/i);
    if (m) { s[m[1].toLowerCase()] = m[2].trim(); inPages = false; }
  }
  if (!s.pages.length) s.pages.push({label: 'Home', id: 'home'});
  return s;
}

function frontmatter(txt) {
  const meta = {};
  const m = txt.match(/^---\s*\n([\s\S]*?)\n---\s*\n?/);
  if (!m) return {meta, body: txt};
  for (const l of m[1].split('\n')) { const k = l.match(/^([a-z]+)\s*:\s*(.*)$/i); if (k) meta[k[1].toLowerCase()] = k[2].trim(); }
  return {meta, body: txt.slice(m[0].length)};
}

const editUrl = file => S.repo ? 'https://github.com/' + S.repo.replace(/^https:\/\/github\.com\//, '').replace(/\/$/, '') + '/edit/main/content/' + file + '.md' : '';

function nav() {
  const brand = esc(S.brand || 'Home').replace(' · ', ' <span>·</span> ');
  return '<nav class="top"><div class="in"><a class="brand" href="#' + esc(S.pages[0].id) + '">' + brand + '</a><div class="links">' +
    S.pages.map(p => '<a href="#' + esc(p.id) + '"' + (p.id === cur ? ' aria-current="page"' : '') + '>' + esc(p.label) + '</a>').join('') +
    '</div></div></nav>';
}

function shape(html) {
  const tmp = document.createElement('div');
  tmp.innerHTML = html;
  const out = document.createElement('div');
  let sec = null, n = 0;
  for (const node of [...tmp.childNodes]) {
    if (node.nodeName === 'H2') { sec = document.createElement('section'); sec.id = 's' + n++; out.appendChild(sec); }
    (sec || out).appendChild(node);
  }
  // Paragraphs that only hold images become figures (one image) or a gallery (several). The image's alt text is the caption.
  out.querySelectorAll('p').forEach(p => {
    const imgs = [...p.querySelectorAll('img')];
    if (!imgs.length || p.textContent.trim()) return;
    const fig = img => { const f = document.createElement('figure'); const c = document.createElement('figcaption'); c.textContent = img.alt; img.loading = 'lazy'; f.append(img); if (img.alt) f.append(c); return f; };
    if (imgs.length === 1) { p.replaceWith(fig(imgs[0])); return; }
    const g = document.createElement('div'); g.className = 'gal';
    imgs.forEach(i => { g.append(fig(i)); const chk = () => { if (i.naturalHeight > i.naturalWidth * 1.3) g.classList.add('tall'); }; if (i.complete) chk(); else i.addEventListener('load', chk); });
    p.replaceWith(g);
  });
  out.querySelectorAll('blockquote').forEach(b => b.classList.add('note'));
  out.querySelectorAll('a[href^="http"]').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
  out.querySelectorAll('td,th').forEach(c => { if (/^\s*-?\d+(\.\d+)?\s*$/.test(c.textContent)) c.classList.add('n'); });
  // [[less-chart]] draws averages and bars from the table in the same section (rows with "Band" in the name are the banded group).
  out.querySelectorAll('p').forEach(p => {
    if (p.textContent.trim() !== '[[less-chart]]') return;
    const t = (p.closest('section') || out).querySelector('table');
    if (!t) { p.remove(); return; }
    const rows = [...t.querySelectorAll('tbody tr')].map(r => ({t: r.cells[0]?.textContent.trim() || '', s: parseFloat(r.cells[1]?.textContent)})).filter(r => !isNaN(r.s));
    const avg = a => a.length ? a.reduce((m, x) => m + x.s, 0) / a.length : 0, fmt = x => String(Math.round(x * 100) / 100);
    const band = rows.filter(r => /band/i.test(r.t)), reg = rows.filter(r => !/band/i.test(r.t)), max = Math.max(15, ...rows.map(r => r.s));
    const d = document.createElement('div');
    d.innerHTML = '<div class="stats"><div class="stat"><b>' + fmt(avg(reg)) + '</b><span>Regular jump average LESS score</span></div><div class="stat b"><b>' + fmt(avg(band)) + '</b><span>Banded jump average LESS score</span></div></div>' +
      '<div class="bars" role="img" aria-label="LESS score per trial">' + rows.map(r => '<div class="bar' + (/band/i.test(r.t) ? ' b' : '') + '"><span>' + esc(r.t) + '</span><i style="width:' + (r.s / max * 100) + '%"></i><em>' + esc(fmt(r.s)) + '</em></div>').join('') + '</div>';
    p.replaceWith(...d.childNodes);
  });
  return out;
}

async function render() {
  const page = S.pages.find(p => p.id === cur) || S.pages[0];
  cur = page.id;
  let meta = {}, body = '';
  try { ({meta, body} = frontmatter(await get('content/' + cur + '.md'))); }
  catch (e) { body = ''; meta.error = 'Couldn’t load content/' + cur + '.md. Check the file exists and its name matches the pages list in content/site.md.'; }
  const isHome = cur === 'home';
  const edit = editUrl(cur) ? '<a class="edit" href="' + esc(editUrl(cur)) + '" target="_blank" rel="noopener">✎ Edit this page</a>' : '';
  const head = isHome
    ? '<header class="band hero"><div class="in"><h1>' + esc(S.title) + '</h1><div class="who">' + esc(S.authors) + '<small>' + esc(S.school) + '</small></div><div class="trace" aria-hidden="true"><svg id="tr"></svg></div><p class="lead">' + esc(S.lead) + '</p></div></header>'
    : '<header class="band ph"><div class="in"><h1>' + esc(meta.title || page.label) + '</h1>' + (meta.subtitle ? '<p>' + esc(meta.subtitle) + '</p>' : '') + '</div></header>';
  const idx = S.pages.indexOf(page), prev = S.pages[idx - 1], next = S.pages[idx + 1];
  const pn = '<div class="pn">' + (prev ? '<a href="#' + esc(prev.id) + '"><small>Previous</small>' + esc(prev.label) + '</a>' : '<span></span>') + (next ? '<a href="#' + esc(next.id) + '"><small>Next</small>' + esc(next.label) + '</a>' : '') + '</div>';
  app.innerHTML = nav() + head + '<div class="wrap"><main id="main"></main><aside class="toc" id="toc"></aside></div>' +
    '<footer><div class="in">' + esc(S.footer) + (editUrl('site') ? ' · <a style="color:inherit" href="' + esc(editUrl('site')) + '" target="_blank" rel="noopener">Edit site settings</a>' : '') + '</div></footer>';
  const main = document.getElementById('main');
  if (meta.error) main.innerHTML = '<p class="err">' + esc(meta.error) + '</p>';
  else main.append(shape(window.marked ? marked.parse(body) : '<pre>' + esc(body) + '</pre>'));
  main.insertAdjacentHTML('beforeend', (edit ? '<p>' + edit + '</p>' : '') + pn);
  const hs = [...main.querySelectorAll('section > h2')];
  document.getElementById('toc').innerHTML = hs.length ? '<p>On this page</p>' + hs.map(h => '<button data-go="' + h.parentElement.id + '">' + esc(h.textContent) + '</button>').join('') : '';
  document.title = (isHome ? (S.brand || S.title) : (meta.title || page.label) + ' · ' + (S.brand || ''));
  if (isHome) drawTrace();
}

function drawTrace() {
  const s = document.getElementById('tr'); if (!s) return;
  const draw = () => {
    const W = s.clientWidth, H = s.clientHeight; if (!W) return;
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const narrow = W < 520, x0 = W * .17, xc = W * .62, mid = H * .58, N = Math.round(W / 2.2);
    const env = x => { const g = Math.exp(-(((x - xc) / (W * .055)) ** 2)), g2 = 0.45 * Math.exp(-(((x - xc - W * .1) / (W * .05)) ** 2)); return x < x0 ? 0 : 0.07 + 0.9 * g + g2; };
    let raw = '', en = '';
    for (let i = 0; i <= N; i++) { const x = i / N * W, a = env(x) * H * .46, y = mid + (rnd() * 2 - 1) * a * (0.55 + rnd() * .45); raw += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
    for (let i = 0; i <= 200; i++) { const x = x0 + i / 200 * (W - x0); en += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + (mid - env(x) * H * .42).toFixed(1); }
    const leds = [.04, .075, .11].map(f => '<circle cx="' + W * f + '" cy="' + mid + '" r="' + (narrow ? 5 : 7) + '" fill="#ff9b84"/><circle cx="' + W * f + '" cy="' + mid + '" r="' + (narrow ? 11 : 15) + '" fill="#ff9b84" opacity=".18"/>').join('');
    const lab = (x, y, t, a) => '<text x="' + x + '" y="' + y + '" fill="rgba(243,248,249,.8)" font-size="13" font-family="Inter,sans-serif" text-anchor="' + (a || 'start') + '">' + t + '</text>';
    s.innerHTML = '<line x1="0" x2="' + W + '" y1="' + mid + '" y2="' + mid + '" stroke="rgba(255,255,255,.14)"/>' + leds +
      '<line x1="' + x0 + '" x2="' + x0 + '" y1="' + (mid - H * .3) + '" y2="' + (H - 6) + '" stroke="rgba(255,255,255,.35)" stroke-dasharray="3 4"/>' +
      '<path d="' + raw + '" fill="none" stroke="rgba(190,230,238,.55)" stroke-width="1"/>' +
      '<path class="env" d="' + en + '" fill="none" stroke="#ff9b84" stroke-width="3" stroke-linecap="round"/>' +
      '<line x1="' + xc + '" x2="' + xc + '" y1="14" y2="' + (H - 6) + '" stroke="rgba(255,255,255,.5)" stroke-dasharray="3 4"/>' +
      lab(W * .04 - 7, mid - 26, narrow ? 'LED ×3' : 'LED sync ×3') + lab(x0 + 6, H - 10, 'EMG t = 0') + lab(xc + 8, 14, 'Ground contact') +
      (narrow ? '' : lab(W - 2, H - 10, 'raw EMG · 6 Hz envelope', 'end'));
    const p = s.querySelector('.env'); if (p) p.style.setProperty('--len', Math.ceil(p.getTotalLength()));
  };
  if (trRO) trRO.disconnect();
  trRO = new ResizeObserver(draw); trRO.observe(s); draw();
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-go]');
  if (b) document.getElementById(b.dataset.go)?.scrollIntoView({behavior: 'smooth'});
});
window.addEventListener('hashchange', () => { cur = location.hash.slice(1) || 'home'; render().then(() => window.scrollTo(0, 0)); });

(async () => {
  try { S = parseSettings(await get('content/site.md')); }
  catch (e) {
    app.innerHTML = '<p class="err" style="margin:40px">Couldn’t load content/site.md. If you opened index.html straight from your computer, browsers block that. Open the GitHub Pages link instead, or run a local server.</p>';
    return;
  }
  cur = location.hash.slice(1) || 'home';
  render();
})();
}
