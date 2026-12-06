/* Scene 0: Cold open (no card). Room M9 crisis when Ananya drops the shared point in a vector proof,
   keeps denominator 10 without replacement, and plots unequal histogram bars at raw height 20 ->
   Surd's railway tracks, Bound's phantom counter bag, Gradient's bloated bar -> Dr Tan's 5-skill roadmap ->
   Q.E.D. Panic Episode 8 title card with 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('title', ym11Title(d.bg, 'Episode 8: The Missing Shared Point'), (t, g) => g.set(clamp((t - at('title')) / 1.1)));

  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const loc = ep8Pill(d.fg, 'Room M9 · Edexcel 4MA1 Higher · Singapore', { size: 25, stroke: YM11.sky });

  const crime = ym11Card(d.fg, '**1.**  OQ = 3 OP  →  **collinear** (no shared point!)  ✗\n**2.**  Without replacement: **(4/10) × (4/10)**  ✗\n**3.**  5-yr & 20-yr bars both drawn **height 20**  ✗', {
    w: 615, size: 25, stroke: '#EF4444', boldFill: '#FCA5A5', tab: 'MOCK CRIME SCENE', tabCol: '#DC2626',
  });

  /* Surd confessional prop: Parallel railway tracks never meeting */
  const tracks = ep8Panel(d.fg, 640, 290, 'PARALLEL  ≠  ONE STRAIGHT LINE', { stroke: YM11.violet });
  for (let i = -240; i <= 240; i += 48) {
    E('line', { x1: i, y1: -56, x2: i + 10, y2: 52, stroke: '#475569', 'stroke-width': 6, 'stroke-linecap': 'round' }, tracks);
  }
  const rail1 = E('line', { x1: -265, y1: -36, x2: 265, y2: -36, stroke: '#38BDF8', 'stroke-width': 7, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, tracks);
  const rail2 = E('line', { x1: -265, y1: 30, x2: 265, y2: 30, stroke: '#A78BFA', 'stroke-width': 7, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1' }, tracks);
  T(tracks, 0, -64, 'Vector 1  (parallel)', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(tracks, 0, 76, 'Vector 2  (separate track — NO shared point!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  const stampPt = ym11Stamp(d.fg, 'NAME SHARED POINT!', '#EF4444');

  /* Bound confessional prop: Counter bag with phantom 10th counter */
  const bagP = ep8Panel(d.fg, 640, 290, 'WITHOUT REPLACEMENT: 4 RED, 6 BLUE', { stroke: YM11.rose });
  E('rect', { x: -270, y: -74, width: 220, height: 158, rx: 22, fill: 'rgba(30,41,59,0.9)', stroke: '#94A3B8', 'stroke-width': 3 }, bagP);
  T(bagP, -160, 114, '9 left in bag', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const bagDots = [
    [-225, -30, '#EF4444'], [-180, -30, '#EF4444'], [-135, -30, '#EF4444'],
    [-225, 16, '#38BDF8'], [-180, 16, '#38BDF8'], [-135, 16, '#38BDF8'],
    [-225, 56, '#38BDF8'], [-180, 56, '#38BDF8'], [-135, 56, '#38BDF8'],
  ];
  bagDots.forEach(([bx, by, col]) => E('circle', { cx: bx, cy: by, r: 14, fill: col, stroke: '#FFFFFF', 'stroke-width': 2 }, bagP));
  const takenRed = G(bagP);
  E('circle', { cx: 0, cy: 0, r: 16, fill: '#EF4444', stroke: '#FFE45C', 'stroke-width': 3 }, takenRed);
  T(takenRed, 0, -24, '1st picked!', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const ghostRed = G(bagP);
  E('circle', { cx: 0, cy: 0, r: 17, fill: 'rgba(239,68,68,0.35)', stroke: '#FCA5A5', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, ghostRed);
  T(ghostRed, 0, 38, 'Phantom 10th?!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(bagP, 165, -20, '2nd pick:', { size: 22, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(bagP, 165, 22, '3/9  ✓   (NOT 4/10 ✗)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const stampBag = ym11Stamp(d.fg, 'PHANTOM COUNTER!', '#EF4444');

  /* Gradient prop: Distorted raw-height histogram bars */
  const histBug = ep8Panel(d.fg, 650, 310, 'RAW HEIGHT 20 ON UNEQUAL WIDTHS', { stroke: YM11.sky });
  E('line', { x1: -260, y1: 80, x2: 260, y2: 80, stroke: '#CBD5E1', 'stroke-width': 3 }, histBug);
  E('rect', { x: -210, y: -40, width: 70, height: 120, fill: 'rgba(56,189,248,0.45)', stroke: '#38BDF8', 'stroke-width': 3 }, histBug);
  T(histBug, -175, 25, '20', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(histBug, -175, 108, '15–20 (w=5)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  const bigBar = E('rect', { x: -140, y: -40, width: 280, height: 120, fill: 'rgba(244,63,94,0.45)', stroke: '#FB7185', 'stroke-width': 3 }, histBug);
  T(histBug, 0, 14, '20 people — looks 4× BIGGER!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(histBug, 0, 44, '(Wrong! Area ≠ Frequency)', { size: 18, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(histBug, 0, 108, '20–40 (width = 20)', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const roadmap = ym11Card(d.fg, '**VECTORS, SETS, PROBABILITY & HISTOGRAMS**\nVectors & Collinearity · Sets & Venns · Conditional Prob · CF & IQR · Histograms', {
    w: 700, size: 26, stroke: '#56D69B', boldFill: '#56D69B',
  });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 640, 310] })
    .shot(at('ananya1') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 485, s: 0.92, mood: 'happy' }, surd: { x: 1020, y: 465, s: 0.84, mood: 'shock' } } })
    .shot(at('surd1') - 0.05, { conf: 'surd', cast: { surd: { x: 240, y: 425, s: 1.06, mood: 'annoyed' } } })
    .shot(at('bound1') - 0.05, { conf: 'bound', cast: { bound: { x: 240, y: 425, s: 1.06, mood: 'shock' } } })
    .shot(at('grad1') - 0.05, { set: 'room', cast: { grad: { x: 205, y: 470, s: 0.94, mood: 'annoyed' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { dr_tan: { x: 205, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      ananya: { x: 200, y: 625, s: 0.45, mood: 'happy' },
      dr_tan: { x: 400, y: 625, s: 0.45, mood: 'happy' },
      surd: { x: 600, y: 625, s: 0.43, mood: 'smug' },
      grad: { x: 800, y: 625, s: 0.45, mood: 'happy' },
      bound: { x: 1000, y: 625, s: 0.43, mood: 'happy' },
    } });

  d.lower('ananya', at('ananya1') + 0.1, 2.8);
  d.lower('surd', at('surd1') + 0.1, 2.8);
  d.lower('bound', at('bound1') + 0.1, 2.8);
  d.lower('grad', at('grad1') + 0.1, 2.6);
  d.lower('dr_tan', at('tan1') + 0.1, 2.8);
  d.shake(at('surd1') + 0.06, 9);
  d.shake(at('bound1') + 0.06, 10);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 650, 520);
  d.pop(crime, at('ananya1') + 0.06, end('ananya1') + 0.2, 600, 315);
  d.pop(tracks, at('surd1') + 0.06, end('surd1') + 0.2, 780, 320);
  d.pop(bagP, at('bound1') + 0.06, end('bound1') + 0.2, 780, 320);
  d.pop(histBug, at('grad1') + 0.06, end('grad1') + 0.2, 770, 355);
  d.pop(roadmap, at('tan1') + 0.06, end('tan1') + 0.2, 765, 345);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));

    const pRail = P(t, at('surd1') + 0.12, 1.1, easeOut);
    attr(rail1, 'stroke-dashoffset', (1 - pRail).toFixed(4));
    attr(rail2, 'stroke-dashoffset', (1 - pRail).toFixed(4));
    if (t >= mid('surd1', 0.5) && t < end('surd1') + 0.2) {
      tr(stampPt, 780, 525, 0.84);
      stampPt.set(P(t, mid('surd1', 0.5), 0.32, linear));
    } else op(stampPt, 0);

    const pBag = P(t, at('bound1') + 0.12, 1.0, easeOut);
    tr(takenRed, lerp(-135, 16, pBag), lerp(-30, -34, pBag));
    tr(ghostRed, 16 + Math.sin(t * 7) * 8, 36 + Math.cos(t * 5) * 6);
    op(ghostRed, P(t, mid('bound1', 0.32), 0.35, linear));
    if (t >= mid('bound1', 0.55) && t < end('bound1') + 0.2) {
      tr(stampBag, 780, 525, 0.84);
      stampBag.set(P(t, mid('bound1', 0.55), 0.32, linear));
    } else op(stampBag, 0);

    const pulse = 0.36 + 0.16 * wave(t, 1.1);
    attr(bigBar, 'fill', `rgba(244,63,94,${pulse.toFixed(2)})`);
  };
});
