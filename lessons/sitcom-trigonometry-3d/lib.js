/* Shared visual helpers for Episode 7 (sitcom-trigonometry-3d).
   All top-level names are prefixed with `ep7` so they never collide with engine globals. */

function ep7Pill(parent, text, o) {
  o = o || {};
  return chip(parent, text, {
    size: o.size || 25,
    fill: o.fill || 'rgba(13,21,40,0.94)',
    stroke: o.stroke || YM11.gold,
    sw: o.sw || 3,
    color: o.color || '#FFFFFF',
  });
}

function ep7Eq(parent, expr, o) {
  o = o || {};
  const w = o.w || 620;
  const size = o.size || 40;
  const hasSub = !!o.sub;
  const padTop = o.tab ? 44 : 26;
  const subLines = hasSub ? ym11Wrap(o.sub, o.subSize || 23, w - 56, FB, 700) : [];
  const h = Math.max(o.minH || 132, padTop + size * 1.15 + (hasSub ? 20 + subLines.length * ((o.subSize || 23) * 1.28) : 0) + 24);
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

function ep7Frac(parent, x, y, num, den, o) {
  o = o || {};
  const size = o.size || 26;
  const col = o.fill || '#FFFFFF';
  const g = G(parent); tr(g, x, y);
  const bw = Math.max(textWidth(num, size, FD, 800), textWidth(den, size, FD, 800)) + 16;
  T(g, 0, -size * 0.40, num, { size, weight: 800, anchor: 'middle', fill: o.numFill || col });
  E('line', { x1: -bw / 2, y1: 0, x2: bw / 2, y2: 0, stroke: o.barCol || col, 'stroke-width': Math.max(2.5, size * 0.1), 'stroke-linecap': 'round' }, g);
  T(g, 0, size * 1.0, den, { size, weight: 800, anchor: 'middle', fill: o.denFill || col });
  g.w = bw;
  return g;
}

function ep7RightMark(parent, vx, vy, ax, ay, bx, by, sz, col) {
  const s = sz || 16;
  const la = Math.hypot(ax - vx, ay - vy) || 1;
  const lb = Math.hypot(bx - vx, by - vy) || 1;
  const ux = (ax - vx) / la * s, uy = (ay - vy) / la * s;
  const wx = (bx - vx) / lb * s, wy = (by - vy) / lb * s;
  const p1x = vx + ux, p1y = vy + uy;
  const p2x = vx + ux + wx, p2y = vy + uy + wy;
  const p3x = vx + wx, p3y = vy + wy;
  return E('polyline', {
    points: `${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)} ${p3x.toFixed(1)},${p3y.toFixed(1)}`,
    fill: 'none', stroke: col || '#FFE45C', 'stroke-width': 2.5, 'stroke-linejoin': 'round',
  }, parent);
}

/* Sine vs Cosine Rule Decision Selector panel (750 x 430, centred).
   mode: 'sine' highlights opposite pair -> SINE RULE; 'cosine' highlights SAS/SSS -> COSINE RULE. */
function ep7RuleSelector(parent, mode) {
  const g = G(parent);
  const isSine = mode === 'sine';
  E('rect', { x: -375, y: -215, width: 750, height: 430, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: isSine ? YM11.sky : YM11.violet, 'stroke-width': 4 }, g);
  T(g, 0, -172, 'NON-RIGHT TRIANGLE RULE SELECTOR', { size: 25, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Left branch: SINE RULE */
  const leftG = G(g); tr(leftG, -180, 14);
  E('rect', {
    x: -165, y: -158, width: 330, height: 320, rx: 16,
    fill: isSine ? 'rgba(56,189,248,0.16)' : 'rgba(30,41,59,0.55)',
    stroke: isSine ? '#38BDF8' : '#475569', 'stroke-width': isSine ? 4 : 2.5,
  }, leftG);
  T(leftG, 0, -118, 'SINE RULE', { size: 28, weight: 800, anchor: 'middle', fill: isSine ? '#38BDF8' : '#94A3B8' });
  T(leftG, 0, -86, 'Matching opposite pair?', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // mini triangle with opposite arrow
  E('polygon', { points: '-92,46 94,46 -18,-56', fill: 'rgba(56,189,248,0.14)', stroke: isSine ? '#38BDF8' : '#64748B', 'stroke-width': 3 }, leftG);
  E('circle', { cx: -92, cy: 46, r: 7, fill: '#FFE45C' }, leftG);
  const oppArr = arrow(leftG, -76, 36, 34, -8, { color: '#FFE45C', width: 4, head: 14 });
  T(leftG, -108, 74, 'Known ∠A', { size: 17, weight: 800, anchor: 'start', fill: '#FFE45C' });
  T(leftG, 52, -16, 'Known a', { size: 17, weight: 800, anchor: 'start', fill: '#FFE45C' });
  T(leftG, 0, 108, 'a / sin A = b / sin B', { size: 22, weight: 800, anchor: 'middle', fill: isSine ? '#56D69B' : '#94A3B8' });
  T(leftG, 0, 140, 'Check 180° − θ if obtuse!', { size: 18, weight: 700, anchor: 'middle', fill: isSine ? '#FCA5A5' : '#64748B', font: FB });

  /* Right branch: COSINE RULE */
  const rightG = G(g); tr(rightG, 180, 14);
  E('rect', {
    x: -165, y: -158, width: 330, height: 320, rx: 16,
    fill: !isSine ? 'rgba(167,139,250,0.18)' : 'rgba(30,41,59,0.55)',
    stroke: !isSine ? '#A78BFA' : '#475569', 'stroke-width': !isSine ? 4 : 2.5,
  }, rightG);
  T(rightG, 0, -118, 'COSINE RULE', { size: 28, weight: 800, anchor: 'middle', fill: !isSine ? '#C4B5FD' : '#94A3B8' });
  T(rightG, 0, -86, 'No opposite pair → SAS / SSS', { size: 19, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  // mini SAS triangle
  E('polygon', { points: '-92,46 94,46 -18,-56', fill: 'rgba(167,139,250,0.14)', stroke: !isSine ? '#A78BFA' : '#64748B', 'stroke-width': 3 }, rightG);
  E('line', { x1: -92, y1: 46, x2: 94, y2: 46, stroke: '#FFE45C', 'stroke-width': !isSine ? 5 : 2.5 }, rightG);
  E('line', { x1: -92, y1: 46, x2: -18, y2: -56, stroke: '#FFE45C', 'stroke-width': !isSine ? 5 : 2.5 }, rightG);
  E('path', { d: 'M-64,46 A28,28 0 0 0 -75,23', fill: 'none', stroke: '#F06A8A', 'stroke-width': 3.5 }, rightG);
  T(rightG, -52, 34, '∠A', { size: 17, weight: 800, fill: '#F06A8A' });
  T(rightG, 0, 72, 'c (known)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rightG, -96, -12, 'b', { size: 18, weight: 800, fill: '#FFE45C' });
  T(rightG, 0, 108, 'a² = b² + c² − 2bc cos A', { size: 20, weight: 800, anchor: 'middle', fill: !isSine ? '#56D69B' : '#94A3B8' });
  T(rightG, 0, 140, 'SAS (side)  ·  SSS (angle)', { size: 18, weight: 700, anchor: 'middle', fill: !isSine ? '#E2E8F0' : '#64748B', font: FB });

  g.oppArr = oppArr;
  g.leftG = leftG;
  g.rightG = rightG;
  return g;
}
