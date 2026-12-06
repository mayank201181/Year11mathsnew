/* Scene 0: Cold open (no card). Room M9 panic when Ananya rounds sqrt(2) to 1.41 mid-working ->
   Surd rages -> Gradient delivers dry verdict -> Bound slaps error intervals on 100 m / 10.0 s ->
   Dr Tan frames precision vs exactness -> Q.E.D. Panic title card with full 5-cast lineup. */
scene('cold', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('title', ym11Title(d.bg, 'Episode 1: The 1.414 Incident'), (t, g) => g.set(clamp((t - at('title')) / 1.1)));

  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* props */
  const loc = ep1Pill(d.fg, 'Room M9 · Edexcel 4MA1 Higher · Singapore', { size: 25, stroke: YM11.sky });
  const badRound = ep1Eq(d.fg, '√2  ≈  1.41', {
    w: 440, size: 52, color: '#FCA5A5', stroke: '#EF4444',
    sub: 'Rounded halfway through working!', tab: 'CRIME SCENE', tabCol: '#DC2626',
  });
  const surdCard = ym11Card(d.fg, '**√2 = 1.41421356237…**\nInfinite non-repeating digits — **NEVER** chop mid-working!', {
    w: 620, size: 30, stroke: YM11.violet, boldFill: '#FFE45C', tab: 'EXACT ONLY', tabCol: '#6D28D9',
  });
  const stampExact = ym11Stamp(d.fg, 'EXACT ONLY', '#A78BFA');
  const gradCard = ym11Card(d.fg, '**Pure maths:** decimals lose accuracy the instant you round mid-working.', {
    w: 620, size: 30, stroke: YM11.sky, boldFill: '#38BDF8',
  });
  const boundCard = ym11Card(d.fg, '**Sprinter measurements:**\nd = **100 m** (nearest m) → **99.5 ≤ d < 100.5**\nt = **10.0 s** (1 d.p.) → **9.95 ≤ t < 10.05**', {
    w: 630, size: 28, stroke: YM11.rose, boldFill: '#FFE45C', tab: 'ERROR INTERVALS', tabCol: '#BE123C',
  });
  const roadmap = ym11Card(d.fg, '**PRECISION vs EXACTNESS**\nBounds · Standard Form & Recurring Proofs · Indices · Surds', {
    w: 650, size: 29, stroke: '#56D69B', boldFill: '#56D69B',
  });

  /* shots */
  d.shot(0, { set: 'room', cam: [1, 1.05, 640, 310] })
    .shot(at('ananya1') - 0.05, { set: 'room', cast: { ananya: { x: 225, y: 475, s: 0.96, mood: 'shock' }, surd: { x: 995, y: 465, s: 0.9, mood: 'annoyed' } } })
    .shot(at('surd1') - 0.05, { conf: 'surd', cast: { surd: { x: 260, y: 425, s: 1.1, mood: 'shock' } } })
    .shot(at('grad1') - 0.05, { conf: 'grad', cast: { grad: { x: 260, y: 425, s: 1.08, mood: 'deadpan' } } })
    .shot(at('bound1') - 0.05, { set: 'room', cast: { bound: { x: 225, y: 465, s: 0.96, mood: 'annoyed' } } })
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
  d.lower('grad', at('grad1') + 0.1, 2.6);
  d.lower('bound', at('bound1') + 0.1, 2.8);
  d.lower('dr_tan', at('tan1') + 0.1, 2.8);
  d.shake(at('surd1') + 0.06, 10);
  d.shake(at('bound1') + 0.06, 7);

  d.pop(loc, at('open') + 0.1, end('open') + 0.25, 650, 520);
  d.pop(badRound, at('ananya1') + 0.1, end('ananya1') + 0.2, 605, 290);
  d.pop(surdCard, at('surd1') + 0.08, end('surd1') + 0.2, 790, 320);
  d.pop(gradCard, at('grad1') + 0.08, end('grad1') + 0.2, 790, 355);
  d.pop(boundCard, at('bound1') + 0.08, end('bound1') + 0.2, 765, 345);
  d.pop(roadmap, at('tan1') + 0.08, end('tan1') + 0.2, 765, 330);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    const showSt = t >= mid('surd1', 0.45) && t < end('surd1') + 0.2;
    if (showSt) {
      tr(stampExact, 790, 505);
      stampExact.set(P(t, mid('surd1', 0.45), 0.35, linear));
    } else op(stampExact, 0);
  };
});
