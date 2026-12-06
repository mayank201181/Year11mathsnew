/* Scene 0: Cold open (no card). Room M9 panic when Ananya divides x² = 5x by x and loses x = 0 ->
   Surd proves 0 = 0 works -> Gradient exposes fake circle point (-2, +5) ->
   Bound blasts impossible chain -3 > x > 5 -> Dr Tan frames episode -> Q.E.D. Panic Ep 3 title card. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('title', ym11Title(d.bg, 'Episode 3: The Vanishing Zero'), (t, g) => g.set(clamp((t - at('title')) / 1.1)));

  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* props */
  const loc = ep3Pill(d.fg, 'Room M9 · Edexcel 4MA1 Higher · Singapore', { size: 25, stroke: YM11.sky });
  const crime = ep3Eq(d.fg, 'x² = 5x   ⇒   x = 5', {
    w: 500, size: 46, color: '#FCA5A5', stroke: '#EF4444',
    sub: 'Divided both sides by x — where did x = 0 go?!', tab: 'CRIME SCENE', tabCol: '#DC2626',
  });
  const surdCard = ym11Card(d.fg, '**Test x = 0 in x² = 5x:**\n**0² = 5(0)   →   0 = 0 ✔**\nDividing by **x** secretly assumed **x ≠ 0**!', {
    w: 620, size: 29, stroke: YM11.violet, boldFill: '#FFE45C', tab: 'ROOT WIPED OUT', tabCol: '#6D28D9',
  });
  const stampZero = ym11Stamp(d.fg, 'x = 0 MISSING!', '#EF4444');
  const gradCard = ym11Card(d.fg, '**y = 2x − 1**  meets  **x² + y² = 29**\nPlugging **x = −2** into circle gave fake **(−2, +5)**!\nLine says **y = 2(−2) − 1 = −5**, NOT +5!', {
    w: 640, size: 27, stroke: YM11.sky, boldFill: '#38BDF8', tab: 'FAKE POINT', tabCol: '#0284C7',
  });
  const boundCard = ym11Card(d.fg, '**(x + 3)(x − 5) > 0**\n✗  Ananya wrote: **−3 > x > 5**  (IMPOSSIBLE!)\nNo number is **< −3** AND **> 5** at once!', {
    w: 650, size: 28, stroke: YM11.rose, boldFill: '#FFE45C', tab: 'SIGN VIOLATION', tabCol: '#BE123C',
  });
  const stampBad = ym11Stamp(d.fg, 'IMPOSSIBLE CHAIN', '#F43F5E');
  const roadmap = ym11Card(d.fg, '**BALANCE · INTERSECT · SKETCH**\nQuadratics · Alg. Fractions · Simultaneous · Inequalities', {
    w: 660, size: 28, stroke: '#56D69B', boldFill: '#56D69B',
  });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 640, 310] })
    .shot(at('ananya1') - 0.05, { set: 'room', cast: { ananya: { x: 225, y: 475, s: 0.96, mood: 'shock' }, surd: { x: 995, y: 465, s: 0.9, mood: 'annoyed' } } })
    .shot(at('surd1') - 0.05, { conf: 'surd', cast: { surd: { x: 255, y: 430, s: 1.08, mood: 'shock' } } })
    .shot(at('grad1') - 0.05, { conf: 'grad', cast: { grad: { x: 255, y: 430, s: 1.06, mood: 'deadpan' } } })
    .shot(at('bound1') - 0.05, { set: 'room', cast: { bound: { x: 225, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('tan1') - 0.05, { set: 'room', cast: { dr_tan: { x: 220, y: 480, s: 0.98, mood: 'happy' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      ananya: { x: 200, y: 625, s: 0.45, mood: 'happy' },
      dr_tan: { x: 400, y: 625, s: 0.45, mood: 'happy' },
      surd: { x: 600, y: 625, s: 0.43, mood: 'smug' },
      grad: { x: 800, y: 625, s: 0.43, mood: 'deadpan' },
      bound: { x: 1000, y: 625, s: 0.43, mood: 'happy' },
    } });

  d.lower('ananya', at('ananya1') + 0.1, 2.8);
  d.lower('surd', at('surd1') + 0.1, 2.8);
  d.lower('grad', at('grad1') + 0.1, 2.8);
  d.lower('bound', at('bound1') + 0.1, 2.8);
  d.lower('dr_tan', at('tan1') + 0.1, 2.8);
  d.shake(at('surd1') + 0.06, 10);
  d.shake(at('bound1') + 0.06, 8);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 650, 520);
  d.pop(crime, at('ananya1') + 0.08, end('ananya1') + 0.2, 605, 290);
  d.pop(surdCard, at('surd1') + 0.08, end('surd1') + 0.2, 790, 305);
  d.pop(gradCard, at('grad1') + 0.08, end('grad1') + 0.2, 790, 355);
  d.pop(boundCard, at('bound1') + 0.08, end('bound1') + 0.2, 770, 305);
  d.pop(roadmap, at('tan1') + 0.08, end('tan1') + 0.2, 765, 335);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));

    const showZ = t >= mid('surd1', 0.42) && t < end('surd1') + 0.2;
    if (showZ) {
      tr(stampZero, 790, 515);
      stampZero.set(P(t, mid('surd1', 0.42), 0.35, linear));
    } else op(stampZero, 0);

    const showB = t >= mid('bound1', 0.45) && t < end('bound1') + 0.2;
    if (showB) {
      tr(stampBad, 770, 510, 0.88);
      stampBad.set(P(t, mid('bound1', 0.45), 0.35, linear));
    } else op(stampBad, 0);
  };
});
