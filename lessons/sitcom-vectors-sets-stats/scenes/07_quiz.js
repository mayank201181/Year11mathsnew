/* Scene 7: Quick-fire quiz (5 IGCSE Higher questions with 4s timer) + callback stinger
   (Ananya gifts Room M9 a vector proof with shared point O circled in gold, a shrinking-denominator
   counter bag, and a Frequency-Density scaled histogram bar; Bound declares Room M9 officially
   more consistent — Q.E.D.!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -350, y: -195, width: 700, height: 390, rx: 24, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, "ANANYA'S PEACE OFFERING TO ROOM M9", { size: 24, weight: 800, anchor: 'middle', fill: YM11.gold, ls: 1.2 });

  // Prop 1: Shared-point vector card
  const p1 = G(panel); tr(p1, -215, -22);
  E('rect', { x: -102, y: -56, width: 204, height: 112, rx: 12, fill: 'rgba(30,41,59,0.95)', stroke: YM11.sky, 'stroke-width': 3 }, p1);
  T(p1, 0, -18, 'OQ = 3 OP', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(p1, 0, 22, 'Shared pt O ✓', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Prop 2: Shrinking denominator bag
  const p2 = G(panel); tr(p2, 0, -22);
  E('rect', { x: -98, y: -56, width: 196, height: 112, rx: 12, fill: 'rgba(30,41,59,0.95)', stroke: YM11.rose, 'stroke-width': 3 }, p2);
  T(p2, 0, -18, 'NO REPLACE', { size: 18, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(p2, 0, 22, '10 → 9 ✓', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Prop 3: Frequency density bar
  const p3 = G(panel); tr(p3, 215, -22);
  E('rect', { x: -102, y: -56, width: 204, height: 112, rx: 12, fill: 'rgba(30,41,59,0.95)', stroke: '#56D69B', 'stroke-width': 3 }, p3);
  T(p3, 0, -18, 'AREA = FREQ', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(p3, 0, 22, 'FD = f ÷ w ✓', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const qedStamp = ym11Stamp(panel, 'Q.E.D. — MORE CONSISTENT!', '#56D69B');
  tr(qedStamp, 0, 112, 0.72);

  const base = ym11QuizScene(S, {
    accent: YM11.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ym11Pop(panel, t, at('sting1'), 760, 395);
      op(p1, P(t, mid('sting1', 0.10), 0.3, pop));
      op(p2, P(t, mid('sting1', 0.42), 0.3, pop));
      op(p3, P(t, mid('sting1', 0.72), 0.3, pop));
      const showQed = t >= mid('sting2', 0.42);
      if (showQed) qedStamp.set(P(t, mid('sting2', 0.42), 0.35, linear));
      else op(qedStamp, 0);
    },
  });
  return base;
});
