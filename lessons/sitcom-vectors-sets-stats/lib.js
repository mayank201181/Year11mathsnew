/* Shared visual helpers for Episode 8 (sitcom-vectors-sets-stats).
   All top-level names are prefixed with `ep8` so they never collide with engine globals. */

function ep8Pill(parent, text, o) {
  o = o || {};
  return chip(parent, text, {
    size: o.size || 25,
    fill: o.fill || 'rgba(13,21,40,0.94)',
    stroke: o.stroke || YM11.gold,
    sw: o.sw || 3,
    color: o.color || '#FFFFFF',
  });
}

function ep8Eq(parent, expr, o) {
  o = o || {};
  const w = o.w || 660;
  const size = o.size || 36;
  const hasSub = !!o.sub;
  const padTop = o.tab ? 44 : 26;
  const subSize = o.subSize || 22;
  const subLines = hasSub ? ym11Wrap(o.sub, subSize, w - 56, FB, 700) : [];
  const h = Math.max(o.minH || 130, padTop + size * 1.15 + (hasSub ? 20 + subLines.length * (subSize * 1.28) : 0) + 24);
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
    T(g, 0, eqY + 32 + k * (subSize * 1.28), ln, {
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

/* Crisp dark-panel plot axes with optional light grid */
function ep8Axes(parent, o) {
  o = o || {};
  const x0 = o.x0 !== undefined ? o.x0 : -280;
  const x1 = o.x1 !== undefined ? o.x1 : 280;
  const y0 = o.y0 !== undefined ? o.y0 : -150;
  const y1 = o.y1 !== undefined ? o.y1 : 150;
  const ox = o.ox !== undefined ? o.ox : x0;
  const oy = o.oy !== undefined ? o.oy : y1;
  const g = G(parent);
  if (o.gridX) {
    for (let x = ox + o.gridX; x <= x1; x += o.gridX) {
      E('line', { x1: x, y1: y0, x2: x, y2: y1, stroke: 'rgba(148,163,184,0.16)', 'stroke-width': 1.2 }, g);
    }
  }
  if (o.gridY) {
    for (let y = oy - o.gridY; y >= y0; y -= o.gridY) {
      E('line', { x1: x0, y1: y, x2: x1, y2: y, stroke: 'rgba(148,163,184,0.16)', 'stroke-width': 1.2 }, g);
    }
  }
  const axCol = o.col || '#CBD5E1';
  E('line', { x1: x0, y1: oy, x2: x1, y2: oy, stroke: axCol, 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
  E('line', { x1: ox, y1: y1, x2: ox, y2: y0, stroke: axCol, 'stroke-width': 3, 'stroke-linecap': 'round' }, g);
  E('polygon', { points: `${x1 + 3},${oy} ${x1 - 10},${oy - 6} ${x1 - 10},${oy + 6}`, fill: axCol }, g);
  E('polygon', { points: `${ox},${y0 - 3} ${ox - 6},${y0 + 10} ${ox + 6},${y0 + 10}`, fill: axCol }, g);
  if (o.xLbl) T(g, x1, oy + 42, o.xLbl, { size: 19, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  if (o.yLbl) T(g, ox - 12, y0 - 12, o.yLbl, { size: 19, weight: 700, anchor: 'start', fill: '#CBD5E1', font: FB });
  return g;
}

/* Reusable dark frame panel with centred header */
function ep8Panel(parent, w, h, title, o) {
  o = o || {};
  const g = G(parent);
  E('rect', {
    x: -w / 2, y: -h / 2, width: w, height: h, rx: 22,
    fill: o.fill || 'rgba(13,21,40,0.96)',
    stroke: o.stroke || YM11.sky, 'stroke-width': 4,
  }, g);
  if (title) {
    T(g, 0, -h / 2 + 40, title, {
      size: o.titleSize || 24, weight: 800, anchor: 'middle',
      fill: o.titleCol || '#FFE45C', ls: 0.6,
    });
  }
  g.w = w; g.h = h;
  return g;
}
