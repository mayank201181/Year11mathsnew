import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "mensuration-circles-p3",
    title: "Written Paper 3 — Mensuration, Similarity & Circle Proofs",
    questions: [
      {
        kind: "written",
        id: "mensuration-circles-p3-q01",
        question:
          "Sector {{OAB}} of a circle has radius {{14 cm}} and central angle {{135°}}. Show clearly that its exact **perimeter** is {{28 + (21/2) * pi cm}}, and calculate its area correct to 3 significant figures.",
        marks: 3,
        modelAnswer:
          "Simplifying the angle fraction gives {{135 / 360 = 3 / 8}}. The curved arc length is {{(3/8) * 2 * pi * 14 = 10.5 * pi = (21/2) * pi cm}}. Adding both straight radii ({{14 + 14 = 28 cm}}) gives total perimeter {{28 + (21/2) * pi cm}}. The sector area is {{(3/8) * pi * 14^2 = 73.5 * pi = 230.907...}}, which rounds to {{231 cm^2}} (3 s.f.).",
        markScheme: [
          {
            point: "M1: Uses 135/360 (= 3/8) of 2π × 14 to get the exact arc length (21/2)π (or 10.5π)",
            keywords: ["3/8", "3 / 8", "10.5 * pi", "10.5π", "10.5*pi"],
          },
          {
            point: "A1: Explicitly adds both straight radii (14 + 14 = 28) to justify the given perimeter",
            keywords: ["14 + 14", "2 * 14", "both straight radii", "two radii"],
          },
          {
            point: "A1: Evaluates sector area 73.5π ≈ 231 cm² (3 s.f.)",
            keywords: ["231", "73.5"],
          },
        ],
        commonError: "Stopping at the arc length without showing the addition of both radii (+ 2r), or rounding π to 3.14 early.",
        difficulty: "warmup",
        guideRef: "sectors-segments",
        hints: [
          "Simplify {{135 / 360 = 3 / 8}} first, then find the curved arc length and add both radii.",
          "Keep {{pi}} unrounded on your calculator when evaluating {{(3/8) * pi * 14^2}}.",
        ],
        strategy: "Crust + Two Cuts (Arc + 2r)",
      },
      {
        kind: "written",
        id: "mensuration-circles-p3-q02",
        question:
          "In a circle of radius {{18 cm}} with centre {{O}}, chord {{AB}} subtends a central angle of {{120°}}. Find the exact area of the minor segment cut off by chord {{AB}} in terms of {{pi}} and {{sqrt(3)}}, and hence calculate this segment's area as a percentage of the full circle's area, correct to 1 decimal place.",
        marks: 4,
        modelAnswer:
          "Sector {{OAB}} has area {{(120/360) * pi * 18^2 = (1/3) * 324 * pi = 108 * pi cm^2}}. Isosceles triangle {{OAB}} has area {{(1/2) * 18 * 18 * sin(120°) = 162 * (sqrt(3)/2) = 81 * sqrt(3) cm^2}}. Subtracting gives exact minor segment area {{108 * pi - 81 * sqrt(3) cm^2}} ({{≈ 198.996 cm^2}}). Dividing by the full circle area {{324 * pi ≈ 1017.876 cm^2}} and multiplying by {{100}} gives {{19.550...% ≈ 19.6%}} (1 d.p.).",
        markScheme: [
          {
            point: "M1: Calculates exact sector area (120/360) × π × 18² = 108π cm²",
            keywords: ["108 * pi", "108π", "108*pi"],
          },
          {
            point: "M1: Calculates exact triangle area (1/2) × 18² × sin(120°) = 81√3 cm²",
            keywords: ["81 * sqrt(3)", "81√3", "81*sqrt(3)"],
          },
          {
            point: "A1: Subtracts to obtain exact minor segment area 108π − 81√3 cm²",
            keywords: ["108 * pi - 81 * sqrt(3)", "108π - 81√3", "198.99", "199.0"],
          },
          {
            point: "A1: Divides by full circle area 324π and converts to 19.6% (1 d.p.)",
            keywords: ["19.6%", "19.6"],
          },
        ],
        commonError: "Using sin(120°) = 1/2 instead of √3/2, or dividing the segment area by the sector area (108π) instead of the full circle area (324π).",
        difficulty: "core",
        guideRef: "sectors-segments",
        hints: [
          "Find sector area {{(120/360) * pi * 18^2}} and triangle area {{(1/2) * 18^2 * sin(120°)}} with {{sin(120°) = sqrt(3)/2}}.",
          "Divide the minor segment area by the full circle area {{pi * 18^2 = 324 * pi}} and multiply by {{100}}.",
        ],
        strategy: "Subtract from the whole (sector minus triangle)",
      },
      {
        kind: "written",
        id: "mensuration-circles-p3-q03",
        question:
          "A solid metal trophy is formed by joining a solid cone of base radius {{6 cm}} and vertical height {{8 cm}} onto one flat circular face of a solid cylinder of radius {{6 cm}} and height {{10 cm}}, and joining a solid hemisphere of radius {{6 cm}} onto the cylinder's opposite circular face. Calculate the exact **total volume** and the exact **total exterior surface area** of the trophy in terms of {{pi}}.",
        marks: 4,
        modelAnswer:
          "Volumes: cone {{(1/3) * pi * 6^2 * 8 = 96 * pi cm^3}}, cylinder {{pi * 6^2 * 10 = 360 * pi cm^3}}, and hemisphere {{(2/3) * pi * 6^3 = 144 * pi cm^3}}. Summing gives total volume {{96 * pi + 360 * pi + 144 * pi = 600 * pi cm^3}}. For exterior surface area, both circular joins are hidden inside; cone slant height is {{l = sqrt(6^2 + 8^2) = 10 cm}}. Exposed curved areas are cone {{pi * 6 * 10 = 60 * pi}}, cylinder {{2 * pi * 6 * 10 = 120 * pi}}, and hemisphere {{2 * pi * 6^2 = 72 * pi}}, giving total exterior surface area {{252 * pi cm^2}}.",
        markScheme: [
          {
            point: "M1: Evaluates cone (96π), cylinder (360π) and hemisphere (144π) volumes accurately",
            keywords: ["96 * pi", "144 * pi", "96π", "144π", "360 * pi"],
          },
          {
            point: "A1: Adds component volumes to obtain exact total volume 600π cm³",
            keywords: ["600 * pi", "600π", "600*pi"],
          },
          {
            point: "M1: Finds slant height l = 10 cm and computes exposed curved surfaces 60π, 120π and 72π",
            keywords: ["60 * pi", "72 * pi", "60π", "72π"],
          },
          {
            point: "A1: Sums only exterior surfaces to obtain exact total surface area 252π cm²",
            keywords: ["252 * pi", "252π", "252*pi"],
          },
        ],
        commonError: "Adding the hidden internal circular bases (+ 36π each) to the exterior surface area, or using vertical height 8 instead of slant height 10 for the cone.",
        difficulty: "core",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Compute cone, cylinder and hemisphere volumes separately in terms of {{pi}} and sum them.",
          "For exterior surface area, remember both circular joins are buried inside — add only the three **curved** exterior surfaces (using slant height {{l = sqrt(6^2 + 8^2)}} for the cone).",
        ],
        strategy: "Keep π symbolic and track exposed faces only",
      },
      {
        kind: "written",
        id: "mensuration-circles-p3-q04",
        question:
          "An inverted hollow cone of rim radius {{12 cm}} and vertical height {{16 cm}} has its bottom apex sliced off horizontally to leave an open-ended frustum funnel of vertical height {{12 cm}} with bottom opening radius {{r}}. Calculate the exact **volume** and the exact **curved surface area** of the frustum funnel in terms of {{pi}}, showing all similar-triangle and Pythagoras steps clearly.",
        marks: 5,
        modelAnswer:
          "The removed small bottom cone has vertical height {{h = 16 - 12 = 4 cm}}. By similar triangles, {{r / 12 = 4 / 16 = 1 / 4}}, so opening radius {{r = 3 cm}}. Full cone volume is {{(1/3) * pi * 12^2 * 16 = 768 * pi cm^3}} and removed cone volume is {{(1/3) * pi * 3^2 * 4 = 12 * pi cm^3}}, giving frustum volume {{768 * pi - 12 * pi = 756 * pi cm^3}}. By Pythagoras, full slant height is {{L = sqrt(12^2 + 16^2) = 20 cm}} and small slant height is {{l = sqrt(3^2 + 4^2) = 5 cm}}. Curved surface area is {{pi * 12 * 20 - pi * 3 * 5 = 240 * pi - 15 * pi = 225 * pi cm^2}}.",
        markScheme: [
          {
            point: "M1: Finds removed cone height h = 4 cm and uses similar triangles to find opening radius r = 3 cm",
            keywords: ["r = 3", "3 cm", "h = 4"],
          },
          {
            point: "M1: Calculates large cone volume 768π and small cone volume 12π",
            keywords: ["768", "12 * pi", "12π"],
          },
          {
            point: "A1: Subtracts to obtain exact frustum volume 756π cm³",
            keywords: ["756"],
          },
          {
            point: "M1: Uses Pythagoras to find slant heights L = 20 cm and l = 5 cm",
            keywords: ["20 cm", "= 20", "l = 5", "5 cm"],
          },
          {
            point: "A1: Subtracts curved areas 240π − 15π to obtain exact curved surface area 225π cm²",
            keywords: ["225"],
          },
        ],
        commonError: "Taking r = (12/16) × 12 = 9 cm by using the frustum height (12 cm) instead of the removed cone's height (4 cm) in the similarity ratio.",
        difficulty: "challenge",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Subtract the funnel height {{12 cm}} from the full height {{16 cm}} to get the removed cone's height {{h = 4 cm}}.",
          "Use similar triangles {{r / 12 = 4 / 16}} to find opening radius {{r}}, then subtract small cone volume from full cone volume.",
          "Find slant heights {{L = sqrt(12^2 + 16^2)}} and {{l = sqrt(3^2 + 4^2)}}, then evaluate {{pi * R * L - pi * r * l}}.",
        ],
        strategy: "Complete the ghost cone and track vertical vs slant height",
      },
      {
        kind: "written",
        id: "mensuration-circles-p3-q05",
        question:
          "Two mathematically similar terracotta plant pots {{A}} and {{B}} have capacities {{192 ml}} and {{375 ml}} respectively. The larger pot {{B}} has exterior surface area {{350 cm^2}}. Calculate the exterior surface area of the smaller pot {{A}}, showing every scale factor step clearly.",
        marks: 4,
        modelAnswer:
          "Dividing by {{3}}, the volume ratio (small to large) is {{k^3 = 192 / 375 = 64 / 125}}. Taking the cube root crosses the linear bridge to give {{k = cbrt(64 / 125) = 4 / 5 = 0.8}}. Squaring {{k}} gives the surface-area scale factor {{k^2 = (4 / 5)^2 = 16 / 25 = 0.64}}. Multiplying gives pot {{A}}'s exterior surface area: {{350 * (16 / 25) = 14 * 16 = 224 cm^2}}.",
        markScheme: [
          {
            point: "M1: Writes the volume ratio 192/375 (= 64/125), or the same ratio the other way up",
            keywords: ["64/125", "64 / 125", "125/64", "125 / 64"],
          },
          {
            point: "M1: Takes cube root to find linear scale factor k = 4/5 (0.8) or 5/4 (1.25)",
            keywords: ["4/5", "4 / 5", "0.8", "5/4", "1.25"],
          },
          {
            point: "M1: Squares k to obtain area scale factor 16/25 (0.64) or 25/16",
            keywords: ["16/25", "16 / 25", "0.64", "25/16"],
          },
          {
            point: "A1: Obtains exterior surface area of pot A = 224 cm²",
            keywords: ["224"],
          },
        ],
        commonError: "Multiplying 350 directly by 192/375 (giving 179.2 cm²) without taking the cube root to reach k and squaring for k².",
        difficulty: "core",
        guideRef: "area-volume-similarity",
        hints: [
          "Simplify {{192 / 375}} by dividing top and bottom by {{3}} to spot two perfect cubes!",
          "Take the cube root to find {{k}}, then square {{k}} to scale surface area.",
        ],
        strategy: "Simplify before rooting, then cross the linear bridge k",
      },
      {
        kind: "written",
        id: "mensuration-circles-p3-q06",
        question:
          "A solid cone {{C}} is sliced parallel to its base into a small top cone {{S}} and a bottom frustum {{F}}. The ratio of the curved surface area of {{S}} to the curved surface area of {{F}} is {{9 : 16}}. Given that the volume of the full cone {{C}} is {{375 cm^3}}, work out the exact volume of the bottom frustum {{F}}.",
        marks: 4,
        modelAnswer:
          "Because the frustum {{F}} is not similar to {{S}}, compare the small cone {{S}} to the full cone {{C}}: curved surface area ratio is {{9 : (9 + 16) = 9 : 25}}, so {{k^2 = 9 / 25}}. Taking the square root gives linear scale factor {{k = sqrt(9 / 25) = 3 / 5}}. Cubing gives volume scale factor {{k^3 = (3 / 5)^3 = 27 / 125}}, so {{V_S = 375 * (27 / 125) = 81 cm^3}}. Subtracting from the full cone leaves frustum volume {{V_F = 375 - 81 = 294 cm^3}}.",
        markScheme: [
          {
            point: "M1: Adds ratio parts to compare small cone S to full cone C: k² = 9/(9 + 16) = 9/25",
            keywords: ["9/25", "9 / 25", "9 + 16 = 25"],
          },
          {
            point: "M1: Takes square root to find linear scale factor k = 3/5 (or 0.6)",
            keywords: ["3/5", "3 / 5", "0.6"],
          },
          {
            point: "M1: Cubes k to find volume ratio 27/125 (or V_S = 81 cm³, or frustum fraction 98/125)",
            keywords: ["27/125", "27 / 125", "81", "98/125"],
          },
          {
            point: "A1: Obtains exact frustum volume V_F = 294 cm³",
            keywords: ["294"],
          },
        ],
        commonError: "Setting k² = 9/16 (k = 3/4) by forgetting that a frustum is NOT similar to the small cone — you must compare small cone to FULL cone (9 : 25).",
        difficulty: "challenge",
        guideRef: "area-volume-similarity",
        hints: [
          "A frustum is NOT mathematically similar to a cone — add {{9 + 16}} to compare small cone {{S}} to **full cone** {{C}}!",
          "Find {{k = sqrt(9 / 25) = 3 / 5}}, then cube {{k}} for {{V_S / V_C}}.",
          "Find {{V_S}} and subtract it from {{375 cm^3}} to isolate the bottom frustum {{F}}.",
        ],
        strategy: "Compare similar whole shapes (small cone vs full cone)",
      },
      {
        kind: "written",
        id: "mensuration-circles-p3-q07",
        question:
          "Points {{P, Q, R, S}} lie in order around a circle with centre {{O}} such that {{PQ}} is a **diameter**. Given that {{∠QPR = 26°}} and {{∠SQR = 35°}}, calculate {{∠PRS}}, giving a full geometric reason for every stage of your working.",
        marks: 4,
        modelAnswer:
          "Because {{PQ}} is a diameter, {{∠PRQ = 90°}} since *the angle in a semicircle is {{90°}}*. In triangle {{PRQ}}, angles sum to {{180°}}, so {{∠PQR = 180° - 90° - 26° = 64°}}. Since {{S}} lies on the arc between {{R}} and {{P}}, {{∠PQS = ∠PQR - ∠SQR = 64° - 35° = 29°}}. Finally, both {{∠PRS}} and {{∠PQS}} stand on arc {{PS}}, so {{∠PRS = 29°}} because *angles in the same segment are equal*.",
        markScheme: [
          {
            point: "B1: States ∠PRQ = 90° (or ∠PSQ = 90°) with exact reason 'angle in a semicircle is 90°' (or ∠QOR = 52° with 'angle at the centre is twice the angle at the circumference')",
            keywords: ["semicircle", "90"],
          },
          {
            point: "M1: Calculates a correct intermediate angle: ∠PQR = 64°, ∠QPS = 61° (via ∠SPR = 35°) or ∠POS = 58°",
            keywords: ["64", "61"],
          },
          {
            point: "B1: Quotes the exact reason for a later step: 'angles in the same segment are equal' (or 'opposite angles of a cyclic quadrilateral sum to 180°', or 'angles on a straight line sum to 180°' in the centre-angle method)",
            keywords: ["same segment"],
          },
          {
            point: "A1: Correct final answer ∠PRS = 29°",
            keywords: ["29"],
          },
        ],
        commonError: "Writing informal phrases like 'bowtie rule' instead of 'angles in the same segment are equal', or adding 64° + 35° instead of subtracting.",
        difficulty: "core",
        guideRef: "circle-theorems-angles",
        hints: [
          "Use diameter {{PQ}} to spot right-angled triangle {{PRQ}} (*the angle in a semicircle is {{90°}}*) and find {{∠PQR}}.",
          "Subtract {{∠SQR}} from {{∠PQR}} to get {{∠PQS}}, then identify which other angle stands on arc {{PS}}.",
        ],
        strategy: "Use diameter right angle, then transfer across shared arc",
      },
      {
        kind: "written",
        id: "mensuration-circles-p3-q08",
        question:
          "Prove algebraically that the opposite angles of any cyclic quadrilateral {{ABCD}} inscribed in a circle with centre {{O}} sum to {{180°}}. You may assume the angle-at-the-centre theorem, and you must state a geometric reason for every step.",
        marks: 4,
        modelAnswer:
          "Draw radii {{OB}} and {{OD}} from centre {{O}}, and let {{∠BAD = x}} and {{∠BCD = y}}. By *the angle at the centre is twice the angle at the circumference*, the non-reflex central angle facing {{C}} is {{2x}} and the reflex central angle facing {{A}} is {{2y}}. Because *angles around a point sum to {{360°}}*, we have {{2x + 2y = 360°}}. Dividing both sides by {{2}} gives {{x + y = 180°}}, so {{∠BAD + ∠BCD = 180°}} (and the other opposite pair also sums to {{180°}} since angles in a quadrilateral sum to {{360°}}).",
        markScheme: [
          {
            point: "M1: Draws radii OB and OD (or OA and OC) and defines opposite angles x and y",
            keywords: ["radii", "ob", "od", "oa", "oc"],
          },
          {
            point: "B1: Applies 'angle at the centre is twice the angle at the circumference' to label central angles 2x and reflex 2y",
            keywords: ["twice", "2x", "2y", "reflex"],
          },
          {
            point: "M1: Forms 2x + 2y = 360° stating 'angles around a point sum to 360°'",
            keywords: ["360", "around a point", "at a point"],
          },
          {
            point: "A1: Divides by 2 to conclude x + y = 180° clearly",
            keywords: ["x + y = 180", "dividing both sides by 2", "dividing by 2", "divide by 2"],
          },
        ],
        commonError: "Testing numerical examples instead of an algebraic proof, or forgetting to specify the reflex angle at O when doubling the opposite angle.",
        difficulty: "challenge",
        guideRef: "circle-theorems-angles",
        hints: [
          "Draw two opposite radii such as {{OB}} and {{OD}}, and label opposite angles {{∠BAD = x}} and {{∠BCD = y}}.",
          "Apply the angle-at-the-centre theorem twice: once for the non-reflex angle at {{O}}, and once for the **reflex** angle at {{O}}.",
          "Use *angles around a point sum to {{360°}}* to form an equation in {{x}} and {{y}}, then divide by {{2}}.",
        ],
        strategy: "Add auxiliary radii and use angles around centre O",
      },
      {
        kind: "written",
        id: "mensuration-circles-p3-q09",
        question:
          "From an external point {{P}}, two tangents {{PA}} and {{PB}} touch a circle with centre {{O}} at {{A}} and {{B}}. Point {{D}} lies on the major arc {{AB}} and point {{C}} lies on the minor arc {{AB}}. Given {{∠APB = 46°}}, calculate {{∠ADB}} and {{∠ACB}}, stating a geometric reason for every stage.",
        marks: 4,
        modelAnswer:
          "Since *a tangent is perpendicular to the radius at the point of contact*, {{∠OAP = ∠OBP = 90°}}. Angles in quadrilateral {{OAPB}} sum to {{360°}}, so {{∠AOB = 360° - 90° - 90° - 46° = 134°}}. Because *the angle at the centre is twice the angle at the circumference*, {{∠ADB = 134° / 2 = 67°}} (equivalently via isosceles {{△PAB}} and the *alternate segment theorem*). Finally, {{ACBD}} is a cyclic quadrilateral, and *opposite angles of a cyclic quadrilateral sum to {{180°}}*, giving {{∠ACB = 180° - 67° = 113°}}.",
        markScheme: [
          {
            point: "M1: Finds ∠AOB = 134° using tangent ⊥ radius (or ∠PAB = 67° via equal tangents PA = PB)",
            keywords: ["134", "perpendicular", "isosceles"],
          },
          {
            point: "A1: Obtains ∠ADB = 67°",
            keywords: ["67"],
          },
          {
            point: "B1: States exact circle theorem reason ('angle at the centre is twice the angle at the circumference' or 'alternate segment theorem')",
            keywords: ["twice", "alternate segment"],
          },
          {
            point: "A1: Uses cyclic quadrilateral ACBD (or reflex angle 226°) to obtain ∠ACB = 113°",
            keywords: ["113"],
          },
        ],
        commonError: "Giving 67° for both angles or treating OACB as a cyclic quadrilateral (writing 180° − 134° = 46°) even though O is at the centre.",
        difficulty: "core",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Use {{∠OAP = ∠OBP = 90°}} (tangent perpendicular to radius) in quadrilateral {{OAPB}} to find {{∠AOB}}.",
          "Halve {{∠AOB}} to find {{∠ADB}}, then use cyclic quadrilateral {{ACBD}} (or reflex {{∠AOB}}) to find {{∠ACB}}.",
        ],
        strategy: "Kite OAPB → Centre angle → Cyclic quadrilateral",
      },
      {
        kind: "written",
        id: "mensuration-circles-p3-q10",
        question:
          "From an external point {{P}}, tangent {{PT}} touches a circle at {{T}} and secant {{PAB}} cuts the circle at {{A}} and {{B}} ({{A}} closer to {{P}}). Given that {{PT = (x + 6) cm}}, {{PA = x cm}} and {{AB = (x + 7) cm}}, form and solve an algebraic equation to find the exact length of tangent {{PT}}.",
        marks: 5,
        modelAnswer:
          "Measuring the full secant from {{P}} gives {{PB = PA + AB = x + (x + 7) = 2x + 7}}. Applying the tangent-secant theorem {{PT^2 = PA * PB}} gives {{(x + 6)^2 = x(2x + 7)}}. Expanding both sides gives {{x^2 + 12x + 36 = 2x^2 + 7x}}. Rearranging into standard quadratic form yields {{x^2 - 5x - 36 = 0}}. Factorising gives {{(x - 9)(x + 4) = 0}}, so {{x = 9}} (rejecting {{x = -4}} since a length must be positive). Substituting back gives tangent length {{PT = 9 + 6 = 15 cm}}.",
        markScheme: [
          {
            point: "M1: Forms whole secant PB = 2x + 7 and sets up (x + 6)² = x(2x + 7)",
            keywords: ["2x + 7", "x(2x + 7)"],
          },
          {
            point: "M1: Expands both sides accurately to x² + 12x + 36 = 2x² + 7x",
            keywords: ["12x + 36", "2x^2 + 7x"],
          },
          {
            point: "A1: Rearranges to quadratic equation x² − 5x − 36 = 0",
            keywords: ["x^2 - 5x - 36", "x² - 5x - 36", "- 5x - 36"],
          },
          {
            point: "M1: Solves the quadratic, e.g. (x − 9)(x + 4) = 0 or the quadratic formula, and selects the positive root x = 9",
            keywords: ["(x - 9)(x + 4)", "x = 9"],
          },
          {
            point: "A1: Substitutes x = 9 to obtain final tangent length PT = 15 cm",
            keywords: ["15 cm", "= 15"],
          },
        ],
        commonError: "Writing (x + 6)² = x(x + 7) using chord AB instead of whole secant PB = 2x + 7, or stopping at x = 9 without finding PT.",
        difficulty: "challenge",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Measure the **whole** secant from {{P}}: {{PB = PA + AB = 2x + 7}}.",
          "Substitute into {{PT^2 = PA * PB}}, expand both sides, and collect all terms onto one side to form a quadratic.",
          "Factorise {{x^2 - 5x - 36 = 0}}, reject the negative root, and remember to compute {{PT = x + 6}}.",
        ],
        strategy: "Measure every secant from P, then solve the quadratic",
      },
    ],
  },
  {
    id: "mensuration-circles-p4",
    title: "Written Paper 4 — Frustums, Scaling & Tangents Stretch",
    questions: [
      {
        kind: "written",
        id: "mensuration-circles-p4-q01",
        question:
          "A badge is designed as a minor sector {{OAB}} of radius {{18 cm}} whose exact area is {{135 * pi cm^2}}. Work out the central angle {{∠AOB}} in degrees and find the exact **arc length** {{AB}} in terms of {{pi}}.",
        marks: 3,
        modelAnswer:
          "Setting up the sector area formula gives {{(theta/360) * pi * 18^2 = 135 * pi}}. Cancelling {{pi}} leaves {{(324 * theta) / 360 = 135}}, so {{theta / 360 = 135 / 324 = 5 / 12}} and {{theta = (5 / 12) * 360° = 150°}}. The curved arc length is therefore {{(5/12) * 2 * pi * 18 = 15 * pi cm}}.",
        markScheme: [
          {
            point: "M1: Equates (θ/360) × π × 18² = 135π and cancels π (324θ/360 = 135 or θ/360 = 5/12), or uses area = ½ × 18 × arc length",
            keywords: ["324", "5/12", "5 / 12"],
          },
          {
            point: "A1: Solves accurately for central angle θ = 150°",
            keywords: ["150"],
          },
          {
            point: "A1: Calculates exact arc length AB = 15π cm",
            keywords: ["15 * pi", "15π", "15*pi"],
          },
        ],
        commonError: "Forgetting to square the radius (using 18 instead of 324) or adding 2r = 36 when only the arc length was requested.",
        difficulty: "warmup",
        guideRef: "sectors-segments",
        hints: [
          "Equate {{(theta/360) * pi * 18^2 = 135 * pi}} and cancel {{pi}} immediately.",
          "Once you know {{theta/360 = 5/12}}, apply that same fraction to circumference {{2 * pi * 18}}.",
        ],
        strategy: "Cancel π before rearranging",
      },
      {
        kind: "written",
        id: "mensuration-circles-p4-q02",
        question:
          "A flat metal sector has radius {{20 cm}} and central angle {{216°}}. Its two straight edges are welded together with no overlap to form a hollow open cone. Calculate (a) the exact base radius of the cone, (b) the vertical height of the cone, and (c) the exact volume of the cone in terms of {{pi}}.",
        marks: 5,
        modelAnswer:
          "(a) The sector's arc length is {{(216/360) * 2 * pi * 20 = (3/5) * 40 * pi = 24 * pi cm}}. When curled into a cone, this arc becomes the base circumference {{2 * pi * r = 24 * pi}}, giving base radius {{r = 12 cm}}. (b) The sector's radius {{20 cm}} becomes the cone's slant height {{l = 20 cm}}, so by Pythagoras the vertical height is {{h = sqrt(20^2 - 12^2) = sqrt(400 - 144) = sqrt(256) = 16 cm}}. (c) Cone volume is {{(1/3) * pi * 12^2 * 16 = 48 * 16 * pi = 768 * pi cm^3}}.",
        markScheme: [
          {
            point: "M1: Uses 216/360 (= 3/5) to find the sector's arc length 24π cm (or its area 240π cm²)",
            keywords: ["24 * pi", "24π", "24*pi", "3/5"],
          },
          {
            point: "A1: Equates 2πr = 24π (or πr × 20 = 240π) to obtain cone base radius r = 12 cm",
            keywords: ["r = 12", "12 cm"],
          },
          {
            point: "M1: Identifies sector radius 20 cm as slant height l and sets up h = √(20² − 12²)",
            keywords: ["slant height", "400 - 144", "256"],
          },
          {
            point: "A1: Obtains cone vertical height h = 16 cm",
            keywords: ["h = 16", "16 cm"],
          },
          {
            point: "A1: Evaluates exact cone volume (1/3)π × 12² × 16 = 768π cm³",
            keywords: ["768"],
          },
        ],
        commonError: "Treating the sector's radius (20 cm) as the cone's vertical height instead of its slant height l, leading to an incorrect volume.",
        difficulty: "challenge",
        guideRef: "sectors-segments",
        hints: [
          "The curved arc of the sector wraps around to form the cone's base circumference {{2 * pi * r}}.",
          "The straight radius {{20 cm}} of the flat sector becomes the cone's **slant height** {{l}}, not its vertical height {{h}}.",
          "Use Pythagoras {{h = sqrt(l^2 - r^2)}} first, then substitute {{r}} and {{h}} into {{V = (1/3) * pi * r^2 * h}}.",
        ],
        strategy: "Track 2D net lengths onto 3D cone dimensions",
      },
      {
        kind: "written",
        id: "mensuration-circles-p4-q03",
        question:
          "A solid metal sphere of radius {{9 cm}} is melted down and recast with no loss into two solids: a solid cone of base radius {{6 cm}} and vertical height {{15 cm}}, and a solid cylinder of base radius {{6 cm}} and height {{H}}. Calculate the height {{H}} of the cylinder, keeping {{pi}} exact throughout.",
        marks: 4,
        modelAnswer:
          "Sphere volume is {{(4/3) * pi * 9^3 = (4/3) * 729 * pi = 972 * pi cm^3}}. Cone volume is {{(1/3) * pi * 6^2 * 15 = 180 * pi cm^3}}. Subtracting leaves {{972 * pi - 180 * pi = 792 * pi cm^3}} of metal for the cylinder. Equating to cylinder volume {{pi * 6^2 * H = 36 * pi * H}} gives {{36H = 792}}, so {{H = 792 / 36 = 22 cm}}.",
        markScheme: [
          {
            point: "M1: Calculates exact sphere volume (4/3)π × 9³ = 972π cm³",
            keywords: ["972"],
          },
          {
            point: "M1: Calculates exact cone volume (1/3)π × 6² × 15 = 180π cm³",
            keywords: ["180"],
          },
          {
            point: "M1: Subtracts to get cylinder volume 792π and equates 36πH = 792π",
            keywords: ["792", "36"],
          },
          {
            point: "A1: Solves accurately for cylinder height H = 22 cm",
            keywords: ["22 cm", "= 22"],
          },
        ],
        commonError: "Omitting the 1/3 in the cone volume formula (using 540π instead of 180π) or using 4πr² instead of (4/3)πr³ for the sphere.",
        difficulty: "core",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Melting conserves total volume: {{V_\"sphere\" = V_\"cone\" + V_\"cylinder\"}}.",
          "Compute {{V_\"sphere\"}} and {{V_\"cone\"}} as exact multiples of {{pi}}, subtract them, and divide by {{pi * 6^2}}.",
        ],
        strategy: "Conservation of volume with symbolic π",
      },
      {
        kind: "written",
        id: "mensuration-circles-p4-q04",
        question:
          "A solid brass paperweight is shaped as a frustum of a cone with top radius {{3 cm}}, bottom radius {{9 cm}} and vertical height {{8 cm}}. Calculate its exact **total surface area** (curved side plus both flat circular ends) in terms of {{pi}}, showing all similar-triangle and Pythagoras working.",
        marks: 5,
        modelAnswer:
          "Let the removed small top cone have vertical height {{h}}, so the full cone has height {{h + 8}}. By similar triangles, {{3 / 9 = h / (h + 8) => 3h = h + 8 => h = 4 cm}}, giving full cone height {{H = 12 cm}}. By Pythagoras, the small slant height is {{l = sqrt(3^2 + 4^2) = 5 cm}} and the full slant height is {{L = 3 * 5 = 15 cm}}. The curved surface area is {{pi * 9 * 15 - pi * 3 * 5 = 135 * pi - 15 * pi = 120 * pi cm^2}}. Adding the top disc ({{pi * 3^2 = 9 * pi}}) and bottom disc ({{pi * 9^2 = 81 * pi}}) gives total surface area {{120 * pi + 9 * pi + 81 * pi = 210 * pi cm^2}}.",
        markScheme: [
          {
            point: "M1: Sets up 3/9 = h/(h + 8) and finds removed cone height h = 4 cm (and H = 12 cm)",
            keywords: ["h = 4", "4 cm", "12 cm"],
          },
          {
            point: "M1: Uses Pythagoras to find slant heights l = 5 cm and L = 15 cm",
            keywords: ["l = 5", "5 cm", "15 cm"],
          },
          {
            point: "M1: Computes curved surface area 135π − 15π = 120π cm²",
            keywords: ["135", "120"],
          },
          {
            point: "M1: Computes both flat circular end areas (9π and 81π, totalling 90π)",
            keywords: ["81 * pi", "81π", "90 * pi", "90π"],
          },
          {
            point: "A1: Sums all three surfaces to obtain exact total surface area 210π cm²",
            keywords: ["210"],
          },
        ],
        commonError: "Stopping at the curved surface area (120π) or including only the base disc (201π) while forgetting the flat circular top face (9π).",
        difficulty: "challenge",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Complete the missing cone apex and solve {{3 / 9 = h / (h + 8)}} for {{h}}.",
          "Calculate slant heights {{l = sqrt(3^2 + 4^2)}} and {{L = 3l}}, then find curved surface area {{pi * 9 * L - pi * 3 * l}}.",
          "Add BOTH circular ends ({{pi * 3^2}} and {{pi * 9^2}}) for the total surface area of a solid frustum.",
        ],
        strategy: "Ghost cone + Pythagoras + count all three faces",
      },
      {
        kind: "written",
        id: "mensuration-circles-p4-q05",
        question:
          "Two mathematically similar cast-iron statues {{P}} and {{Q}} are made from the same uniform iron. Statue {{P}} has height {{18 cm}}, costs {{£45}} to coat completely in gold leaf at a fixed rate per square centimetre, and has mass {{2.7 kg}}. Statue {{Q}} has height {{24 cm}}. Calculate (a) the cost of coating statue {{Q}} in gold leaf, and (b) the mass of statue {{Q}} in kilograms.",
        marks: 4,
        modelAnswer:
          "The linear scale factor from {{P}} to {{Q}} is {{k = 24 / 18 = 4 / 3}}. (a) Gold leaf covers surface area, which scales by {{k^2 = (4 / 3)^2 = 16 / 9}}, so coating statue {{Q}} costs {{£45 * (16 / 9) = £80}}. (b) Because both statues use the same uniform iron, mass scales with volume by {{k^3 = (4 / 3)^3 = 64 / 27}}, giving mass {{2.7 * (64 / 27) = 0.1 * 64 = 6.4 kg}}.",
        markScheme: [
          {
            point: "M1: Finds the linear scale factor k = 24/18 (= 4/3)",
            keywords: ["4/3", "4 / 3"],
          },
          {
            point: "A1: Squares k to get k² = 16/9 and finds gold-leaf cost £80",
            keywords: ["16/9", "16 / 9", "80"],
          },
          {
            point: "M1: Cubes k to obtain volume/mass scale factor k³ = 64/27",
            keywords: ["64/27", "64 / 27"],
          },
          {
            point: "A1: Multiplies 2.7 × 64/27 to obtain mass 6.4 kg",
            keywords: ["6.4"],
          },
        ],
        commonError: "Scaling the gold-leaf coating cost linearly (£60) instead of by k², or scaling mass by k² (4.8 kg) instead of k³.",
        difficulty: "core",
        guideRef: "area-volume-similarity",
        hints: [
          "Simplify the linear scale factor {{k = 24 / 18 = 4 / 3}} first.",
          "Coating covers **surface area** (scales by {{k^2}}), while mass of uniform material scales with **volume** ({{k^3}}).",
        ],
        strategy: "Match physical quantity to dimension (k, k², k³)",
      },
      {
        kind: "written",
        id: "mensuration-circles-p4-q06",
        question:
          "An inverted right circular cone of vertical height {{24 cm}} is completely full of oil. Oil drains out through a small hole at the bottom vertex at a constant volume rate. After {{19 minutes}}, the depth of oil left in the cone has fallen from {{24 cm}} to {{16 cm}}. Assuming the drain rate remains constant, work out how many **more** minutes it takes for the remaining oil to drain completely.",
        marks: 4,
        modelAnswer:
          "The oil remaining in the inverted cone forms a smaller cone mathematically similar to the full cone, with linear scale factor {{k = 16 / 24 = 2 / 3}}. The remaining oil therefore occupies {{k^3 = (2 / 3)^3 = 8 / 27}} of the full cone's volume. Consequently, the fraction of oil that has already drained is {{1 - 8/27 = 19/27}}. Since {{19/27}} of the volume took {{19 minutes}} at a constant rate, {{1/27}} drains every {{1 minute}} (total drain time {{27 minutes}}). The remaining {{8/27}} of the oil will therefore take {{8 minutes}} to drain.",
        markScheme: [
          {
            point: "M1: Finds linear ratio of remaining cone to full cone: k = 16/24 = 2/3",
            keywords: ["2/3", "2 / 3"],
          },
          {
            point: "M1: Cubes k to find remaining volume fraction k³ = 8/27",
            keywords: ["8/27", "8 / 27"],
          },
          {
            point: "M1: Subtracts from 1 to show 19/27 drained in 19 minutes (1/27 per minute, or total time 27 minutes)",
            keywords: ["19/27", "19 / 27", "1 minute", "27 minutes"],
          },
          {
            point: "A1: Concludes remaining oil takes 8 more minutes",
            keywords: ["8 minutes", "= 8"],
          },
        ],
        commonError: "Assuming drain time is proportional to depth dropped (8 cm in 19 minutes → 16 cm in 38 minutes), ignoring that volume scales as k³.",
        difficulty: "challenge",
        guideRef: "area-volume-similarity",
        hints: [
          "The remaining oil is a similar cone of height {{16 cm}} inside the full cone of height {{24 cm}} — find linear ratio {{k = 16 / 24}}.",
          "Cube {{k}} to find what fraction of the full **volume** still remains, and subtract from {{1}} to find the fraction that drained in {{19 minutes}}.",
          "Because the drain rate is constant, time is directly proportional to **volume**, not depth!",
        ],
        strategy: "Compare remaining similar cone volume with drained frustum volume",
      },
      {
        kind: "written",
        id: "mensuration-circles-p4-q07",
        question:
          "Points {{A, B, C, D}} lie in order around a circle with centre {{O}}, with {{O}} strictly inside triangle {{ACD}}. Side {{AB}} is extended past {{B}} to {{E}} so that {{∠CBE = 68°}}. Given {{∠OAD = 31°}}, calculate {{∠COD}}, giving a geometric reason for every stage of your working.",
        marks: 4,
        modelAnswer:
          "Along straight line {{ABE}}, {{∠ABC = 180° - 68° = 112°}} (angles on a straight line sum to {{180°}}). Because {{ABCD}} is a cyclic quadrilateral, *opposite angles of a cyclic quadrilateral sum to {{180°}}*, giving {{∠ADC = 180° - 112° = 68°}}. Since {{OA = OD}} (radii are equal), triangle {{OAD}} is isosceles so {{∠ODA = 31°}}, leaving {{∠ODC = 68° - 31° = 37°}}. Since {{OD = OC}} (radii are equal), triangle {{ODC}} is isosceles with {{∠OCD = 37°}}, so angles in a triangle give {{∠COD = 180° - 74° = 106°}}.",
        markScheme: [
          {
            point: "M1: Finds ∠ABC = 112° and uses 'opposite angles of a cyclic quadrilateral sum to 180°' to get ∠ADC = 68° (or 'exterior angle of a cyclic quadrilateral = interior opposite angle')",
            keywords: ["112", "cyclic quadrilateral"],
          },
          {
            point: "M1: Uses equal radii / isosceles triangle OAD to find ∠ODA = 31°, then ∠ODC = 37° (or ∠AOD = 118°)",
            keywords: ["37", "isosceles", "radii"],
          },
          {
            point: "M1: Uses equal radii OD = OC in isosceles triangle ODC to state ∠OCD = 37° (or ∠AOC = 2 × 68° = 136°, 'angle at the centre is twice the angle at the circumference')",
            keywords: ["od = oc", "∠ocd = 37", "74"],
          },
          {
            point: "A1: Correct final angle ∠COD = 106°",
            keywords: ["106"],
          },
        ],
        commonError: "Forgetting to state 'radii are equal' / 'isosceles triangle', or assuming ∠OCD equals ∠OAD = 31° by false symmetry.",
        difficulty: "core",
        guideRef: "circle-theorems-angles",
        hints: [
          "Find {{∠ABC}} on straight line {{ABE}}, then use cyclic quadrilateral {{ABCD}} to find {{∠ADC}}.",
          "Mark equal radii {{OA = OD = OC}} to split {{∠ADC}} via isosceles triangles {{OAD}} and {{ODC}}.",
        ],
        strategy: "Cyclic quad exterior angle + mark all radii equal",
      },
      {
        kind: "written",
        id: "mensuration-circles-p4-q08",
        question:
          "Points {{A, B, C, D}} lie in order around a circle, and chords {{AC}} and {{BD}} intersect inside the circle at {{X}}. Prove clearly that triangle {{AXB}} is mathematically similar to triangle {{DXC}}, and hence prove that {{AX * XC = BX * XD}}.",
        marks: 4,
        modelAnswer:
          "Compare triangles {{AXB}} and {{DXC}}: first, {{∠BAX = ∠CDX}} (i.e. {{∠BAC = ∠BDC}}) because *angles in the same segment are equal* (both stand on arc {{BC}}). Second, {{∠ABX = ∠DCX}} (i.e. {{∠ABD = ∠ACD}}) because *angles in the same segment are equal* (both stand on arc {{AD}}), and {{∠AXB = ∠DXC}} since *vertically opposite angles are equal*. Because all three pairs of corresponding angles match (AAA), {{△AXB}} is similar to {{△DXC}}. Equating ratios of corresponding sides gives {{AX / DX = BX / XC}}. Cross-multiplying yields {{AX * XC = BX * XD}}.",
        markScheme: [
          {
            point: "B1: States one pair of equal circumference angles citing 'angles in the same segment are equal'",
            keywords: ["same segment"],
          },
          {
            point: "B1: Establishes a second pair of equal angles (second same-segment pair or 'vertically opposite angles are equal')",
            keywords: ["vertically opposite", "∠abx = ∠dcx", "∠abd = ∠acd"],
          },
          {
            point: "M1: Concludes triangles are similar (AAA) and writes matching side ratio AX/DX = BX/XC (or an equivalent, e.g. AX/BX = DX/XC)",
            keywords: ["aaa", "ax / dx", "ax/dx", "corresponding sides"],
          },
          {
            point: "A1: Cross-multiplies the proportion accurately to conclude AX × XC = BX × XD",
            keywords: ["cross-multiplying", "cross multiply", "cross-multiply"],
          },
        ],
        commonError: "Mismatching corresponding sides (writing AX/XC = BX/XD, which pairs A with C) or writing 'bowtie angles' instead of 'angles in the same segment are equal'.",
        difficulty: "challenge",
        guideRef: "circle-theorems-angles",
        hints: [
          "Identify which chords subtend pairs of equal angles in {{△AXB}} and {{△DXC}} using *angles in the same segment are equal*.",
          "Match corresponding vertices carefully ({{A ↔ D}}, {{B ↔ C}}, {{X ↔ X}}) before writing the side-length ratio.",
          "Cross-multiply {{AX / DX = BX / XC}} to obtain the intersecting chords product.",
        ],
        strategy: "Prove AAA similarity, then match sides opposite equal angles",
      },
      {
        kind: "written",
        id: "mensuration-circles-p4-q09",
        question:
          "Line {{SAT}} is a tangent to a circle at {{A}}. Points {{A, B, C, D}} lie in order around the circle, with {{B}} closest to ray {{AT}}. Given that acute {{∠BAT = 54°}} and {{∠BCD = 112°}}, calculate {{∠ABD}}, giving a full geometric reason for every stage of your working.",
        marks: 4,
        modelAnswer:
          "By the *alternate segment theorem*, the angle between tangent {{AT}} and chord {{AB}} equals the angle subtended by chord {{AB}} in the alternate segment, so {{∠ADB = 54°}}. Next, {{ABCD}} is a cyclic quadrilateral, and *opposite angles of a cyclic quadrilateral sum to {{180°}}*, giving {{∠BAD = 180° - 112° = 68°}}. Finally, angles in triangle {{ABD}} sum to {{180°}}, so {{∠ABD = 180° - 68° - 54° = 58°}} (equivalently {{∠ACB = 54° => ∠ACD = 112° - 54° = 58° = ∠ABD}} by *angles in the same segment*).",
        markScheme: [
          {
            point: "B1: Uses the alternate segment theorem to state ∠ADB = 54° (or ∠ACB = 54°, or ∠ABD = ∠DAS)",
            keywords: ["alternate segment"],
          },
          {
            point: "M1: Uses 'opposite angles of a cyclic quadrilateral sum to 180°' to find ∠BAD = 68° (or finds ∠ACD = 112° − 54° = 58°)",
            keywords: ["cyclic quadrilateral", "68", "∠acd"],
          },
          {
            point: "M1: Applies angle sum of triangle ABD (or 'angles in the same segment are equal', or angles on straight line SAT: ∠DAS = 180° − 54° − 68° = 58°)",
            keywords: ["triangle", "same segment"],
          },
          {
            point: "A1: Correct final answer ∠ABD = 58°",
            keywords: ["58"],
          },
        ],
        commonError: "Assuming ∠BAD + ∠BAT = 90° (which only holds if AD is a diameter) or naming the alternate segment theorem informally.",
        difficulty: "core",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Use the **alternate segment theorem** on tangent {{AT}} and chord {{AB}} to find {{∠ADB}} (or {{∠ACB}}).",
          "Use cyclic quadrilateral {{ABCD}} to find {{∠BAD}}, then apply the angle sum of triangle {{ABD}}.",
        ],
        strategy: "Alternate segment theorem + cyclic quadrilateral",
      },
      {
        kind: "written",
        id: "mensuration-circles-p4-q10",
        question:
          "From an external point {{P}}, tangent {{PT}} touches a circle at {{T}} and secant {{PAB}} cuts the circle at {{A}} and {{B}} ({{A}} closer to {{P}}). (a) By proving that triangle {{PTA}} is mathematically similar to triangle {{PBT}}, prove that {{PT^2 = PA * PB}}, stating a geometric reason for each pair of equal angles. (b) Hence, given {{PT = 15 cm}} and {{PA = 9 cm}}, find the length of chord {{AB}}.",
        marks: 5,
        modelAnswer:
          "(a) Compare {{△PTA}} and {{△PBT}}: angle {{∠TPA = ∠BPT}} is a shared common angle at {{P}}, and {{∠PTA = ∠PBT}} by the *alternate segment theorem* (angle between tangent {{PT}} and chord {{TA}} equals the angle in the alternate segment). Therefore the third angles are equal, so {{△PTA}} is similar to {{△PBT}} (AAA). Matching corresponding sides opposite equal angles gives {{PT / PB = PA / PT}}, and cross-multiplying yields {{PT^2 = PA * PB}}. (b) Substituting {{PT = 15}} and {{PA = 9}} gives {{225 = 9 * PB}}, so {{PB = 25 cm}}. Subtracting gives chord length {{AB = PB - PA = 25 - 9 = 16 cm}}.",
        markScheme: [
          {
            point: "B1: Identifies shared / common angle ∠TPA = ∠BPT at P",
            keywords: ["common angle", "shared angle", "shared"],
          },
          {
            point: "B1: States ∠PTA = ∠PBT citing the 'alternate segment theorem'",
            keywords: ["alternate segment"],
          },
          {
            point: "M1: Concludes AAA similarity and writes corresponding ratio PT/PB = PA/PT (or an equivalent, e.g. PT/PA = PB/PT)",
            keywords: ["pt / pb", "pt/pb", "aaa"],
          },
          {
            point: "M1: Deduces PT² = PA × PB and solves 225 = 9 × PB to obtain whole secant PB = 25 cm",
            keywords: ["225", "25 cm", "= 25"],
          },
          {
            point: "A1: Subtracts PA from PB to obtain final chord length AB = 16 cm",
            keywords: ["16 cm", "= 16"],
          },
        ],
        commonError: "Writing PT/PB = TA/PT with mismatched sides, or stopping at PB = 25 cm instead of subtracting PA = 9 cm to give chord AB = 16 cm.",
        difficulty: "challenge",
        guideRef: "tangents-alternate-chords",
        hints: [
          "In {{△PTA}} and {{△PBT}}, spot the shared angle at {{P}} and use the **alternate segment theorem** on tangent {{PT}} and chord {{TA}}.",
          "Write the side ratio carefully: sides opposite {{∠PAT}} and {{∠PTB}} give {{PT / PB}}, while sides opposite {{∠PBT}} and {{∠PTA}} give {{PA / PT}}.",
          "In part (b), solve {{15^2 = 9 * PB}} for the **whole** secant {{PB}}, then subtract {{PA = 9 cm}} for chord {{AB}}.",
        ],
        strategy: "Alternate segment similarity proof → Out × Whole",
      },
    ],
  },
];
