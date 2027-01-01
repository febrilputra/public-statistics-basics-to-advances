/* The reading pages. BOOK (written by build_reader.py) says which page this is and which lessons it has.
   Checks are kept in the browser (localStorage), one entry per repository:
   {t: {"<lesson>/<part>": "1|<mark of the text>"}, last: {...}} */
'use strict';
document.getElementById('wait').remove();                                // the message for viewers that block this script
const PRE = 'reading:', KEY = PRE + BOOK.repo, $ = (q, e = document) => e.querySelector(q), $$ = (q, e = document) => [...e.querySelectorAll(q)];
const make = (tag, cls, inner = '') => { const e = document.createElement(tag); if (cls) e.className = cls; e.innerHTML = inner; return e; };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

/* ---- saving ---- */
const Store = {
  ok: true, data: {t: {}},
  read() { try { const d = JSON.parse(localStorage.getItem(KEY) || '{}'); this.data = {...d, t: d.t || {}}; } catch (e) { this.ok = false; } return this.data; },
  write(change) { this.read(); change(this.data); try { localStorage.setItem(KEY, JSON.stringify(this.data)); } catch (e) { this.ok = false; warn(); } },
  all() { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.startsWith(PRE)) o[k.slice(PRE.length)] = JSON.parse(localStorage.getItem(k)); } return o; }
};
Store.read(); try { localStorage.setItem(PRE + '?', '{}'); localStorage.removeItem(PRE + '?'); } catch (e) { Store.ok = false; }
function warn() { if ($('#warn')) return; const w = make('div', '', 'This viewer cannot save your checks. Open the page in Chrome or Edge instead.'); w.id = 'warn'; w.setAttribute('role', 'alert'); document.body.prepend(w); }

/* ---- the tree of parts. A leaf is a part with its own check; everything above it follows from its leaves. ---- */
const NODES = new Map();                                               // id -> {leaves: [{id, h}]}
function plant(ch) {
  const all = {short: [], detailed: []};
  for (const kind of ['short', 'detailed']) for (const l of ch[kind]) {
    const mine = [];
    for (const s of l.s) { const leaves = (s.p || [s]).map(p => ({id: l.k + '/' + p.i, h: p.h})); if (s.p) for (const x of leaves) NODES.set(x.id, {leaves: [x]}); NODES.set(l.k + '/' + s.i, {leaves}); mine.push(...leaves); }
    NODES.set(l.k, {leaves: mine}); all[kind].push(...mine);
  }
  for (const kind in all) NODES.set(`${kind}/${ch.n}`, {leaves: all[kind]});
  NODES.set(`all/${ch.n}`, {leaves: [...all.short, ...all.detailed]});
  NODES.set(`play/${ch.n}`, {leaves: [{id: `play/${ch.n}`, h: ''}]});
}
const changed = x => { const v = Store.data.t[x.id]; return !!v && v.slice(2) !== x.h; };
function count(id) { const n = NODES.get(id), c = {n: n.leaves.length, r: 0, c: 0}; for (const x of n.leaves) { c.r += !!Store.data.t[x.id]; c.c += changed(x); } return c; }

/* ---- the checkbox ---- */
function box(id, name, say) {
  const e = make('span', 'tk' + (say ? ' say' : ''), `<label title="Confirmed correct"><input type="checkbox">${say ? 'Confirmed correct' : ''}</label>`), b = $('input', e); e.dataset.t = id;
  b.setAttribute('aria-label', `Confirmed correct: ${name}`); b.onchange = () => set(id, b.checked); return e;
}
const textOf = h => { const e = make('div', '', h); return e.textContent; };
function set(id, on) {
  const before = {}, leaves = NODES.get(id).leaves; let n = 0;
  Store.write(d => { for (const x of leaves) { const old = d.t[x.id]; before[x.id] = old; if (!!old !== on) n++; if (on) d.t[x.id] = old || '1|' + x.h; else delete d.t[x.id]; } });
  paint();
  if (n > 1) toast(on ? `${n} parts checked.` : `${n} checks removed.`, 'Undo', () => { Store.write(d => { for (const k in before) if (before[k]) d.t[k] = before[k]; else delete d.t[k]; }); paint(); });
  else $('#toast') && $('#toast').remove();
}
function seen(id) { Store.write(d => { for (const x of NODES.get(id).leaves) if (d.t[x.id]) d.t[x.id] = d.t[x.id][0] + '|' + x.h; }); paint(); }
function paint() {
  for (const e of $$('[data-t]')) { const c = count(e.dataset.t), b = $('input', e); b.checked = c.n > 0 && c.r === c.n; b.indeterminate = c.r > 0 && c.r < c.n; }
  for (const e of $$('[data-c]')) e.hidden = !count(e.dataset.c).c;
  for (const e of $$('[data-bar]')) { const c = count(e.dataset.bar), p = 100 * c.r / c.n; e.innerHTML = `<div class="bar" role="img" aria-label="${c.r} of ${c.n} parts confirmed"><i style="width:${p}%"></i></div>${e.dataset.long ? `<div class="num">${c.r} of ${c.n} parts confirmed (${Math.floor(p)}%)</div>` : ''}`; }
  document.body.classList.toggle('none', !Object.keys(Store.data.t).length);   // no bars while nothing is checked
}
addEventListener('storage', e => { if (e.key === KEY || !e.key) { Store.read(); paint(); } });
addEventListener('pageshow', () => { Store.read(); paint(); });

let toastTimer = 0;
function toast(text, label, act) {
  $('#toast') && $('#toast').remove(); const t = make('div', '', `<span>${esc(text)}</span>`); t.id = 'toast'; t.setAttribute('role', 'status');
  if (act) { const b = make('button', '', label); b.onclick = () => { t.remove(); act(); }; t.append(b); } document.body.append(t); clearTimeout(toastTimer); toastTimer = setTimeout(() => t.remove(), 9000);
}

/* ---- maths, pictures ---- */
function maths(e) { for (const s of $$('.tex:not([data-ok])', e)) { const src = s.textContent; s.dataset.ok = '1'; katex.render(src, s, {displayMode: s.classList.contains('d'), throwOnError: false, strict: false}); } long(); document.fonts.ready.then(long); }
function long() {                                                      // on a phone, a formula wider than the screen scrolls by itself
  const w = document.documentElement.clientWidth; if (w > 760) return;
  for (const s of $$('.sheet .tex:not(.d):not(.long), .text .tex:not(.d):not(.long)')) if ($$('.base', s).some(b => b.getBoundingClientRect().right > w - 8)) s.classList.add('long');
}
document.addEventListener('click', e => {
  const i = e.target.closest('.sheet img, .text img'); if (!i || i.closest('a')) return;
  const z = make('div'); z.id = 'zoom'; z.tabIndex = -1; const big = i.cloneNode(); big.loading = 'eager'; z.append(big); z.onclick = () => z.remove(); document.body.append(z); z.focus();
});
addEventListener('keydown', e => { if (e.key === 'Escape') { $('#zoom') && $('#zoom').remove(); document.body.classList.remove('menu'); $('#tip') && ($('#tip').hidden = true); } });

/* ---- links to the PDF app, set up once with scripts/interactive/enable_open_in_app.ps1 ---- */
function appLinks() {
  const tip = make('div'); let timer = 0; tip.id = 'tip'; tip.hidden = true; tip.setAttribute('role', 'status'); document.body.append(tip);
  const root = location.protocol === 'file:' ? decodeURIComponent(new URL(BOOK.up || './', location.href).pathname).replace(/^\/(?=[A-Za-z]:)/, '').replace(/\//g, '\\') : '';
  tip.innerHTML = '<b>Did the PDF not open in your app?</b><ul><li><b>Chrome or Edge:</b> tick <b>Always allow</b>, then click <b>Open</b>. It will not ask again.</li><li><b>First time on this Windows PC:</b> run this once in PowerShell. Skip it if it already said "Done":</li></ul><code></code><button type="button" class="btn">OK</button>';
  $('code', tip).textContent = `powershell -ExecutionPolicy Bypass -File "${root}scripts\\interactive\\enable_open_in_app.ps1"`; $('button', tip).onclick = () => tip.hidden = true;
  addEventListener('blur', () => clearTimeout(timer));                 // the window loses focus when the app opens or the browser asks
  document.addEventListener('click', e => { if (e.target.closest('a.app')) { tip.hidden = true; clearTimeout(timer); timer = setTimeout(() => tip.hidden = false, 2000); } });
}

/* ---- a chapter page ---- */
function chapter() {
  const ch = BOOK.ch, at = BOOK.chapters.findIndex(c => c.n === ch.n), lessons = [...ch.short.map(l => ({...l, kind: 'short'})), ...ch.detailed.map(l => ({...l, kind: 'detailed'}))];
  const label = l => l.kind === 'short' ? 'Short course' : l.no; let tab = '', cur = null, spyAt = [], wait = 0;
  plant(ch);
  const top = make('div', '', `<button type="button" class="btn" id="menu" aria-expanded="false">☰ Contents</button><a class="home" href="../index.html">${esc(BOOK.title)}</a><span class="where">${ch.n}. ${ch.t}</span>
    <nav class="tabs" aria-label="Parts of this chapter">${ch.short.length ? '<a href="#short">Short course</a>' : ''}${ch.detailed.length ? '<a href="#detailed">Detailed course</a>' : ''}${ch.play ? '<a href="#play">Interactive</a>' : ''}</nav>`); top.id = 'top';
  const wrap = make('div', '', '<aside id="side" aria-label="Contents"></aside><main id="main"></main>'); wrap.id = 'wrap'; document.body.append(top, wrap);
  const side = $('#side'), main = $('#main');
  const size = () => document.documentElement.style.setProperty('--bar', top.offsetHeight + 'px'); addEventListener('resize', size); size();
  const menu = on => { document.body.classList.toggle('menu', on); $('#menu').setAttribute('aria-expanded', on); };
  $('#menu').onclick = () => menu(!document.body.classList.contains('menu')); main.addEventListener('click', () => menu(false));

  const row = (cls, href, title, id) => { const r = make('div', 'row ' + cls, `<a href="${href}">${title}</a>`); const d = make('span', 'dot'); d.dataset.c = id; d.title = 'Changed since it was confirmed'; r.append(d, box(id, textOf(title))); return r; };
  function list() {                                                    // the contents beside the lesson: the open lesson shows its parts
    side.innerHTML = ''; side.append(make('div', 'keys', '<span>Contents</span><span>Confirmed correct</span>'));
    if (lessons.filter(l => l.kind === tab).length > 1) side.append(row('all', '#' + tab, 'Whole chapter ' + ch.n, `${tab}/${ch.n}`));
    for (const l of lessons.filter(l => l.kind === tab)) {
      const g = make('div', 'grp'); g.append(row('les' + (l === cur ? ' on' : ''), '#' + l.no, tab === 'short' ? l.t : `${l.no} ${l.t}`, l.k));
      if (l === cur) for (const s of l.s) { const add = (cls, p) => { const r = row(cls, `#${l.no}/${p.i}`, p.t, l.k + '/' + p.i); r.dataset.at = p.i; g.append(r); }; add('sec', s); for (const p of s.p || []) add('pnt' + (p.d ? ' deep' : ''), p); }
      side.append(g);
    }
    maths(side);
  }
  const pager = (l, cls, word) => l ? `<a class="btn ${cls}" href="${l.href || '#' + l.no}"><small>${word}</small>${l.name || `${l.kind === 'short' ? '' : l.no + ' '}${l.t}`}</a>` : '<span></span>';
  const other = (i, word) => BOOK.chapters[i] && {href: `../${BOOK.chapters[i].dir}/${BOOK.chapters[i].dir}.html#${tab}`, name: `Chapter ${BOOK.chapters[i].n}: ${BOOK.chapters[i].t}`};
  function open(l) {
    cur = l; list(); const sheet = make('article', 'sheet'), dir = `${l.kind}_course`, notes = l.f.replace(/^(\d+-\d+)-/, '$1b-notes_');
    sheet.append(make('h1', '', l.kind === 'short' ? `Short course ${ch.n}: ${l.t}` : `${l.no} ${l.t}`));
    const tools = make('div', 'tools'); tools.append(box(l.k, label(l), true));
    tools.append(...make('div', '', `<a class="btn" href="${dir}/${l.f}.pdf" target="_blank">PDF</a>${BOOK.link ? `<a class="btn app" href="${BOOK.link}:${ch.dir}/${dir}/${l.f}.pdf">Open in PDF app</a><a class="btn app" title="Lined paper for your own handwriting" href="${BOOK.link}:${ch.dir}/${dir}/${notes}.pdf">My handwritten notes</a>` : `<a class="btn" href="${dir}/${notes}.pdf" target="_blank">My handwritten notes</a>`}`).childNodes); sheet.append(tools);
    sheet.append($(`template[data-k="${l.k}"]`).content.cloneNode(true));
    const names = {}; for (const s of l.s) { names[s.i] = s; for (const p of s.p || []) names[p.i] = p; }
    for (const e of $$('[data-u]', sheet)) {
      const u = e.dataset.u, id = l.k + '/' + u, hd = make('div', 'hd'), h2 = e.matches('section') && $('h2', e); if (h2) { h2.before(hd); hd.append(h2); } else e.prepend(hd);
      if (!names[u].p) { const c = make('button', 'chg', 'Changed since it was confirmed ✓'); c.type = 'button'; c.title = 'Click to confirm the new text'; c.dataset.c = id; c.onclick = () => seen(id); hd.append(c); }
      hd.append(box(id, textOf(names[u].t), true));
    }
    const same = lessons.filter(x => x.kind === l.kind), i = same.indexOf(l), end = make('div', 'end', `<b>End of ${l.kind === 'short' ? 'the short course' : 'lesson ' + l.no}.</b> `); end.append(box(l.k, 'all of ' + label(l), true));
    end.append(make('div', 'go', pager(same[i - 1] || other(at - 1), '', '← Previous') + pager(same[i + 1] || other(at + 1), 'main', 'Next →'))); sheet.append(end);
    main.replaceChildren(sheet); maths(sheet); document.title = `${l.kind === 'short' ? 'Short course ' + ch.n : l.no} ${textOf(l.t)} | ${BOOK.title}`;
    spyAt = $$('[data-u]', sheet); paint();
  }
  function spy() {                                                     // show in the list where you are, and remember it
    if (!cur) return; let u = ''; for (const e of spyAt) if (e.getBoundingClientRect().top < 150) u = e.dataset.u;
    const r = $$('[data-at]', side).find(r => r.dataset.at === u), old = $('.here', side);
    if (r !== old) { old && old.classList.remove('here'); if (r) { r.classList.add('here'); const a = r.getBoundingClientRect(), b = side.getBoundingClientRect(); if (a.top < b.top + 60 || a.bottom > b.bottom - 20) side.scrollTop += a.top - b.top - b.height / 3; } }
    const l = cur; clearTimeout(wait); wait = setTimeout(() => Store.write(d => { d.last = {ch: ch.dir, no: l.no, u, kind: l.kind, at: Date.now()}; }), 400);
  }
  function play(anchor) {
    cur = null; side.innerHTML = ''; side.hidden = true; main.className = 'fill'; const bar = make('div', '', `<span><b>Chapter ${ch.n}: ${ch.t}</b>, graphs and sliders to play with</span>`), f = document.createElement('iframe');
    bar.id = 'playbar'; bar.append(box(`play/${ch.n}`, 'the interactive page', true), make('a', 'btn', 'Open in its own tab')); Object.assign(bar.lastChild, {href: `interactive/${ch.dir}.html`, target: '_blank'});
    f.id = 'play'; f.title = `Interactive page of chapter ${ch.n}`; f.src = `interactive/${ch.dir}.html?embed${anchor ? '#l' + anchor : ''}`; main.replaceChildren(bar, f); document.title = `Chapter ${ch.n} interactive | ${BOOK.title}`; paint();
  }
  function route() {
    const [a, ...rest] = decodeURIComponent(location.hash.slice(1)).split('/'), u = rest.join('/'); menu(false); let l = lessons.find(l => l.no === a);
    if (a === 'play' && ch.play) { tab = 'play'; play(u); } else {
      const kind = a === 'short' && ch.short.length ? 'short' : 'detailed'; if (!l) { const last = Store.data.last || {}; l = lessons.find(x => x.kind === kind && last.ch === ch.dir && x.no === last.no) || lessons.find(x => x.kind === kind) || lessons[0]; }
      side.hidden = false; main.className = ''; tab = l.kind; const fresh = l !== cur; if (fresh) open(l);
      const t = u && spyAt.find(e => e.dataset.u === u); if (t) { const go = () => t.scrollIntoView(); go(); if (fresh) for (const i of $$('img', main)) { if (t.compareDocumentPosition(i) & 2 && !i.complete) { i.loading = 'eager'; i.addEventListener('load', () => { if (Date.now() - t0 < 3000 && !moved) go(); }); } } } else if (fresh || !u) scrollTo(0, 0); spy();
    }
    $$('.tabs a').forEach(x => { const on = x.hash === '#' + tab; x.classList.toggle('on', on); on ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'); });
  }
  let t0 = 0, moved = false; for (const k of ['wheel', 'touchmove', 'keydown', 'mousedown']) addEventListener(k, () => moved = true, {passive: true});
  const run = () => { t0 = Date.now(); moved = false; route(); }; addEventListener('hashchange', run); addEventListener('scroll', spy, {passive: true}); appLinks(); run();
  side.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
}

/* ---- the start page ---- */
function home() {
  BOOK.tree.forEach(plant); NODES.set('short', {leaves: BOOK.tree.flatMap(c => NODES.get(`short/${c.n}`).leaves)}); NODES.set('detailed', {leaves: BOOK.tree.flatMap(c => NODES.get(`detailed/${c.n}`).leaves)});
  const m = make('main', 'homepage', `<h1>${esc(BOOK.title)}</h1><div class="sum"><div class="box stat"><h2>Short course</h2><div data-bar="short" data-long="1"></div></div><div class="box stat"><h2>Detailed course</h2><div data-bar="detailed" data-long="1"></div></div><div class="box" id="go"></div></div>
    <p class="note">Click a chapter to see its lessons.</p>`), list = make('div', 'chs'); document.body.append(m);
  for (const c of BOOK.tree) {
    const file = `${c.dir}/${c.dir}.html`, d = make('details', '', `<summary><span><b>${c.n}. ${c.t}</b></span><span class="p"><span class="num">Short</span><span data-bar="short/${c.n}"></span></span><span class="p"><span class="num">Detailed</span><span data-bar="detailed/${c.n}"></span></span><a class="btn" href="${file}#detailed" aria-label="Open chapter ${c.n}">Open</a></summary>`), inn = make('div', 'in', '<div class="head"><span>Confirmed correct</span></div>');
    const row = (small, href, t, id, cls = '') => { const r = make('div', 'row ' + cls, `<small>${small}</small><a href="${file}#${href}">${t}</a>`), dot = make('span', 'chg', 'Changed'); dot.dataset.c = id; r.append(dot, box(id, `${small} ${textOf(t)}`)); inn.append(r); };
    row('All', 'detailed', `Whole chapter ${c.n}, short and detailed`, `all/${c.n}`, 'les');
    for (const l of c.short) row('Short', l.no, l.t, l.k); for (const l of c.detailed) row(l.no, l.no, l.t, l.k); if (c.play) row('Interactive', 'play', 'Graphs and sliders', `play/${c.n}`);
    d.append(inn); d.addEventListener('toggle', () => { if (d.open) maths(d); }); list.append(d);
  }
  m.append(list);
  const last = Store.data.last, c = last && BOOK.tree.find(x => x.dir === last.ch), l = c && c[last.kind].find(x => x.no === last.no), go = $('#go');
  if (l) { let name = ''; for (const s of l.s) { if (s.i === last.u) name = s.t; for (const p of s.p || []) if (p.i === last.u) name = p.t; } go.innerHTML = `<h2>Last opened</h2><p>${last.kind === 'short' ? 'Short course ' + c.n : l.no}: ${l.t}${name ? `<br><span class="note">${name}</span>` : ''}</p><a class="btn main" href="${c.dir}/${c.dir}.html#${l.no}${last.u ? '/' + last.u : ''}">Open again</a>`; }
  else { const f = BOOK.tree[0]; go.innerHTML = `<h2>Start here</h2><p>Chapter ${f.n}: ${f.t}</p><a class="btn main" href="${f.dir}/${f.dir}.html#${f.short.length ? 'short' : 'detailed'}">Start reading</a>`; }
  if (c) $$('details', list)[BOOK.tree.indexOf(c)].open = true;
  const s = make('div', 'sum', `<div class="box"><h2>Keep your checks</h2><p class="note">Your checks are kept by this browser on this computer, not in these files. Save them to a file now and then, because clearing the browser data removes them. The file holds the checks of all courses.</p><div class="links"><button type="button" class="btn" id="save">Save checks to a file</button><button type="button" class="btn" id="load">Load checks from a file</button><input type="file" accept=".json,application/json" hidden></div><p class="note" id="when"></p></div>
    <div class="box"><h2>Also in these notes</h2><div class="links">${BOOK.extra.map(x => `<a class="btn" href="${x.u}">${esc(x.t)}</a>`).join('')}</div></div>`); m.append(s);
  const when = () => { let t = 0; try { t = +localStorage.getItem('reading-saved') || 0; } catch (e) {} $('#when').textContent = t ? `Last saved to a file: ${new Date(t).toLocaleDateString(undefined, {day: 'numeric', month: 'long', year: 'numeric'})}.` : 'Not saved to a file yet.'; }; when();
  $('#save').onclick = () => { const now = new Date(), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({kind: 'reading-ticks', saved: now.toISOString(), repos: Store.all()}, null, 1)], {type: 'application/json'}));
    a.download = `reading_ticks_${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); try { localStorage.setItem('reading-saved', +now); } catch (e) {} when(); };
  const pick = $('input[type=file]', s); $('#load').onclick = () => pick.click();
  pick.onchange = async () => { const f = pick.files[0]; pick.value = ''; if (!f) return; try { const d = JSON.parse(await f.text()); if (d.kind !== 'reading-ticks') throw 0; toast(`${merge(d.repos)} checks added from the file. Nothing was removed.`); Store.read(); paint(); } catch (e) { toast('This is not a file with saved checks.'); } };
  maths(m); $$('details[open]', list).forEach(maths);
}
function merge(repos) {                                                // only adds, so loading an old file never loses anything
  let n = 0;
  for (const [r, d] of Object.entries(repos)) { if (!d || typeof d.t !== 'object') continue; const mine = JSON.parse(localStorage.getItem(PRE + r) || '{}'); mine.t = mine.t || {};
    for (const [k, v] of Object.entries(d.t)) if (typeof v === 'string' && /^[12]\|/.test(v) && !mine.t[k]) { mine.t[k] = v; n++; }
    if (d.last && (!mine.last || d.last.at > mine.last.at)) mine.last = d.last; localStorage.setItem(PRE + r, JSON.stringify(mine)); }
  return n;
}

if (BOOK.page === 'chapter') chapter(); else if (BOOK.page === 'home') home();
else { const t = make('div', '', `<a class="home" href="${BOOK.up}index.html">← ${esc(BOOK.title)}</a>`); t.id = 'top'; document.body.prepend(t); maths(document.body); if (location.hash) { const e = document.getElementById(decodeURIComponent(location.hash.slice(1))); e && e.scrollIntoView(); } }
if (!Store.ok) warn(); paint();
