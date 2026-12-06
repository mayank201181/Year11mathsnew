/* Scene 7: Quick-fire quiz (5 IGCSE Higher questions with 4s timer) + callback stinger
   (Ananya gifts Surd an exact 1 : sqrt(2) A4 sheet + exact answer 13 + 7 sqrt(3); Bound stamps Q.E.D.!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -132, "ANANYA'S PEACE OFFERING", { size: 26, weight: 800, anchor: 'middle', fill: YM11.gold, ls: 2 });

  // A4 exact sheet prop
  const a4 = G(panel); tr(a4, -155, -8);
  E('rect', { x: -72, y: -52, width: 144, height: 104, rx: 6, fill: '#F8FAFC', stroke: YM11.violet, 'stroke-width': 4 }, a4);
  T(a4, 0, -6, 'A4 SHEET', { size: 22, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(a4, 0, 26, '1 : √2', { size: 26, weight: 800, anchor: 'middle', fill: '#6D28D9' });

  // Exact answer card prop
  const ans = G(panel); tr(ans, 125, -8);
  E('rect', { x: -135, y: -52, width: 270, height: 104, rx: 12, fill: 'rgba(30,41,59,0.94)', stroke: '#56D69B', 'stroke-width': 3.5 }, ans);
  T(ans, 0, -10, 'MOCK ANSWER', { size: 19, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(ans, 0, 28, '13 + 7√3', { size: 38, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const qedStamp = ym11Stamp(panel, 'Q.E.D. — EXACT!', '#56D69B');
  tr(qedStamp, 0, 108, 0.82);

  const base = ym11QuizScene(S, {
    accent: YM11.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ym11Pop(panel, t, at('sting1'), 760, 395);
      op(a4, P(t, mid('sting1', 0.15), 0.35, pop));
      op(ans, P(t, mid('sting1', 0.55), 0.35, pop));
      const showQed = t >= mid('sting2', 0.35);
      if (showQed) qedStamp.set(P(t, mid('sting2', 0.35), 0.35, linear));
      else op(qedStamp, 0);
    },
  });
  return base;
});
