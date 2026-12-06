/* Shared visual helpers for Episode 4 (sitcom-sequences-functions-graphs).
   All top-level names are prefixed with `ep4` so they never collide with engine globals. */

function ep4Pill(parent, text, o) {
  o = o || {};
  return chip(parent, text, {
    size: o.size || 25,
    fill: o.fill || 'rgba(13,21,40,0.94)',
    stroke: o.stroke || YM11.gold,
    sw: o.sw || 3,
    color: o.color || '#FFFFFF',
  });
}

function ep4Eq(parent, expr, o) {
  o = o || {};
  const w = o.w || 620;
  const size = o.size || 42;
  const hasSub = !!o.sub;
  const padTop = o.tab ? 44 : 26;
  const subSize = o.subSize || 23;
  const subLines = hasSub ? ym11Wrap(o.sub, subSize, w - 56, FB, 700) : [];
  const h = Math.max(o.minH || 136, padTop + size * 1.15 + (hasSub ? 20 + subLines.length * (subSize * 1.28) : 0) + 24);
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
    T(g, 0, eqY + 34 + k * (subSize * 1.28), ln, {
      size: subSize, weight: 700, anchor: 'middle',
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

function ep4Frac(parent, x, y, num, den, o) {
  o = o || {};
  const size = o.size || 26;
  const col = o.fill || '#FFFFFF';
  const g = G(parent); tr(g, x, y);
  const bw = Math.max(textWidth(num, size, FD, 800), textWidth(den, size, FD, 800)) + 16;
  T(g, 0, -size * 0.42, num, { size, weight: 800, anchor: 'middle', fill: o.numFill || col });
  E('line', {
    x1: -bw / 2, y1: 0, x2: bw / 2, y2: 0,
    stroke: o.barCol || col, 'stroke-width': Math.max(2.5, size * 0.1), 'stroke-linecap': 'round',
  }, g);
  T(g, 0, size * 1.02, den, { size, weight: 800, anchor: 'middle', fill: o.denFill || col });
  g.w = bw;
  return g;
}

/* Dark-panel coordinate axes helper centered around origin offset (ox, oy) inside a box [x0..x1, y0..y1] */
function ep4Axes(parent, o) {
  o = o || {};
  const x0 = o.x0 !== undefined ? o.x0 : -290;
  const x1 = o.x1 !== undefined ? o.x1 : 290;
  const y0 = o.y0 !== undefined ? o.y0 : -150;
  const y1 = o.y1 !== undefined ? o.y1 : 170;
  const ox = o.ox || 0;
  const oy = o.oy || 0;
  const g = G(parent);
  if (o.grid) {
    const step = o.grid;
    for (let x = ox % step; x <= x1; x += step) {
      if (x >= x0) E('line', { x1: x, y1: y0, x2: x, y2: y1, stroke: 'rgba(148,163,184,0.14)', 'stroke-width': 1.2 }, g);
    }
    for (let x = (ox % step) - step; x >= x0; x -= step) {
      E('line', { x1: x, y1: y0, x2: x, y2: y1, stroke: 'rgba(148,163,184,0.14)', 'stroke-width': 1.2 }, g);
    }
    for (let y = oy % step; y <= y1; y += step) {
      if (y >= y0) E('line', { x1: x0, y1: y, x2: x1, y2: y, stroke: 'rgba(148,163,184,0.14)', 'stroke-width': 1.2 }, g);
    }
    for (let y = (oy % step) - step; y >= y0; y -= step) {
      E('line', { x1: x0, y1: y, x2: x1, y2: y, stroke: 'rgba(148,163,184,0.14)', 'stroke-width': 1.2 }, g);
    }
  }
  const axCol = o.col || '#94A3B8';
  E('line', { x1: x0, y1: oy, x2: x1, y2: oy, stroke: axCol, 'stroke-width': 2.5, 'stroke-linecap': 'round' }, g);
  E('line', { x1: ox, y1: y1, x2: ox, y2: y0, stroke: axCol, 'stroke-width': 2.5, 'stroke-linecap': 'round' }, g);
  E('polygon', { points: `${x1 + 2},${oy} ${x1 - 10},${oy - 6} ${x1 - 10},${oy + 6}`, fill: axCol }, g);
  E('polygon', { points: `${ox},${y0 - 2} ${ox - 6},${y0 + 10} ${ox + 6},${y0 + 10}`, fill: axCol }, g);
  T(g, x1 - 4, oy - 12, 'x', { size: 22, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  T(g, ox + 14, y0 + 16, 'y', { size: 22, weight: 800, anchor: 'start', fill: '#CBD5E1' });
  return g;
}
