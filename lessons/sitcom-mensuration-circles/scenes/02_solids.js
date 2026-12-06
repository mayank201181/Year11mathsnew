/* Scene 2: Cones, spheres, hemispheres & frustums.
   SHOWPIECE 1: Animated Solid Hemisphere Slicer revealing dome 2πr² + newly exposed flat base πr² = 3πr² ->
   Cone Pythagoras (r=5, h=12, l=13; total SA 90π cm²) -> Frustum compare warning ->
   SHOWPIECE 2: Animated Ghost-Cone Frustum Slicer (r=3, R=9, h_frustum=12 -> h=6, H=18 -> V = 468π cm³). */
scene('solids', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* SHOWPIECE 1: Solid Hemisphere Slicer */
  const hemiB = ep6Board(d.fg, 740, 480, 'SPHERE & SOLID HEMISPHERE', { stroke: YM11.gold, tab: 'SOLID = 3πr²', tabCol: '#B45309' });
  // Left side: full sphere ref (x = -195)
  const sphG = G(hemiB); tr(sphG, -195, -8);
  E('circle', { cx: 0, cy: 0, r: 88, fill: ball('#38BDF8', '#0369A1'), stroke: '#BAE6FD', 'stroke-width': 3 }, sphG);
  E('ellipse', { cx: 0, cy: 0, rx: 88, ry: 22, fill: 'none', stroke: '#E0F2FE', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, sphG);
  E('line', { x1: 0, y1: 0, x2: 88, y2: 0, stroke: '#FFE45C', 'stroke-width': 3 }, sphG);
  T(sphG, 44, -10, 'r', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sphG, 0, 128, 'Sphere:  V = (4/3)πr³', { size: 21, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(sphG, 0, 158, 'SA = 4πr²', { size: 21, weight: 800, anchor: 'middle', fill: '#E2E8F0' });

  const sliceArr = arrow(hemiB, -88, -8, -14, -8, { color: '#FFE45C', width: 5 });

  // Right side: solid hemisphere (x = 148)
  const hemG = G(hemiB); tr(hemG, 148, 22);
  // Dome path
  const domeG = G(hemG);
  E('path', { d: 'M-112,0 A112,112 0 0 1 112,0 Z', fill: ball('#F59E0B', '#B45309'), stroke: '#FDE68A', 'stroke-width': 3.5 }, domeG);
  T(domeG, 0, -56, 'Curved dome', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFBEB' });
  T(domeG, 0, -28, '2πr²', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Exposed flat circular base (animates cleanly into focus on `base`)
  const baseG = G(hemG);
  E('ellipse', { cx: 0, cy: 0, rx: 112, ry: 28, fill: '#FDE68A', stroke: '#F59E0B', 'stroke-width': 4 }, baseG);
  E('line', { x1: 0, y1: 0, x2: 112, y2: 0, stroke: '#0F172A', 'stroke-width': 3 }, baseG);
  T(baseG, 55, -7, 'r', { size: 19, weight: 800, anchor: 'middle', fill: '#0F172A' });
  T(baseG, 0, 62, '+ Flat circular base = πr²', { size: 22, weight: 800, anchor: 'middle', fill: '#FDE68A' });

  const totPill = ep6Pill(hemiB, 'Solid Hemisphere:  V = (2/3)πr³  ·  Total SA = 3πr²', { size: 22, stroke: '#56D69B', color: '#56D69B' });
  tr(totPill, 0, 198);

  /* CONE PYTHAGORAS BOARD (conehl + coneex) */
  const coneB = ep6Board(d.fg, 740, 480, 'CONE PYTHAGORAS:  h (VOLUME)  vs  l (CURVED SA)', { stroke: YM11.rose, tab: 'l² = r² + h²', tabCol: '#BE123C' });
  // Cone on left (apex at -185, -135; base centre at -185, 95; rx = 105)
  const cX = -185, cTop = -135, cBot = 95, cRx = 105;
  E('ellipse', { cx: cX, cy: cBot, rx: cRx, ry: 26, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3 }, coneB);
  E('line', { x1: cX - cRx, y1: cBot, x2: cX, y2: cTop, stroke: '#94A3B8', 'stroke-width': 3 }, coneB);
  // Highlighted right-angled triangle (r, h, l)
  E('polygon', {
    points: `${cX},${cTop} ${cX},${cBot} ${cX + cRx},${cBot}`,
    fill: 'rgba(245,183,49,0.16)', stroke: 'none',
  }, coneB);
  E('line', { x1: cX, y1: cTop, x2: cX, y2: cBot, stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-dasharray': '7 5' }, coneB);
  E('line', { x1: cX, y1: cBot, x2: cX + cRx, y2: cBot, stroke: '#56D69B', 'stroke-width': 4.5 }, coneB);
  E('line', { x1: cX, y1: cTop, x2: cX + cRx, y2: cBot, stroke: '#FF6B6B', 'stroke-width': 5 }, coneB);
  ep6RightAngle(coneB, cX, cBot, 0, -1, 1, 0, 18, '#FFE45C');
  T(coneB, cX - 24, -18, 'h', { size: 28, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(coneB, cX + 52, cBot + 48, 'r', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(coneB, cX + 74, -22, 'l', { size: 28, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Right side: formulas & worked example (r=5, h=12, l=13)
  const coneF = G(coneB);
  E('rect', { x: -12, y: -152, width: 356, height: 152, rx: 16, fill: 'rgba(30,41,59,0.9)', stroke: '#38BDF8', 'stroke-width': 2.5 }, coneF);
  T(coneF, 166, -114, 'Volume (uses h):  (1/3)πr²h', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(coneF, 166, -78, 'Curved SA (uses l):  πrl', { size: 22, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(coneF, 166, -42, 'Solid Total SA:  πrl + πr²', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(coneF, 166, -12, 'Pyramid Volume:  (1/3) × B × h', { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const coneExG = G(coneB);
  E('rect', { x: -12, y: 20, width: 356, height: 168, rx: 16, fill: 'rgba(20,83,45,0.28)', stroke: '#56D69B', 'stroke-width': 3 }, coneExG);
  T(coneExG, 166, 54, 'WORKED CONE:  r = 5,  h = 12 cm', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(coneExG, 166, 90, 'l = √(5² + 12²) = 13 cm', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(coneExG, 166, 126, 'Curved = π(5)(13) = 65π', { size: 22, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(coneExG, 166, 164, 'Total = 65π + 25π = 90π cm²', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* FRUSTUM COMPARE WARNING (frustdef) */
  const cFrustCmp = ym11Compare(d.fg,
    { title: '✗ SINGLE CONE', body: 'Plugging **(H − h)** into **(1/3)πr²(H − h)** treats a frustum like a cone — **WRONG!**' },
    { title: '✓ TWO SIMILAR CONES', body: 'Complete the **ghost top cone**, solve **r/R = h/H**, and subtract **V_large − V_small**!' },
    { w: 720 }
  );

  /* SHOWPIECE 2: Ghost-Cone Frustum Slicer (r=3, R=9, h_frustum=12 -> h=6, H=18 -> 468π cm³) */
  const frustB = ep6Board(d.fg, 740, 495, 'FRUSTUM: COMPLETE THE GHOST CONE', { stroke: YM11.sky, tab: 'SIMILAR TRIANGLES', tabCol: '#0284C7' });
  // Left diagram centred at fx = -195; apex at (-195, -165); cut y = -55 (small rx = 42); base y = 145 (large rx = 126)
  const fx = -195, fyTop = -165, fyCut = -55, fyBot = 145, rS = 42, rL = 126;

  // Frustum body (blue)
  const fBody = G(frustB);
  E('polygon', {
    points: `${fx - rS},${fyCut} ${fx + rS},${fyCut} ${fx + rL},${fyBot} ${fx - rL},${fyBot}`,
    fill: 'rgba(56,189,248,0.24)', stroke: '#38BDF8', 'stroke-width': 3.5, 'stroke-linejoin': 'round',
  }, fBody);
  E('ellipse', { cx: fx, cy: fyBot, rx: rL, ry: 22, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3 }, fBody);
  E('ellipse', { cx: fx, cy: fyCut, rx: rS, ry: 9, fill: 'rgba(245,183,49,0.28)', stroke: '#F5B731', 'stroke-width': 2.5 }, fBody);
  E('line', { x1: fx, y1: fyCut, x2: fx, y2: fyBot, stroke: '#CBD5E1', 'stroke-width': 2.5, 'stroke-dasharray': '5 5' }, fBody);
  E('line', { x1: fx, y1: fyBot, x2: fx + rL, y2: fyBot, stroke: '#38BDF8', 'stroke-width': 3.5 }, fBody);
  T(fBody, fx + 56, fyBot - 10, 'R = 9', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(fBody, fx - 54, 48, '12 cm', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Ghost top cone (lifts gently on frustw2 to illustrate subtraction!)
  const ghostG = G(frustB);
  E('polygon', {
    points: `${fx},${fyTop} ${fx - rS},${fyCut} ${fx + rS},${fyCut}`,
    fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 3, 'stroke-dasharray': '7 5',
  }, ghostG);
  E('line', { x1: fx, y1: fyTop, x2: fx, y2: fyCut, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, ghostG);
  E('line', { x1: fx, y1: fyCut, x2: fx + rS, y2: fyCut, stroke: '#FF6B6B', 'stroke-width': 3.5 }, ghostG);
  T(ghostG, fx + 72, fyCut - 10, 'r = 3', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ghostG, fx - 64, -104, 'h = 6', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(frustB, fx, 206, 'r / R  =  h / H   (full H = 18 cm)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right side step boxes inside frustB
  const fS1 = G(frustB);
  E('rect', { x: -25, y: -158, width: 370, height: 108, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, fS1);
  T(fS1, 160, -124, '1. Similar triangles:', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(fS1, 160, -92, '3 / 9 = h / (h + 12)  ⇒  1/3 = h/(h+12)', { size: 19, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(fS1, 160, -64, '3h = h + 12  ⇒  h = 6,  H = 18 cm', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const fS2 = G(frustB);
  E('rect', { x: -25, y: -32, width: 370, height: 106, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#F5B731', 'stroke-width': 2.5 }, fS2);
  T(fS2, 160, 2, '2. Large & Small Cones:', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fS2, 160, 34, 'V_large = (1/3)π(9²)(18) = 486π', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(fS2, 160, 62, 'V_small = (1/3)π(3²)(6) = 18π', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const fS3 = G(frustB);
  E('rect', { x: -25, y: 92, width: 370, height: 102, rx: 14, fill: 'rgba(20,83,45,0.3)', stroke: '#56D69B', 'stroke-width': 3 }, fS3);
  T(fS3, 160, 126, '3. Subtract exact π:', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(fS3, 160, 158, 'V_frustum = 486π − 18π = 468π cm³', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(fS3, 160, 184, 'Melted & recast? Equate volumes!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  /* shots */
  d.shot(0, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('base') - 0.05, { set: 'stage', cast: { surd: { x: 185, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('conehl') - 0.05, { set: 'stage', cast: { bound: { x: 185, y: 475, s: 0.92, mood: 'annoyed' } } })
    .shot(at('coneex') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('frustdef') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 435, s: 1.04, mood: 'deadpan' } } })
    .shot(at('frustsim') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('frustw1') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('frustw2') - 0.05, { set: 'stage', cast: { surd: { x: 185, y: 475, s: 0.92, mood: 'smug' } } });

  d.pop(hemiB, at('hemi') + 0.05, end('base') + 0.2, 770, 390);
  d.pop(coneB, at('conehl') + 0.05, end('coneex') + 0.2, 770, 390);
  d.pop(cFrustCmp, at('frustdef') + 0.06, end('frustdef') + 0.2, 780, 375);
  d.pop(frustB, at('frustsim') + 0.05, end('frustw2') + 0.25, 770, 392);

  return t => {
    d.upd(t);

    // Showpiece 1: Hemisphere slicer animations
    sliceArr.set(P(t, mid('hemi', 0.42), 0.55, easeOut));
    op(domeG, P(t, mid('hemi', 0.55), 0.4, pop));
    const pBase = P(t, at('base') + 0.15, 0.55, pop);
    op(baseG, clamp(pBase * 2));
    tr(baseG, 0, lerp(28, 0, pBase));
    op(totPill, P(t, mid('base', 0.45), 0.4, pop));

    // Cone Pythagoras worked box reveal
    op(coneF, P(t, mid('conehl', 0.2), 0.4, linear));
    op(coneExG, P(t, at('coneex') + 0.12, 0.45, pop));

    // Showpiece 2: Ghost-cone frustum animations
    op(ghostG, P(t, mid('frustsim', 0.12), 0.5, linear));
    const lift = P(t, mid('frustw2', 0.28), 0.65, easeOut);
    tr(ghostG, 0, -22 * lift);

    op(fS1, P(t, at('frustw1') + 0.1, 0.4, pop));
    op(fS2, P(t, at('frustw2') + 0.08, 0.35, pop));
    op(fS3, P(t, mid('frustw2', 0.45), 0.4, pop));
  };
});
