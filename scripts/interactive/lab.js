/* Small engine for the interactive chapter pages: controls, play buttons, and a canvas plot.
   A chapter calls Lab.page({...}); each card has controls, draw(g, p) and read(p). */
const C = {blue:'#0072B2', orange:'#D55E00', green:'#009E73', yellow:'#E69F00', sky:'#56B4E9', pink:'#CC79A7',
  red:'#C0392B', ink:'#222222', muted:'#5a5f66', grid:'#e9ecef', axis:'#8a9097'};
const SER = [C.blue, C.orange, C.green, C.pink, C.yellow, C.sky, C.red, '#6A51A3'];
const PI = Math.PI, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const u = t => t >= -1e-9 ? 1 : 0;                                   // unit step
const range = (a, b) => Array.from({length: Math.max(0, b - a + 1)}, (_, i) => a + i);
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const sum = a => a.reduce((s, v) => s + v, 0);
function num(v, d = 2) {                                             // tidy number with a real minus sign
  if (!isFinite(v)) return v > 0 ? '∞' : v < 0 ? '−∞' : '?';
  if (Math.abs(v) >= 1e5) return v.toExponential(1).replace('e+', '×10^').replace('-', '−');
  let s = (+v.toFixed(d)).toString(); if (s === '-0') s = '0';
  if (s === '0' && d >= 3 && Math.abs(v) > 1e-9) return '≈0';
  return s.replace('-', '−');
}
const sgn = (v, d) => v < 0 ? '− ' + num(-v, d) : '+ ' + num(v, d);    // "+ 3" or "− 3"
const area = (f, a, b, n = 2000) => { let s = 0, h = (b - a) / n; for (let i = 0; i < n; i++) s += f(a + (i + .5) * h); return s * h; };
const conv = (x, h) => { const y = Array(x.length + h.length - 1).fill(0); x.forEach((a, i) => h.forEach((b, j) => y[i + j] += a * b)); return y; };
const EX = a => a === 0 ? '1' : `e<sup>${a > 0 ? '−' : ''}${Math.abs(a) === 1 ? '' : num(Math.abs(a))}t</sup>`;               // e^(−at), tidy
const tidy = s => String(s).replace(/(^|[+−=(>] ?)1 ?(?=e<sup>)/g, '$1').replace(/([+−(] )1(?=s\b)/g, '$1');      // 1 e^… → e^…, 1s → s
const M = s => `<span class="m">${tidy(s)}</span>`;
const FR = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const LIM = (lo, hi) => `<span class="lim"><span>${hi}</span><span>${lo}</span></span>`, INT = (lo, hi) => `<span class="int">∫</span>${LIM(lo, hi)}`;   // integral sign with its limits
const YES = s => `<span class="pill yes">✓ ${s}</span>`, NO = s => `<span class="pill no">✗ ${s}</span>`;
const TABLE = (head, rows, hi) => `<div class="tb"><table>${head ? `<tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>` : ''}${rows.map((r, i) => `<tr>${r.map((c, j) => `<td${hi && hi(i, j) ? ' class="hi"' : ''}>${typeof c === 'number' ? num(c, 4) : c}</td>`).join('')}</tr>`).join('')}</table></div>`;   // hi(row, col): highlight that cell
const rng = seed => { let a = seed * 2654435761 >>> 0; const r = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; r.n = (m = 0, s = 1) => m + s * Math.sqrt(-2 * Math.log(1 - r())) * Math.cos(2 * PI * r()); return r; };   // r() is uniform on 0…1, r.n(m, s) is normal; same seed, same numbers
const TAG = s => `<span class="pill">${s}</span>`;
const P = (...a) => a.filter(Boolean).map(s => `<p>${s}</p>`).join('');

// complex numbers as [re, im]
const Z = {add: (a, b) => [a[0] + b[0], a[1] + b[1]], sub: (a, b) => [a[0] - b[0], a[1] - b[1]], mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
  div: (a, b) => { const d = b[0] ** 2 + b[1] ** 2; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; }, abs: a => Math.hypot(a[0], a[1]), arg: a => Math.atan2(a[1], a[0]), exp: t => [Math.cos(t), Math.sin(t)],
  roots: (b, c) => { const d = b * b - 4 * c; return d >= 0 ? [[(-b + Math.sqrt(d)) / 2, 0], [(-b - Math.sqrt(d)) / 2, 0]] : [[-b / 2, Math.sqrt(-d) / 2], [-b / 2, -Math.sqrt(-d) / 2]]; },
  str: (a, d = 2) => Math.abs(a[1]) < 1e-9 ? num(a[0], d) : `${num(a[0], d)} ${sgn(a[1], d).replace(' ', ' j')}`,
  pair: (r, d = 2) => Math.abs(r[0][1]) > 1e-9 ? `${num(r[0][0], d)} ± j${num(Math.abs(r[0][1]), d)}` : Math.abs(r[0][0] - r[1][0]) < 1e-9 ? `${num(r[0][0], d)} (twice)` : `${num(r[0][0], d)} and ${num(r[1][0], d)}`};
const DEG = 180 / PI, sinc = v => Math.abs(v) < 1e-9 ? 1 : Math.sin(PI * v) / (PI * v), dB = v => 20 * Math.log10(Math.max(v, 1e-12));
const lerp = (y, dt, a = 0) => t => { const i = (t - a) / dt; if (i < 0) return NaN; const j = Math.min(y.length - 2, Math.floor(i)); return y[j] + (y[j + 1] - y[j]) * Math.min(1, i - j); };
function ode2(a1, a0, f, y0, v0, T, dt = .005) {                      // y'' + a1 y' + a0 y = f(t), returns [y(t), y'(t)]
  let y = y0, v = v0; const Y = [y], V = [v], g = (t, y, v) => f(t) - a1 * v - a0 * y;
  for (let t = 0; t < T; t += dt) { const h = dt, e = t + 1e-9, k1 = v, l1 = g(e, y, v), k2 = v + h * l1 / 2, l2 = g(e + h / 2, y + h * k1 / 2, k2), k3 = v + h * l2 / 2, l3 = g(e + h / 2, y + h * k2 / 2, k3), k4 = v + h * l3, l4 = g(e + h * .999, y + h * k3, k4);
    y += h * (k1 + 2 * k2 + 2 * k3 + k4) / 6; v += h * (l1 + 2 * l2 + 2 * l3 + l4) / 6; Y.push(y); V.push(v); } return [lerp(Y, dt), lerp(V, dt)];
}

function ticks(a, b, n) {
  const raw = (b - a) / n, p = 10 ** Math.floor(Math.log10(raw)), f = raw / p;
  const st = (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p, out = [];
  for (let v = Math.ceil(a / st - 1e-9) * st; v <= b + st * 1e-6; v += st) out.push(Math.abs(v) < st * 1e-6 ? 0 : v);
  return out;
}

const parts = s => String(s).split(/_\{([^}]*)\}/);                      // odd items are subscripts
function wide(c, s) { const f = c.font, z = parseFloat(f.match(/([\d.]+)px/)[1]); let w = 0; parts(s).forEach((q, i) => { c.font = i % 2 ? f.replace(/[\d.]+px/, z * .76 + 'px') : f; w += c.measureText(q).width; }); c.font = f; return w; }
function put(c, s, x, y, halo) { const f = c.font, z = parseFloat(f.match(/([\d.]+)px/)[1]); parts(s).forEach((q, i) => { c.font = i % 2 ? f.replace(/[\d.]+px/, z * .76 + 'px') : f; const Y = i % 2 ? y + z * .28 : y; if (halo) c.strokeText(q, x, Y); c.fillText(q, x, Y); x += c.measureText(q).width; }); c.font = f; }

class Axis {
  constructor(g, r, o) {
    Object.assign(this, {g, c: g.c, r, o, series: []});
    [this.x0, this.x1] = o.x; [this.y0, this.y1] = o.y;
    if (o.equal) {                                                    // same scale on both axes (circles stay round)
      const s = Math.max((this.x1 - this.x0) / r.w, (this.y1 - this.y0) / r.h);
      const cx = (this.x0 + this.x1) / 2, cy = (this.y0 + this.y1) / 2;
      this.x0 = cx - s * r.w / 2; this.x1 = cx + s * r.w / 2; this.y0 = cy - s * r.h / 2; this.y1 = cy + s * r.h / 2;
    }
    const c = this.c; c.save(); c.font = g.font(12.5); c.lineWidth = 1;
    const dec = t => t.length > 1 ? Math.max(0, Math.min(6, Math.ceil(-Math.log10(Math.abs(t[1] - t[0])) - 1e-9) + 1)) : 2, tick = (v, d) => num(Math.abs(v) < 1e-9 ? 0 : +v.toFixed(d), Math.min(d, 6)).replace('≈0', '0');
    const xt = o.xt || ticks(this.x0, this.x1, clamp(r.w / 62, 3, 12)), yt = o.yt || ticks(this.y0, this.y1, clamp(r.h / 42, 2, 8));
    c.strokeStyle = C.grid; c.beginPath();
    if (!o.bare) {
      for (const v of xt) { const X = this.X(v); c.moveTo(X, r.y); c.lineTo(X, r.y + r.h); }
      for (const v of yt) { const Y = this.Y(v); c.moveTo(r.x, Y); c.lineTo(r.x + r.w, Y); }
      c.stroke();
      c.strokeStyle = C.axis; c.beginPath();
      if (this.y0 <= 0 && this.y1 >= 0) { c.moveTo(r.x, this.Y(0)); c.lineTo(r.x + r.w, this.Y(0)); }
      if (!o.cat && this.x0 <= 0 && this.x1 >= 0) { c.moveTo(this.X(0), r.y); c.lineTo(this.X(0), r.y + r.h); }
      c.stroke();
      c.fillStyle = C.muted; c.textAlign = 'center'; c.textBaseline = 'top';
      for (const v of xt) { const s = o.xf ? o.xf(v) : tick(v, dec(xt)); c.fillText(s, Math.min(this.X(v), g.w - c.measureText(s).width / 2 - 1), r.y + r.h + 5); }
      c.textAlign = 'right'; c.textBaseline = 'middle';
      for (const v of yt) c.fillText(o.yf ? o.yf(v) : tick(v, dec(yt)), r.x - 6, this.Y(v));
      if (o.xl) { c.textAlign = 'right'; c.textBaseline = 'top'; c.fillStyle = C.ink; c.fillText(o.xl, r.x + r.w, r.y + r.h + 20); }
    }
    if (o.title) { c.font = g.font(14.5, true); c.fillStyle = C.ink; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
      let t = o.title, size = 14.5; while (wide(c, t) > r.w + 30 && size > 10) { size -= .5; c.font = g.font(size, true); }
      put(c, t, r.x - 30, r.y - 31); }
    c.restore();
  }
  X(v) { return this.r.x + (v - this.x0) / (this.x1 - this.x0) * this.r.w; }
  Y(v) { return this.r.y + this.r.h - (v - this.y0) / (this.y1 - this.y0) * this.r.h; }
  ix(px) { return this.x0 + (px - this.r.x) / this.r.w * (this.x1 - this.x0); }
  iy(py) { return this.y0 + (this.r.y + this.r.h - py) / this.r.h * (this.y1 - this.y0); }
  clip(fn) { const c = this.c, r = this.r; c.save(); c.beginPath(); c.rect(r.x - 1, r.y - 1, r.w + 2, r.h + 2); c.clip(); fn(c); c.restore(); }
  reg(name, color, fn, kind) { if (name) this.series.push({name, color, fn, kind}); }
  path(f, a, b) {
    const c = this.c, n = Math.max(2, Math.round((this.X(b) - this.X(a)) * 1.5)), lim = this.r.h * 6; let pen = false; c.beginPath();
    for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = f(x); if (y === null || isNaN(y)) { pen = false; continue; }
      const Y = clamp(this.Y(y), this.r.y - lim, this.r.y + lim); pen ? c.lineTo(this.X(x), Y) : c.moveTo(this.X(x), Y); pen = true; }
  }
  line(f, color, o = {}) {                                            // f: function or [[x,y],...]
    this.clip(c => { c.strokeStyle = color; c.lineWidth = o.w || 2.4; c.globalAlpha = o.a ?? 1; c.lineJoin = 'round'; if (o.dash) c.setLineDash(o.dash);
      if (typeof f === 'function') { const a = Math.max(o.from ?? this.x0, this.x0), b = Math.min(o.to ?? this.x1, this.x1); if (b > a) { this.path(f, a, b); c.stroke(); } }
      else { c.beginPath(); f.forEach(([x, y], i) => i ? c.lineTo(this.X(x), this.Y(y)) : c.moveTo(this.X(x), this.Y(y))); c.stroke(); } });
    if (typeof f === 'function') this.reg(o.name, color, x => (x < (o.from ?? -1e9) || x > (o.to ?? 1e9)) ? null : f(x), o.dash ? 'dash' : 'line');
    else if (o.name) this.series.push({name: o.name, color, kind: o.dash ? 'dash' : 'line'});
    return this;
  }
  fill(f, a, b, color, alpha = .25) {
    a = Math.max(a, this.x0); b = Math.min(b, this.x1); if (b <= a) return this;
    this.clip(c => { this.path(f, a, b); c.lineTo(this.X(b), this.Y(0)); c.lineTo(this.X(a), this.Y(0)); c.closePath(); c.fillStyle = color; c.globalAlpha = alpha; c.fill(); }); return this;
  }
  rect(x, y, w, h, color, alpha = .25, edge) {
    this.clip(c => { c.fillStyle = color; c.globalAlpha = alpha; const X = this.X(x), Y = this.Y(y + h), W = this.X(x + w) - X, H = this.Y(y) - Y; c.fillRect(X, Y, W, H);
      if (edge) { c.globalAlpha = 1; c.strokeStyle = edge; c.lineWidth = 1.2; c.strokeRect(X, Y, W, H); } }); return this;
  }
  stem(ns, xs, color, o = {}) {
    this.clip(c => { c.globalAlpha = o.a ?? 1; ns.forEach((n, i) => { const v = xs[i]; if (v === null || v === undefined || isNaN(v)) return;
      const X = this.X(n + (o.dx || 0)), Y = this.Y(v); c.strokeStyle = color; c.lineWidth = o.w || 2.4; c.beginPath(); c.moveTo(X, this.Y(0)); c.lineTo(X, Y); c.stroke();
      c.beginPath(); c.arc(X, Y, o.r || 5, 0, 7); c.fillStyle = o.open ? '#fff' : color; c.fill(); c.lineWidth = o.open ? 2 : 1.5; c.strokeStyle = o.open ? color : '#fff'; c.stroke(); }); });
    this.reg(o.name, color, x => { const i = ns.indexOf(Math.round(x)); return i < 0 ? null : xs[i]; }, 'stem'); return this;
  }
  bars(xs, hs, color, o = {}) {                                       // xs: centres, o.w: width in x units, color: one colour or fn(i); o.base: start of each bar
    const w = o.w || .8, base = i => o.base ? o.base[i] : 0; this.clip(c => { hs.forEach((h, i) => { if (!h) return; const X = this.X(xs[i] - w / 2 + (o.dx || 0)), W = this.X(xs[i] + w / 2 + (o.dx || 0)) - X, Y0 = this.Y(base(i)), Y1 = this.Y(base(i) + h), gap = o.touch ? .5 : 0; c.globalAlpha = o.a ?? .85; c.fillStyle = typeof color === 'function' ? color(i) : color; c.fillRect(X + gap, Math.min(Y0, Y1), Math.max(1, W - 2 * gap), Math.abs(Y1 - Y0)); }); });
    if (o.name) this.reg(o.name, typeof color === 'function' ? color(0) : color, x => { const i = xs.findIndex(v => Math.abs(v + (o.dx || 0) - x) <= w / 2); return i < 0 ? null : hs[i]; }, 'bar'); return this;
  }
  pts(ps, color, o = {}) { this.clip(c => { c.globalAlpha = o.a ?? 1; ps.forEach(([x, y]) => { c.beginPath(); c.arc(this.X(x), this.Y(y), o.r || 5, 0, 7); c.fillStyle = o.open ? '#fff' : color; c.fill(); c.lineWidth = o.open ? 2 : 1.2; c.strokeStyle = o.open ? color : '#fff'; c.stroke(); }); }); if (o.name) this.series.push({name: o.name, color, kind: 'stem'}); return this; }   // scatter plot
  box(y, q, color, o = {}) { const h = o.h || .5, [mn, q1, md, q3, mx] = q; this.rect(q1, y - h / 2, q3 - q1, h, color, .22, color); for (const [a, b] of [[mn, q1], [q3, mx]]) this.line([[a, y], [b, y]], color, {w: 2}); for (const v of [mn, mx]) this.line([[v, y - h / 4], [v, y + h / 4]], color, {w: 2}); this.line([[md, y - h / 2], [md, y + h / 2]], color, {w: 3.5}); (o.out || []).forEach(v => this.ring(v, y, color, 4.5)); if (o.name) this.series.push({name: o.name, color, kind: 'line'}); return this; }   // box plot at height y; q = [whisker, Q1, median, Q3, whisker]
  dot(x, y, color, o = {}) { this.clip(c => { c.beginPath(); c.arc(this.X(x), this.Y(y), o.r || 6.5, 0, 7); c.fillStyle = color; c.fill(); c.lineWidth = 2; c.strokeStyle = '#fff'; c.stroke(); }); return this; }
  cross(x, y, color = C.red, s = 7) { const c = this.c, X = this.X(x), Y = this.Y(y); this.clip(() => { for (const [q, w] of [['#fff', 6], [color, 3]]) { c.strokeStyle = q; c.lineWidth = w; c.beginPath(); c.moveTo(X - s, Y - s); c.lineTo(X + s, Y + s); c.moveTo(X + s, Y - s); c.lineTo(X - s, Y + s); c.stroke(); } }); return this; }
  ring(x, y, color = C.blue, s = 7) { const c = this.c; this.clip(() => { c.beginPath(); c.arc(this.X(x), this.Y(y), s, 0, 7); c.fillStyle = '#fff'; c.fill(); c.strokeStyle = color; c.lineWidth = 3; c.stroke(); }); return this; }
  circle(r = 1, color = C.axis, o = {}) { return this.line(range(0, 120).map(i => [r * Math.cos(i * PI / 60), r * Math.sin(i * PI / 60)]), color, {w: 1.5, ...o}); }
  arrow(x0, y0, x1, y1, color, o = {}) {
    const c = this.c, X0 = this.X(x0), Y0 = this.Y(y0), X1 = this.X(x1), Y1 = this.Y(y1), L = Math.hypot(X1 - X0, Y1 - Y0); if (L < 1) return this;
    const a = Math.atan2(Y1 - Y0, X1 - X0), h = Math.min(o.head || 11, L); c.save(); c.globalAlpha = o.a ?? 1; c.strokeStyle = c.fillStyle = color; c.lineWidth = o.w || 2.6; if (o.dash) c.setLineDash(o.dash);
    c.beginPath(); c.moveTo(X0, Y0); c.lineTo(X1 - h * .7 * Math.cos(a), Y1 - h * .7 * Math.sin(a)); c.stroke(); c.setLineDash([]);
    c.beginPath(); c.moveTo(X1, Y1); c.lineTo(X1 - h * Math.cos(a - .42), Y1 - h * Math.sin(a - .42)); c.lineTo(X1 - h * Math.cos(a + .42), Y1 - h * Math.sin(a + .42)); c.fill(); c.restore();
    if (o.name) this.series.push({name: o.name, color, kind: 'line'}); return this;
  }
  vline(x, color, o = {}) { if (x < this.x0 - 1e-9 || x > this.x1 + 1e-9) return this; this.line([[x, this.y0], [x, this.y1]], color, {w: o.w || 1.8, dash: o.solid ? null : [6, 5]});
    if (o.text) this.text(x, this.y1, o.text, {dx: (x - this.x0) > .72 * (this.x1 - this.x0) ? -6 : 6, dy: 4, align: (x - this.x0) > .72 * (this.x1 - this.x0) ? 'right' : 'left', base: 'top', bold: true}); return this; }
  hline(y, color, o = {}) { this.line([[this.x0, y], [this.x1, y]], color, {w: o.w || 1.8, dash: o.solid ? null : [6, 5]});
    if (o.text) this.text(this.x1, y, o.text, {dx: -4, dy: -4, align: 'right', base: 'bottom', bold: true}); return this; }
  text(x, y, s, o = {}) {                                             // text with a white halo, kept inside the plot
    const c = this.c; c.save(); c.font = this.g.font(o.size || 13, o.bold); const w = wide(c, s), al = o.align || 'center';
    let X = this.X(x) + (o.dx || 0), Y = this.Y(y) + (o.dy || 0), left = al === 'center' ? X - w / 2 : al === 'right' ? X - w : X;
    if (!o.free) left = clamp(left, this.r.x + 2, Math.max(this.r.x + 2, this.r.x + this.r.w - w - 2));
    c.textAlign = 'left'; c.textBaseline = o.base || 'middle'; c.lineWidth = 4; c.lineJoin = 'round'; c.strokeStyle = 'rgba(255,255,255,.9)'; c.fillStyle = o.color || C.ink; put(c, s, left, Y, true); c.restore(); return this;
  }
  finish(hover) {
    const c = this.c, r = this.r, seen = [], g = this.g; c.save();
    for (const s of this.series) if (!seen.some(q => q.name === s.name)) seen.push(s);
    if (seen.length > 1 || this.o.legend) { c.font = g.font(12.5); c.textBaseline = 'middle'; c.textAlign = 'left'; let x = r.x - 30; const y = r.y - 16;
      const full = sum(seen.map(s => wide(c, s.name) + 38)); if (full > r.w + 40) c.font = g.font(Math.max(9.5, 12.5 * (r.w + 40) / full));
      for (const s of seen) { c.strokeStyle = c.fillStyle = s.color; c.lineWidth = 3; c.setLineDash(s.kind === 'dash' ? [5, 3] : []);
        if (s.kind === 'stem') { c.beginPath(); c.arc(x + 8, y, 4.5, 0, 7); c.fill(); } else if (s.kind === 'bar') c.fillRect(x + 3, y - 5, 11, 10); else { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 17, y); c.stroke(); }
        c.fillStyle = C.ink; put(c, s.name, x + 22, y); x += wide(c, s.name) + 36; } }
    c.setLineDash([]);
    if (hover && hover.x >= r.x && hover.x <= r.x + r.w && hover.y >= r.y && hover.y <= r.y + r.h && !this.o.nohover) {
      let x = this.ix(hover.x); const disc = seen.length && seen.every(s => s.kind === 'stem'); if (disc) x = Math.round(x);
      const rows = seen.filter(s => s.fn).map(s => [s, s.fn(x)]).filter(q => q[1] !== null && !isNaN(q[1]));
      if (rows.length) { const X = this.X(x); c.strokeStyle = C.muted; c.lineWidth = 1; c.beginPath(); c.moveTo(X, r.y); c.lineTo(X, r.y + r.h); c.stroke();
        for (const [s, v] of rows) if (v >= this.y0 && v <= this.y1) { c.beginPath(); c.arc(X, this.Y(v), 4.5, 0, 7); c.fillStyle = s.color; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.stroke(); }
        const vn = (this.o.xl || 't').split(' ')[0], L = [`${vn} = ${num(this.o.xv ? this.o.xv(x) : x)}`, ...rows.map(([s, v]) => `${s.name}: ${num(v, 3)}`)]; c.font = g.font(12.5);
        const w = Math.max(...L.map(s => wide(c, s))) + 32, h = L.length * 18 + 10, bx = X + 12 + w > g.w ? X - 12 - w : X + 12, by = clamp(hover.y - h / 2, 2, g.h - h - 2);
        c.fillStyle = 'rgba(255,255,255,.96)'; c.strokeStyle = '#b9c0c8'; c.beginPath(); c.roundRect(bx, by, w, h, 6); c.fill(); c.stroke();
        c.textAlign = 'left'; c.textBaseline = 'middle'; L.forEach((s, i) => { c.fillStyle = C.ink; put(c, s, bx + (i ? 22 : 9), by + 14 + i * 18); if (i) { c.fillStyle = rows[i - 1][0].color; c.fillRect(bx + 9, by + 10 + i * 18, 8, 8); } }); } }
    c.restore();
  }
}

if (location.search === '?embed') document.documentElement.classList.add('embed');   // shown inside the reading page, which has its own buttons for the chapters

const Lab = {cards: [],
  steps(parent, file, id) {                                            // the worked solutions of a lesson, one step at a time; STEPS is written by build.py from steps.json
    const list = STEPS[file]; if (!list) return; const el = document.createElement('div'); el.className = 'card sbs'; el.id = 's' + id; let k = 0, cur = 0;
    el.innerHTML = `<h3>Step by step</h3><p class="hint">Try each step yourself first, then press the button.</p>${list.length > 1 ? `<div class="tabs">${list.map((x, i) => `<button type="button" data-i="${i}">${x.name}</button>`).join('')}</div>` : ''}<div class="q"></div><ol class="st" aria-live="polite"></ol><div class="buttons"><button type="button" class="play"></button><button type="button">Show all steps</button><button type="button">Start again</button></div>`;
    const [next, all, again] = el.querySelectorAll('.buttons button'), ol = el.querySelector('.st'), tabs = [...el.querySelectorAll('.tabs button')];
    const show = n => { const s = list[cur].s; for (; k < n; k++) { const li = document.createElement('li'); li.innerHTML = `<b>${s[k][0]}</b>${s[k][1]}`; ol.append(li); } next.textContent = k < s.length ? `Show step ${k + 1} of ${s.length}` : 'All steps shown'; next.disabled = all.disabled = k >= s.length; again.disabled = !k; };
    const pick = i => { cur = i; k = 0; ol.innerHTML = ''; el.querySelector('.q').innerHTML = (list.length > 1 ? '' : `<p class="nm">${list[i].name}</p>`) + list[i].q; tabs.forEach((t, j) => { t.classList.toggle('on', j === i); t.setAttribute('aria-pressed', j === i); }); show(0); };
    next.onclick = () => { show(k + 1); if (next.disabled) again.focus({preventScroll: true}); }; all.onclick = () => { show(list[cur].s.length); again.focus({preventScroll: true}); }; again.onclick = () => { pick(cur); next.focus({preventScroll: true}); };
    tabs.forEach((t, i) => t.onclick = () => pick(i)); pick(0); parent.append(el);
  },
  page(ch) {
    const names = COURSE.chapters.map(c => c.name), slug = i => COURSE.chapters[i].dir;          // COURSE is written by build.py from course.json
    const pdf = (dir, file, name) => `<button type="button" class="btn pdf" data-pdf="../${dir}/${file}.pdf" data-name="${name}">View PDF here</button> <a class="btn pdf app" href="${COURSE.scheme}:${slug(ch.n - 1)}/${dir}/${file}.pdf">Open in PDF app</a> <a class="btn app notes" title="My own notes for ${name}. Blank lined paper until I write in it." href="${COURSE.scheme}:${slug(ch.n - 1)}/${dir}/${file.replace(/^(\d+-\d+)-/, '$1b-notes_')}.pdf">Open notes</a>`;
    const go = (i, cls, s) => names[i] ? `<a class="btn ${cls}" href="../../${slug(i)}/interactive/${slug(i)}.html"><span>${s}</span><small>${i + 1}. ${names[i]}</small></a>` : `<span class="btn ${cls} off"><span>${s}</span><small>${i < 0 ? 'This is the first chapter' : 'This is the last chapter'}</small></span>`;
    const pager = where => `<div class="pager" role="navigation" aria-label="Chapters, ${where}">${go(ch.n - 2, 'prev', '← Previous')}<div class="pdfs">${pdf('short_course', COURSE.chapters[ch.n - 1].short, `Short course ${ch.n}`)}<small>Short course ${ch.n}: the chapter in one short lesson</small></div>${go(ch.n, 'next', 'Next →')}</div>`;
    document.title = `Chapter ${ch.n}: ${names[ch.n - 1]} (interactive)`;
    const nav = document.createElement('nav'); nav.innerHTML = '<div>' + ch.lessons.map(l => `<a href="#l${l.id}">${l.id} ${l.short}</a>`).join('') + '</div>'; document.body.append(nav);
    const head = document.createElement('header');
    head.innerHTML = `<h1>Chapter ${ch.n}: ${names[ch.n - 1]}</h1><ul><li>Move a slider and the graph, the formula and the numbers all change together.</li><li>Press <b>Play</b> to animate. Move the pointer over a graph to read its values.</li>${Object.keys(STEPS).length ? '<li>Press <b>Step by step</b> in a lesson to solve its equations one step at a time.</li>' : ''}</ul>
      <p class="toread"><a class="btn" href="../${slug(ch.n - 1)}.html">Read the lessons and tick your progress</a></p><div class="chapters">${names.map((s, i) => i + 1 === ch.n ? `<b>${i + 1}. ${s}</b>` : `<a href="../../${slug(i)}/interactive/${slug(i)}.html" title="${s}">${i + 1}</a>`).join('')}</div>${pager('top')}`; document.body.append(head);
    const main = document.createElement('main'); document.body.append(main);
    for (const l of ch.lessons) { const s = document.createElement('section'); s.id = 'l' + l.id;
      s.innerHTML = `<h2>${l.id} ${l.title}</h2><p class="lesson">${pdf('detailed_course', l.file, `Lesson ${l.id}`)} <span>Full lesson ${l.id}</span>${STEPS[l.file] ? ` <a class="btn" href="#s${l.id}">Step by step</a>` : ''}</p>`; main.append(s); l.cards.forEach(c => Lab.card(s, c, l.id)); Lab.steps(s, l.file, l.id); }
    const quick = Object.keys(STEPS).find(f => f.startsWith('0-'));
    if (quick) { const s = document.createElement('section'); s.id = 'quick'; s.innerHTML = '<h2>Quick check of the short course</h2>'; main.append(s); Lab.steps(s, quick, 'quick'); }
    const f = document.createElement('footer'); f.innerHTML = pager('bottom') + `<p>Part of my ${COURSE.name} notes. This page works offline.</p>`; document.body.append(f);
    Lab.pdf();
    const links = [...nav.querySelectorAll('a')], secs = [...main.children].slice(0, links.length);
    const spy = () => { let k = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top < 160) k = i; }); links.forEach((a, i) => a.classList.toggle('on', i === k)); }; addEventListener('scroll', spy, {passive: true}); spy();
  },
  pdf() {                                                             // the PDF panel beside the page, and the link to the PDF app
    const box = document.createElement('aside'), tip = document.createElement('div'); let from = null, timer = 0; box.id = 'pdf'; box.hidden = true; box.setAttribute('aria-label', 'PDF');
    box.innerHTML = '<div class="bar"><b></b><a class="btn" target="_blank">New tab</a><button type="button" class="btn">✕ Close</button></div><iframe title="PDF"></iframe>'; document.body.append(box);
    tip.id = 'tip'; tip.hidden = true; tip.setAttribute('role', 'status'); document.body.append(tip);
    const root = location.protocol === 'file:' ? decodeURIComponent(location.pathname).replace(/^\/(?=[A-Za-z]:)/, '').split('/').slice(0, -3).join('\\') + '\\' : '';
    tip.innerHTML = '<b>Did the PDF not open in your app?</b><ul><li><b>Chrome or Edge:</b> tick <b>Always allow</b>, then click <b>Open</b>. It will not ask again.</li><li><b>VS Code:</b> a normal click is blocked there. Right-click the button and choose <b>Open Link in External Browser</b>.</li><li><b>First time on this Windows PC:</b> run this once in PowerShell. Skip it if it already said "Done":</li></ul><code></code><p><b>View PDF here</b> always works without setup.</p><button type="button" class="btn">OK</button>';
    tip.querySelector('code').textContent = `powershell -ExecutionPolicy Bypass -File "${root}scripts\\interactive\\enable_open_in_app.ps1"`;
    const [close, frame, tab] = [box.querySelector('button'), box.querySelector('iframe'), box.querySelector('a')], keep = f => { const s = from && from.closest('section'); f(); if (s) s.scrollIntoView(); };
    const shut = () => { if (box.hidden) return; keep(() => { box.hidden = true; document.body.classList.remove('split'); frame.removeAttribute('src'); }); if (from) from.focus({preventScroll: true}); };
    close.onclick = shut; tip.querySelector('button').onclick = () => tip.hidden = true; addEventListener('keydown', e => { if (e.key === 'Escape') { shut(); tip.hidden = true; } });
    addEventListener('blur', () => clearTimeout(timer));                // the window loses focus when the app opens or the browser asks
    document.addEventListener('click', e => { const b = e.target.closest('[data-pdf]'), a = e.target.closest('a.app');
      if (b) { from = b; keep(() => { box.hidden = false; document.body.classList.add('split'); }); box.querySelector('b').textContent = b.dataset.name; tab.href = b.dataset.pdf; frame.src = b.dataset.pdf + '#navpanes=0&view=FitH'; close.focus({preventScroll: true}); }
      if (a) { tip.hidden = true; clearTimeout(timer); timer = setTimeout(() => tip.hidden = false, 2000); } });
  },
  card(parent, d, lesson) {
    const el = document.createElement('article'); el.className = 'card'; const p = {}, ui = {}; let raf = 0, playing = null, hover = null, axes = [], down = false;
    el.innerHTML = `<h3>${d.title}</h3><div class="idea">${d.idea}</div><div class="controls"></div><div class="buttons"></div><canvas role="img" aria-label="${d.title.replace(/<[^>]+>/g, '')}"></canvas>${d.hint ? `<p class="hint">${d.hint}</p>` : ''}<div class="read"></div>${d.try ? `<div class="try"><b>Try this</b><ul>${d.try.map(s => `<li>${s}</li>`).join('')}</ul></div>` : ''}`;
    parent.append(el); const box = el.querySelector('.controls'), cv = el.querySelector('canvas'), read = el.querySelector('.read'), btns = el.querySelector('.buttons');
    const show = c => { const e = ui[c.id]; if (!e) return; if (c.type === 'select') e.inp.value = p[c.id]; else if (c.type === 'check') e.inp.checked = p[c.id]; else if (c.type === 'list') { if (document.activeElement !== e.inp) e.inp.value = p[c.id].join(', '); }
      else { e.inp.value = p[c.id]; e.out.textContent = c.show ? c.show(p[c.id], p) : num(p[c.id], c.d ?? 2) + (c.unit ? ' ' + c.unit : ''); } };
    const byId = id => d.controls.find(c => c.id === id);
    const set = (id, v, raw) => { const c = byId(id); if (!c.type) { v = clamp(v, c.min, c.max); if (!raw) v = +(c.min + Math.round((v - c.min) / c.step) * c.step).toFixed(6); } p[id] = v; if (d.fix) d.fix(p, id); d.controls.forEach(show); queue(); };
    const queue = () => { if (!raf) raf = requestAnimationFrame(draw); };
    d.controls.forEach((c, i) => { p[c.id] = c.type === 'list' ? [...c.value] : c.value; const w = document.createElement('div'); w.className = 'ctl' + (c.type === 'check' ? ' check' : ''); const id = `c${Lab.cards.length}_${i}`; let inp, out;
      if (c.type === 'select') { w.innerHTML = `<label for="${id}">${c.label}</label><select id="${id}">${c.options.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select>`; inp = w.querySelector('select'); inp.onchange = () => { stop(); set(c.id, inp.value); }; }
      else if (c.type === 'check') { w.innerHTML = `<label><input type="checkbox" id="${id}"> ${c.label}</label>`; inp = w.querySelector('input'); inp.onchange = () => set(c.id, inp.checked); }
      else if (c.type === 'list') { w.innerHTML = `<label for="${id}">${c.label}</label><input type="text" id="${id}" autocomplete="off" inputmode="text">`; inp = w.querySelector('input');
        inp.oninput = () => { const v = inp.value.replace(/−/g, '-').split(/[,\s]+/).filter(Boolean).map(Number), ok = v.length >= (c.least || 1) && v.length <= (c.max || 8) && (!c.ok || c.ok(v)) && v.every(q => isFinite(q) && Math.abs(q) <= (c.lim || 9)); inp.classList.toggle('bad', !ok); if (ok) set(c.id, v); }; inp.onblur = () => { inp.classList.remove('bad'); show(c); }; }
      else { w.innerHTML = `<label for="${id}"><span>${c.label}</span><output for="${id}"></output></label><input type="range" id="${id}" min="${c.min}" max="${c.max}" step="any">`; inp = w.querySelector('input'); inp.step = c.step; out = w.querySelector('output'); inp.oninput = () => { if (playing && playing.id === c.id) stop(); set(c.id, +inp.value); }; }
      ui[c.id] = {inp, out, w}; box.append(w); });
    const stop = () => { if (playing) { playing.b.classList.remove('running'); playing.b.textContent = '▶ ' + playing.label; playing = null; } };
    const plays = d.play ? [].concat(d.play) : [];
    plays.forEach(q => { q = {...q, label: q.label || 'Play'}; const b = document.createElement('button'); b.type = 'button'; b.className = 'play'; b.textContent = '▶ ' + q.label; b.onclick = () => { if (playing && playing.b === b) return stop(); stop();
        const c = byId(q.id), from = q.from ?? c.min, to = typeof q.to === 'function' ? q.to(p) : q.to ?? c.max; let f = (p[q.id] - from) / (to - from); if (f >= .995 || f < 0) f = 0; if (q.before) q.before(p, set);
        playing = {id: q.id, b, label: q.label}; const me = playing; b.classList.add('running'); b.textContent = '❚❚ Pause'; let last = performance.now();
        const tick = now => { if (playing !== me) return; f = Math.min(1, f + Math.min(.1, (now - last) / 1000) / q.secs); last = now; set(q.id, from + (to - from) * f, !q.snap); if (f >= 1) { if (q.loop) f = 0; else return stop(); } requestAnimationFrame(tick); }; requestAnimationFrame(tick); }; btns.append(b); });
    const rb = document.createElement('button'); rb.type = 'button'; rb.textContent = 'Reset'; rb.onclick = () => { stop(); d.controls.forEach(c => p[c.id] = c.type === 'list' ? [...c.value] : c.value); d.controls.forEach(show); queue(); }; btns.append(rb);
    function draw() {
      raf = 0; d.controls.forEach(c => { if (c.when) ui[c.id].w.hidden = !c.when(p); });
      const W = cv.clientWidth || 900, dpr = Math.min(2.5, devicePixelRatio || 1), narrow = W < 640, cols = narrow ? 1 : d.cols || 1, count = d.panels || (d.cols || 1) * (d.rows || 1), rows = Math.ceil(count / cols), rh = d.rowH || 270, H = rows * rh;
      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.height = H + 'px'; }
      const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H); axes = [];
      const wide = !narrow && d.widths; const g = {c, w: W, h: H, narrow, font: (s, b) => `${b ? '600 ' : ''}${s}px "Segoe UI",system-ui,Roboto,Arial,sans-serif`,
        ax(i, o) { const col = i % cols, row = Math.floor(i / cols), tot = wide ? sum(d.widths) : cols, x = (wide ? sum(d.widths.slice(0, col)) : col) / tot * W, w = (wide ? d.widths[col] : 1) / tot * W;
          const a = new Axis(g, {x: x + (d.left || 40), y: row * rh + 50, w: w - (d.left || 40) - (col === cols - 1 ? 8 : 20), h: rh - 50 - 40}, o); a.i = i; axes[i] = a; return a; }};
      d.draw(g, p); axes.forEach(a => a.finish(hover)); read.innerHTML = d.read ? d.read(p) : ''; read.hidden = !d.read;
    }
    const pos = e => { const r = cv.getBoundingClientRect(); return {x: e.clientX - r.left, y: e.clientY - r.top}; };
    const at = q => axes.find(a => a && q.x >= a.r.x - 12 && q.x <= a.r.x + a.r.w + 12 && q.y >= a.r.y - 12 && q.y <= a.r.y + a.r.h + 12);
    const grab = (q, start = false) => { const a = down; if (!a) return; for (const k of [].concat(d.drag || [])) { if (k.ax !== a.i) continue; if (k.fn) { const v = k.fn(p, a.ix(q.x), a.iy(q.y), start, a); if (v) { stop(); for (const id in v) set(id, v[id]); } } else if (k.list) { const L = p[k.list], c = byId(k.list), i = Math.round(a.ix(q.x)) - (k.n0 || 0); if (i >= 0 && i < L.length) { const v = [...L], lim = c.lim || 9; v[i] = clamp(Math.round(a.iy(q.y) * 2) / 2, Math.max(-lim, a.y0), Math.min(lim, a.y1)); if (!c.ok || c.ok(v)) set(k.list, v); } } else { if (k.x) { stop(); set(k.x, a.ix(q.x)); } if (k.y) set(k.y, a.iy(q.y)); } } };
    const can = a => a && [].concat(d.drag || []).some(k => k.ax === a.i);
    cv.addEventListener('pointerdown', e => { const a = at(pos(e)); if (can(a)) { down = a; cv.setPointerCapture(e.pointerId); hover = null; grab(pos(e), true); } });
    cv.addEventListener('pointermove', e => { const q = pos(e); if (down) { down = axes[down.i]; return grab(q); } hover = q; cv.classList.toggle('drag', !!can(at(q))); queue(); });
    cv.addEventListener('pointerup', () => down = false); cv.addEventListener('pointercancel', () => down = false); cv.addEventListener('pointerleave', () => { hover = null; queue(); });
    d.controls.forEach(show); new ResizeObserver(queue).observe(cv.parentElement); draw(); Lab.cards.push({d, p, set, draw, read, el, lesson, axes: () => axes});
  }};
