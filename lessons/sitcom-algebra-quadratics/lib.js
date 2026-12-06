/* Shared visual helpers for Episode 2 (sitcom-algebra-quadratics).
   All top-level names are prefixed with `ep2` so they never collide with engine globals. */

function ep2Pill(parent, text, o) {
  o = o || {};
  return chip(parent, text, {
    size: o.size || 25,
    fill: o.fill || 'rgba(13,21,40,0.94)',
    stroke: o.stroke || YM11.gold,
    sw: o.sw || 3,
    color: o.color || '#FFFFFF',
  });
}

function ep2Eq(parent, expr, o) {
  o = o || {};
  const w = o.w || 620;
  const size = o.size || 40;
  const hasSub = !!o.sub;
  const padTop = o.tab ? 44 : 26;
  const subLines = hasSub ? ym11Wrap(o.sub, o.subSize || 23, w - 56, FB, 700) : [];
  const h = Math.max(o.minH || 136, padTop + size * 1.15 + (hasSub ? 20 + subLines.length * ((o.subSize || 23) * 1.28) : 0) + 24);
  const g = G(parent);
  E('rect', {
    x: -w / 2, y: -h / 2, width: w, height: h, rx: 22,
    fill: o.fill || 'rgba(13,21,40,0.96)',
    stroke: o.stroke || YM11.gold, 'stroke-width': 4,
  }, g);
  const eqY = -h / 2 + padTop + size * 0.85;
  T(g, 0, eqY, expr, {
    size, weight: 800, anchor: 'middle',
    fill: o.color || '#FFE45C', boldFill: o.boldFill || '#56D69B',
  });
  subLines.forEach((ln, k) => {
    T(g, 0, eqY + 34 + k * ((o.subSize || 23) * 1.28), ln, {
      size: o.subSize || 23, weight: 700, anchor: 'middle',
      fill: o.subColor || '#E2E8F0', boldFill: o.subBold || '#56D69B', font: FB,
    });
  });
  if (o.tab) {
    const tb = chip(g, o.tab, { size: 22, fill: o.tabCol || '#0284C7', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
    tr(tb, -w / 2 + 26 + tb.w / 2, -h / 2, 1, -2);
  }
  g.w = w; g.h = h;
  return g;
}

function ep2Frac(parent, x, y, num, den, o) {
  o = o || {};
  const size = o.size || 28;
  const col = o.fill || '#FFFFFF';
  const g = G(parent); tr(g, x, y);
  const bw = Math.max(textWidth(num, size, FD, 800), textWidth(den, size, FD, 800)) + 20;
  g.numEl = T(g, 0, -size * 0.42, num, { size, weight: 800, anchor: 'middle', fill: o.numFill || col });
  g.barEl = E('line', { x1: -bw / 2, y1: 0, x2: bw / 2, y2: 0, stroke: o.barCol || col, 'stroke-width': Math.max(2.5, size * 0.1), 'stroke-linecap': 'round' }, g);
  g.denEl = T(g, 0, size * 1.02, den, { size, weight: 800, anchor: 'middle', fill: o.denFill || col });
  g.w = bw;
  return g;
}
