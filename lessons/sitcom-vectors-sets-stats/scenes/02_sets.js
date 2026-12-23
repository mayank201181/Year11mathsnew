/* Scene 2: Set notation & Venn diagrams.
   FLAGSHIP SHOWPIECE 2: Animated 2-circle Venn diagram solving Spanish/History (30 total) algebraically
   from x outward into disjoint regions (10, 8, 7, 5) -> symbol reference card -> live Venn shading gallery
   for A ∩ B, A ∪ B, A′ + empty set & cardinality -> worked example (50 total, x = 7, A′ ∩ B = 15) ->
   3-circle innermost-outward fill order. */
scene('sets', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('surd'); d.who('grad'); d.who('bound');

  /* FLAGSHIP SHOWPIECE 2: Spanish & History Algebraic Venn Diagram (n(ξ) = 30) */
  const vennP = ep8Panel(d.fg, 740, 466, 'ALGEBRAIC VENN:  n(ξ) = 30  STUDENTS', { stroke: YM11.sky });
  // Universal rectangle
  E('rect', { x: -332, y: -156, width: 664, height: 292, rx: 14, fill: 'rgba(15,23,42,0.85)', stroke: '#94A3B8', 'stroke-width': 3 }, vennP);
  T(vennP, -314, -124, 'n(ξ) = 30', { size: 22, weight: 800, fill: '#E2E8F0' });

  // Circles S (left) and H (right)
  E('circle', { cx: -75, cy: 2, r: 104, fill: 'rgba(56,189,248,0.20)', stroke: '#38BDF8', 'stroke-width': 4 }, vennP);
  E('circle', { cx: 75, cy: 2, r: 104, fill: 'rgba(245,183,49,0.20)', stroke: '#F5B731', 'stroke-width': 4 }, vennP);
  // Highlight lens for intersection S ∩ H
  const lens = E('path', {
    d: 'M0,-70 A104,104 0 0,1 0,74 A104,104 0 0,1 0,-70 Z',
    fill: 'rgba(244,63,94,0.34)', stroke: '#FB7185', 'stroke-width': 2.5,
  }, vennP);

  T(vennP, -112, -114, 'Spanish S (18)', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(vennP, 112, -114, 'History H (15)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Phase A: raw overshoot warning
  const rawWarn = G(vennP);
  T(rawWarn, -122, 0, '18 ?', { size: 28, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(rawWarn, 122, 0, '15 ?', { size: 28, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(rawWarn, 0, 2, '2×', { size: 30, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rawWarn, 272, 102, '5', { size: 26, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(rawWarn, 0, 184, '18 + 15 + 5 = 38  >  30   (overlap counted twice!)', { size: 23, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  // Phase B: algebraic x labels
  const algLbl = G(vennP);
  T(algLbl, -124, 0, '18 − x', { size: 26, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(algLbl, 0, 2, 'x = 8', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(algLbl, 124, 0, '15 − x', { size: 26, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  T(algLbl, 272, 102, '5', { size: 26, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(algLbl, 0, 184, '(18 − x) + x + (15 − x) + 5 = 30   →   38 − x = 30   →   x = 8', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Phase C: disjoint final numbers 10, 8, 7, 5
  const finLbl = G(vennP);
  T(finLbl, -124, -6, '10', { size: 34, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(finLbl, -124, 24, 'S only', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(finLbl, 0, -4, '8', { size: 36, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(finLbl, 0, 24, 'Both', { size: 17, weight: 700, anchor: 'middle', fill: '#86EFAC', font: FB });
  T(finLbl, 124, -6, '7', { size: 34, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(finLbl, 124, 24, 'H only', { size: 17, weight: 700, anchor: 'middle', fill: '#FDE68A', font: FB });
  T(finLbl, 272, 92, '5', { size: 30, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(finLbl, 272, 118, '(S ∪ H)′', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
  T(finLbl, 0, 184, 'Disjoint check:   10 + 8 + 7 + 5 = 30  ✓', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });

  /* Beat 2: Core symbols ξ, ∈, ∉, ⊂ */
  const symCard = ym11Steps(d.fg, 'CORE EDEXCEL 4MA1 SET SYMBOLS', [
    ['ξ', '**Universal set** — every element under consideration'],
    ['x ∈ A', '**Element of** — x is a single member of set A'],
    ['x ∉ A', '**Not an element** — x is NOT a member of A'],
    ['A ⊂ B', '**Subset** — every member of A sits inside B'],
  ], { w: 740, stroke: YM11.sky });

  /* Beat 3: Live Venn Shading Gallery (∩, ∪, ′, ∅, n(A)) */
  const galP = ep8Panel(d.fg, 740, 450, 'VENN SHADING GALLERY:  ∩ · ∪ · ′', { stroke: YM11.gold });
  const miniVenn = (cx, cy, title, sub, kind, col) => {
    const g = G(galP); tr(g, cx, cy);
    E('rect', { x: -102, y: -74, width: 204, height: 148, rx: 12, fill: kind === 'comp' ? 'rgba(167,139,250,0.34)' : 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 3 }, g);
    if (kind === 'union') {
      E('circle', { cx: -28, cy: 2, r: 48, fill: 'rgba(56,189,248,0.48)', stroke: '#38BDF8', 'stroke-width': 2.5 }, g);
      E('circle', { cx: 28, cy: 2, r: 48, fill: 'rgba(56,189,248,0.48)', stroke: '#38BDF8', 'stroke-width': 2.5 }, g);
    } else if (kind === 'inter') {
      E('circle', { cx: -28, cy: 2, r: 48, fill: 'rgba(255,255,255,0.06)', stroke: '#94A3B8', 'stroke-width': 2.5 }, g);
      E('circle', { cx: 28, cy: 2, r: 48, fill: 'rgba(255,255,255,0.06)', stroke: '#94A3B8', 'stroke-width': 2.5 }, g);
      E('path', { d: 'M0,-37 A48,48 0 0,1 0,41 A48,48 0 0,1 0,-37 Z', fill: 'rgba(245,183,49,0.72)', stroke: '#FFE45C', 'stroke-width': 2.5 }, g);
    } else {
      E('circle', { cx: 28, cy: 2, r: 48, fill: 'rgba(167,139,250,0.34)', stroke: '#CBD5E1', 'stroke-width': 2.5 }, g);
      E('circle', { cx: -28, cy: 2, r: 48, fill: '#0F172A', stroke: '#A78BFA', 'stroke-width': 3 }, g);
    }
    T(g, -46, 6, 'A', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 46, 6, 'B', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, -90, title, { size: 22, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 102, sub, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    return g;
  };
  const gCap = miniVenn(-224, -34, 'A ∩ B  (Cap)', 'A AND B (overlap)', 'inter', '#FFE45C');
  const gCup = miniVenn(0, -34, 'A ∪ B  (Cup)', 'A OR B OR both', 'union', '#38BDF8');
  const gComp = miniVenn(224, -34, 'A′  (Complement)', 'In ξ, NOT in A', 'comp', '#C4B5FD');

  const galFoot = G(galP);
  E('rect', { x: -332, y: 98, width: 664, height: 100, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: '#56D69B', 'stroke-width': 2.5 }, galFoot);
  T(galFoot, 0, 134, 'n(A) + n(A′) = n(ξ)     ·     ∅ = Empty set (n(∅) = 0, NEVER {0}!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(galFoot, 0, 174, 'n(A) = cardinality (how many elements — a NUMBER, not a list!)', { size: 20, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  /* Beat 4: Worked example n(ξ)=50, n(A)=26, n(B)=22, n((A∪B)′)=9 -> x=7, A′∩B=15 */
  const wP = ep8Panel(d.fg, 740, 456, 'WORKED VENN:  n(ξ) = 50,  n(A) = 26,  n(B) = 22', { stroke: YM11.sky });
  // Mini diagram on left
  E('rect', { x: -338, y: -146, width: 320, height: 224, rx: 12, fill: 'rgba(15,23,42,0.9)', stroke: '#94A3B8', 'stroke-width': 2.5 }, wP);
  T(wP, -322, -120, 'n(ξ) = 50', { size: 19, weight: 800, fill: '#CBD5E1' });
  E('circle', { cx: -222, cy: -34, r: 74, fill: 'rgba(56,189,248,0.2)', stroke: '#38BDF8', 'stroke-width': 3 }, wP);
  E('circle', { cx: -134, cy: -34, r: 74, fill: 'rgba(86,214,155,0.28)', stroke: '#56D69B', 'stroke-width': 3 }, wP);
  T(wP, -254, -90, 'A (26)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(wP, -102, -90, 'B (22)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(wP, -252, -26, '19', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(wP, -178, -26, '7', { size: 28, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bOnlyHL = G(wP);
  E('circle', { cx: -102, cy: -34, r: 28, fill: 'rgba(86,214,155,0.35)', stroke: '#56D69B', 'stroke-width': 3 }, bOnlyHL);
  T(wP, -102, -26, '15', { size: 28, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(wP, -46, 56, '9', { size: 24, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(wP, -178, 114, 'Check: 19 + 7 + 15 + 9 = 50 ✓', { size: 20, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  // Steps on right
  const wSteps = [
    ['1. Inside circles:', 'n(A ∪ B) = 50 − 9 = 41', '#38BDF8'],
    ['2. Overlap x:', '26 + 22 − x = 41  →  48 − x = 41', '#FFE45C'],
    ['3. Intersection:', 'n(A ∩ B) = 7', '#FFE45C'],
    ['4. A′ ∩ B (B only):', '22 − 7 = 15  ✓', '#56D69B'],
  ].map(([t1, t2, col], idx) => {
    const r = G(wP);
    const ry = -146 + idx * 82;
    E('rect', { x: 4, y: ry, width: 334, height: 70, rx: 12, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2 }, r);
    T(r, 20, ry + 26, t1, { size: 18, weight: 800, fill: col });
    T(r, 20, ry + 54, t2, { size: 19, weight: 800, fill: '#FFFFFF', font: FB });
    return r;
  });

  /* Beat 5: 3-Circle Venn Outward Order */
  const v3P = ep8Panel(d.fg, 720, 440, '3-CIRCLE VENN:  WORK INNERMOST OUTWARD', { stroke: YM11.rose });
  E('circle', { cx: -115, cy: -36, r: 92, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3.5 }, v3P);
  E('circle', { cx: -25, cy: -36, r: 92, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 3.5 }, v3P);
  E('circle', { cx: -70, cy: 42, r: 92, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 3.5 }, v3P);
  T(v3P, -172, -104, 'A', { size: 24, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(v3P, 32, -104, 'B', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(v3P, -70, 158, 'C', { size: 24, weight: 800, anchor: 'middle', fill: '#C4B5FD' });
  const cPulse = E('circle', { cx: -70, cy: -6, r: 24, fill: 'rgba(244,63,94,0.65)', stroke: '#FFE45C', 'stroke-width': 3 }, v3P);
  T(v3P, -70, 2, '1', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(v3P, -70, -54, '2', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(v3P, -110, 24, '2', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(v3P, -30, 24, '2', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(v3P, -152, -32, '3', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(v3P, 12, -32, '3', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(v3P, -70, 88, '3', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Legend on right
  E('rect', { x: 80, y: -124, width: 256, height: 268, rx: 14, fill: 'rgba(30,41,59,0.94)', stroke: '#FFE45C', 'stroke-width': 2.5 }, v3P);
  T(v3P, 208, -84, 'FILL ORDER', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(v3P, 98, -36, '**1.**  A ∩ B ∩ C (centre)', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FB7185', font: FB });
  T(v3P, 98, 14, '**2.**  Pairwise petals', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(v3P, 98, 64, '**3.**  "Only" outer zones', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(v3P, 98, 114, '**4.**  Outside  (A∪B∪C)′', { size: 19, weight: 700, fill: '#FFFFFF', boldFill: '#CBD5E1', font: FB });

  /* shots */
  d.shot(0, { set: 'stage', cast: { dr_tan: { x: 185, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('overlap') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('check30') - 0.05, { set: 'stage', cast: { bound: { x: 185, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('sym1') - 0.05, { set: 'room', cast: { dr_tan: { x: 190, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('sym2') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('sym3') - 0.05, { set: 'stage', cast: { surd: { x: 185, y: 475, s: 0.92, mood: 'smug' } } })
    .shot(at('work1') - 0.05, { set: 'room', cast: { ananya: { x: 185, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('work2') - 0.05, { set: 'room', cast: { dr_tan: { x: 185, y: 490, s: 0.92, mood: 'happy' } } })
    .shot(at('three') - 0.05, { conf: 'bound', cast: { bound: { x: 240, y: 430, s: 1.04, mood: 'happy' } } });

  d.pop(vennP, at('disc') + 0.04, end('check30') + 0.2, 770, 385);
  d.pop(symCard, at('sym1') + 0.05, end('sym1') + 0.2, 765, 375);
  d.pop(galP, at('sym2') + 0.05, end('sym3') + 0.2, 770, 380);
  d.pop(wP, at('work1') + 0.05, end('work2') + 0.2, 770, 380);
  d.pop(v3P, at('three') + 0.05, end('three') + 0.25, 780, 380);

  return t => {
    d.upd(t);
    // Venn phase transitions across disc -> overlap -> check30
    const isAlg = t >= at('overlap') - 0.02 && t < at('check30') - 0.02;
    const isFin = t >= at('check30') - 0.02;
    op(rawWarn, !isAlg && !isFin ? 1 : 0);
    op(algLbl, isAlg ? 1 : 0);
    op(finLbl, isFin ? 1 : 0);
    const lAlpha = isFin ? 0.22 : (0.28 + 0.22 * wave(t, 1.0));
    attr(lens, 'fill', `rgba(244,63,94,${lAlpha.toFixed(2)})`);

    symCard.step(
      P(t, at('sym1') + 0.05, 0.25, linear) +
      P(t, mid('sym1', 0.28), 0.25, linear) +
      P(t, mid('sym1', 0.55), 0.25, linear) +
      P(t, mid('sym1', 0.78), 0.25, linear)
    );

    op(gCap, P(t, at('sym2') + 0.06, 0.35, pop));
    op(gCup, P(t, mid('sym2', 0.45), 0.35, pop));
    op(gComp, P(t, at('sym3') + 0.06, 0.35, pop));
    op(galFoot, P(t, mid('sym3', 0.35), 0.35, pop));

    op(wSteps[0], P(t, mid('work1', 0.35), 0.3, linear));
    op(wSteps[1], P(t, mid('work2', 0.08), 0.3, linear));
    op(wSteps[2], P(t, mid('work2', 0.34), 0.3, linear));
    op(wSteps[3], P(t, mid('work2', 0.56), 0.3, pop));
    op(bOnlyHL, P(t, mid('work2', 0.56), 0.35, pop));

    attr(cPulse, 'r', 24 + 2.5 * wave(t, 0.9));
  };
});
