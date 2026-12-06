/* Scene 7: Quick-fire quiz (5 IGCSE Higher questions with 4s timer) + callback stinger
   (Court adjourned: Ananya's redrafted mock proof + exact 468π cm³ frustum coffee cup + 3πr² badge -> Q.E.D.!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -350, y: -192, width: 700, height: 384, rx: 24, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, 'CASE CLOSED — ROOM M9 VERDICT', { size: 25, weight: 800, anchor: 'middle', fill: YM11.gold, ls: 1.5 });

  // Left prop: Frustum coffee cup
  const cup = G(panel); tr(cup, -175, -18);
  E('polygon', { points: '-48,-44 48,-44 34,46 -34,46', fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 3.5 }, cup);
  E('ellipse', { cx: 0, cy: -44, rx: 48, ry: 10, fill: '#0F2937', stroke: '#FFE45C', 'stroke-width': 3 }, cup);
  T(cup, 0, 6, '468π cm³', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cup, 0, 74, 'Frustum Cup', { size: 19, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Right prop: Redrafted mock proof card
  const paper = G(panel); tr(paper, 118, -18);
  E('rect', { x: -195, y: -58, width: 390, height: 118, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: '#56D69B', 'stroke-width': 3.5 }, paper);
  T(paper, 0, -24, 'REDRAFTED MOCK', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(paper, 0, 8, '"Angles in the same segment', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(paper, 0, 36, 'are equal" · Hemisphere = 3πr²', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const qedStamp = ym11Stamp(panel, 'Q.E.D. — FULL MARKS!', '#56D69B');
  tr(qedStamp, 0, 116, 0.78);

  const base = ym11QuizScene(S, {
    accent: YM11.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ym11Pop(panel, t, at('sting1'), 760, 395);
      op(cup, P(t, mid('sting1', 0.25), 0.35, pop));
      op(paper, P(t, mid('sting1', 0.55), 0.35, pop));
      const showQed = t >= mid('sting2', 0.38);
      if (showQed) qedStamp.set(P(t, mid('sting2', 0.38), 0.35, linear));
      else op(qedStamp, 0);
    },
  });
  return base;
});
