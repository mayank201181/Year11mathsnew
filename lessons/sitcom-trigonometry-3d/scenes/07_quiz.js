/* Scene 7: Quick-fire quiz (5 IGCSE Higher trig questions with 4s timer) + callback stinger
   (Ananya's corrected mock: DEG checked sin 30 = 0.5, obtuse 124.5 deg, exact sqrt(3)/2;
   Surd's 90 deg angle of elevation punchline + Q.E.D. stamp). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -355, y: -190, width: 710, height: 380, rx: 24, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -138, 'CORRECTED TRIG MOCK · ROOM M9', { size: 25, weight: 800, anchor: 'middle', fill: YM11.gold, ls: 1.5 });

  // Three verified check-off badges
  const mkBadge = (bx, hd, val, col) => {
    const b = G(panel); tr(b, bx, -14);
    E('rect', { x: -98, y: -56, width: 196, height: 112, rx: 14, fill: 'rgba(30,41,59,0.95)', stroke: col, 'stroke-width': 3.5 }, b);
    T(b, 0, -18, hd, { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
    T(b, 0, 26, val, { size: 24, weight: 800, anchor: 'middle', fill: col });
    return b;
  };
  const bDeg = mkBadge(-218, 'DEG CHECK', 'sin 30° = 0.5', '#38BDF8');
  const bObt = mkBadge(0, 'OBTUSE ∠PRQ', '124.5°', '#F06A8A');
  const bSurd = mkBadge(218, 'EXACT SURD', '√3 / 2', '#56D69B');

  const qedStamp = ym11Stamp(panel, 'Q.E.D. · 90° ELEVATION!', '#56D69B');
  tr(qedStamp, 0, 114, 0.72);

  const base = ym11QuizScene(S, {
    accent: YM11.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ym11Pop(panel, t, at('sting1'), 760, 395);
      op(bDeg, P(t, mid('sting1', 0.14), 0.3, pop));
      op(bObt, P(t, mid('sting1', 0.44), 0.3, pop));
      op(bSurd, P(t, mid('sting1', 0.72), 0.3, pop));
      const showQed = t >= mid('sting2', 0.38);
      if (showQed) qedStamp.set(P(t, mid('sting2', 0.38), 0.35, linear));
      else op(qedStamp, 0);
    },
  });
  return base;
});
