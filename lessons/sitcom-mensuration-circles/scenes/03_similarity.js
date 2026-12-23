/* Scene 3: Similar solids (k, k², k³).
   SHOWPIECE 1: Animated Isometric Scaling Cube (1 cm -> 2 cm, k=2, 2×2 face k²=4, 2×2×2 interior k³=8) ->
   SHOWPIECE 2: Animated Golden Bridge (k² <-> k <-> k³) -> 1:10 aeroplane model ->
   Worked example Statues A & B (54:150 -> 25/9 -> 5/3 -> 125/27 -> 375 cm³) -> Frustum ratio r³ : (R³ - r³). */
scene('similarity', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* helper: draw one isometric cube whose bottom-centre corner sits at (cx, cy) with step ux, uy, hz */
  function isoBox(parent, cx, cy, s, cols) {
    const ux = 34 * s, uy = 17 * s, hz = 38 * s;
    const g = G(parent);
    // Top face
    E('polygon', {
      points: `${cx},${cy - hz} ${cx + ux},${cy - hz - uy} ${cx},${cy - hz - 2 * uy} ${cx - ux},${cy - hz - uy}`,
      fill: cols.top, stroke: '#0D1528', 'stroke-width': 2.2, 'stroke-linejoin': 'round',
    }, g);
    // Left-front face
    E('polygon', {
      points: `${cx - ux},${cy - hz - uy} ${cx},${cy - hz} ${cx},${cy} ${cx - ux},${cy - uy}`,
      fill: cols.left, stroke: '#0D1528', 'stroke-width': 2.2, 'stroke-linejoin': 'round',
    }, g);
    // Right-front face
    E('polygon', {
      points: `${cx},${cy - hz} ${cx + ux},${cy - hz - uy} ${cx + ux},${cy - uy} ${cx},${cy}`,
      fill: cols.right, stroke: '#0D1528', 'stroke-width': 2.2, 'stroke-linejoin': 'round',
    }, g);
    return g;
  }

  /* SHOWPIECE 1: Isometric 1 cm -> 2 cm Scaling Cube Board */
  const cubeB = ep6Board(d.fg, 740, 490, 'SIMILAR CUBES:  k = 2   →   k² = 4   →   k³ = 8', { stroke: YM11.sky, tab: '1D · 2D · 3D', tabCol: '#0284C7' });

  // Small 1 cm cube on left
  const smallG = G(cubeB);
  isoBox(smallG, -220, 46, 1.05, { top: '#7DD3FC', left: '#38BDF8', right: '#0284C7' });
  T(smallG, -220, 92, '1 cm cube', { size: 22, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(smallG, -220, 120, 'Face = 1 cm² · Vol = 1 cm³', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const scaleArr = arrow(cubeB, -135, 0, -40, 0, { color: '#FFE45C', width: 5 });
  const kTag = T(cubeB, -88, -22, '× 2  (k = 2)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Large 2x2x2 cube on right, built back-to-front from 8 unit cubes so all 8 blocks are visible!
  const bigG = G(cubeB);
  const bx0 = 135, by0 = 76, bs = 1.05, ux = 34 * bs, uy = 17 * bs, hz = 38 * bs;
  const subCubes = [];
  // Painter's order: layer z=0..1 (bottom to top), grid (i,j) where i goes back-left (-ux,-uy), j goes back-right (+ux,-uy)
  // Furthest back is (1,1), then (1,0) and (0,1), closest front is (0,0)
  const order = [[1, 1], [1, 0], [0, 1], [0, 0]];
  for (let z = 0; z < 2; z++) {
    for (const [i, j] of order) {
      const cx = bx0 + (j - i) * ux;
      const cy = by0 - (i + j) * uy - z * hz;
      const onFrontLeftFace = (j === 0); // highlights the 2x2 front-left face (4 squares = k²)
      const cols = onFrontLeftFace
        ? { top: '#FDE68A', left: '#38BDF8', right: '#D97706' }
        : { top: '#FDE68A', left: '#F59E0B', right: '#B45309' };
      subCubes.push(isoBox(bigG, cx, cy, bs, cols));
    }
  }
  T(bigG, 135, 118, '2 cm cube  (8 unit cubes!)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bottom 3 summary chips inside cubeB
  const chip1 = ep6Pill(cubeB, '1D Length: × k (2)', { size: 20, stroke: '#38BDF8', color: '#7DD3FC' }); tr(chip1, -225, 192);
  const chip2 = ep6Pill(cubeB, '2D Area: × k² (4)', { size: 20, stroke: '#56D69B', color: '#56D69B' }); tr(chip2, 0, 192);
  const chip3 = ep6Pill(cubeB, '3D Volume: × k³ (8)', { size: 20, stroke: '#FFE45C', color: '#FFE45C' }); tr(chip3, 228, 192);

  /* SHOWPIECE 2: Golden Bridge Board (used on bridge, statue1, statue2) */
  const bridgeB = ep6Board(d.fg, 740, 495, 'THE GOLDEN BRIDGE RULE:  ALWAYS CROSS k!', { stroke: YM11.gold, tab: 'k² ⇄ k ⇄ k³', tabCol: '#15803D' });

  // 3 pillars at y = -58 (spacious 64px gaps for curved arrows!)
  const pA = G(bridgeB); tr(pA, -242, -58);
  E('rect', { x: -84, y: -50, width: 168, height: 100, rx: 16, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3.5 }, pA);
  T(pA, 0, -14, 'AREA RATIO', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(pA, 0, 26, 'k²', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const pK = G(bridgeB); tr(pK, 0, -58);
  E('rect', { x: -90, y: -58, width: 180, height: 116, rx: 18, fill: 'rgba(34,197,94,0.2)', stroke: '#56D69B', 'stroke-width': 4 }, pK);
  T(pK, 0, -18, 'LINEAR BRIDGE', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pK, 0, 30, 'k', { size: 42, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const pV = G(bridgeB); tr(pV, 242, -58);
  E('rect', { x: -84, y: -50, width: 168, height: 100, rx: 16, fill: 'rgba(245,183,49,0.18)', stroke: '#F5B731', 'stroke-width': 3.5 }, pV);
  T(pV, 0, -14, 'VOLUME RATIO', { size: 18, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(pV, 0, 26, 'k³', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Top arrows (Area -> Linear -> Volume)
  const arrAK = arrow(bridgeB, -154, -92, -94, -92, { color: '#56D69B', width: 4.5, bend: -22 });
  T(bridgeB, -124, -138, '√ sqrt', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const arrKV = arrow(bridgeB, 94, -92, 154, -92, { color: '#FFE45C', width: 4.5, bend: -22 });
  T(bridgeB, 124, -138, '( )³ cube', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bottom arrows (Volume -> Linear -> Area)
  const arrVK = arrow(bridgeB, 154, -24, 94, -24, { color: '#56D69B', width: 4.5, bend: -22 });
  T(bridgeB, 124, 28, '∛ cbrt', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const arrKA = arrow(bridgeB, -94, -24, -154, -24, { color: '#38BDF8', width: 4.5, bend: -22 });
  T(bridgeB, -124, 28, '( )² sq', { size: 20, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Worked example strip at bottom of bridgeB (hidden on `bridge`, animated on `statue1` & `statue2`)
  const stBar = G(bridgeB);
  E('rect', { x: -342, y: 54, width: 684, height: 168, rx: 18, fill: 'rgba(15,23,42,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, stBar);
  T(stBar, 0, 86, 'STATUES A & B:  Areas 108 & 300 cm²  ·  V_A = 81 cm³', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const st1 = G(stBar);
  E('rect', { x: -322, y: 104, width: 204, height: 96, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2 }, st1);
  T(st1, -220, 134, '1. Simplify k²:', { size: 18, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(st1, -220, 164, '300 ÷ 108 = 25/9', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(st1, -220, 188, '(hidden squares!)', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });

  const st2 = G(stBar);
  E('rect', { x: -102, y: 104, width: 204, height: 96, rx: 12, fill: 'rgba(34,197,94,0.18)', stroke: '#56D69B', 'stroke-width': 2 }, st2);
  T(st2, 0, 134, '2. Bridge k & k³:', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(st2, 0, 164, 'k = √(25/9) = 5/3', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(st2, 0, 188, 'k³ = (5/3)³ = 125/27', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const st3 = G(stBar);
  E('rect', { x: 118, y: 104, width: 204, height: 96, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: '#FFE45C', 'stroke-width': 2.5 }, st3);
  T(st3, 220, 134, '3. Volume V_B:', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(st3, 220, 164, '81 × (125/27)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(st3, 220, 190, '= 375 cm³', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Generic note shown on `bridge` before statue example appears
  const bridgeNote = T(bridgeB, 0, 136, 'Never multiply or cube k² directly — step onto linear k first!', {
    size: 23, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB,
  });

  /* Real-world card (real) */
  const cReal = ym11Card(d.fg, '**1 : 10 Wind-Tunnel Aeroplane Model**\n• Wing area = **1/100** of full size  (**k²**)\n• Fuel tank volume = **1/1000** of full size  (**k³**)\n• Mass scales as **k³** ONLY for uniform material!', {
    w: 700, size: 27, stroke: YM11.teal, boldFill: '#56D69B', tab: 'REAL WORLD', tabCol: '#0F766E',
  });

  /* Frustum similarity shortcut (frustk) */
  const cFrustK = ep6Eq(d.fg, 'Small Cone : Frustum  =  r³ : (R³ − r³)', {
    w: 710, size: 32, color: '#FFE45C', stroke: YM11.violet,
    sub: 'Check r : R = 1 : 3  ⇒  Volume ratio = 1³ : (3³ − 1³) = 1 : 26  ⇒  18π × 26 = 468π cm³!',
    tab: 'FRUSTUM SHORTCUT', tabCol: '#6D28D9',
  });

  /* shots */
  d.shot(0, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('dims') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('bridge') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('real') - 0.05, { conf: 'bound', cast: { bound: { x: 250, y: 435, s: 1.06, mood: 'happy' } } })
    .shot(at('statue1') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('statue2') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('frustk') - 0.05, { conf: 'surd', cast: { surd: { x: 250, y: 430, s: 1.06, mood: 'smug' } } });

  d.pop(cubeB, at('cube') + 0.05, end('dims') + 0.2, 770, 390);
  d.pop(cReal, at('real') + 0.06, end('real') + 0.2, 780, 370);
  d.pop(cFrustK, at('frustk') + 0.06, end('frustk') + 0.25, 780, 370);
  op(bridgeB, 0);

  return t => {
    d.upd(t);

    // Showpiece 1: Scaling cube animations
    scaleArr.set(P(t, mid('cube', 0.45), 0.5, easeOut));
    op(kTag, P(t, mid('cube', 0.5), 0.3, linear));
    subCubes.forEach((sc, idx) => {
      const p = P(t, mid('cube', 0.6) + idx * 0.06, 0.32, pop);
      op(sc, clamp(p * 2));
    });
    op(chip1, P(t, mid('dims', 0.22), 0.26, pop));
    op(chip2, P(t, mid('dims', 0.42), 0.26, pop));
    op(chip3, P(t, mid('dims', 0.58), 0.26, pop));

    // Showpiece 2: Golden bridge appears during `bridge` and again during `statue1`..`statue2`
    const inBridge = t >= at('bridge') + 0.03 && t <= end('bridge') + 0.45;
    const inStatues = t >= at('statue1') + 0.03 && t <= end('statue2') + 0.45;
    if (inBridge) {
      ym11Out(bridgeB, t, at('bridge') + 0.05, end('bridge') + 0.2, 770, 390);
      arrAK.set(P(t, mid('bridge', 0.25), 0.4, easeOut));
      arrKV.set(P(t, mid('bridge', 0.45), 0.4, easeOut));
      arrVK.set(P(t, mid('bridge', 0.65), 0.4, easeOut));
      arrKA.set(P(t, mid('bridge', 0.8), 0.4, easeOut));
      op(bridgeNote, 1);
      op(stBar, 0);
    } else if (inStatues) {
      ym11Out(bridgeB, t, at('statue1') + 0.05, end('statue2') + 0.2, 770, 390);
      arrAK.set(1); arrKV.set(1); arrVK.set(0.35); arrKA.set(0.35);
      op(bridgeNote, 0);
      op(stBar, 1);
      op(st1, P(t, mid('statue1', 0.52), 0.35, pop));
      op(st2, P(t, at('statue2') + 0.12, 0.35, pop));
      op(st3, P(t, mid('statue2', 0.55), 0.38, pop));
    } else {
      op(bridgeB, 0);
    }
  };
});
