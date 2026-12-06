/* Scene 7: Quick-fire quiz (5 IGCSE Higher questions with 4s timer) + callback stinger
   (Ananya gifts Gradient a clean column-vector (-3, 0) translation to (-1, 5) + y = x inverse mirror;
    Bound confirms x = 2 excluded and stamps Q.E.D.!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -350, y: -190, width: 700, height: 380, rx: 24, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -138, "ANANYA'S PEACE OFFERING", { size: 26, weight: 800, anchor: 'middle', fill: YM11.gold, ls: 2 });

  // Left card: Clean vector (-3, 0) translation prop
  const trProp = G(panel); tr(trProp, -162, -10);
  E('rect', { x: -145, y: -56, width: 290, height: 112, rx: 14, fill: 'rgba(30,41,59,0.95)', stroke: '#38BDF8', 'stroke-width': 3.5 }, trProp);
  T(trProp, 0, -22, 'VECTOR (−3, 0)', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(trProp, 0, 12, '(2, 5) → (−1, 5)', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(trProp, 0, 40, 'y = f(x + 3)  ✓', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right card: Inverse mirror prop
  const invProp = G(panel); tr(invProp, 162, -10);
  E('rect', { x: -145, y: -56, width: 290, height: 112, rx: 14, fill: 'rgba(30,41,59,0.95)', stroke: '#F06A8A', 'stroke-width': 3.5 }, invProp);
  T(invProp, 0, -22, 'MIRROR IN y = x', { size: 20, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(invProp, 0, 12, 'f⁻¹(x)  ≠  1/f(x)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(invProp, 0, 40, 'Domain: x ≠ 2  ✓', { size: 19, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  const qedStamp = ym11Stamp(panel, 'Q.E.D. — EXACT!', '#56D69B');
  tr(qedStamp, 0, 114, 0.82);

  const base = ym11QuizScene(S, {
    accent: YM11.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ym11Pop(panel, t, at('sting1'), 760, 395);
      op(trProp, P(t, mid('sting1', 0.14), 0.35, pop));
      op(invProp, P(t, mid('sting1', 0.56), 0.35, pop));
      const showQed = t >= mid('sting2', 0.38);
      if (showQed) qedStamp.set(P(t, mid('sting2', 0.38), 0.35, linear));
      else op(qedStamp, 0);
    },
  });
  return base;
});
