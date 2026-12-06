/* Scene 3: Negative & fractional indices and index equations.
   Index-law discovery -> negative = reciprocal comparison -> F-R-P mnemonic ->
   SHOWPIECE animated Flip -> Root -> Power pipeline for (27/8)^(-2/3) and (16/81)^(-3/4) ->
   algebraic brackets (16x^8 y^-4)^(3/4) -> common-base index equation 8^(2x-1) = 4^(x+3). */
scene('indices', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('grad'); d.who('surd');

  const cDisc = ym11Card(d.fg, '**Fractional index:**  9^(1/2) × 9^(1/2) = 9¹ = 9  ⇒  **9^(1/2) = √9 = 3**\n**Negative index:**  5³ × 5⁻³ = 5⁰ = 1  ⇒  **5⁻³ = 1 / 5³**', {
    w: 730, size: 26, stroke: YM11.sky, boldFill: '#FFE45C', tab: 'WHY IT WORKS', tabCol: '#0284C7',
  });
  const cmpNeg = ym11Compare(d.fg,
    { title: '✗ COMMON TRAP', body: '3⁻² = −9\n8^(−2/3) = −4\n\nNegative power is **NOT** a negative sign!', col: YM11.bad },
    { title: '✓ RECIPROCAL (FLIP)', body: '3⁻² = **1 / 3² = 1/9**\n8^(−2/3) = **1 / 8^(2/3) = 1/4**\n\nFlip the base upside down!', col: YM11.good },
    { w: 720 }
  );
  const frpG = G(d.fg);
  E('rect', { x: -355, y: -175, width: 710, height: 350, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, frpG);
  T(frpG, 0, -126, 'MEMORY HOOK:   F – R – P', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const frpCols = [
    [-225, 'F', 'FLIP', 'Minus sign (−)\nreciprocal base', '#F06A8A'],
    [0, 'R', 'ROOT', 'Denominator (1/n)\nshrink number first!', '#38BDF8'],
    [225, 'P', 'POWER', 'Numerator (m)\nraise at the end!', '#56D69B'],
  ].map(([cx, ltr, lbl, sub, col]) => {
    const b = G(frpG); tr(b, cx, 26);
    E('rect', { x: -96, y: -112, width: 192, height: 224, rx: 18, fill: 'rgba(30,41,59,0.9)', stroke: col, 'stroke-width': 3.5 }, b);
    T(b, 0, -56, ltr, { size: 52, weight: 800, anchor: 'middle', fill: col });
    T(b, 0, -14, lbl, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(b, 0, 32, sub, { size: 19, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB, lh: 26 });
    return b;
  });

  /* Helper: build an animated 4-stage F-R-P pipeline card */
  function makePipe(title, s0, a1Lbl, s1, a2Lbl, s2, a3Lbl, s3, foot) {
    const g = G(d.fg);
    E('rect', { x: -380, y: -195, width: 760, height: 390, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.accent, 'stroke-width': 4 }, g);
    T(g, 0, -148, title, { size: 26, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    const mkBox = (cx, w, col, num, den, expStr) => {
      const b = G(g); tr(b, cx, 8);
      E('rect', { x: -w / 2, y: -72, width: w, height: 144, rx: 16, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 3.5 }, b);
      const hasExp = !!expStr;
      const fx = hasExp ? -22 : 0;
      if (hasExp) {
        T(b, fx - 30, 16, '(', { size: 64, weight: 600, anchor: 'middle', fill: '#94A3B8' });
        T(b, fx + 30, 16, ')', { size: 64, weight: 600, anchor: 'middle', fill: '#94A3B8' });
        T(b, fx + 39, -28, expStr, { size: 18, weight: 800, anchor: 'start', fill: col });
      }
      ep1Frac(b, fx, 0, num, den, { size: 27, fill: '#FFFFFF', barCol: col });
      return b;
    };
    const b0 = mkBox(-276, 152, '#38BDF8', s0[0], s0[1], s0[2]);
    const b1 = mkBox(-74, 144, '#F5B731', s1[0], s1[1], s1[2]);
    const b2 = mkBox(122, 136, '#A78BFA', s2[0], s2[1], s2[2]);
    const b3 = mkBox(300, 112, '#56D69B', s3[0], s3[1], '');

    const ar1 = arrow(g, -196, 8, -150, 8, { color: '#F06A8A', width: 4.5, head: 14 });
    const lb1 = T(g, -173, -80, a1Lbl, { size: 19, weight: 800, anchor: 'middle', fill: '#F06A8A' });
    const ar2 = arrow(g, 2, 8, 50, 8, { color: '#38BDF8', width: 4.5, head: 14 });
    const lb2 = T(g, 26, -80, a2Lbl, { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    const ar3 = arrow(g, 194, 8, 240, 8, { color: '#56D69B', width: 4.5, head: 14 });
    const lb3 = T(g, 217, -80, a3Lbl, { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

    T(g, 0, 142, foot, { size: 20, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    g.setStages = (p1, p2, p3) => {
      op(b0, 1);
      ar1.set(p1); op(lb1, clamp(p1 * 2)); op(b1, P(p1, 0.4, 0.6, linear));
      ar2.set(p2); op(lb2, clamp(p2 * 2)); op(b2, P(p2, 0.4, 0.6, linear));
      ar3.set(p3); op(lb3, clamp(p3 * 2)); op(b3, P(p3, 0.4, 0.6, linear));
    };
    return g;
  }

  const pipe1 = makePipe(
    'PIPELINE 1:  (27/8)^(−2/3)',
    ['27', '8', '−2/3'], '1. Flip',
    ['8', '27', '2/3'], '2. ∛',
    ['2', '3', '2'], '3. ^2',
    ['4', '9', ''],
    'Flip (−) → Cube root (∛8 = 2, ∛27 = 3) → Square (2²/3² = 4/9)'
  );
  const pipe2 = makePipe(
    'PIPELINE 2:  (16/81)^(−3/4)',
    ['16', '81', '−3/4'], '1. Flip',
    ['81', '16', '3/4'], '2. 4th √',
    ['3', '2', '3'], '3. ^3',
    ['27', '8', ''],
    'Flip (−) → 4th root (81^(1/4) = 3, 16^(1/4) = 2) → Cube (27/8)'
  );

  const cBrack = ym11Steps(d.fg, 'ALGEBRAIC BRACKETS:  (16x⁸ y⁻⁴)^(3/4)', [
    ['1. NUMBER', '16^(3/4)  =  (16^(1/4))³  =  2³  =  **8**'],
    ['2. x TERM', 'x^(8 × 3/4)  =  **x⁶**'],
    ['3. y TERM', 'y^(−4 × 3/4)  =  **y⁻³**'],
    ['RESULT', '**8x⁶ y⁻³**  (power hits coefficient 16 too!)'],
  ], { w: 750, stroke: YM11.gold });

  const eqSteps = ym11Steps(d.fg, 'INDEX EQUATION:  8^(2x − 1) = 4^(x + 3)', [
    ['1. BASE 2', '(2³)^(2x − 1) = (2²)^(x + 3)   (8=2³, 4=2²)'],
    ['2. EXPAND', '2^(**6x − 3**) = 2^(**2x + 6**)  (both terms!)'],
    ['3. EQUATE', '6x − 3 = 2x + 6   ⇒   **4x = 9**'],
    ['4. SOLVE', '**x = 9/4**   (or **2.25**)'],
  ], { w: 760, stroke: '#56D69B' });

  /* Shots */
  d.shot(0, { set: 'room', cast: { dr_tan: { x: 195, y: 485, s: 0.94, mood: 'happy' } } })
    .shot(at('neg_myth') - 0.05, { conf: 'grad', cast: { grad: { x: 245, y: 435, s: 1.04, mood: 'annoyed' } } })
    .shot(at('frp') - 0.05, { conf: 'ananya', cast: { ananya: { x: 245, y: 445, s: 1.04, mood: 'happy' } } })
    .shot(at('pipe1') - 0.05, { set: 'stage', cast: { surd: { x: 180, y: 475, s: 0.9, mood: 'smug' } } })
    .shot(at('pipe2') - 0.05, { set: 'stage', cast: { ananya: { x: 180, y: 495, s: 0.9, mood: 'happy' } } })
    .shot(at('brack') - 0.05, { set: 'room', cast: { dr_tan: { x: 195, y: 485, s: 0.92, mood: 'happy' } } })
    .shot(at('eq1') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.9, mood: 'neutral' } } })
    .shot(at('eq2') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.9, mood: 'happy' } } });

  d.pop(cDisc, at('disc') + 0.06, end('disc') + 0.2, 765, 355);
  d.pop(cmpNeg, at('neg_myth') + 0.06, end('neg_myth') + 0.2, 780, 365);
  d.pop(frpG, at('frp') + 0.06, end('frp') + 0.2, 780, 370);
  d.pop(pipe1, at('pipe1') + 0.05, end('pipe1') + 0.2, 775, 385);
  d.pop(pipe2, at('pipe2') + 0.05, end('pipe2') + 0.2, 775, 385);
  d.pop(cBrack, at('brack') + 0.06, end('brack') + 0.2, 765, 380);
  d.pop(eqSteps, at('eq1') + 0.06, end('eq2') + 0.25, 770, 380);

  return t => {
    d.upd(t);
    frpCols.forEach((b, i) => op(b, P(t, mid('frp', 0.14 + i * 0.25), 0.35, pop)));
    pipe1.setStages(P(t, mid('pipe1', 0.28), 0.55, easeOut), P(t, mid('pipe1', 0.54), 0.55, easeOut), P(t, mid('pipe1', 0.78), 0.5, easeOut));
    pipe2.setStages(P(t, mid('pipe2', 0.26), 0.55, easeOut), P(t, mid('pipe2', 0.54), 0.55, easeOut), P(t, mid('pipe2', 0.78), 0.5, easeOut));
    cBrack.step(P(t, mid('brack', 0.15), 0.3, linear) + P(t, mid('brack', 0.42), 0.3, linear) + P(t, mid('brack', 0.62), 0.3, linear) + P(t, mid('brack', 0.78), 0.3, linear));
    if (t < at('eq2')) eqSteps.step(P(t, mid('eq1', 0.3), 0.35, linear));
    else eqSteps.step(1 + P(t, mid('eq2', 0.1), 0.3, linear) + P(t, mid('eq2', 0.45), 0.3, linear) + P(t, mid('eq2', 0.72), 0.3, linear));
  };
});
