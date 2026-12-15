/* Site engine. You don't need to edit this file: all the words live in the .md files.
   Each page is <name>.md, written in Markdown. Settings and the nav are in site.md. */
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
    const m = line.match(/^([a-z_]+)\s*:\s*(.*)$/i);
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

const editUrl = file => S.repo ? 'https://github.com/' + S.repo.replace(/^https:\/\/github\.com\//, '').replace(/\/$/, '') + '/edit/main/' + file + '.md' : '';

function nav() {
  // brand "Knee Valgus · EMG + OpenCap" -> black-square monogram (K/V) + two-line title
  const [b1, b2] = (S.brand || 'Home').split(' · ');
  const ini = b1.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const mono = '<span class="mark" aria-hidden="true">' + esc(ini[0] || '') + '<i></i>' + esc(ini[1] || '') + '</span>';
  const brand = mono + '<span class="bt"><b>' + esc(b1) + '</b>' + (b2 ? '<small>' + esc(b2) + '</small>' : '') + '</span>';
  return '<nav class="top"><div class="in"><a class="brand" href="#' + esc(S.pages[0].id) + '">' + brand + '</a><div class="links">' +
    S.pages.map(p => '<a href="#' + esc(p.id) + '"' + (p.id === cur ? ' aria-current="page"' : '') + '>' + esc(p.label) + '</a>').join('') +
    '</div><button class="theme" type="button" data-theme-toggle aria-label="Switch light or dark mode"><span class="sun">☀</span><span class="moon">☾</span></button></div></nav>';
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
    const isVid = img => /\.(mp4|webm|mov|m4v)(\?|#|$)/i.test(img.getAttribute('src') || '');
    const ytId = src => { const m = (src || '').match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/); return m ? m[1] : null; };
    const media = img => { const src = img.getAttribute('src') || '', yt = ytId(src);
      if (yt) { const f = document.createElement('iframe'); const tall = /shorts\//.test(src);
        f.src = 'https://www.youtube-nocookie.com/embed/' + yt; f.title = img.alt || 'YouTube video'; f.loading = 'lazy';
        f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture'; f.allowFullscreen = true;
        f.style.cssText = 'display:block;width:100%;aspect-ratio:' + (tall ? '9/16' : '16/9') + ';border:0;border-radius:6px;background:#000';
        if (tall) f.dataset.tall = '1'; return f; }
      if (!isVid(img)) { img.loading = 'lazy'; return img; }
      const v = document.createElement('video'); v.src = img.getAttribute('src'); v.controls = true; v.playsInline = true; v.preload = 'metadata'; v.muted = true; v.defaultMuted = true; v.setAttribute('muted', '');
      v.setAttribute('aria-label', img.alt); v.style.cssText = 'display:block;width:100%;height:auto;border-radius:6px;background:#000'; return v; };
    // Optional size tag at the end of the caption: {wide} for detailed figures (charts, tables), {small} for minor ones
    const fig = img => { const f = document.createElement('figure'); const m = (img.alt || '').match(/\s*\{(wide|small)\}\s*$/);
      if (m) { f.classList.add(m[1]); img.alt = img.alt.slice(0, m.index); }
      const c = document.createElement('figcaption'); c.textContent = img.alt; f.append(media(img)); if (img.alt) f.append(c); return f; };
    if (imgs.length === 1) { p.replaceWith(fig(imgs[0])); return; }
    const g = document.createElement('div'); g.className = 'gal';
    imgs.forEach(i => { const f = fig(i); g.append(f); const m = f.firstChild;
      const chk = () => { const w = m.naturalWidth || m.videoWidth, h = m.naturalHeight || m.videoHeight; if (h > w * 1.3) g.classList.add('tall'); };
      if (m.tagName === 'IFRAME') { if (m.dataset.tall) g.classList.add('tall'); } else if (m.tagName === 'VIDEO') m.addEventListener('loadedmetadata', chk); else if (m.complete) chk(); else m.addEventListener('load', chk); });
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
    const sd = a => { if (a.length < 2) return 0; const m = avg(a); return Math.sqrt(a.reduce((q, x) => q + (x.s - m) ** 2, 0) / (a.length - 1)); };
    const ms = a => avg(a).toFixed(1) + '<small> ± ' + sd(a).toFixed(1) + '</small>';
    const band = rows.filter(r => /band/i.test(r.t)), reg = rows.filter(r => !/band/i.test(r.t)), max = Math.max(15, ...rows.map(r => r.s));
    const d = document.createElement('div');
    d.innerHTML = '<div class="stats"><div class="stat"><b>' + ms(reg) + '</b><span>No band: mean ± SD LESS score</span></div><div class="stat b"><b>' + ms(band) + '</b><span>With band: mean ± SD LESS score</span></div></div>' +
      '<div class="bars" role="img" aria-label="LESS score per trial">' + rows.map(r => '<div class="bar' + (/band/i.test(r.t) ? ' b' : '') + '"><span>' + esc(r.t) + '</span><i style="width:' + (r.s / max * 100) + '%"></i><em>' + esc(fmt(r.s)) + '</em></div>').join('') + '</div>';
    p.replaceWith(...d.childNodes);
    t.remove();
  });
  return out;
}

async function render() {
  const page = S.pages.find(p => p.id === cur) || S.pages[0];
  cur = page.id;
  let meta = {}, body = '';
  try { ({meta, body} = frontmatter(await get(cur + '.md'))); }
  catch (e) { body = ''; meta.error = 'Couldn’t load ' + cur + '.md. Check the file exists and its name matches the pages list in site.md.'; }
  const isHome = cur === 'home';
  document.body.dataset.page = cur;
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

// ---- Hero trace: drawn from a real CoolTerm .csv (Time_s,RAW) when site.md names one, using the
// same steps as the Results page: remove the mean (DC offset), rectify, 2nd-order 6 Hz zero-phase Butterworth.
let heroData = null;
async function loadHero() {
  if (heroData !== null) return heroData;
  heroData = false;
  if (!S.hero_data) return heroData;
  try {
    const rows = (await get(S.hero_data)).split('\n');
    let t = [], x = [];
    for (const r of rows) { const [a, b] = r.split(','); const ta = parseFloat(a), xb = parseFloat(b); if (!isNaN(ta) && !isNaN(xb)) { t.push(ta); x.push(xb); } }
    const from = parseFloat(S.hero_from), to = parseFloat(S.hero_to);
    const keep = t.map((v, i) => (isNaN(from) || v >= from) && (isNaN(to) || v <= to));
    t = t.filter((_, i) => keep[i]); x = x.filter((_, i) => keep[i]);
    if (t.length < 50) return heroData;
    const fs = 1 / ((t[t.length - 1] - t[0]) / (t.length - 1));
    const mean = x.reduce((m, v) => m + v, 0) / x.length;
    const c = x.map(v => v - mean), r = c.map(Math.abs);
    const K = Math.tan(Math.PI * 6 / fs), n = 1 / (1 + Math.SQRT2 * K + K * K);
    const b0 = K * K * n, b1 = 2 * b0, a1 = 2 * (K * K - 1) * n, a2 = (1 - Math.SQRT2 * K + K * K) * n;
    const pass = s => { const y = new Array(s.length); let x1 = s[0], x2 = s[0], y1 = s[0], y2 = s[0]; for (let i = 0; i < s.length; i++) { const v = b0 * s[i] + b1 * x1 + b0 * x2 - a1 * y1 - a2 * y2; x2 = x1; x1 = s[i]; y2 = y1; y1 = v; y[i] = v; } return y; };
    const env = pass(pass(r).reverse()).reverse();
    heroData = {t, c, env};
  } catch (e) { heroData = false; }
  return heroData;
}

async function drawTrace() {
  const s = document.getElementById('tr'); if (!s) return;
  const D = await loadHero();
  const lab = (x, y, t, a) => '<text x="' + x + '" y="' + y + '" style="fill:var(--c-label)" font-size="14.5" font-family="EB Garamond,Georgia,serif" text-anchor="' + (a || 'start') + '">' + esc(t) + '</text>';
  const draw = () => {
    const W = s.clientWidth, H = s.clientHeight; if (!W) return;
    const narrow = W < 520;
    if (D) {
      const {t, c, env} = D, t0 = t[0], t1 = t[t.length - 1], top = 22, bot = H - 26, zero = top + (bot - top) * 0.62;
      const cMax = Math.max(...c.map(Math.abs)), eMax = Math.max(...env);
      const X = v => (v - t0) / (t1 - t0) * W;
      const yC = v => zero - v / cMax * (bot - zero) * 0.95;
      const yE = v => zero - v / eMax * (zero - top);
      // raw: min/max band per pixel column, so every sample is represented
      let band = '', ep = '';
      const per = Math.max(1, Math.floor(t.length / W));
      for (let i = 0, px = 0; i < t.length; i += per, px++) {
        let lo = Infinity, hi = -Infinity;
        for (let j = i; j < Math.min(i + per, t.length); j++) { if (c[j] < lo) lo = c[j]; if (c[j] > hi) hi = c[j]; }
        const xx = X(t[i]).toFixed(1); band += 'M' + xx + ' ' + yC(hi).toFixed(1) + 'L' + xx + ' ' + Math.max(yC(lo), yC(hi) + 0.8).toFixed(1);
      }
      const step = Math.max(1, Math.floor(t.length / 400));
      for (let i = 0; i < t.length; i += step) ep += (i ? 'L' : 'M') + X(t[i]).toFixed(1) + ' ' + yE(env[i]).toFixed(1);
      let ticks = '';
      for (let k = Math.ceil(t0 / 5) * 5; k <= t1; k += 5) ticks += '<line x1="' + X(k) + '" x2="' + X(k) + '" y1="' + (bot + 4) + '" y2="' + (bot + 9) + '" style="stroke:var(--c-tick)"/>' + lab(X(k), H - 2, k + ' s', 'middle');
      // Ground contact in EMG time: either "contact" in seconds, or from video frames:
      // EMG t = (contact_frame - led_off_frame) / fps - 1   (logging starts 1 s after the last LED blink ends)
      let ct = parseFloat(S.contact);
      const cf = parseFloat(S.contact_frame), lf = parseFloat(S.led_off_frame), fps = parseFloat(S.fps) || 60;
      if (isNaN(ct) && !isNaN(cf) && !isNaN(lf)) ct = (cf - lf) / fps - 1;
      const contact = !isNaN(ct) && ct >= t0 && ct <= t1 ? '<line x1="' + X(ct) + '" x2="' + X(ct) + '" y1="14" y2="' + bot + '" style="stroke:var(--c-contact)" stroke-dasharray="3 4"/>' + lab(X(ct) + (X(ct) > W * .8 ? -8 : 8), 14, 'Ground contact', X(ct) > W * .8 ? 'end' : 'start') : '';
      s.innerHTML = '<line x1="0" x2="' + W + '" y1="' + zero + '" y2="' + zero + '" style="stroke:var(--c-zero)"/>' +
        '<path d="' + band + '" fill="none" style="stroke:var(--c-raw)" stroke-width="1"/>' +
        '<path class="env" d="' + ep + '" fill="none" style="stroke:var(--c-env)" stroke-width="2.75" stroke-linecap="round" stroke-linejoin="round"/>' + contact + ticks +
        lab(0, 14, (S.hero_label || 'Jump 1') + (narrow ? '' : ' · raw EMG, mean removed (thin line) · 6 Hz envelope (thick line)'));
    } else {
      // Fallback illustration when no data file is set
      let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const x0 = W * .17, xc = W * .62, mid = H * .58, N = Math.round(W / 2.2);
      const env = x => { const g = Math.exp(-(((x - xc) / (W * .055)) ** 2)), g2 = 0.45 * Math.exp(-(((x - xc - W * .1) / (W * .05)) ** 2)); return x < x0 ? 0 : 0.07 + 0.9 * g + g2; };
      let raw = '', en = '';
      for (let i = 0; i <= N; i++) { const x = i / N * W, a = env(x) * H * .46, y = mid + (rnd() * 2 - 1) * a * (0.55 + rnd() * .45); raw += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1); }
      for (let i = 0; i <= 200; i++) { const x = x0 + i / 200 * (W - x0); en += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + (mid - env(x) * H * .42).toFixed(1); }
      s.innerHTML = '<line x1="0" x2="' + W + '" y1="' + mid + '" y2="' + mid + '" style="stroke:var(--c-zero)"/><path d="' + raw + '" fill="none" style="stroke:var(--c-raw)" stroke-width="1"/><path class="env" d="' + en + '" fill="none" style="stroke:var(--c-env)" stroke-width="2.75" stroke-linecap="round"/>' + lab(W - 2, H - 10, 'illustration', 'end');
    }
    const p = s.querySelector('.env'); if (p) p.style.setProperty('--len', Math.ceil(p.getTotalLength()));
  };
  if (trRO) trRO.disconnect();
  trRO = new ResizeObserver(draw); trRO.observe(s); draw();
}

// ---- Light / dark mode: light by default, remembers the visitor's choice
const THEME_KEY = 'kv-theme';
function setTheme(t) { document.documentElement.dataset.theme = t; try { localStorage.setItem(THEME_KEY, t); } catch (e) {} }
(function () {
  let t = null; try { t = localStorage.getItem(THEME_KEY); } catch (e) {}
  if (!t) t = 'light';
  document.documentElement.dataset.theme = t;
})();
document.addEventListener('click', e => {
  const lb = e.target.closest('.lb'); if (lb) { lb.remove(); return; }
  const im = e.target.closest('main figure img');
  if (im) { const d = document.createElement('div'); d.className = 'lb'; d.innerHTML = '<img alt="">'; d.firstChild.src = im.currentSrc || im.src; d.firstChild.alt = im.alt; document.body.appendChild(d); return; }
  if (e.target.closest('[data-theme-toggle]')) { setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'); return; }
  const b = e.target.closest('[data-go]');
  if (b) { const el = document.getElementById(b.dataset.go); if (!el) return;
    const nav = document.querySelector('nav.top'), off = nav && getComputedStyle(nav).position === 'sticky' ? nav.offsetHeight : 0;
    window.scrollTo({top: el.getBoundingClientRect().top + window.scrollY - off - 20, behavior: 'smooth'}); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelector('.lb')?.remove(); });
window.addEventListener('hashchange', () => { cur = location.hash.slice(1) || 'home'; render().then(() => window.scrollTo(0, 0)); });

(async () => {
  try { S = parseSettings(await get('site.md')); }
  catch (e) {
    app.innerHTML = '<p class="err" style="margin:40px">Couldn’t load site.md. If you opened index.html straight from your computer, browsers block that. Open the GitHub Pages link instead, or run a local server.</p>';
    return;
  }
  cur = location.hash.slice(1) || 'home';
  render();
})();
}
