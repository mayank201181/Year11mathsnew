/* Scene 7: Quick-fire quiz (5 IGCSE Higher questions with 4s timer) + callback stinger
   (Ananya's peace offering: x = 0 rescued in gold, (2.8, 4.6) & (-2, -5) paired from the line,
   and parabola sketch x < -3 or x > 5; Bound stamps Q.E.D. — BALANCED!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -355, y: -195, width: 710, height: 390, rx: 24, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, "ANANYA'S MOCK SCRIPT PEACE OFFERING", { size: 24, weight: 800, anchor: 'middle', fill: YM11.gold, ls: 1.5 });

  // Prop 1: Rescued x = 0 badge
  const bZero = G(panel); tr(bZero, -215, -20);
  E('rect', { x: -102, y: -56, width: 204, height: 112, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: YM11.gold, 'stroke-width': 3.5 }, bZero);
  T(bZero, 0, -18, 'x(x − 5) = 0', { size: 21, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(bZero, 0, 24, 'x = 0, 5 ✔', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Prop 2: Paired linear intersections
  const bPair = G(panel); tr(bPair, 0, -20);
  E('rect', { x: -102, y: -56, width: 204, height: 112, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: YM11.sky, 'stroke-width': 3.5 }, bPair);
  T(bPair, 0, -22, 'PAIRED FROM LINE', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(bPair, 0, 8, '(2.8, 4.6)', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bPair, 0, 38, '(−2, −5)', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Prop 3: Parabola tails sketch
  const bPar = G(panel); tr(bPar, 215, -20);
  E('rect', { x: -102, y: -56, width: 204, height: 112, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: YM11.rose, 'stroke-width': 3.5 }, bPar);
  E('line', { x1: -80, y1: -8, x2: 80, y2: -8, stroke: '#94A3B8', 'stroke-width': 2 }, bPar);
  E('path', { d: 'M-56,-40 Q0,38 56,-40', fill: 'none', stroke: '#F06A8A', 'stroke-width': 3.5 }, bPar);
  T(bPar, 0, 40, 'x < −3 or x > 5', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const qedStamp = ym11Stamp(panel, 'Q.E.D. — BALANCED!', '#56D69B');
  tr(qedStamp, 0, 112, 0.78);

  const base = ym11QuizScene(S, {
    accent: YM11.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ym11Pop(panel, t, at('sting1'), 760, 395);
      op(bZero, P(t, mid('sting1', 0.12), 0.35, pop));
      op(bPair, P(t, mid('sting1', 0.40), 0.35, pop));
      op(bPar, P(t, mid('sting1', 0.68), 0.35, pop));
      const showQed = t >= mid('sting2', 0.42);
      if (showQed) qedStamp.set(P(t, mid('sting2', 0.42), 0.35, linear));
      else op(qedStamp, 0);
    },
  });
  return base;
});
