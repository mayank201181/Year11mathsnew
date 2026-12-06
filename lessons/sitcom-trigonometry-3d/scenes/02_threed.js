/* Scene 2: 3D Pythagoras & shadow angles.
   SHOWPIECE: Animated 3D wireframe cuboid ABCDEFGH (12 x 9 x 8 cm) with overhead torch lighting floor
   shadow AC = 15 cm, space diagonal AG = 17 cm, and flat 2D right triangle ACG extracting out cleanly ->
   Bound calculator-memory alert -> 3D square pyramid comparing sloping EDGE (OC) vs sloping FACE (OM) ->
   worked example 10 cm base, VO = 12 cm -> 67.4 deg. */
scene('threed', S => {
  const { at, end, mid } = S;
  const d = ym11Director(S);

  d.add('room', ym11Room(d.bg));
  d.add('stage', ym11StageBg(d.bg));
  d.who('ananya'); d.who('dr_tan'); d.who('grad'); d.who('bound'); d.who('surd');

  /* SHOWPIECE PANEL: 3D Cuboid + Extracted 2D Shadow Triangle */
  const cubPanel = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.sky, 'stroke-width': 4 }, cubPanel);
  T(cubPanel, 0, -188, '3D CUBOID · FLOOR SHADOW & SPACE DIAGONAL', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Cuboid vertices (left side of panel)
  // Front-bottom: A(-300,98), B(-120,98)  Back-bottom: D(-220,38), C(-40,38)
  // Front-top:    E(-300,-42), F(-120,-42) Back-top:    H(-220,-102), G(-40,-102)
  const cubG = G(cubPanel);
  // Base plane ABCD
  E('polygon', { points: '-300,98 -120,98 -40,38 -220,38', fill: 'rgba(56,189,248,0.12)', stroke: '#64748B', 'stroke-width': 2 }, cubG);
  // Hidden back edges
  E('line', { x1: -220, y1: 38, x2: -220, y2: -102, stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, cubG);
  E('line', { x1: -300, y1: 98, x2: -220, y2: 38, stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, cubG);
  E('line', { x1: -220, y1: 38, x2: -40, y2: 38, stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, cubG);
  // Overhead torch beam (above G, cleanly below title)
  const torchG = G(cubG);
  E('polygon', { points: '-54,-138 -26,-138 -40,38', fill: 'rgba(255,228,92,0.16)' }, torchG);
  E('rect', { x: -56, y: -152, width: 32, height: 15, rx: 4, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2 }, torchG);
  T(torchG, -64, -139, 'TORCH', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });
  // Internal shaded triangle ACG
  const triIn = E('polygon', { points: '-300,98 -40,38 -40,-102', fill: 'rgba(245,183,49,0.28)', stroke: 'none' }, cubG);
  // Front & top wireframe
  E('rect', { x: -300, y: -42, width: 180, height: 140, fill: 'none', stroke: '#CBD5E1', 'stroke-width': 2.8 }, cubG);
  E('line', { x1: -300, y1: -42, x2: -220, y2: -102, stroke: '#CBD5E1', 'stroke-width': 2.8 }, cubG);
  E('line', { x1: -120, y1: -42, x2: -40, y2: -102, stroke: '#CBD5E1', 'stroke-width': 2.8 }, cubG);
  E('line', { x1: -220, y1: -102, x2: -40, y2: -102, stroke: '#CBD5E1', 'stroke-width': 2.8 }, cubG);
  E('line', { x1: -120, y1: 98, x2: -40, y2: 38, stroke: '#CBD5E1', 'stroke-width': 2.8 }, cubG);
  // Glowing edges: floor shadow AC, vertical CG, space diagonal AG
  const segAC = E('line', { x1: -300, y1: 98, x2: -40, y2: 38, stroke: '#F5B731', 'stroke-width': 4.5, 'stroke-dasharray': '9 5' }, cubG);
  const segCG = E('line', { x1: -40, y1: 38, x2: -40, y2: -102, stroke: '#38BDF8', 'stroke-width': 4.5 }, cubG);
  const segAG = E('line', { x1: -300, y1: 98, x2: -40, y2: -102, stroke: '#F06A8A', 'stroke-width': 5 }, cubG);
  ep7RightMark(cubG, -40, 38, -300, 98, -40, -102, 16, '#FFE45C');
  // Vertex labels
  T(cubG, -320, 108, 'A', { size: 22, weight: 800, fill: '#FFFFFF' });
  T(cubG, -112, 118, 'B', { size: 22, weight: 800, fill: '#CBD5E1' });
  T(cubG, -26, 46, 'C', { size: 22, weight: 800, fill: '#FFE45C' });
  T(cubG, -244, 34, 'D', { size: 20, weight: 700, fill: '#94A3B8' });
  T(cubG, -26, -98, 'G', { size: 22, weight: 800, fill: '#F06A8A' });
  // Dimensions
  T(cubG, -210, 126, '12 cm', { size: 21, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(cubG, -68, 86, '9 cm', { size: 20, weight: 800, fill: '#E2E8F0' });
  T(cubG, -24, -26, '8 cm', { size: 21, weight: 800, fill: '#38BDF8' });
  const lblAC = G(cubG); tr(lblAC, -162, 69);
  E('rect', { x: -46, y: -15, width: 92, height: 28, rx: 8, fill: 'rgba(13,21,40,0.88)', stroke: '#F5B731', 'stroke-width': 1.5 }, lblAC);
  T(lblAC, 0, 6, 'AC = 15', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const lblAG = T(cubG, -195, -24, 'AG = 17', { size: 21, weight: 800, anchor: 'middle', fill: '#F06A8A' });

  // Right side: Extracted 2D flat right triangle ACG
  const extG = G(cubPanel);
  E('rect', { x: 55, y: -136, width: 295, height: 266, rx: 16, fill: 'rgba(30,41,59,0.9)', stroke: '#F5B731', 'stroke-width': 3 }, extG);
  T(extG, 202, -104, 'EXTRACTED 2D ΔACG', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('polygon', { points: '92,66 302,66 302,-56', fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-linejoin': 'round' }, extG);
  ep7RightMark(extG, 302, 66, 92, 66, 302, -56, 16, '#FFE45C');
  E('path', { d: 'M140,66 A48,48 0 0 0 133,42', fill: 'none', stroke: '#F06A8A', 'stroke-width': 3.5 }, extG);
  T(extG, 74, 72, 'A', { size: 21, weight: 800, fill: '#FFFFFF' });
  T(extG, 312, 72, 'C', { size: 21, weight: 800, fill: '#FFE45C' });
  T(extG, 312, -52, 'G', { size: 21, weight: 800, fill: '#F06A8A' });
  T(extG, 154, 58, 'θ', { size: 24, weight: 800, fill: '#F06A8A' });
  T(extG, 198, 94, 'shadow AC = 15 cm', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(extG, 310, 12, '8', { size: 22, weight: 800, fill: '#38BDF8' });
  T(extG, 178, -8, '17 cm', { size: 20, weight: 800, anchor: 'end', fill: '#F06A8A' });

  // Bottom formula banner inside cubPanel (swaps per beat)
  const banPencil = G(cubPanel); tr(banPencil, 0, 182);
  E('rect', { x: -345, y: -28, width: 690, height: 56, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#38BDF8', 'stroke-width': 2.5 }, banPencil);
  T(banPencil, 0, 8, '16.5 cm pencil in 12 × 9 × 8 cm cuboid — will it fit?', { size: 22, weight: 800, anchor: 'middle', fill: '#E2E8F0' });

  const banDiag = G(cubPanel); tr(banDiag, 0, 182);
  E('rect', { x: -345, y: -28, width: 690, height: 56, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#56D69B', 'stroke-width': 2.5 }, banDiag);
  T(banDiag, 0, 8, 'd = √(12² + 9² + 8²) = √289 = 17 cm  →  FITS (+0.5 cm)!', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const banAng = G(cubPanel); tr(banAng, 0, 182);
  E('rect', { x: -345, y: -28, width: 690, height: 56, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: '#F06A8A', 'stroke-width': 2.5 }, banAng);
  T(banAng, 0, 8, 'tan(∠GAC) = 8 / 15   →   ∠GAC = 28.1° (1 d.p.)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  /* Bound confessional: Calculator memory card */
  const memCard = ym11Card(d.fg, '**KEEP FULL ACCURACY IN CALCULATOR MEMORY!**\nKeep exact surds like **√85** or ANS between steps.\n✗ Premature rounding pushes your final **1 d.p.** angle out of tolerance!', {
    w: 660, size: 27, stroke: YM11.rose, boldFill: '#FFE45C', tab: 'MARK SCHEME', tabCol: '#BE123C',
  });

  /* Pyramid panel: EDGE (OC) vs FACE (OM) + worked example */
  const pyrPanel = G(d.fg);
  E('rect', { x: -375, y: -230, width: 750, height: 460, rx: 22, fill: 'rgba(13,21,40,0.96)', stroke: YM11.gold, 'stroke-width': 4 }, pyrPanel);
  T(pyrPanel, 0, -188, 'PYRAMID TRAP: SLOPING EDGE vs SLOPING FACE', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Pyramid wireframe on left (centred around x=-165)
  // Base square A(-295,92), B(-125,92), C(-45,28), D(-215,28); Centre O(-170,60); Apex V(-170,-122); Midpoint M of BC (-85,60)
  const pWire = G(pyrPanel);
  E('polygon', { points: '-295,92 -125,92 -45,28 -215,28', fill: 'rgba(148,163,184,0.14)', stroke: '#94A3B8', 'stroke-width': 2.5 }, pWire);
  E('line', { x1: -170, y1: -122, x2: -295, y2: 92, stroke: '#CBD5E1', 'stroke-width': 2.5 }, pWire);
  E('line', { x1: -170, y1: -122, x2: -125, y2: 92, stroke: '#CBD5E1', 'stroke-width': 2.5 }, pWire);
  E('line', { x1: -170, y1: -122, x2: -45, y2: 28, stroke: '#CBD5E1', 'stroke-width': 2.5 }, pWire);
  E('line', { x1: -170, y1: -122, x2: -215, y2: 28, stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '6 4' }, pWire);
  E('line', { x1: -170, y1: -122, x2: -170, y2: 60, stroke: '#FFFFFF', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, pWire);
  T(pWire, -170, -134, 'V', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pWire, -312, 98, 'A', { size: 20, weight: 800, fill: '#CBD5E1' });
  T(pWire, -124, 114, 'B', { size: 20, weight: 800, fill: '#CBD5E1' });
  T(pWire, -32, 34, 'C', { size: 20, weight: 800, fill: '#38BDF8' });
  T(pWire, -234, 24, 'D', { size: 20, weight: 700, fill: '#94A3B8' });
  T(pWire, -190, 74, 'O', { size: 20, weight: 800, fill: '#FFFFFF' });

  // Edge triangle VOC highlight (sky)
  const edgeTri = G(pyrPanel);
  E('polygon', { points: '-170,-122 -170,60 -45,28', fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 4 }, edgeTri);
  T(edgeTri, -92, 64, 'OC', { size: 20, weight: 800, fill: '#38BDF8' });

  // Face triangle VOM highlight (amber/pink)
  const faceTri = G(pyrPanel);
  E('polygon', { points: '-170,-122 -170,60 -85,60', fill: 'rgba(245,183,49,0.34)', stroke: '#F5B731', 'stroke-width': 4 }, faceTri);
  E('circle', { cx: -85, cy: 60, r: 6, fill: '#F06A8A' }, faceTri);
  T(faceTri, -70, 74, 'M', { size: 22, weight: 800, fill: '#F06A8A' });
  T(faceTri, -128, 82, 'OM', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right side info box inside pyrPanel
  const edgeBox = G(pyrPanel); tr(edgeBox, 185, -56);
  E('rect', { x: -160, y: -76, width: 320, height: 146, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 3 }, edgeBox);
  T(edgeBox, 0, -40, 'SLOPING EDGE VC', { size: 22, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(edgeBox, 0, -4, 'Use corner C (ΔVOC)', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(edgeBox, 0, 34, 'Base leg = half-diagonal OC', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const faceBox = G(pyrPanel); tr(faceBox, 185, 92);
  E('rect', { x: -160, y: -68, width: 320, height: 152, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 3 }, faceBox);
  T(faceBox, 0, -34, 'SLOPING FACE VBC', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(faceBox, 0, 2, 'Use edge midpoint M (ΔVOM)', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(faceBox, 0, 36, 'OM = 10 ÷ 2 = 5 cm', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const faceAns = T(faceBox, 0, 68, 'tan(∠VMO) = 12/5 → 67.4°', { size: 20, weight: 800, anchor: 'middle', fill: '#F06A8A' });

  /* Shots */
  d.shot(0, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'neutral' } } })
    .shot(at('diag') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('proj') - 0.05, { set: 'stage', cast: { grad: { x: 185, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('angle1') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } })
    .shot(at('mem') - 0.05, { conf: 'bound', cast: { bound: { x: 255, y: 435, s: 1.08, mood: 'annoyed' } } })
    .shot(at('pyr1') - 0.05, { set: 'stage', cast: { dr_tan: { x: 185, y: 495, s: 0.92, mood: 'neutral' } } })
    .shot(at('pyr2') - 0.05, { set: 'stage', cast: { surd: { x: 185, y: 475, s: 0.92, mood: 'happy' } } })
    .shot(at('pyrwork') - 0.05, { set: 'stage', cast: { ananya: { x: 185, y: 495, s: 0.92, mood: 'happy' } } });

  d.pop(cubPanel, at('pencil') + 0.05, end('angle1') + 0.2, 770, 385);
  d.pop(memCard, at('mem') + 0.06, end('mem') + 0.2, 785, 365);
  d.pop(pyrPanel, at('pyr1') + 0.05, end('pyrwork') + 0.25, 770, 385);

  return t => {
    d.upd(t);
    // Cuboid animation stages
    op(segAC, P(t, at('diag') + 0.05, 0.35, linear));
    op(lblAC, P(t, mid('diag', 0.2), 0.3, linear));
    op(segCG, P(t, mid('diag', 0.35), 0.3, linear));
    op(segAG, t < at('diag') ? P(t, mid('pencil', 0.45), 0.35, linear) : 1);
    op(lblAG, P(t, mid('diag', 0.55), 0.3, linear));
    op(torchG, P(t, at('proj') + 0.05, 0.4, pop));
    op(triIn, P(t, mid('proj', 0.35), 0.4, linear));

    // Slide extracted 2D triangle out smoothly during angle1
    const pExt = P(t, at('angle1') + 0.05, 0.55, easeOut);
    op(extG, clamp(pExt * 2));
    tr(extG, lerp(-140, 0, pExt), 0);

    // Cuboid bottom banner switching
    op(banPencil, t < at('diag') ? 1 : 0);
    op(banDiag, t >= at('diag') && t < at('angle1') ? 1 : 0);
    op(banAng, t >= at('angle1') ? P(t, mid('angle1', 0.25), 0.3, linear) : 0);

    // Pyramid highlighting
    op(edgeTri, t < at('pyr2') ? P(t, mid('pyr1', 0.2), 0.3, linear) : 0.25);
    op(edgeBox, P(t, at('pyr1') + 0.1, 0.3, linear));
    op(faceTri, P(t, at('pyr2') + 0.08, 0.35, linear));
    op(faceBox, P(t, at('pyr2') + 0.1, 0.35, linear));
    op(faceAns, P(t, mid('pyrwork', 0.45), 0.35, pop));
  };
});
