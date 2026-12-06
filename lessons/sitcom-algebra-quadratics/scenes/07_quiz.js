/* Scene 7: Quick-fire quiz (5 IGCSE Higher questions with 4s timer) + callback stinger
   (Ananya's whiteboard redemption: cleanly factored (x+3)/(x-2), 8(n+1), and vertex (3,-7);
   Gradient slams a green Q.E.D. — FULL MARKS! stamp on it!). */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -195, width: 690, height: 390, rx: 24, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, panel);
  T(panel, 0, -142, "ANANYA'S WHITEBOARD REDEMPTION", { size: 25, weight: 800, anchor: 'middle', fill: YM11.gold, ls: 1.5 });

  // Cleanly factored fraction tile
  const fracTile = G(panel); tr(fracTile, -165, -24);
  E('rect', { x: -145, y: -62, width: 290, height: 124, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: YM11.sky, 'stroke-width': 3.5 }, fracTile);
  T(fracTile, 0, -28, 'FACTORED CLEANLY', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  ep2Frac(fracTile, 0, 14, 'x + 3', 'x − 2', { size: 26, fill: '#56D69B' });

  // Proof + Vertex tile
  const vTile = G(panel); tr(vTile, 155, -24);
  E('rect', { x: -155, y: -62, width: 310, height: 124, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: '#56D69B', 'stroke-width': 3.5 }, vTile);
  T(vTile, 0, -24, 'PROOF & VERTEX', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(vTile, 0, 10, '8(n + 1)  ·  multiple of 8', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(vTile, 0, 42, 'y = 2(x − 3)² − 7 → (3, −7)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const qedStamp = ym11Stamp(panel, 'Q.E.D. — FULL MARKS!', '#56D69B');
  tr(qedStamp, 0, 114, 0.78);

  const base = ym11QuizScene(S, {
    accent: YM11.sky,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ym11Pop(panel, t, at('sting1'), 760, 395);
      op(fracTile, P(t, mid('sting1', 0.14), 0.35, pop));
      op(vTile, P(t, mid('sting1', 0.56), 0.35, pop));
      const showQed = t >= mid('sting2', 0.45);
      if (showQed) qedStamp.set(P(t, mid('sting2', 0.45), 0.35, linear));
      else op(qedStamp, 0);
    },
  });
  return base;
});
