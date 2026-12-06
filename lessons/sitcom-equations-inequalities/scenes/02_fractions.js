/* Scene 2: Equations with algebraic fractions.
   Balance discovery -> multiply EVERY term (incl. RHS = 1) by LCM -> excluded values & factorise
   denominators first -> SHOWPIECE animated 3-stage denominator-clearing flowchart for
   6/(x - 2) - 2/(x + 3) = 1 -> extraneous root rejection & river current context. */
scene('fractions', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* 1. Balance discovery card with stacked fractions */
  const balCard = G(d.fg);
  E('rect', { x: -345, y: -155, width: 690, height: 310, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, balCard);
  const bTab = chip(balCard, '4–5 MARK QUESTION', { size: 22, fill: '#0284C7', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(bTab, -345 + 26 + bTab.w / 2, -155, 1, -2);
  ep3Frac(balCard, -150, -28, '6', 'x − 2', { size: 32, fill: '#38BDF8' });
  T(balCard, -62, -18, '−', { size: 36, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ep3Frac(balCard, 28, -28, '2', 'x + 3', { size: 32, fill: '#38BDF8' });
  T(balCard, 128, -18, '=', { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const rhsBox = E('rect', { x: 162, y: -62, width: 64, height: 68, rx: 12, fill: 'rgba(239,68,68,0.22)', stroke: '#EF4444', 'stroke-width': 3.5 }, balCard);
  T(balCard, 194, -14, '1', { size: 42, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(balCard, 0, 96, 'What breaks if you multiply ONLY the LHS by (x − 2)(x + 3)?', { size: 22, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  /* 2. Balance rule + RHS multiplication */
  const cRhs = ym11Card(d.fg, '**Equation = Balance!**\nMultiply **EVERY** term on **BOTH** sides by the **LCM** **(x − 2)(x + 3)**.\nThe constant **1** becomes **1 × (x − 2)(x + 3)**!', {
    w: 690, size: 27, stroke: YM11.rose, boldFill: '#FFE45C', tab: 'KEEP THE BALANCE', tabCol: '#BE123C',
  });

  /* 3. Excluded values + factorise quadratic denominators */
  const cProt = ym11Steps(d.fg, 'BEFORE YOU CLEAR DENOMINATORS', [
    ['1. EXCLUDE', 'Mark denominator zeros: **x ≠ 2** and **x ≠ −3**'],
    ['2. FACTOR', 'Spot **x² − 9 = (x − 3)(x + 3)** first!'],
    ['WHY?', 'Keeps your LCM **quadratic** instead of cubic!'],
  ], { w: 740, stroke: YM11.gold });

  /* 4. SHOWPIECE: Animated 3-Stage Denominator-Clearing Flowchart */
  const flow = G(d.fg);
  E('rect', { x: -380, y: -242, width: 760, height: 484, rx: 22, fill: 'rgba(13,21,40,0.97)', stroke: YM11.sky, 'stroke-width': 4 }, flow);
  T(flow, 0, -200, 'CLEARING DENOMINATORS IN ONE SWEEP', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Stage 1 box (top)
  const st1 = G(flow); tr(st1, 0, -120);
  E('rect', { x: -348, y: -52, width: 696, height: 104, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: '#38BDF8', 'stroke-width': 3 }, st1);
  ep3Frac(st1, -210, -4, '6', 'x − 2', { size: 24, fill: '#FFFFFF' });
  T(st1, -142, 4, '−', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  ep3Frac(st1, -74, -4, '2', 'x + 3', { size: 24, fill: '#FFFFFF' });
  T(st1, 4, 4, '=  1', { size: 28, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const exPill = ep3Pill(st1, 'Excluded: x ≠ 2, −3', { size: 19, fill: 'rgba(185,28,28,0.45)', stroke: '#FCA5A5', color: '#FECACA' });
  tr(exPill, 200, 0);

  // Arrow 1 -> 2
  const arr1 = arrow(flow, -120, -64, -120, -14, { color: YM11.gold, width: 4.5 });
  const arr1Lbl = T(flow, -98, -34, '× (x − 2)(x + 3) on EVERY term', { size: 20, weight: 800, fill: '#FFE45C', font: FB });

  // Stage 2 box (middle)
  const st2 = G(flow); tr(st2, 0, 38);
  E('rect', { x: -348, y: -48, width: 696, height: 96, rx: 16, fill: 'rgba(56,35,12,0.86)', stroke: YM11.gold, 'stroke-width': 3 }, st2);
  T(st2, 0, -8, '6(x + 3)  −  2(x − 2)   =   1(x − 2)(x + 3)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const st2Sub = T(st2, 0, 28, '6x + 18 − 2x + 4  =  x² + x − 6   (watch −2 × −2 = +4!)', { size: 20, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });

  // Arrow 2 -> 3
  const arr2 = arrow(flow, -120, 90, -120, 134, { color: '#56D69B', width: 4.5 });
  const arr2Lbl = T(flow, -98, 118, '4x + 22 = x² + x − 6  ⇒  collect = 0', { size: 19, weight: 700, fill: '#A7F3D0', font: FB });

  // Stage 3 box (bottom)
  const st3 = G(flow); tr(st3, 0, 184);
  E('rect', { x: -348, y: -44, width: 696, height: 88, rx: 16, fill: 'rgba(6,78,59,0.75)', stroke: '#56D69B', 'stroke-width': 3.5 }, st3);
  T(st3, 0, -6, 'x² − 3x − 28 = 0   ⇒   (x − 7)(x + 4) = 0', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(st3, 0, 28, 'Valid roots:  x = 7  or  x = −4  ✔  (neither is excluded!)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* 5. Extraneous root & river journey card */
  const cExtr = G(d.fg);
  E('rect', { x: -360, y: -200, width: 720, height: 400, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.violet, 'stroke-width': 4 }, cExtr);
  const eTab = chip(cExtr, 'EXTRANEOUS ROOT TRAP', { size: 22, fill: '#B91C1C', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 });
  tr(eTab, -360 + 26 + eTab.w / 2, -200, 1, -2);
  T(cExtr, 0, -130, '2/(x − 3)  +  x/(x + 3)  =  12/(x² − 9)', { size: 28, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(cExtr, 0, -80, 'Multiply by (x − 3)(x + 3):   x² − x − 6 = 0', { size: 24, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(cExtr, 0, -34, '(x − 3)(x + 2) = 0   ⇒   x = 3   or   x = −2', { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Strike through x = 3
  const x3Box = G(cExtr); tr(x3Box, -165, 36);
  E('rect', { x: -150, y: -30, width: 300, height: 60, rx: 12, fill: 'rgba(239,68,68,0.2)', stroke: '#EF4444', 'stroke-width': 2.5 }, x3Box);
  T(x3Box, 0, 8, 'x = 3  REJECT (÷ 0!)', { size: 23, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const x3Strike = strike(x3Box, -128, 0, 128, '#EF4444');
  const x2Box = G(cExtr); tr(x2Box, 165, 36);
  E('rect', { x: -145, y: -30, width: 290, height: 60, rx: 12, fill: 'rgba(34,197,94,0.2)', stroke: '#56D69B', 'stroke-width': 3 }, x2Box);
  T(x2Box, 0, 8, 'x = −2  VALID ✔', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: -320, y1: 102, x2: 320, y2: 102, stroke: '#334155', 'stroke-width': 2 }, cExtr);
  T(cExtr, 0, 140, 'Real-world river current journeys:', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cExtr, 0, 172, 'd ÷ (v − c)  +  d ÷ (v + c)  =  T', { size: 25, weight: 800, anchor: 'middle', fill: '#E2E8F0' });

  /* shots */
  d.shot(0, { set: 'room', cast: { dr_tan: { x: 195, y: 490, s: 0.94, mood: 'neutral' } } })
    .shot(at('rhstrap') - 0.05, { conf: 'bound', cast: { bound: { x: 245, y: 435, s: 1.05, mood: 'annoyed' } } })
    .shot(at('protocol') - 0.05, { set: 'room', cast: { ananya: { x: 195, y: 490, s: 0.94, mood: 'happy' } } })
    .shot(at('clear1') - 0.05, { set: 'stage', cast: { dr_tan: { x: 180, y: 495, s: 0.9, mood: 'happy' } } })
    .shot(at('clear2') - 0.05, { set: 'stage', cast: { surd: { x: 180, y: 485, s: 0.9, mood: 'annoyed' } } })
    .shot(at('clear3') - 0.05, { set: 'stage', cast: { ananya: { x: 180, y: 495, s: 0.9, mood: 'happy' } } })
    .shot(at('extrriver') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 435, s: 1.05, mood: 'smug' } } });

  d.shake(at('rhstrap') + 0.06, 7);

  d.pop(balCard, at('balance') + 0.06, end('balance') + 0.2, 775, 365);
  d.pop(cRhs, at('rhstrap') + 0.06, end('rhstrap') + 0.2, 785, 365);
  d.pop(cProt, at('protocol') + 0.06, end('protocol') + 0.2, 775, 370);
  d.pop(flow, at('clear1') + 0.05, end('clear3') + 0.22, 775, 390);
  d.pop(cExtr, at('extrriver') + 0.06, end('extrriver') + 0.25, 785, 385);

  return t => {
    d.upd(t);

    // Pulse the RHS = 1 box during `balance`
    attr(rhsBox, 'stroke-width', 3.5 + 2.5 * wave(t, 0.9));

    cProt.step(
      P(t, mid('protocol', 0.10), 0.3, linear) +
      P(t, mid('protocol', 0.48), 0.3, linear) +
      P(t, mid('protocol', 0.78), 0.3, linear)
    );

    // Animate 3-stage denominator flowchart across clear1 -> clear2 -> clear3
    op(st1, P(t, at('clear1') + 0.08, 0.3, linear));
    const pA1 = P(t, mid('clear1', 0.22), 0.45, easeOut);
    arr1.set(pA1); op(arr1Lbl, clamp(pA1 * 1.5));
    op(st2, P(t, mid('clear1', 0.42), 0.35, linear));
    op(st2Sub, P(t, mid('clear2', 0.12), 0.35, linear));
    const pA2 = P(t, mid('clear3', 0.04), 0.45, easeOut);
    arr2.set(pA2); op(arr2Lbl, clamp(pA2 * 1.5));
    op(st3, P(t, mid('clear3', 0.22), 0.35, pop));

    // Strike out extraneous x = 3 during `extrriver`
    x3Strike.set(P(t, mid('extrriver', 0.46), 0.35, linear));
    op(x2Box, P(t, mid('extrriver', 0.52), 0.3, pop));
  };
});
