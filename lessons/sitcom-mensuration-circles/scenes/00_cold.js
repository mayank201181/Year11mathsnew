/* Scene 0: Cold open (no card). Room M9 mock-feedback trial over "bowtie rule" ->
   Surd rages over pi ≈ 3.14 & missing flat hemisphere base -> Gradient calls out missing +2r & k-bridge ->
   Bound flags 3 s.f. drift & slant height l vs vertical h -> Dr Tan frames Ep 6 -> Q.E.D. Panic title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('title', ym11Title(d.bg, 'Episode 6: The Bowtie Verdict'), (t, g) => g.set(clamp((t - at('title')) / 1.1)));

  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  const loc = ep6Pill(d.fg, 'Room M9 · Edexcel 4MA1 Higher · Singapore', { size: 25, stroke: YM11.sky });

  const bowtieCrime = ep6Eq(d.fg, '∠ACB = 58°  —  "bowtie rule"', {
    w: 580, size: 35, color: '#FCA5A5', stroke: '#EF4444',
    sub: 'Correct angle, illegal exam wording!', tab: 'EXHIBIT A', tabCol: '#DC2626',
  });
  const stampZero = ym11Stamp(d.fg, '0 / 2 MARKS', '#EF4444');

  const surdCard = ym11Card(d.fg, '**Hemisphere SA = 2 × 3.14 × r²  ❌**\nRounded **π** early AND forgot the **flat circular base (+πr²)**!', {
    w: 640, size: 28, stroke: YM11.violet, boldFill: '#FFE45C', tab: 'EXACT π ONLY', tabCol: '#6D28D9',
  });
  const stampPi = ym11Stamp(d.fg, 'ADD +πr²!', '#A78BFA');

  const gradCard = ym11Card(d.fg, '**Two more geometry casualties:**\n• Dropped **+ 2r** straight edges on sector perimeter\n• Jumped from **Area (k²)** to **Volume (k³)** skipping **k**!', {
    w: 640, size: 27, stroke: YM11.sky, boldFill: '#38BDF8',
  });

  const boundCard = ym11Card(d.fg, '**3 s.f. drift:** using **3.14** early breaks mark-scheme bounds!\n**Cone crime:** vertical **h** plugged into **πrl** instead of slant **l**!', {
    w: 640, size: 27, stroke: YM11.rose, boldFill: '#FFE45C', tab: 'ACCURACY ALERT', tabCol: '#BE123C',
  });

  const roadmap = ym11Card(d.fg, '**3D MENSURATION, SIMILARITY & CIRCLES**\nSectors & Segments · Cones & Frustums · k, k², k³ · Circle Proofs', {
    w: 670, size: 28, stroke: '#56D69B', boldFill: '#56D69B',
  });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 640, 310] })
    .shot(at('ananya1') - 0.05, { set: 'room', cast: { ananya: { x: 215, y: 480, s: 0.96, mood: 'shock' }, dr_tan: { x: 1010, y: 480, s: 0.92, mood: 'deadpan' } } })
    .shot(at('surd1') - 0.05, { conf: 'surd', cast: { surd: { x: 255, y: 425, s: 1.08, mood: 'shock' } } })
    .shot(at('grad1') - 0.05, { conf: 'grad', cast: { grad: { x: 255, y: 425, s: 1.08, mood: 'deadpan' } } })
    .shot(at('bound1') - 0.05, { conf: 'bound', cast: { bound: { x: 255, y: 430, s: 1.06, mood: 'annoyed' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { dr_tan: { x: 215, y: 480, s: 0.98, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      ananya: { x: 200, y: 625, s: 0.45, mood: 'happy' },
      dr_tan: { x: 400, y: 625, s: 0.45, mood: 'happy' },
      surd: { x: 600, y: 625, s: 0.43, mood: 'smug' },
      grad: { x: 800, y: 625, s: 0.43, mood: 'deadpan' },
      bound: { x: 1000, y: 625, s: 0.43, mood: 'happy' },
    } });

  d.lower('ananya', at('ananya1') + 0.1, 2.8);
  d.lower('surd', at('surd1') + 0.1, 2.8);
  d.lower('grad', at('grad1') + 0.1, 2.6);
  d.lower('bound', at('bound1') + 0.1, 2.8);
  d.lower('dr_tan', at('tan1') + 0.1, 2.8);
  d.shake(at('ananya1') + 0.5, 7);
  d.shake(at('surd1') + 0.08, 10);
  d.shake(at('bound1') + 0.08, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 650, 520);
  d.pop(bowtieCrime, at('ananya1') + 0.08, end('ananya1') + 0.2, 605, 290);
  d.pop(surdCard, at('surd1') + 0.08, end('surd1') + 0.2, 780, 315);
  d.pop(gradCard, at('grad1') + 0.08, end('grad1') + 0.2, 780, 355);
  d.pop(boundCard, at('bound1') + 0.08, end('bound1') + 0.2, 780, 350);
  d.pop(roadmap, at('tan1') + 0.08, end('tan1') + 0.2, 765, 340);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));

    const showZ = t >= mid('ananya1', 0.45) && t < end('ananya1') + 0.2;
    if (showZ) {
      tr(stampZero, 605, 450, 0.85);
      stampZero.set(P(t, mid('ananya1', 0.45), 0.35, linear));
    } else op(stampZero, 0);

    const showP = t >= mid('surd1', 0.5) && t < end('surd1') + 0.2;
    if (showP) {
      tr(stampPi, 780, 490, 0.88);
      stampPi.set(P(t, mid('surd1', 0.5), 0.35, linear));
    } else op(stampPi, 0);
  };
});
