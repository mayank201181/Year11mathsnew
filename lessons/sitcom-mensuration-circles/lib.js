/* Shared visual helpers for Episode 6 (sitcom-mensuration-circles).
   All top-level names are prefixed with `ep6` so they never collide with engine globals. */

function ep6Pill(parent, text, o) {
  o = o || {};
  return chip(parent, text, {
    size: o.size || 25,
    fill: o.fill || 'rgba(13,21,40,0.94)',
    stroke: o.stroke || YM11.gold,
    sw: o.sw || 3,
    color: o.color || '#FFFFFF',
  });
}

function ep6Eq(parent, expr, o) {
  o = o || {};
  const w = o.w || 660;
  const size = o.size || 40;
  const hasSub = !!o.sub;
  const padTop = o.tab ? 46 : 26;
  const subLines = hasSub ? ym11Wrap(o.sub, o.subSize || 23, w - 56, FB, 700) : [];
  const h = Math.max(o.minH || 138, padTop + size * 1.15 + (hasSub ? 20 + subLines.length * ((o.subSize || 23) * 1.28) : 0) + 24);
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

function ep6Board(parent, w, h, title, o) {
  o = o || {};
  const g = G(parent);
  E('rect', {
    x: -w / 2, y: -h / 2, width: w, height: h, rx: 24,
    fill: o.fill || 'rgba(13,21,40,0.96)',
    stroke: o.stroke || YM11.sky, 'stroke-width': 4,
  }, g);
  if (title) {
    T(g, 0, -h / 2 + 42, title, {
      size: o.titleSize || 25, weight: 800, anchor: 'middle',
      fill: o.titleCol || '#FFE45C',
    });
  }
  if (o.tab) {
    const tb = chip(g, o.tab, { size: 21, fill: o.tabCol || '#0284C7', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
    tr(tb, -w / 2 + 26 + tb.w / 2, -h / 2, 1, -2);
  }
  g.w = w; g.h = h;
  return g;
}

/* Draws an angle arc (or filled wedge) around (cx, cy) from angle a0 to a1 in degrees (SVG screen coords: 0=+x, 90=+y). */
function ep6AngleArc(parent, cx, cy, r, a0Deg, a1Deg, o) {
  o = o || {};
  const rad = d => d * Math.PI / 180;
  const x0 = cx + r * Math.cos(rad(a0Deg)), y0 = cy + r * Math.sin(rad(a0Deg));
  const x1 = cx + r * Math.cos(rad(a1Deg)), y1 = cy + r * Math.sin(rad(a1Deg));
  let diff = ((a1Deg - a0Deg) % 360 + 360) % 360;
  const large = o.large !== undefined ? (o.large ? 1 : 0) : (diff > 180 ? 1 : 0);
  const sweep = o.sweep !== undefined ? o.sweep : 1;
  const d = o.fill
    ? `M${cx.toFixed(1)},${cy.toFixed(1)} L${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} ${sweep} ${x1.toFixed(1)},${y1.toFixed(1)} Z`
    : `M${x0.toFixed(1)},${y0.toFixed(1)} A${r},${r} 0 ${large} ${sweep} ${x1.toFixed(1)},${y1.toFixed(1)}`;
  return E('path', {
    d,
    fill: o.fill || 'none',
    'fill-opacity': o.fillOp !== undefined ? o.fillOp : 0.28,
    stroke: o.stroke || '#FFE45C',
    'stroke-width': o.sw || 3.5,
    'stroke-linecap': 'round',
  }, parent);
}

/* Right-angle corner square at (vx, vy) along two unit vectors (ux, uy) and (wx, wy). */
function ep6RightAngle(parent, vx, vy, ux, uy, wx, wy, s, col) {
  s = s || 16;
  const p1x = vx + ux * s, p1y = vy + uy * s;
  const p2x = vx + (ux + wx) * s, p2y = vy + (uy + wy) * s;
  const p3x = vx + wx * s, p3y = vy + wy * s;
  return E('polyline', {
    points: `${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)} ${p3x.toFixed(1)},${p3y.toFixed(1)}`,
    fill: 'none', stroke: col || '#FF6B6B', 'stroke-width': 3, 'stroke-linejoin': 'round',
  }, parent);
}

/* Equal-length tick mark across midpoint of segment (x1,y1)-(x2,y2). */
function ep6Tick(parent, x1, y1, x2, y2, col, len) {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
  const nx = -dy / L * (len || 8), ny = dx / L * (len || 8);
  return E('line', {
    x1: (mx - nx).toFixed(1), y1: (my - ny).toFixed(1),
    x2: (mx + nx).toFixed(1), y2: (my + ny).toFixed(1),
    stroke: col || '#FFE45C', 'stroke-width': 3.5, 'stroke-linecap': 'round',
  }, parent);
}

/* Vertex point dot + bold label offset by (lx, ly). */
function ep6Dot(parent, x, y, label, lx, ly, o) {
  o = o || {};
  const g = G(parent);
  E('circle', { cx: x, cy: y, r: o.r || 6, fill: o.fill || '#FFE45C', stroke: '#0D1528', 'stroke-width': 2.5 }, g);
  if (label) {
    T(g, x + (lx || 0), y + (ly || 0), label, {
      size: o.size || 24, weight: 800, anchor: 'middle', fill: o.col || '#FFFFFF',
    });
  }
  return g;
}
