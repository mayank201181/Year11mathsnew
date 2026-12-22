import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "mensuration-circles-m1",
    title: "MCQ Paper 1 — Core Mensuration, Similarity & Circle Angles",
    questions: [
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q01",
        question: "A sector of a circle has radius {{9 cm}} and central angle {{80°}}. Find the exact length of its arc.",
        options: ["{{4 * pi + 18 cm}}", "{{4 * pi cm}}", "{{18 * pi cm}}", "{{2 * pi cm}}"],
        answerIndex: 1,
        explanation:
          "Arc length {{= (80/360) * 2 * pi * 9 = (2/9) * 18 * pi = 4 * pi cm}}. {{18 * pi cm}} is the sector area {{(80/360) * pi * 9^2}}, and {{4 * pi + 18 cm}} is the full perimeter.",
        difficulty: "warmup",
        guideRef: "sectors-segments",
        hints: ["Arc length is the fraction {{theta/360}} of the circumference {{2 * pi * r}}."],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q02",
        question: "A sector has radius {{10 cm}} and sector angle {{108°}}. Find the exact **perimeter** of the sector.",
        options: ["{{6 * pi + 20 cm}}", "{{30 * pi + 20 cm}}", "{{6 * pi cm}}", "{{6 * pi + 10 cm}}"],
        answerIndex: 0,
        explanation:
          "Arc length {{= (108/360) * 2 * pi * 10 = 0.3 * 20 * pi = 6 * pi cm}}. Adding **both** straight radii ({{10 + 10 = 20 cm}}) gives {{6 * pi + 20 cm}}. {{6 * pi cm}} forgets the two straight edges.",
        difficulty: "core",
        guideRef: "sectors-segments",
        hints: [
          "Find the curved arc length {{(108/360) * 2 * pi * 10}} first.",
          "Remember a sector boundary also includes two straight radii of length {{10 cm}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q03",
        question:
          "Sector {{OAB}} of a circle has radius {{8 cm}} and central angle {{90°}}. Find the exact area of the minor segment bounded by chord {{AB}} and arc {{AB}}.",
        options: ["{{16 * pi - 64 cm^2}}", "{{4 * pi - 32 cm^2}}", "{{16 * pi - 32 cm^2}}", "{{16 * pi cm^2}}"],
        answerIndex: 2,
        explanation:
          "Sector area {{= (90/360) * pi * 8^2 = 16 * pi cm^2}}, and right-angled triangle {{OAB}} has area {{(1/2) * 8 * 8 = 32 cm^2}}, leaving {{16 * pi - 32 cm^2}}. {{16 * pi - 64 cm^2}} forgets the {{1/2}} in the triangle area.",
        difficulty: "core",
        guideRef: "sectors-segments",
        hints: [
          "Segment area = sector area minus triangle {{OAB}} area.",
          "Sector area is a quarter of {{pi * 8^2}}; triangle area is {{(1/2) * 8 * 8 * sin(90°)}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q04",
        question:
          "A right circular cone has base radius {{6 cm}} and vertical height {{8 cm}}. What is its exact **curved** surface area?",
        options: ["{{96 * pi cm^2}}", "{{48 * pi cm^2}}", "{{84 * pi cm^2}}", "{{60 * pi cm^2}}"],
        answerIndex: 3,
        explanation:
          "By Pythagoras, slant height {{l = sqrt(6^2 + 8^2) = 10 cm}}, so curved surface area {{= pi * r * l = pi * 6 * 10 = 60 * pi cm^2}}. {{48 * pi cm^2}} wrongly uses the vertical height {{8}} instead of slant height {{10}}.",
        difficulty: "warmup",
        guideRef: "cones-spheres-frustums",
        hints: ["Curved surface area is {{pi * r * l}} — use Pythagoras {{l = sqrt(r^2 + h^2)}} first."],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q05",
        question: "Find the exact **total** surface area of a **solid hemisphere** of radius {{6 cm}}.",
        options: ["{{288 * pi cm^2}}", "{{108 * pi cm^2}}", "{{144 * pi cm^2}}", "{{72 * pi cm^2}}"],
        answerIndex: 1,
        explanation:
          "A solid hemisphere has curved dome {{2 * pi * r^2 = 72 * pi}} **plus** flat circular base {{pi * r^2 = 36 * pi}}, giving {{3 * pi * 6^2 = 108 * pi cm^2}}. {{72 * pi cm^2}} forgets the flat base.",
        difficulty: "core",
        guideRef: "cones-spheres-frustums",
        hints: [
          "How many surfaces does a **solid** hemisphere have?",
          "Add the curved dome {{2 * pi * r^2}} and the circular base {{pi * r^2}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q06",
        question:
          "A solid metal sphere of radius {{3 cm}} is melted down and recast into a solid cone of base radius {{6 cm}} with no waste. What is the vertical height of the cone?",
        options: ["{{1.5 cm}}", "{{3 cm}}", "{{9 cm}}", "{{1 cm}}"],
        answerIndex: 1,
        explanation:
          "Sphere volume {{= (4/3) * pi * 3^3 = 36 * pi cm^3}}. Equating to cone volume {{(1/3) * pi * 6^2 * h = 12 * pi * h}} gives {{12h = 36 => h = 3 cm}}. {{1 cm}} omits the {{1/3}} factor in the cone volume formula.",
        difficulty: "core",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Melting preserves **volume**: equate {{(4/3) * pi * 3^3}} and {{(1/3) * pi * 6^2 * h}}.",
          "Divide both sides by {{pi}} before solving for {{h}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q07",
        question:
          "Two mathematically similar jugs have heights {{10 cm}} and {{15 cm}}. The smaller jug has capacity {{240 ml}}. Find the capacity of the larger jug.",
        options: ["{{360 ml}}", "{{720 ml}}", "{{810 ml}}", "{{540 ml}}"],
        answerIndex: 2,
        explanation:
          "Linear scale factor {{k = 15/10 = 3/2}}, so volume scale factor {{k^3 = (3/2)^3 = 27/8}}. Capacity {{= 240 * (27/8) = 810 ml}}. {{360 ml}} multiplies by {{k}} and {{540 ml}} multiplies by {{k^2}}.",
        difficulty: "warmup",
        guideRef: "area-volume-similarity",
        hints: ["Find linear scale factor {{k = 15/10}}, then cube it for capacity ({{k^3}})."],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q08",
        question:
          "Two similar cylinders have curved surface areas {{32 cm^2}} and {{72 cm^2}}. The larger cylinder has volume {{270 cm^3}}. What is the volume of the smaller cylinder?",
        options: ["{{60 cm^3}}", "{{180 cm^3}}", "{{120 cm^3}}", "{{80 cm^3}}"],
        answerIndex: 3,
        explanation:
          "Area ratio {{32/72 = 4/9}}, so linear ratio {{k = sqrt(4/9) = 2/3}} and volume ratio {{k^3 = (2/3)^3 = 8/27}}. Smaller volume {{= 270 * (8/27) = 80 cm^3}}. {{120 cm^3}} multiplies directly by the area ratio {{4/9}}.",
        difficulty: "core",
        guideRef: "area-volume-similarity",
        hints: [
          "Simplify {{32 / 72}} first to reveal perfect squares.",
          "Take the square root to get {{k}}, then cube {{k}} to scale volume.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q09",
        question:
          "Points {{A, B, C}} lie on a circle with centre {{O}}, with {{C}} on the major arc {{AB}}. Given {{∠AOB = 136°}}, find {{∠ACB}}.",
        diagram:
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 160" role="img" aria-label="Circle with centre O, angle AOB equal to 136 degrees, and point C on the major arc"><circle cx="110" cy="82" r="62" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><circle cx="110" cy="82" r="3" fill="#0f172a"/><polyline points="52.5,105.2 110,82 167.5,105.2" fill="none" stroke="#dc2626" stroke-width="2"/><polyline points="52.5,105.2 118,20.5 167.5,105.2" fill="none" stroke="#1e293b" stroke-width="1.8"/><text x="110" y="74" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">O</text><text x="110" y="102" font-size="11" font-weight="bold" fill="#dc2626" text-anchor="middle">136°</text><text x="39" y="112" font-size="12" font-weight="bold" fill="#0f172a">A</text><text x="173" y="112" font-size="12" font-weight="bold" fill="#0f172a">B</text><text x="120" y="15" font-size="12" font-weight="bold" fill="#0f172a">C</text></svg>',
        options: ["{{44°}}", "{{68°}}", "{{22°}}", "{{136°}}"],
        answerIndex: 1,
        explanation:
          "The angle at the centre is twice the angle at the circumference subtended by the same arc, so {{∠ACB = 136° / 2 = 68°}}. {{44°}} wrongly subtracts {{136°}} from {{180°}} as if {{OACB}} were a cyclic quadrilateral.",
        difficulty: "warmup",
        guideRef: "circle-theorems-angles",
        hints: ["Use *the angle at the centre is twice the angle at the circumference*."],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q10",
        question:
          "{{AB}} is a diameter of a circle with centre {{O}}, and {{C}} lies on the circumference. Given {{∠CAB = 37°}}, find {{∠CBA}}.",
        options: ["{{63°}}", "{{37°}}", "{{74°}}", "{{53°}}"],
        answerIndex: 3,
        explanation:
          "Because {{AB}} is a diameter, {{∠ACB = 90°}} (*the angle in a semicircle is {{90°}}*). Angles in {{△ABC}} give {{∠CBA = 180° - 90° - 37° = 53°}}. {{37°}} falsely assumes {{CA = CB}}.",
        difficulty: "core",
        guideRef: "circle-theorems-angles",
        hints: [
          "What angle does a diameter subtend at the circumference?",
          "Since {{∠ACB = 90°}}, use the angle sum of triangle {{ABC}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q11",
        question:
          "{{ABCD}} is a cyclic quadrilateral in which {{∠DAB = (2x + 15)°}} and {{∠BCD = (3x - 10)°}}. Find the value of {{x}}.",
        options: ["{{37}}", "{{25}}", "{{71}}", "{{35}}"],
        answerIndex: 3,
        explanation:
          "Opposite angles of a cyclic quadrilateral sum to {{180°}}: {{(2x + 15) + (3x - 10) = 180 => 5x + 5 = 180 => x = 35}}. Setting the opposite angles equal gives the trap value {{25}}.",
        difficulty: "core",
        guideRef: "circle-theorems-angles",
        hints: [
          "{{∠DAB}} and {{∠BCD}} are opposite vertices of cyclic quadrilateral {{ABCD}}.",
          "Solve {{(2x + 15) + (3x - 10) = 180}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q12",
        question:
          "Line {{PT}} is a tangent to a circle with centre {{O}}, touching the circle at {{T}}. Given {{∠OPT = 28°}}, find {{∠POT}}.",
        options: ["{{152°}}", "{{28°}}", "{{62°}}", "{{56°}}"],
        answerIndex: 2,
        explanation:
          "A tangent is perpendicular to the radius at the point of contact, so {{∠OTP = 90°}}. In {{△OTP}}, {{∠POT = 180° - 90° - 28° = 62°}}. {{152°}} forgets the {{90°}} angle at {{T}}.",
        difficulty: "warmup",
        guideRef: "tangents-alternate-chords",
        hints: ["What is the angle {{∠OTP}} between tangent {{PT}} and radius {{OT}}?"],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q13",
        question:
          "From an external point {{P}}, two tangents {{PA}} and {{PB}} touch a circle at {{A}} and {{B}}. Given {{∠APB = 48°}}, find {{∠PAB}}.",
        diagram:
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 150" role="img" aria-label="External point P with two tangents PA and PB to a circle and chord AB, angle APB equal to 48 degrees"><circle cx="155" cy="75" r="50" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><line x1="30" y1="75" x2="135" y2="29" stroke="#dc2626" stroke-width="2"/><line x1="30" y1="75" x2="135" y2="121" stroke="#dc2626" stroke-width="2"/><line x1="135" y1="29" x2="135" y2="121" stroke="#1e293b" stroke-width="1.8"/><text x="18" y="79" font-size="12" font-weight="bold" fill="#0f172a">P</text><text x="132" y="21" font-size="12" font-weight="bold" fill="#0f172a">A</text><text x="132" y="137" font-size="12" font-weight="bold" fill="#0f172a">B</text><text x="65" y="79" font-size="11" font-weight="bold" fill="#dc2626">48°</text></svg>',
        options: ["{{42°}}", "{{48°}}", "{{132°}}", "{{66°}}"],
        answerIndex: 3,
        explanation:
          "Tangents from an external point are equal in length ({{PA = PB}}), so {{△PAB}} is isosceles and {{∠PAB = (180° - 48°) / 2 = 66°}}. {{132°}} forgets to divide by {{2}}.",
        difficulty: "core",
        guideRef: "tangents-alternate-chords",
        hints: [
          "What do you know about the lengths {{PA}} and {{PB}}?",
          "Triangle {{PAB}} is isosceles with apex angle {{48°}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q14",
        question:
          "Chords {{AB}} and {{CD}} intersect inside a circle at {{P}}. Given {{AP = 5 cm}}, {{PB = 12 cm}} and {{CP = 4 cm}}, find the **total length of chord {{CD}}**.",
        options: ["{{13 cm}}", "{{20 cm}}", "{{19 cm}}", "{{15 cm}}"],
        answerIndex: 2,
        explanation:
          "By the intersecting chords theorem {{AP * PB = CP * PD}}, {{5 * 12 = 4 * PD => PD = 15 cm}}. Therefore the whole chord {{CD = CP + PD = 4 + 15 = 19 cm}}. {{15 cm}} stops at {{PD}} instead of finding {{CD}}.",
        difficulty: "core",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Use {{AP * PB = CP * PD}} to calculate {{PD}}.",
          "Read carefully: add {{CP + PD}} for the whole chord {{CD}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q15",
        question:
          "A frustum is made by removing a small cone of base radius {{2 cm}} and vertical height {{3 cm}} from the top of a mathematically similar large cone of base radius {{6 cm}}. Find the exact volume of the frustum.",
        options: ["{{108 * pi cm^3}}", "{{96 * pi cm^3}}", "{{104 * pi cm^3}}", "{{72 * pi cm^3}}"],
        answerIndex: 2,
        explanation:
          "Linear ratio {{2 : 6 = 1 : 3}}, so the full cone has height {{H = 3 * 3 = 9 cm}} and volume {{(1/3) * pi * 6^2 * 9 = 108 * pi cm^3}}. Subtracting the small cone {{(1/3) * pi * 2^2 * 3 = 4 * pi cm^3}} gives {{104 * pi cm^3}}. {{72 * pi cm^3}} wrongly treats the frustum as a cone of height {{9 - 3 = 6 cm}}.",
        difficulty: "challenge",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Use the radius ratio {{6 / 2 = 3}} to find the height {{H}} of the full cone.",
          "Calculate {{V_\"large\" = (1/3) * pi * 6^2 * H}} and {{V_\"small\" = (1/3) * pi * 2^2 * 3}}.",
          "Subtract {{V_\"small\"}} from {{V_\"large\"}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q16",
        question:
          "Two mathematically similar pentagons have perimeters {{24 cm}} and {{60 cm}}. The smaller pentagon has area {{20 cm^2}}. Find the area of the larger pentagon.",
        options: ["{{125 cm^2}}", "{{50 cm^2}}", "{{312.5 cm^2}}", "{{80 cm^2}}"],
        answerIndex: 0,
        explanation:
          "The linear scale factor is {{k = 60 / 24 = 5 / 2}}, so the area scale factor is {{k^2 = 25 / 4 = 6.25}}. Larger area {{= 20 * 6.25 = 125 cm^2}}. {{50 cm^2}} multiplies by the linear factor {{k = 2.5}} instead of squaring it, while {{312.5 cm^2}} wrongly cubes {{k}}.",
        difficulty: "warmup",
        guideRef: "area-volume-similarity",
        hints: ["Find the linear scale factor {{k = 60 / 24}}, then multiply the area by {{k^2}}."],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q17",
        question:
          "A sector of a circle has central angle {{144°}} and exact arc length {{12 * pi cm}}. What is the **radius** of the circle?",
        options: ["{{30 cm}}", "{{15 cm}}", "{{10 cm}}", "{{6 cm}}"],
        answerIndex: 1,
        explanation:
          "Since {{144 / 360 = 2 / 5}}, setting {{(2/5) * 2 * pi * r = 12 * pi}} gives {{(4/5) * r = 12 => r = 15 cm}}. {{30 cm}} forgets the factor {{2}} in {{2 * pi * r}} and finds the diameter instead of the radius.",
        difficulty: "core",
        guideRef: "sectors-segments",
        hints: [
          "Simplify {{144 / 360 = 2 / 5}} and equate {{(2/5) * 2 * pi * r = 12 * pi}}.",
          "Cancel {{pi}} from both sides before solving for {{r}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q18",
        question:
          "Two mathematically similar solid cylinders have base radii {{4 cm}} and {{6 cm}}. The smaller cylinder has total surface area {{96 * pi cm^2}}. Find the exact total surface area of the larger cylinder.",
        options: ["{{216 * pi cm^2}}", "{{144 * pi cm^2}}", "{{324 * pi cm^2}}", "{{192 * pi cm^2}}"],
        answerIndex: 0,
        explanation:
          "Linear scale factor {{k = 6 / 4 = 3 / 2}}, so surface-area scale factor {{k^2 = 9 / 4}}. Larger surface area {{= 96 * pi * (9 / 4) = 216 * pi cm^2}}. {{144 * pi cm^2}} scales by {{k}} and {{324 * pi cm^2}} scales by the volume factor {{k^3}}.",
        difficulty: "core",
        guideRef: "area-volume-similarity",
        hints: [
          "Find the linear ratio {{k = 6 / 4 = 3 / 2}}.",
          "Surface area scales by {{k^2 = (3/2)^2 = 9 / 4}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q19",
        question:
          "Points {{A, B, C, D}} lie in order around a circle such that {{∠BAD = 82°}} and {{∠ABC = 109°}}. Find the value of {{∠BCD - ∠ADC}}.",
        options: ["{{27°}}", "{{71°}}", "{{98°}}", "{{11°}}"],
        answerIndex: 0,
        explanation:
          "Opposite angles of cyclic quadrilateral {{ABCD}} sum to {{180°}}, so {{∠BCD = 180° - 82° = 98°}} and {{∠ADC = 180° - 109° = 71°}}. Their difference is {{98° - 71° = 27°}}. {{98°}} and {{71°}} stop after finding only one opposite angle.",
        difficulty: "core",
        guideRef: "circle-theorems-angles",
        hints: [
          "Use *opposite angles of a cyclic quadrilateral sum to {{180°}}* to find {{∠BCD}} and {{∠ADC}}.",
          "Subtract {{∠ADC}} from {{∠BCD}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m1-q20",
        question:
          "A circle has centre {{O}} and radius {{9 cm}}. From an external point {{P}}, tangent {{PT}} touches the circle at {{T}}, and {{OP = 15 cm}}. Find the length of tangent {{PT}}.",
        options: ["{{12 cm}}", "{{sqrt(306) cm}}", "{{6 cm}}", "{{18 cm}}"],
        answerIndex: 0,
        explanation:
          "A tangent is perpendicular to the radius at the point of contact, so {{∠OTP = 90°}} and {{OP = 15 cm}} is the hypotenuse. By Pythagoras, {{PT = sqrt(15^2 - 9^2) = sqrt(144) = 12 cm}}. {{sqrt(306) cm}} wrongly adds {{15^2 + 9^2}} as if {{PT}} were the hypotenuse.",
        difficulty: "core",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Angle {{∠OTP = 90°}} (tangent perpendicular to radius), so {{OP = 15 cm}} is the hypotenuse.",
          "Use Pythagoras: {{PT = sqrt(15^2 - 9^2)}}.",
        ],
      },
    ],
  },
  {
    id: "mensuration-circles-m2",
    title: "MCQ Paper 2 — Segments, Frustums & Multi-Step Circle Theorems",
    questions: [
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q01",
        question:
          "A sector of a circle of radius {{15 cm}} has arc length {{10 * pi cm}}. What is the exact area of this sector?",
        options: ["{{50 * pi cm^2}}", "{{75 * pi cm^2}}", "{{25 * pi cm^2}}", "{{150 * pi cm^2}}"],
        answerIndex: 1,
        explanation:
          "Since {{(theta/360) * 2 * pi * 15 = 10 * pi}}, the fraction {{theta/360 = 10/30 = 1/3}}. Sector area {{= (1/3) * pi * 15^2 = 75 * pi cm^2}}. {{150 * pi cm^2}} forgets the factor {{1/2}} in {{A = (1/2) * r * L}}.",
        difficulty: "core",
        guideRef: "sectors-segments",
        hints: [
          "Find what fraction of the full circumference {{2 * pi * 15 = 30 * pi}} the arc {{10 * pi}} represents.",
          "Take that same fraction of the circle's area {{pi * 15^2}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q02",
        question:
          "Find the exact area of the minor segment of a circle of radius {{6 cm}} subtended by a central angle of {{60°}}.",
        options: ["{{6 * pi - 18 * sqrt(3) cm^2}}", "{{6 * pi - 9 cm^2}}", "{{6 * pi - 9 * sqrt(3) cm^2}}", "{{12 * pi - 9 * sqrt(3) cm^2}}"],
        answerIndex: 2,
        explanation:
          "Sector area {{= (60/360) * pi * 6^2 = 6 * pi cm^2}}. Triangle area {{= (1/2) * 6 * 6 * sin(60°) = 18 * (sqrt(3)/2) = 9 * sqrt(3) cm^2}}, giving {{6 * pi - 9 * sqrt(3) cm^2}}. {{6 * pi - 9 cm^2}} uses {{1/2}} instead of {{sqrt(3)/2}} for {{sin(60°)}}.",
        difficulty: "core",
        guideRef: "sectors-segments",
        hints: [
          "Sector area {{= (60/360) * pi * 36}}.",
          "Recall the exact value {{sin(60°) = sqrt(3)/2}} for {{(1/2) * r^2 * sin(60°)}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q03",
        question:
          "A **solid** cone has base **diameter** {{16 cm}} and vertical height {{15 cm}}. Find its exact **total** surface area.",
        options: ["{{200 * pi cm^2}}", "{{136 * pi cm^2}}", "{{320 * pi cm^2}}", "{{184 * pi cm^2}}"],
        answerIndex: 0,
        explanation:
          "Radius {{r = 8 cm}} and slant height {{l = sqrt(8^2 + 15^2) = 17 cm}}. Total SA {{= pi * 8 * 17 + pi * 8^2 = 136 * pi + 64 * pi = 200 * pi cm^2}}. {{136 * pi cm^2}} omits the circular base {{pi * r^2}}.",
        difficulty: "core",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Halve the diameter first ({{r = 8 cm}}), then find slant height {{l = sqrt(8^2 + 15^2)}}.",
          "Total surface area of a solid cone is {{pi * r * l + pi * r^2}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q04",
        question:
          "A solid wooden toy is made by gluing the flat circular base of a hemisphere of radius {{3 cm}} onto the identical circular base of a cone of radius {{3 cm}} and slant height {{5 cm}}. Find the exact **exterior** surface area of the toy.",
        options: ["{{51 * pi cm^2}}", "{{27 * pi cm^2}}", "{{33 * pi cm^2}}", "{{42 * pi cm^2}}"],
        answerIndex: 2,
        explanation:
          "The glued circular interface is hidden inside the toy! Exposed area = curved cone ({{pi * 3 * 5 = 15 * pi}}) + curved hemisphere ({{2 * pi * 3^2 = 18 * pi}}) {{= 33 * pi cm^2}}. {{42 * pi cm^2}} and {{51 * pi cm^2}} include hidden internal circles.",
        difficulty: "core",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Are the flat circular bases exposed on the outside of the joined toy?",
          "Add only the curved cone surface {{pi * r * l}} and the curved hemisphere dome {{2 * pi * r^2}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q05",
        question:
          "A frustum has top radius {{4 cm}}, bottom radius {{10 cm}} and vertical height {{9 cm}}. What was the vertical height {{h}} of the small cone removed from the top?",
        options: ["{{6 cm}}", "{{15 cm}}", "{{3.6 cm}}", "{{4.5 cm}}"],
        answerIndex: 0,
        explanation:
          "By similar triangles, {{4 / 10 = h / (h + 9) => 2 / 5 = h / (h + 9) => 5h = 2h + 18 => h = 6 cm}}. {{15 cm}} is the full cone height {{H = 6 + 9}}, while {{3.6 cm}} takes {{(4/10) * 9}} instead of {{(4/10) * H}}.",
        difficulty: "challenge",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Let the removed cone have height {{h}}, so the full cone has height {{h + 9}}.",
          "Set up similar triangles: {{4 / 10 = h / (h + 9)}}.",
          "Cross-multiply and solve for {{h}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q06",
        question:
          "Two mathematically similar mugs have volumes {{125 cm^3}} and {{343 cm^3}}. Find the ratio of their total surface areas in simplest form.",
        options: ["{{25 : 35}}", "{{25 : 49}}", "{{5 : 7}}", "{{125 : 343}}"],
        answerIndex: 1,
        explanation:
          "Volume ratio {{k^3 = 125 : 343}}, so linear ratio {{k = cbrt(125) : cbrt(343) = 5 : 7}}, giving area ratio {{k^2 = 25 : 49}}. {{5 : 7}} stops at the linear ratio {{k}}.",
        difficulty: "core",
        guideRef: "area-volume-similarity",
        hints: [
          "Take the cube root of {{125 : 343}} to reach the linear bridge {{k}}.",
          "Square {{k}} to obtain the surface-area ratio {{k^2}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q07",
        question:
          "A cone is sliced parallel to its base at one third of its vertical height measured down from the apex. What is the ratio of the volume of the **small top cone** to the volume of the **bottom frustum**?",
        options: ["{{1 : 26}}", "{{1 : 9}}", "{{1 : 8}}", "{{1 : 27}}"],
        answerIndex: 0,
        explanation:
          "Small cone : full cone has linear ratio {{1 : 3}} and volume ratio {{1^3 : 3^3 = 1 : 27}}. Subtracting the top cone from the full cone leaves {{27 - 1 = 26}} parts in the frustum, so small cone : frustum {{= 1 : 26}}. {{1 : 27}} forgets to subtract the top cone.",
        difficulty: "core",
        guideRef: "area-volume-similarity",
        hints: [
          "Compare the small top cone to the **full** cone first: linear ratio {{1 : 3}} gives volume ratio {{1^3 : 3^3}}.",
          "Subtract the small cone's volume parts from the full cone's parts to get the frustum.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q08",
        question:
          "Points {{A, B, C, D}} lie in order around a circle, and chords {{AC}} and {{BD}} intersect at {{X}}. Given {{∠BAC = 34°}} and {{∠ACD = 49°}}, find {{∠AXB}}.",
        diagram:
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 160" role="img" aria-label="Circle with points A, B, C, D and intersecting chords AC and BD meeting at X, angle BAC is 34 degrees and angle ACD is 49 degrees"><circle cx="110" cy="80" r="62" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><line x1="53.8" y1="53.8" x2="167.1" y2="104.2" stroke="#1e293b" stroke-width="1.8"/><line x1="153.8" y1="36.2" x2="91.9" y2="139.3" stroke="#1e293b" stroke-width="1.8"/><line x1="53.8" y1="53.8" x2="153.8" y2="36.2" stroke="#2563eb" stroke-width="1.8"/><line x1="167.1" y1="104.2" x2="91.9" y2="139.3" stroke="#2563eb" stroke-width="1.8"/><text x="41" y="53" font-size="12" font-weight="bold" fill="#0f172a">A</text><text x="159" y="34" font-size="12" font-weight="bold" fill="#0f172a">B</text><text x="173" y="110" font-size="12" font-weight="bold" fill="#0f172a">C</text><text x="84" y="154" font-size="12" font-weight="bold" fill="#0f172a">D</text><text x="119" y="77" font-size="11" font-weight="bold" fill="#dc2626" text-anchor="middle">X</text><text x="88" y="62" font-size="10" font-weight="bold" fill="#1d4ed8" text-anchor="middle">34°</text><text x="138" y="108" font-size="10" font-weight="bold" fill="#b45309" text-anchor="middle">49°</text></svg>',
        options: ["{{97°}}", "{{98°}}", "{{83°}}", "{{131°}}"],
        answerIndex: 0,
        explanation:
          "Angles in the same segment (subtended by arc {{AD}}) give {{∠ABD = ∠ACD = 49°}}. In {{△AXB}}, {{∠AXB = 180° - 34° - 49° = 97°}}. {{83°}} computes {{34° + 49°}}, which is the adjacent supplementary angle {{∠BXC}}.",
        difficulty: "core",
        guideRef: "circle-theorems-angles",
        hints: [
          "Look at arc {{AD}}: which angle at {{B}} equals {{∠ACD = 49°}} by *angles in the same segment*?",
          "Use the angle sum of triangle {{AXB}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q09",
        question:
          "Points {{A, B, C}} lie on a circle with centre {{O}}, with {{B}} lying on the **minor** arc {{AC}}. Given that the obtuse angle at the centre is {{∠AOC = 130°}}, find the obtuse angle {{∠ABC}}.",
        options: ["{{130°}}", "{{65°}}", "{{50°}}", "{{115°}}"],
        answerIndex: 3,
        explanation:
          "The reflex angle at centre {{O}} is {{360° - 130° = 230°}}, so {{∠ABC = 230° / 2 = 115°}} (angle at centre = {{2 ×}} angle at circumference). {{50°}} wrongly treats {{OABC}} as a cyclic quadrilateral even though {{O}} is at the centre, not on the circumference!",
        difficulty: "core",
        guideRef: "circle-theorems-angles",
        hints: [
          "{{O}} is at the centre, NOT on the circumference, so {{OABC}} is NOT a cyclic quadrilateral!",
          "Find the reflex angle around {{O}} ({{360° - 130°}}) and halve it.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q10",
        question:
          "Four points {{A, B, C, D}} lie on a circle with {{C}} and {{D}} on the same side of chord {{AB}}. Which statement earns the full Edexcel 4MA1 reasoning mark for writing {{∠ADB = ∠ACB}}?",
        options: ["Alternate angles in a circle are equal", "Angles in the same segment are equal", "Opposite angles in a cyclic segment are equal", "Angles in a bowtie or butterfly shape are equal"],
        answerIndex: 1,
        explanation:
          "Edexcel mark schemes require the exact wording **angles in the same segment are equal** (or *angles at the circumference subtended by the same arc are equal*). Informal phrases like *bowtie* or *butterfly* score zero.",
        difficulty: "core",
        guideRef: "circle-theorems-angles",
        hints: [
          "Eliminate informal slang like *bowtie* and parallel-line vocabulary like *alternate angles*.",
          "Chord {{AB}} divides the circle into a major and minor **segment**.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q11",
        question:
          "Line {{AT}} is a tangent to a circle at {{A}}. Points {{B}} and {{C}} lie on the circle so that acute {{∠BAT = 58°}} and {{∠ABC = 74°}} (with {{C}} in the alternate segment). Find {{∠BAC}}.",
        diagram:
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 230 165" role="img" aria-label="Circle with tangent AT at A and inscribed triangle ABC, angle BAT is 58 degrees and angle ABC is 74 degrees"><circle cx="115" cy="76" r="54" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/><line x1="35" y1="130" x2="195" y2="130" stroke="#dc2626" stroke-width="2.2"/><polygon points="115,130 163.5,52.3 86.4,30.2" fill="#dbeafe" fill-opacity="0.5" stroke="#1e293b" stroke-width="1.8"/><text x="115" y="147" font-size="12" font-weight="bold" fill="#0f172a" text-anchor="middle">A</text><text x="188" y="146" font-size="12" font-weight="bold" fill="#dc2626">T</text><text x="170" y="52" font-size="12" font-weight="bold" fill="#0f172a">B</text><text x="74" y="27" font-size="12" font-weight="bold" fill="#0f172a">C</text><text x="128" y="119" font-size="10" font-weight="bold" fill="#dc2626">58°</text><text x="132" y="65" font-size="10" font-weight="bold" fill="#1d4ed8">74°</text></svg>',
        options: ["{{48°}}", "{{32°}}", "{{58°}}", "{{64°}}"],
        answerIndex: 0,
        explanation:
          "By the alternate segment theorem, {{∠ACB = ∠BAT = 58°}}. Angles in {{△ABC}} give {{∠BAC = 180° - 74° - 58° = 48°}}. {{32°}} wrongly assumes {{AC}} is perpendicular to {{AT}} ({{90° - 58°}}), which only holds if {{AC}} is a diameter.",
        difficulty: "core",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Use the **alternate segment theorem** to find {{∠ACB}} from {{∠BAT = 58°}}.",
          "Subtract {{∠ABC}} and {{∠ACB}} from {{180°}} in {{△ABC}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q12",
        question:
          "Tangents {{PA}} and {{PB}} from an external point {{P}} touch a circle with centre {{O}} at {{A}} and {{B}}. Given {{∠APB = 54°}}, find {{∠AOB}}.",
        options: ["{{63°}}", "{{108°}}", "{{54°}}", "{{126°}}"],
        answerIndex: 3,
        explanation:
          "Since each tangent is perpendicular to its radius, {{∠OAP = ∠OBP = 90°}}. In quadrilateral {{OAPB}}, {{∠AOB = 360° - 90° - 90° - 54° = 126°}}. {{108°}} wrongly doubles {{54°}}.",
        difficulty: "core",
        guideRef: "tangents-alternate-chords",
        hints: [
          "What are angles {{∠OAP}} and {{∠OBP}}?",
          "Angles in quadrilateral {{OAPB}} add up to {{360°}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q13",
        question:
          "From an external point {{P}}, secant {{PAB}} ({{A}} between {{P}} and {{B}}) and secant {{PCD}} ({{C}} between {{P}} and {{D}}) cut a circle. Given {{PA = 4 cm}}, {{AB = 5 cm}} and {{PC = 3 cm}}, find the chord length {{CD}}.",
        options: ["{{6.7 cm}}", "{{12 cm}}", "{{9 cm}}", "{{8 cm}}"],
        answerIndex: 2,
        explanation:
          "Whole secant {{PB = 4 + 5 = 9 cm}}. Using {{PA * PB = PC * PD}}: {{4 * 9 = 3 * PD => PD = 12 cm}}, so {{CD = PD - PC = 12 - 3 = 9 cm}}. {{12 cm}} stops at {{PD}}, while {{6.7 cm}} wrongly uses {{PA * AB = PC * CD}}.",
        difficulty: "core",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Measure the **whole** secant from {{P}}: {{PB = PA + AB = 9 cm}}.",
          "Solve {{PA * PB = PC * PD}} for {{PD}}, then subtract {{PC}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q14",
        question:
          "From an external point {{P}}, tangent {{PT}} has length {{8 cm}} and secant {{PAB}} has external part {{PA = x cm}} and internal chord {{AB = 12 cm}}. Find {{x}}.",
        options: ["{{4}}", "{{16}}", "{{5.3}}", "{{8}}"],
        answerIndex: 0,
        explanation:
          "Using {{PT^2 = PA * PB}} with {{PB = x + 12}}: {{64 = x(x + 12) => x^2 + 12x - 64 = 0 => (x + 16)(x - 4) = 0}}, so {{x = 4}} (since {{x > 0}}). {{5.3}} comes from the classic error {{8^2 = 12x}}.",
        difficulty: "challenge",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Write the whole secant length from {{P}} to {{B}} as {{PB = x + 12}}.",
          "Substitute into {{PT^2 = PA * PB}} to form a quadratic equation in {{x}}.",
          "Factorise {{x^2 + 12x - 64 = 0}} and choose the positive root.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q15",
        question:
          "A flat paper sector of radius {{12 cm}} and central angle {{150°}} is curled so its two straight radii meet cleanly to form a hollow open cone. What is the **base radius** of the cone?",
        options: ["{{7.5 cm}}", "{{5 cm}}", "{{10 cm}}", "{{12 cm}}"],
        answerIndex: 1,
        explanation:
          "The sector's arc length {{(150/360) * 2 * pi * 12 = 10 * pi cm}} wraps around to become the circumference {{2 * pi * R}} of the cone's circular base, giving {{2 * pi * R = 10 * pi => R = 5 cm}}. {{12 cm}} is the cone's slant height {{l}}, not its base radius!",
        difficulty: "challenge",
        guideRef: "sectors-segments",
        hints: [
          "When the sector curls into a cone, its radius {{12 cm}} becomes the **slant height** {{l}}, and its curved arc becomes the cone's **base circumference**.",
          "Calculate arc length {{L = (150/360) * 2 * pi * 12}}.",
          "Set {{2 * pi * R = L}} and solve for {{R}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q16",
        question:
          "A circle of radius {{12 cm}} has a minor sector {{OAB}} with central angle {{120°}}. Find the exact **perimeter** of the **major** sector {{OAB}}.",
        options: ["{{16 * pi cm}}", "{{8 * pi + 24 cm}}", "{{16 * pi + 12 cm}}", "{{16 * pi + 24 cm}}"],
        answerIndex: 3,
        explanation:
          "The major central angle is {{360° - 120° = 240°}}, so major arc length {{= (240/360) * 2 * pi * 12 = 16 * pi cm}}. Adding both straight radii ({{2 * 12 = 24 cm}}) gives {{16 * pi + 24 cm}}. {{8 * pi + 24 cm}} calculates the minor sector perimeter, while {{16 * pi cm}} forgets {{+ 2r}}.",
        difficulty: "core",
        guideRef: "sectors-segments",
        hints: [
          "First find the reflex angle of the **major** sector: {{360° - 120° = 240°}}.",
          "Compute the major arc length {{(240/360) * 2 * pi * 12}}, then add both straight radii ({{24 cm}}).",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q17",
        question:
          "A square-based right pyramid has base edge {{10 cm}} and vertical height {{12 cm}}. Find its exact **total surface area**.",
        options: ["{{340 cm^2}}", "{{360 cm^2}}", "{{260 cm^2}}", "{{400 cm^2}}"],
        answerIndex: 1,
        explanation:
          "Half the base edge is {{5 cm}}, so each triangular face has slant height {{l = sqrt(5^2 + 12^2) = 13 cm}} and area {{(1/2) * 10 * 13 = 65 cm^2}}. Total surface area {{= 10^2 + 4 * 65 = 100 + 260 = 360 cm^2}}. {{340 cm^2}} wrongly uses the vertical height {{12 cm}} for the triangular faces, and {{260 cm^2}} omits the square base.",
        difficulty: "core",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Use Pythagoras with half the base edge ({{5 cm}}) and vertical height ({{12 cm}}) to find the slant height of each triangular face.",
          "Add the square base area {{10 * 10}} to the four triangular faces {{4 * (1/2) * 10 * l}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q18",
        question:
          "Two mathematically similar glass vases {{X}} and {{Y}} have heights in the ratio {{3 : 5}}. The difference between their total surface areas is {{160 cm^2}}. Find the total surface area of the smaller vase {{X}}.",
        options: ["{{250 cm^2}}", "{{240 cm^2}}", "{{90 cm^2}}", "{{57.6 cm^2}}"],
        answerIndex: 2,
        explanation:
          "Surface area scales as {{k^2}}, so the area ratio is {{3^2 : 5^2 = 9 : 25}}. The difference of {{25 - 9 = 16}} parts equals {{160 cm^2}}, so {{1}} part {{= 10 cm^2}} and smaller vase {{X}} has area {{9 * 10 = 90 cm^2}}. {{240 cm^2}} wrongly uses the linear ratio {{3 : 5}} ({{2}} parts {{= 160}}), while {{250 cm^2}} gives the larger vase {{Y}}.",
        difficulty: "core",
        guideRef: "area-volume-similarity",
        hints: [
          "Square the height ratio {{3 : 5}} to obtain the surface-area ratio {{9 : 25}}.",
          "Equate the difference ({{25 - 9 = 16}} parts) to {{160 cm^2}}, then find {{9}} parts.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q19",
        question:
          "Every edge length of a solid cuboid is increased by {{20%}} to form a mathematically similar larger cuboid. By what percentage does its **volume** increase?",
        options: ["{{60%}}", "{{44%}}", "{{20%}}", "{{72.8%}}"],
        answerIndex: 3,
        explanation:
          "A {{20%}} linear increase gives scale factor {{k = 1.2}}, so the volume scale factor is {{k^3 = 1.2^3 = 1.728}}, which is a {{72.8%}} increase. {{60%}} wrongly multiplies {{20%}} by {{3}}, and {{44%}} is the **surface area** increase ({{1.2^2 = 1.44}}).",
        difficulty: "core",
        guideRef: "area-volume-similarity",
        hints: [
          "Write a {{20%}} length increase as the linear scale factor {{k = 1.2}}.",
          "Cube {{k}} to find the volume multiplier {{k^3}}, then subtract {{1}} and convert to a percentage.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m2-q20",
        question:
          "Points {{A, B, C}} lie on a circle with centre {{O}} such that {{O}} lies strictly inside triangle {{ABC}}. Given {{∠OAB = 25°}} and {{∠OCB = 35°}}, find {{∠OAC}}.",
        options: ["{{60°}}", "{{120°}}", "{{25°}}", "{{30°}}"],
        answerIndex: 3,
        explanation:
          "Since {{OA = OB = OC}} (radii), {{△OAB}} and {{△OCB}} are isosceles, giving {{∠OBA = 25°}} and {{∠OBC = 35°}}, so {{∠ABC = 60°}}. By angle at the centre = {{2 ×}} angle at circumference, {{∠AOC = 120°}}. In isosceles {{△OAC}}, {{∠OAC = (180° - 120°) / 2 = 30°}}. {{120°}} stops at {{∠AOC}} and {{60°}} forgets to halve {{180° - 120°}}.",
        difficulty: "challenge",
        guideRef: "circle-theorems-angles",
        hints: [
          "Draw radius {{OB}}: triangles {{OAB}} and {{OCB}} are both isosceles because radii are equal.",
          "Combine {{∠OBA}} and {{∠OBC}} to find {{∠ABC}}, then double it to get central angle {{∠AOC}}.",
          "Use isosceles triangle {{OAC}} ({{OA = OC}}) to calculate {{∠OAC}}.",
        ],
      },
    ],
  },
  {
    id: "mensuration-circles-m3",
    title: "MCQ Paper 3 — Grade 8–9 Exam Stretch",
    questions: [
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q01",
        question:
          "Two concentric circles with centre {{O}} have radii {{4 cm}} and {{10 cm}}. Two radii at {{60°}} enclose a curved wiper-blade region between the inner and outer arcs. Find its exact area.",
        options: ["{{84 * pi cm^2}}", "{{28 * pi cm^2}}", "{{6 * pi cm^2}}", "{{14 * pi cm^2}}"],
        answerIndex: 3,
        explanation:
          "Outer sector minus inner sector {{= (60/360) * pi * (10^2 - 4^2) = (1/6) * 84 * pi = 14 * pi cm^2}}. {{6 * pi cm^2}} wrongly computes {{(10 - 4)^2 = 36}} instead of {{10^2 - 4^2 = 84}}.",
        difficulty: "core",
        guideRef: "sectors-segments",
        hints: [
          "Subtract the inner {{60°}} sector of radius {{4}} from the outer {{60°}} sector of radius {{10}}.",
          "Remember {{R^2 - r^2 = 100 - 16 = 84}}, not {{(10 - 4)^2}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q02",
        question:
          "In a circle of radius {{10 cm}}, chord {{AB}} has exact length {{10 * sqrt(2) cm}}. Find the exact area of the minor segment cut off by chord {{AB}}.",
        options: ["{{50 * pi - 50 cm^2}}", "{{25 * pi - 25 * sqrt(2) cm^2}}", "{{25 * pi - 100 cm^2}}", "{{25 * pi - 50 cm^2}}"],
        answerIndex: 3,
        explanation:
          "Since {{10^2 + 10^2 = 200 = (10 * sqrt(2))^2}}, {{△OAB}} is right-angled at {{O}} ({{∠AOB = 90°}})! Thus sector area {{= (90/360) * 100 * pi = 25 * pi}} and triangle area {{= (1/2) * 10 * 10 = 50}}, giving {{25 * pi - 50 cm^2}}.",
        difficulty: "challenge",
        guideRef: "sectors-segments",
        hints: [
          "Check {{OA^2 + OB^2}} against {{AB^2}} in triangle {{OAB}}.",
          "By the converse of Pythagoras, what is central angle {{∠AOB}}?",
          "Subtract {{(1/2) * 10 * 10}} from quarter-circle {{(1/4) * pi * 10^2}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q03",
        question: "A solid sphere has surface area {{196 * pi cm^2}}. What is its exact volume?",
        options: ["{{(343/3) * pi cm^3}}", "{{(1372/3) * pi cm^3}}", "{{(2744/3) * pi cm^3}}", "{{196 * pi cm^3}}"],
        answerIndex: 1,
        explanation:
          "From {{4 * pi * r^2 = 196 * pi}}, we get {{r^2 = 49 => r = 7 cm}}. Volume {{= (4/3) * pi * 7^3 = (4 * 343 / 3) * pi = (1372/3) * pi cm^3}}. {{(343/3) * pi cm^3}} forgets the {{4}} in {{4/3}}.",
        difficulty: "core",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Equate {{4 * pi * r^2 = 196 * pi}} to find {{r}}.",
          "Substitute {{r = 7}} into {{V = (4/3) * pi * r^3}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q04",
        question:
          "Water fills a vertical cylindrical beaker of radius {{6 cm}} to a depth of {{10 cm}}. A solid metal sphere of radius {{3 cm}} is completely submerged in the water without overflow. By how much does the water level rise?",
        options: ["{{0.5 cm}}", "{{1 cm}}", "{{3 cm}}", "{{1.5 cm}}"],
        answerIndex: 1,
        explanation:
          "Displaced water volume equals sphere volume {{(4/3) * pi * 3^3 = 36 * pi cm^3}}. In a cylinder of cross-sectional area {{pi * 6^2 = 36 * pi cm^2}}, rise {{h = (36 * pi) / (36 * pi) = 1 cm}}. Note the initial depth {{10 cm}} is extra information once you know the sphere is submerged!",
        difficulty: "core",
        guideRef: "cones-spheres-frustums",
        hints: [
          "The volume of water pushed upwards as a cylinder {{pi * R^2 * h_\"rise\"}} equals the sphere's volume {{(4/3) * pi * r^3}}.",
          "Solve {{pi * 6^2 * h_\"rise\" = (4/3) * pi * 3^3}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q05",
        question:
          "A frustum of a cone has top radius {{3 cm}}, bottom radius {{6 cm}} and vertical height {{4 cm}}. Find its exact **curved** surface area.",
        options: ["{{36 * pi cm^2}}", "{{60 * pi cm^2}}", "{{45 * pi cm^2}}", "{{90 * pi cm^2}}"],
        answerIndex: 2,
        explanation:
          "Since {{r : R = 3 : 6 = 1 : 2}}, the removed cone also has height {{h = 4 cm}} and slant height {{l = sqrt(3^2 + 4^2) = 5 cm}}, while the full cone has slant height {{L = 10 cm}}. Curved SA {{= pi * 6 * 10 - pi * 3 * 5 = 60 * pi - 15 * pi = 45 * pi cm^2}}. {{90 * pi cm^2}} includes the top and bottom circular bases ({{+ 9 * pi + 36 * pi}}).",
        difficulty: "challenge",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Use {{r / R = 3 / 6 = 1 / 2}} to find the height {{h = 4 cm}} of the small removed cone.",
          "Find small slant height {{l = sqrt(3^2 + 4^2) = 5 cm}} and large slant height {{L = 2l = 10 cm}}.",
          "Subtract {{pi * r * l}} from {{pi * R * L}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q06",
        question:
          "Two mathematically similar statues cast from the same bronze alloy have masses {{54 g}} and {{128 g}}. The heavier statue has height {{24 cm}}. Find the height of the lighter statue.",
        options: ["{{16 cm}}", "{{10.125 cm}}", "{{18 cm}}", "{{13.5 cm}}"],
        answerIndex: 2,
        explanation:
          "Same density means mass ratio equals volume ratio: {{k^3 = 54 / 128 = 27 / 64}}, so linear ratio {{k = cbrt(27/64) = 3/4}}. Height {{= 24 * (3/4) = 18 cm}}. {{10.125 cm}} multiplies directly by {{54/128}}.",
        difficulty: "core",
        guideRef: "area-volume-similarity",
        hints: [
          "Divide {{54}} and {{128}} by {{2}} to spot two perfect cubes!",
          "Take the cube root of {{27/64}} to get the linear scale factor {{k}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q07",
        question:
          "Painting the exterior of a small scale-model dome costs {{£12}}. A mathematically similar full-size dome encloses {{27}} times the volume of air. At the same paint cost per square metre, how much does painting the full-size dome cost?",
        options: ["{{£108}}", "{{£36}}", "{{£324}}", "{{£972}}"],
        answerIndex: 0,
        explanation:
          "Volume factor {{k^3 = 27 => k = 3}}. Paint covers **surface area**, which scales by {{k^2 = 3^2 = 9}}, so cost {{= £12 * 9 = £108}}. {{£324}} wrongly multiplies paint cost by the volume factor {{27}}.",
        difficulty: "challenge",
        guideRef: "area-volume-similarity",
        hints: [
          "Does paint cover **volume** or **surface area**?",
          "From {{k^3 = 27}}, find {{k}} first, then square {{k}} for {{k^2}}.",
          "Multiply {{£12}} by {{k^2}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q08",
        question:
          "Points {{A, B, C, D}} lie in order around a circle, and side {{AD}} is extended past {{D}} to a point {{E}} on a straight line. Given {{∠ABC = 104°}}, find the exterior angle {{∠CDE}}.",
        options: ["{{76°}}", "{{52°}}", "{{86°}}", "{{104°}}"],
        answerIndex: 3,
        explanation:
          "Opposite angles of cyclic quadrilateral {{ABCD}} sum to {{180°}}, so {{∠ADC = 180° - 104° = 76°}}. Angles on straight line {{ADE}} sum to {{180°}}, giving {{∠CDE = 180° - 76° = 104°}} (the exterior angle of a cyclic quad equals the interior opposite angle!). {{76°}} stops one step early.",
        difficulty: "core",
        guideRef: "circle-theorems-angles",
        hints: [
          "Find interior angle {{∠ADC}} using cyclic quadrilateral {{ABCD}}.",
          "Subtract {{∠ADC}} from {{180°}} along straight line {{ADE}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q09",
        question:
          "Chord {{AB}} lies inside a circle with centre {{O}} and radius {{13 cm}}. {{M}} is the midpoint of {{AB}}, and {{OM = 5 cm}}. Find the total length of chord {{AB}}.",
        options: ["{{12 cm}}", "{{24 cm}}", "{{8 cm}}", "{{16 cm}}"],
        answerIndex: 1,
        explanation:
          "The line from the centre to the midpoint of a chord is perpendicular to the chord ({{∠OMA = 90°}}). By Pythagoras, {{AM = sqrt(13^2 - 5^2) = 12 cm}}, so {{AB = 2 * 12 = 24 cm}}. {{12 cm}} forgets to double {{AM}}.",
        difficulty: "challenge",
        guideRef: "circle-theorems-angles",
        hints: [
          "Since {{OA = OB = 13 cm}} and {{M}} is the midpoint of {{AB}}, {{OM}} meets {{AB}} at {{90°}}.",
          "Use Pythagoras in right-angled triangle {{OMA}} to find {{AM}}.",
          "Double {{AM}} to get the full chord {{AB}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q10",
        question:
          "Points {{A, B, C, D}} lie in order around a circle with centre {{O}} such that {{BD}} is a **diameter**. Given {{∠BDC = 29°}}, find {{∠DAC}}.",
        options: ["{{58°}}", "{{29°}}", "{{61°}}", "{{119°}}"],
        answerIndex: 2,
        explanation:
          "Since {{BD}} is a diameter, {{∠BCD = 90°}} (angle in a semicircle), so in {{△BCD}}, {{∠CBD = 180° - 90° - 29° = 61°}}. Both {{∠DAC}} and {{∠CBD}} stand on chord {{CD}} in the same segment, so {{∠DAC = 61°}}. {{29°}} confuses arc {{CD}} with arc {{BC}}.",
        difficulty: "challenge",
        guideRef: "circle-theorems-angles",
        hints: [
          "Use diameter {{BD}} to identify a {{90°}} angle in {{△BCD}}.",
          "Find {{∠CBD}} using the angle sum of {{△BCD}}.",
          "Which chord subtends both {{∠CBD}} and {{∠DAC}}?",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q11",
        question:
          "Two tangents {{PA}} and {{PB}} from external point {{P}} touch a circle at {{A}} and {{B}}, and {{C}} lies on the major arc {{AB}}. Given {{∠APB = 44°}}, find {{∠ACB}}.",
        options: ["{{68°}}", "{{136°}}", "{{46°}}", "{{44°}}"],
        answerIndex: 0,
        explanation:
          "In isosceles {{△PAB}} ({{PA = PB}}), {{∠PAB = (180° - 44°)/2 = 68°}}, and by the alternate segment theorem {{∠ACB = ∠PAB = 68°}} (equivalently {{∠AOB = 136° => ∠ACB = 68°}}). {{136°}} stops at the central angle {{∠AOB}}.",
        difficulty: "core",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Either use {{PA = PB}} to find {{∠PAB}} and apply the alternate segment theorem...",
          "...or draw radii {{OA, OB}} to find {{∠AOB = 180° - 44°}} and halve it!",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q12",
        question:
          "Chords {{AB}} and {{CD}} intersect inside a circle at {{P}}, with {{AP = (x + 1) cm}}, {{PB = 6 cm}}, {{CP = 3 cm}} and {{PD = (3x - 1) cm}}. Find {{x}}.",
        options: ["{{5}}", "{{2}}", "{{1}}", "{{3}}"],
        answerIndex: 3,
        explanation:
          "Using {{AP * PB = CP * PD}}: {{6(x + 1) = 3(3x - 1) => 6x + 6 = 9x - 3 => 3x = 9 => x = 3}}. {{1}} comes from wrongly setting {{AP = PD}} ({{x + 1 = 3x - 1}}) instead of equating products.",
        difficulty: "core",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Equate products of chord segments: {{6(x + 1) = 3(3x - 1)}}.",
          "Expand both brackets carefully and solve the linear equation.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q13",
        question:
          "From an external point {{P}}, tangent {{PT}} touches a circle of centre {{O}} and radius {{5 cm}} at {{T}}. The line from {{P}} through {{O}} meets the circle first at {{A}} and then at {{B}}. Given {{PA = 8 cm}}, find the tangent length {{PT}}.",
        options: ["{{12 cm}}", "{{sqrt(104) cm}}", "{{sqrt(80) cm}}", "{{13 cm}}"],
        answerIndex: 0,
        explanation:
          "Diameter {{AB = 2 * 5 = 10 cm}}, so {{PB = 8 + 10 = 18 cm}}. By {{PT^2 = PA * PB = 8 * 18 = 144}}, {{PT = 12 cm}} (confirmed by Pythagoras in {{△OTP}}: {{OP = 13, OT = 5 => PT = 12}}). {{sqrt(80) cm}} wrongly multiplies {{PA * AB = 8 * 10}}.",
        difficulty: "challenge",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Since {{AB}} passes through {{O}}, {{AB}} is a diameter of length {{10 cm}}, so {{PB = PA + 10}}.",
          "Apply {{PT^2 = PA * PB}} (or Pythagoras in right-angled {{△OTP}} with {{OP = 8 + 5 = 13 cm}}).",
          "Take the square root of {{144}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q14",
        question:
          "Archimedes compared three solids of equal base radius {{r}} and equal total height {{2r}}: a **cone** (radius {{r}}, height {{2r}}), a **sphere** (radius {{r}}), and a **cylinder** (radius {{r}}, height {{2r}}). What is the ratio {{V_\"cone\" : V_\"sphere\" : V_\"cylinder\"}}?",
        options: ["{{1 : 2 : 3}}", "{{2 : 3 : 6}}", "{{1 : 3 : 6}}", "{{1 : 4 : 6}}"],
        answerIndex: 0,
        explanation:
          "{{V_\"cone\" = (1/3) * pi * r^2 * (2r) = (2/3) * pi * r^3}}, {{V_\"sphere\" = (4/3) * pi * r^3}}, and {{V_\"cylinder\" = pi * r^2 * (2r) = (6/3) * pi * r^3}}. Dividing through by {{(2/3) * pi * r^3}} gives {{1 : 2 : 3}}. {{1 : 4 : 6}} forgets that the cone's height is {{2r}}, not {{r}}.",
        difficulty: "challenge",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Substitute height {{h = 2r}} into the cone and cylinder volume formulas.",
          "Write all three volumes over a common denominator of {{3}}.",
          "Divide the numerators {{2 : 4 : 6}} by {{2}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q15",
        question:
          "Water is poured into an inverted hollow cone of vertical height {{H}}. When the depth of water measured from the bottom apex is {{h}}, the water occupies exactly **half** the volume of the cone. What is {{h / H}}?",
        options: ["{{1/2}}", "{{1/8}}", "{{1 / sqrt(2)}}", "{{1 / cbrt(2)}}"],
        answerIndex: 3,
        explanation:
          "The cone of water and the full cone are mathematically similar with linear ratio {{k = h / H}}. Since {{k^3 = V_\"water\" / V_\"cone\" = 1/2}}, taking the cube root gives {{h / H = 1 / cbrt(2)}}. {{1/2}} confuses volume with length.",
        difficulty: "challenge",
        guideRef: "area-volume-similarity",
        hints: [
          "The water inside an inverted cone forms a smaller **mathematically similar** cone!",
          "Set the volume scale factor {{k^3 = (h / H)^3}} equal to {{1/2}}.",
          "Take the cube root of both sides.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q16",
        question:
          "A circle of radius {{12 cm}} has chord {{AB}} subtending a central angle of {{120°}} at centre {{O}}. Find the exact area of the **major** segment bounded by chord {{AB}} and the major arc {{AB}}.",
        options: [
          "{{96 * pi - 36 * sqrt(3) cm^2}}",
          "{{48 * pi - 36 * sqrt(3) cm^2}}",
          "{{96 * pi + 36 * sqrt(3) cm^2}}",
          "{{96 * pi + 72 * sqrt(3) cm^2}}",
        ],
        answerIndex: 2,
        explanation:
          "The major sector has central angle {{360° - 120° = 240°}} and area {{(240/360) * pi * 12^2 = 96 * pi cm^2}}. Triangle {{OAB}} has area {{(1/2) * 12 * 12 * sin(120°) = 36 * sqrt(3) cm^2}}, and lies **inside** the major segment, so we **add** it: {{96 * pi + 36 * sqrt(3) cm^2}}. {{96 * pi - 36 * sqrt(3) cm^2}} wrongly subtracts the triangle as if finding a minor segment.",
        difficulty: "challenge",
        guideRef: "sectors-segments",
        hints: [
          "Sketch the circle: is triangle {{OAB}} inside the **major** segment or outside it?",
          "Find the major sector area {{(240/360) * pi * 12^2}} and triangle area {{(1/2) * 12^2 * sin(120°)}}.",
          "Add the triangle area to the major sector area (or subtract the minor segment from {{144 * pi}}).",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q17",
        question:
          "Two concentric circles with centre {{O}} have inner radius {{r}} and outer radius {{2r}}. A {{90°}} sector is cut from the ring between the two circles. Given that the exact **perimeter** of this curved strip is {{12 + 9 * pi cm}}, find the inner radius {{r}}.",
        options: ["{{3 cm}}", "{{6 cm}}", "{{9 cm}}", "{{12 cm}}"],
        answerIndex: 1,
        explanation:
          "The outer arc is {{(90/360) * 2 * pi * (2r) = pi * r}}, the inner arc is {{(90/360) * 2 * pi * r = (1/2) * pi * r}}, and each of the two straight radial edges has length {{2r - r = r}}, giving perimeter {{2r + (3/2) * pi * r}}. Equating {{2r = 12}} (and checking {{(3/2) * pi * 6 = 9 * pi}}) gives {{r = 6 cm}}. {{12 cm}} forgets there are two straight radial edges, while {{9 cm}} ignores the inner curved arc.",
        difficulty: "challenge",
        guideRef: "sectors-segments",
        hints: [
          "List all four boundary edges of the curved strip: outer arc, inner arc, and **two** straight radial segments.",
          "Express each piece in terms of {{r}}: outer arc {{pi * r}}, inner arc {{(1/2) * pi * r}}, straight edges {{2(2r - r)}}.",
          "Compare the rational part {{2r}} with {{12}} (and verify the {{pi}} part matches {{9 * pi}}).",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q18",
        question:
          "A solid cone is sliced parallel to its base so that the **bottom frustum** contains {{19/27}} of the original cone's volume. What fraction of the original cone's **curved surface area** belongs to the **small top cone**?",
        options: ["{{5/9}}", "{{2/3}}", "{{4/9}}", "{{8/27}}"],
        answerIndex: 2,
        explanation:
          "Since the frustum holds {{19/27}} of the volume, the similar small top cone holds {{1 - 19/27 = 8/27}} of the volume. Crossing the linear bridge gives {{k = cbrt(8/27) = 2/3}}, so the small cone's curved surface area fraction is {{k^2 = (2/3)^2 = 4/9}}. {{5/9}} gives the frustum's curved surface area fraction ({{1 - 4/9}}), and {{2/3}} forgets to square {{k}}.",
        difficulty: "challenge",
        guideRef: "area-volume-similarity",
        hints: [
          "Subtract {{19/27}} from {{1}} to find the volume fraction of the **small top cone**.",
          "Take the cube root of {{8/27}} to find linear scale factor {{k}}.",
          "Square {{k}} to obtain the curved surface area fraction {{k^2}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q19",
        question:
          "Points {{A, B, C, D}} lie in order around a circle with centre {{O}}, with {{B}} on the minor arc {{AC}} and {{D}} on the major arc {{AC}}. Given that obtuse central angle {{∠AOC = (4x + 8)°}} and obtuse circumference angle {{∠ABC = (2x + 40)°}}, find {{x}}.",
        options: ["{{22}}", "{{34}}", "{{16}}", "{{52}}"],
        answerIndex: 1,
        explanation:
          "Since {{D}} lies on the major arc, {{∠ADC = (1/2) * ∠AOC = (2x + 4)°}} (angle at centre = {{2 ×}} angle at circumference). Opposite angles of cyclic quadrilateral {{ABCD}} sum to {{180°}}, so {{(2x + 4) + (2x + 40) = 180 => 4x + 44 = 180 => x = 34}}. {{22}} falls into the arrowhead trap of adding {{∠AOC + ∠ABC = 180°}} as if {{O}} lay on the circumference.",
        difficulty: "challenge",
        guideRef: "circle-theorems-angles",
        hints: [
          "Do NOT add {{∠AOC + ∠ABC = 180°}} — {{O}} is the centre, not a circumference vertex!",
          "Find {{∠ADC = (1/2) * ∠AOC = (2x + 4)°}} (or express reflex {{∠AOC = 360° - (4x + 8)°}}).",
          "Solve {{(2x + 4) + (2x + 40) = 180}} using cyclic quadrilateral {{ABCD}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m3-q20",
        question:
          "From an external point {{P}}, secant {{PAB}} ({{A}} between {{P}} and {{B}}) and secant {{PCD}} ({{C}} between {{P}} and {{D}}) cut a circle. Given {{PA = x cm}}, {{AB = (x + 2) cm}}, {{PC = 4 cm}} and {{CD = 11 cm}}, find {{x}}.",
        options: ["{{6}}", "{{4}}", "{{5}}", "{{12}}"],
        answerIndex: 2,
        explanation:
          "Measuring whole secants from {{P}} gives {{PB = PA + AB = 2x + 2}} and {{PD = 4 + 11 = 15}}. By {{PA * PB = PC * PD}}, {{x(2x + 2) = 4 * 15 = 60 => x^2 + x - 30 = 0 => (x + 6)(x - 5) = 0}}, so {{x = 5}} (since {{x > 0}}). {{6}} comes from picking the unsigned negative root, and {{12}} is the whole secant {{PB}}.",
        difficulty: "challenge",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Express both full secants measured from {{P}}: {{PB = x + (x + 2) = 2x + 2}} and {{PD = 4 + 11 = 15}}.",
          "Substitute into {{PA * PB = PC * PD}} and divide the resulting quadratic by {{2}}.",
          "Factorise {{x^2 + x - 30 = 0}} and select the positive length.",
        ],
      },
    ],
  },
  {
    id: "mensuration-circles-m4",
    title: "MCQ Paper 4 — Fluency & Core Applications",
    questions: [
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q01",
        question:
          "The tip of a clock's minute hand is {{12 cm}} from the centre of the clock face. What exact distance does the tip travel in {{25 minutes}}?",
        options: ["{{60 * pi cm}}", "{{5 * pi cm}}", "{{10 * pi cm}}", "{{10 * pi + 24 cm}}"],
        answerIndex: 2,
        explanation:
          "In {{25 minutes}}, the minute hand sweeps {{25 / 60 = 5 / 12}} of a full revolution ({{150°}}), so the tip travels arc length {{(5/12) * 2 * pi * 12 = 10 * pi cm}}. {{60 * pi cm}} computes the area swept {{(5/12) * pi * 12^2}}, while {{10 * pi + 24 cm}} wrongly adds two radii.",
        difficulty: "warmup",
        guideRef: "sectors-segments",
        hints: ["Express {{25 minutes}} as the fraction {{25 / 60 = 5 / 12}} of a full circle's circumference {{2 * pi * 12}}."],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q02",
        question:
          "A sector of a circle has exact area {{30 * pi cm^2}} and central angle {{108°}}. Find the **radius** of the circle.",
        options: ["{{10 cm}}", "{{100 cm}}", "{{50 cm}}", "{{5 cm}}"],
        answerIndex: 0,
        explanation:
          "Since {{108 / 360 = 3 / 10}}, setting {{(3/10) * pi * r^2 = 30 * pi}} gives {{r^2 = 100 => r = 10 cm}}. {{100 cm}} forgets to take the square root of {{r^2}}, and {{50 cm}} mistakenly uses circumference {{2 * pi * r}} instead of {{pi * r^2}}.",
        difficulty: "core",
        guideRef: "sectors-segments",
        hints: [
          "Simplify {{108 / 360 = 3 / 10}} and set up {{(3/10) * pi * r^2 = 30 * pi}}.",
          "Cancel {{pi}}, solve for {{r^2}}, and take the positive square root.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q03",
        question:
          "A circular brass disc of radius {{6 cm}} is cut straight along chord {{AB}}, which subtends an obtuse central angle of {{150°}} at centre {{O}}. Find the exact area of the smaller cut-off minor segment.",
        options: [
          "{{15 * pi - 9 * sqrt(3) cm^2}}",
          "{{15 * pi - 18 cm^2}}",
          "{{15 * pi + 9 cm^2}}",
          "{{15 * pi - 9 cm^2}}",
        ],
        answerIndex: 3,
        explanation:
          "Sector area {{= (150/360) * pi * 6^2 = (5/12) * 36 * pi = 15 * pi cm^2}}. Triangle {{OAB}} has area {{(1/2) * 6 * 6 * sin(150°) = 18 * (1/2) = 9 cm^2}} (using {{sin(150°) = sin(30°) = 1/2}}), giving {{15 * pi - 9 cm^2}}. {{15 * pi - 9 * sqrt(3) cm^2}} confuses {{sin(150°)}} with {{sin(60°)}}.",
        difficulty: "core",
        guideRef: "sectors-segments",
        hints: [
          "Calculate the sector area {{(150/360) * pi * 6^2}} first.",
          "Recall {{sin(150°) = sin(30°) = 1/2}} when evaluating triangle area {{(1/2) * 6^2 * sin(150°)}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q04",
        question:
          "A sector of a circle has radius {{15 cm}} and exact perimeter {{30 + 8 * pi cm}}. What is the central angle of the sector?",
        options: ["{{48°}}", "{{96°}}", "{{192°}}", "{{120°}}"],
        answerIndex: 1,
        explanation:
          "Subtracting both straight radii ({{2 * 15 = 30 cm}}) leaves arc length {{L = 8 * pi cm}}. Equating {{(theta/360) * 2 * pi * 15 = 8 * pi}} gives {{theta = (8 / 30) * 360° = 96°}}. {{192°}} omits the factor {{2}} in {{2 * pi * r}}.",
        difficulty: "core",
        guideRef: "sectors-segments",
        hints: [
          "Remove the two straight radii ({{2 * 15 = 30 cm}}) from the perimeter to isolate the arc length {{8 * pi cm}}.",
          "Compare {{8 * pi}} to the full circumference {{2 * pi * 15 = 30 * pi}} and multiply by {{360°}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q05",
        question: "Find the exact volume of a solid sphere of **diameter** {{12 cm}}.",
        options: ["{{288 * pi cm^3}}", "{{2304 * pi cm^3}}", "{{144 * pi cm^3}}", "{{216 * pi cm^3}}"],
        answerIndex: 0,
        explanation:
          "Halving the diameter gives radius {{r = 6 cm}}, so volume {{= (4/3) * pi * 6^3 = (4/3) * 216 * pi = 288 * pi cm^3}}. {{2304 * pi cm^3}} forgets to halve the diameter {{12 cm}}, while {{144 * pi cm^3}} computes a hemisphere's volume.",
        difficulty: "warmup",
        guideRef: "cones-spheres-frustums",
        hints: ["Halve the diameter to get {{r = 6 cm}}, then substitute into {{V = (4/3) * pi * r^3}}."],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q06",
        question:
          "A right circular cone has curved surface area {{135 * pi cm^2}} and base radius {{9 cm}}. What is the **vertical height** of the cone?",
        options: ["{{15 cm}}", "{{6 cm}}", "{{sqrt(306) cm}}", "{{12 cm}}"],
        answerIndex: 3,
        explanation:
          "From {{pi * r * l = 135 * pi}}, slant height {{l = 135 / 9 = 15 cm}}. By Pythagoras, vertical height {{h = sqrt(15^2 - 9^2) = sqrt(144) = 12 cm}}. {{15 cm}} stops at the slant height {{l}}, and {{sqrt(306) cm}} wrongly adds {{15^2 + 9^2}}.",
        difficulty: "core",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Solve {{pi * 9 * l = 135 * pi}} to find the slant height {{l}} first.",
          "Use Pythagoras {{h = sqrt(l^2 - r^2)}} to convert slant height to vertical height.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q07",
        question:
          "A solid metal cone of base radius {{6 cm}} and vertical height {{10 cm}} is melted down and recast into a solid cylinder of base radius {{4 cm}} with no metal lost. Find the height of the cylinder.",
        options: ["{{22.5 cm}}", "{{15 cm}}", "{{7.5 cm}}", "{{3.75 cm}}"],
        answerIndex: 2,
        explanation:
          "Cone volume {{= (1/3) * pi * 6^2 * 10 = 120 * pi cm^3}}. Equating to cylinder volume {{pi * 4^2 * H = 16 * pi * H}} yields {{H = 120 / 16 = 7.5 cm}}. {{22.5 cm}} forgets the {{1/3}} factor in the cone volume formula.",
        difficulty: "core",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Compute the exact cone volume {{(1/3) * pi * 6^2 * 10}} in terms of {{pi}}.",
          "Set {{pi * 4^2 * H}} equal to the cone volume and cancel {{pi}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q08",
        question:
          "A hollow open-top hemispherical bowl has radius {{6 cm}}, and a solid sphere of radius {{3 cm}} rests completely inside it. The remaining empty space inside the bowl is filled level to the brim with water. What is the exact volume of water?",
        options: ["{{252 * pi cm^3}}", "{{108 * pi cm^3}}", "{{126 * pi cm^3}}", "{{72 * pi cm^3}}"],
        answerIndex: 1,
        explanation:
          "The hemispherical bowl holds {{(2/3) * pi * 6^3 = 144 * pi cm^3}}, and the solid sphere occupies {{(4/3) * pi * 3^3 = 36 * pi cm^3}}, leaving {{144 * pi - 36 * pi = 108 * pi cm^3}} of water. {{252 * pi cm^3}} mistakenly uses a full sphere ({{288 * pi}}) for the bowl, and {{126 * pi cm^3}} treats the inner sphere as a hemisphere.",
        difficulty: "challenge",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Check that the sphere of diameter {{6 cm}} fits neatly inside the bowl of depth {{6 cm}}.",
          "Compute the hemisphere capacity {{(2/3) * pi * 6^3}} and the sphere volume {{(4/3) * pi * 3^3}} separately.",
          "Subtract the sphere's volume from the bowl's capacity.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q09",
        question:
          "Two mathematically similar paperweights have lengths in the ratio {{2 : 3}}. The smaller paperweight has volume {{32 cm^3}}. Find the volume of the larger paperweight.",
        options: ["{{48 cm^3}}", "{{72 cm^3}}", "{{96 cm^3}}", "{{108 cm^3}}"],
        answerIndex: 3,
        explanation:
          "Linear scale factor {{k = 3 / 2}}, so volume scale factor {{k^3 = (3/2)^3 = 27 / 8}}. Larger volume {{= 32 * (27 / 8) = 108 cm^3}}. {{48 cm^3}} scales by {{k}} and {{72 cm^3}} scales by {{k^2}}.",
        difficulty: "warmup",
        guideRef: "area-volume-similarity",
        hints: ["Cube the linear scale factor {{k = 3 / 2}} to obtain the volume scale factor {{k^3}}."],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q10",
        question:
          "Two mathematically similar triangular prisms have base areas {{27 cm^2}} and {{75 cm^2}}. The larger prism has height {{20 cm}}. What is the height of the smaller prism?",
        options: ["{{12 cm}}", "{{7.2 cm}}", "{{15 cm}}", "{{33.3 cm}}"],
        answerIndex: 0,
        explanation:
          "Area ratio {{27 / 75 = 9 / 25}}, so linear scale factor {{k = sqrt(9 / 25) = 3 / 5}}. Smaller height {{= 20 * (3 / 5) = 12 cm}}. {{7.2 cm}} multiplies {{20}} directly by the area ratio {{9 / 25}} without taking the square root.",
        difficulty: "core",
        guideRef: "area-volume-similarity",
        hints: [
          "Divide both {{27}} and {{75}} by {{3}} to uncover perfect squares.",
          "Take the square root to obtain the linear factor {{k}}, then multiply by {{20 cm}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q11",
        question:
          "Two mathematically similar glass bottles hold {{250 ml}} and {{686 ml}} of oil. If {{25 cm^2}} of foil covers the neck of the smaller bottle, how much foil is needed to cover the neck of the larger bottle?",
        options: ["{{35 cm^2}}", "{{49 cm^2}}", "{{68.6 cm^2}}", "{{34.3 cm^2}}"],
        answerIndex: 1,
        explanation:
          "Volume ratio {{k^3 = 686 / 250 = 343 / 125}}, so linear ratio {{k = cbrt(343 / 125) = 7 / 5}} and area ratio {{k^2 = 49 / 25}}. Foil needed {{= 25 * (49 / 25) = 49 cm^2}}. {{68.6 cm^2}} multiplies directly by the volume ratio {{686 / 250}}, and {{35 cm^2}} multiplies by {{k}} instead of {{k^2}}.",
        difficulty: "core",
        guideRef: "area-volume-similarity",
        hints: [
          "Simplify {{686 / 250}} by dividing numerator and denominator by {{2}} to reveal two perfect cubes.",
          "Take the cube root for {{k}}, then square {{k}} to scale surface area.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q12",
        question:
          "A map is drawn to a scale of {{1 : 50000}}. A nature reserve has area {{6 cm^2}} on the map. What is its actual area in **square kilometres** ({{km^2}})?",
        options: ["{{3 km^2}}", "{{15 km^2}}", "{{1.5 km^2}}", "{{0.3 km^2}}"],
        answerIndex: 2,
        explanation:
          "Linearly, {{1 cm}} on the map represents {{50000 cm = 500 m = 0.5 km}}. Squaring gives the area scale: {{1 cm^2}} represents {{0.5^2 = 0.25 km^2}}, so {{6 cm^2}} represents {{6 * 0.25 = 1.5 km^2}}. {{3 km^2}} wrongly multiplies by the linear factor {{0.5}} without squaring.",
        difficulty: "challenge",
        guideRef: "area-volume-similarity",
        hints: [
          "First convert {{50000 cm}} into kilometres ({{1 km = 100000 cm}}).",
          "Square the linear equivalence ({{1 cm -> 0.5 km}}) to find how many {{km^2}} equal {{1 cm^2}}.",
          "Multiply that area scale factor by {{6}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q13",
        question:
          "Points {{P, Q, R}} lie on a circle with centre {{O}}, with {{R}} on the major arc {{PQ}}. Given that {{∠PRQ = 47°}}, find {{∠POQ}}.",
        options: ["{{94°}}", "{{23.5°}}", "{{133°}}", "{{47°}}"],
        answerIndex: 0,
        explanation:
          "The angle at the centre is twice the angle at the circumference subtended by the same arc, so {{∠POQ = 2 * 47° = 94°}}. {{23.5°}} halves instead of doubling, and {{133°}} wrongly subtracts from {{180°}}.",
        difficulty: "warmup",
        guideRef: "circle-theorems-angles",
        hints: ["Remember: *the angle at the centre is twice the angle at the circumference*."],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q14",
        question:
          "{{PQ}} is a diameter of a circle with centre {{O}}, and {{R}} lies on the circumference. Given that {{PR = 7 cm}} and {{QR = 24 cm}}, find the **radius** of the circle.",
        options: ["{{25 cm}}", "{{15.5 cm}}", "{{31 cm}}", "{{12.5 cm}}"],
        answerIndex: 3,
        explanation:
          "Because {{PQ}} is a diameter, {{∠PRQ = 90°}} (angle in a semicircle). By Pythagoras, diameter {{PQ = sqrt(7^2 + 24^2) = sqrt(625) = 25 cm}}, so radius {{= 25 / 2 = 12.5 cm}}. {{25 cm}} stops at the diameter instead of halving for the radius.",
        difficulty: "core",
        guideRef: "circle-theorems-angles",
        hints: [
          "Use *the angle in a semicircle is {{90°}}* to spot right-angled triangle {{PRQ}}.",
          "Find hypotenuse {{PQ}} by Pythagoras, then halve the diameter to get the radius.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q15",
        question:
          "Points {{A, B, C, D}} lie in order around a circle, with chords {{AC}} and {{BD}} drawn. Given {{∠BDC = 37°}}, {{∠CBD = 48°}} and {{∠ABD = 53°}}, find {{∠ACB}}.",
        options: ["{{53°}}", "{{42°}}", "{{37°}}", "{{95°}}"],
        answerIndex: 1,
        explanation:
          "In {{△BCD}}, {{∠BCD = 180° - 48° - 37° = 95°}}. Angles in the same segment (subtended by arc {{AD}}) give {{∠ACD = ∠ABD = 53°}}, so {{∠ACB = 95° - 53° = 42°}} (equivalently via cyclic quad {{ABCD}}: {{∠ABC = 101° => ∠ADC = 79° => ∠ADB = 42° = ∠ACB}}). {{95°}} stops at {{∠BCD}}, while {{53°}} copies {{∠ABD}} onto the wrong arc.",
        difficulty: "core",
        guideRef: "circle-theorems-angles",
        hints: [
          "Find {{∠BCD}} from triangle {{BCD}}, or find {{∠ADC}} from cyclic quadrilateral {{ABCD}} using {{∠ABC = 53° + 48°}}.",
          "Use *angles in the same segment are equal* on chord {{AD}} (or chord {{AB}}) to isolate {{∠ACB}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q16",
        question:
          "A circle with centre {{O}} has a chord {{PQ}} of length {{16 cm}}. The perpendicular distance from {{O}} to chord {{PQ}} is {{6 cm}}. Find the **diameter** of the circle.",
        options: ["{{10 cm}}", "{{sqrt(292) cm}}", "{{20 cm}}", "{{14 cm}}"],
        answerIndex: 2,
        explanation:
          "The perpendicular from the centre bisects the chord, so half-chord {{= 8 cm}}. By Pythagoras, radius {{r = sqrt(8^2 + 6^2) = 10 cm}}, so diameter {{= 2 * 10 = 20 cm}}. {{10 cm}} stops at the radius, while {{sqrt(292) cm}} forgets to halve the chord {{16 cm}}.",
        difficulty: "core",
        guideRef: "circle-theorems-angles",
        hints: [
          "A perpendicular from the centre bisects chord {{PQ}} into two {{8 cm}} halves.",
          "Find the radius via Pythagoras, then double it for the **diameter**.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q17",
        question:
          "Which geometric statement earns full Edexcel 4MA1 reasoning credit for writing {{∠OTP = 90°}} when line {{PT}} is a tangent touching a circle with centre {{O}} at {{T}}?",
        options: [
          "The angle in a semicircle is {{90°}}",
          "Tangents from an external point are equal in length",
          "The alternate segment theorem gives a right angle",
          "A tangent is perpendicular to the radius at the point of contact",
        ],
        answerIndex: 3,
        explanation:
          "Edexcel mark schemes award the reasoning mark for stating **a tangent is perpendicular to the radius at the point of contact**. Mentioning a semicircle or the alternate segment theorem cites the wrong geometric theorem.",
        difficulty: "warmup",
        guideRef: "tangents-alternate-chords",
        hints: ["Look for the exact theorem connecting a **tangent** and a **radius** at contact point {{T}}."],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q18",
        question:
          "Line {{AT}} is a tangent to a circle at {{A}}. Points {{B}} and {{C}} lie on the circle (with {{C}} in the alternate segment to acute {{∠BAT}}) such that {{AB = AC}}. Given {{∠BAT = 52°}}, find {{∠BAC}}.",
        options: ["{{76°}}", "{{52°}}", "{{38°}}", "{{64°}}"],
        answerIndex: 0,
        explanation:
          "By the alternate segment theorem, {{∠ACB = ∠BAT = 52°}}. Because {{AB = AC}}, triangle {{ABC}} is isosceles with equal base angles {{∠ABC = ∠ACB = 52°}}, giving {{∠BAC = 180° - 104° = 76°}}. {{64°}} wrongly treats {{52°}} as the apex angle of the isosceles triangle, while {{38°}} wrongly assumes {{AC}} is perpendicular to tangent {{AT}}.",
        difficulty: "core",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Use the **alternate segment theorem** to find {{∠ACB}} from {{∠BAT = 52°}}.",
          "Since {{AB = AC}}, which two angles of {{△ABC}} are equal base angles?",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q19",
        question:
          "Chords {{AB}} and {{CD}} intersect inside a circle at {{P}}. Given {{AP = 8 cm}}, {{PB = 6 cm}} and {{CP = PD}}, find the exact length of {{CP}}.",
        options: ["{{7 cm}}", "{{8 * sqrt(3) cm}}", "{{4 * sqrt(3) cm}}", "{{24 cm}}"],
        answerIndex: 2,
        explanation:
          "By intersecting chords {{AP * PB = CP * PD}}, {{8 * 6 = CP^2 => CP^2 = 48 => CP = sqrt(48) = 4 * sqrt(3) cm}}. {{7 cm}} wrongly equates chord sums ({{(8 + 6)/2}}) instead of products, and {{8 * sqrt(3) cm}} gives the full chord {{CD}}.",
        difficulty: "core",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Apply {{AP * PB = CP * PD}} with {{PD = CP}} to form {{CP^2 = 48}}.",
          "Take the square root and simplify {{sqrt(48) = sqrt(16 * 3)}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m4-q20",
        question:
          "From an external point {{P}}, tangent {{PT}} has length {{12 cm}} and secant {{PAB}} cuts the circle at {{A}} and {{B}} ({{A}} closer to {{P}}) such that {{AB = 3 * PA}}. Find the exact length of chord {{AB}}.",
        options: ["{{6 cm}}", "{{18 cm}}", "{{24 cm}}", "{{12 * sqrt(3) cm}}"],
        answerIndex: 1,
        explanation:
          "Let {{PA = x}}, so {{AB = 3x}} and whole secant {{PB = x + 3x = 4x}}. By {{PT^2 = PA * PB}}, {{12^2 = x * 4x => 4x^2 = 144 => x = 6 cm}}, giving chord {{AB = 3 * 6 = 18 cm}}. {{6 cm}} stops at {{PA}}, {{24 cm}} gives whole secant {{PB}}, and {{12 * sqrt(3) cm}} uses {{PA * AB = 3x^2}} instead of {{PA * PB = 4x^2}}.",
        difficulty: "challenge",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Set {{PA = x}} and {{AB = 3x}}; express the **whole** secant {{PB = PA + AB}} in terms of {{x}}.",
          "Substitute into {{PT^2 = PA * PB}} to solve {{4x^2 = 144}} for {{x}}.",
          "Multiply {{x}} by {{3}} to give the chord length {{AB}}.",
        ],
      },
    ],
  },
  {
    id: "mensuration-circles-m5",
    title: "MCQ Paper 5 — Multi-Step & Applied Geometry",
    questions: [
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q01",
        question:
          "A pendulum of length {{24 cm}} swings through an angle of {{30°}} from one extreme to the other. Its string is then shortened by {{6 cm}} while its bob traces the exact **same arc length**. Through what angle does the shortened pendulum now swing?",
        options: ["{{22.5°}}", "{{40°}}", "{{120°}}", "{{36°}}"],
        answerIndex: 1,
        explanation:
          "Original arc length {{= (30/360) * 2 * pi * 24 = 4 * pi cm}}. The shortened radius is {{24 - 6 = 18 cm}}, so {{(theta/360) * 2 * pi * 18 = 4 * pi => theta = 40°}}. {{22.5°}} wrongly scales directly ({{30° * 18 / 24}}) instead of inversely, while {{120°}} uses {{6 cm}} as the new string length instead of subtracting {{6 cm}}.",
        difficulty: "core",
        guideRef: "sectors-segments",
        hints: [
          "Compute the original arc length {{(30/360) * 2 * pi * 24}} first.",
          "The new radius is {{24 - 6 = 18 cm}}; equate {{(theta/360) * 2 * pi * 18}} to the same arc length.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q02",
        question:
          "A sector of a circle has area {{54 cm^2}} and arc length {{9 cm}}. What is the **perimeter** of the sector?",
        options: ["{{12 cm}}", "{{21 cm}}", "{{24 cm}}", "{{33 cm}}"],
        answerIndex: 3,
        explanation:
          "Dividing sector area {{A = (theta/360) * pi * r^2}} by arc length {{L = (theta/360) * 2 * pi * r}} gives {{A / L = r / 2}}, so {{r = 2A / L = (2 * 54) / 9 = 12 cm}}. Adding both straight radii to the arc gives perimeter {{9 + 2(12) = 33 cm}}. {{21 cm}} forgets either the factor {{2}} in {{r = 2A/L}} or one straight radius.",
        difficulty: "core",
        guideRef: "sectors-segments",
        hints: [
          "Compare {{A = (theta/360) * pi * r^2}} and {{L = (theta/360) * 2 * pi * r}} to link {{A}}, {{L}} and {{r}} directly ({{A = (1/2) * r * L}}).",
          "Once you find {{r}}, remember sector perimeter is {{L + 2r}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q03",
        question:
          "A square {{ABCD}} of side {{10 cm}} contains two quarter-circle arcs joining {{B}} to {{D}}: one with centre {{A}} and radius {{10 cm}}, and the other with centre {{C}} and radius {{10 cm}}. Find the exact area of the lens-shaped overlap between the two quarter-circles.",
        options: [
          "{{50 * pi - 100 cm^2}}",
          "{{25 * pi - 50 cm^2}}",
          "{{100 - 25 * pi cm^2}}",
          "{{50 * pi - 50 cm^2}}",
        ],
        answerIndex: 0,
        explanation:
          "Diagonal {{BD}} splits the lens into two congruent {{90°}} minor segments of radius {{10 cm}}. Each segment has area {{(90/360) * pi * 10^2 - (1/2) * 10 * 10 = 25 * pi - 50 cm^2}}, so both together have area {{50 * pi - 100 cm^2}} (equivalently two quarter-circles minus the square). {{25 * pi - 50 cm^2}} gives only half of the lens.",
        difficulty: "core",
        guideRef: "sectors-segments",
        hints: [
          "Draw diagonal {{BD}} to split the lens into two identical minor segments of radius {{10 cm}} and angle {{90°}}.",
          "Find one minor segment {{25 * pi - 50}} and double it.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q04",
        question:
          "A regular hexagon {{ABCDEF}} is inscribed inside a circle of radius {{6 cm}}. Find the exact total area of all six congruent minor segments lying outside the hexagon and inside the circle.",
        options: [
          "{{6 * pi - 9 * sqrt(3) cm^2}}",
          "{{36 * pi - 108 * sqrt(3) cm^2}}",
          "{{36 * pi - 54 * sqrt(3) cm^2}}",
          "{{36 * pi - 54 cm^2}}",
        ],
        answerIndex: 2,
        explanation:
          "The full circle has area {{pi * 6^2 = 36 * pi cm^2}}. The regular hexagon consists of {{6}} equilateral triangles of side {{6 cm}}, each of area {{(1/2) * 6 * 6 * sin(60°) = 9 * sqrt(3) cm^2}}, totalling {{54 * sqrt(3) cm^2}}. Subtracting gives {{36 * pi - 54 * sqrt(3) cm^2}}. {{6 * pi - 9 * sqrt(3) cm^2}} is only one minor segment, while {{36 * pi - 54 cm^2}} wrongly uses {{sin(60°) = 1/2}}.",
        difficulty: "challenge",
        guideRef: "sectors-segments",
        hints: [
          "Split the inscribed regular hexagon into {{6}} congruent equilateral triangles meeting at the circle's centre.",
          "Find the exact area of one equilateral triangle using {{(1/2) * 6 * 6 * sin(60°)}} and multiply by {{6}}.",
          "Subtract the hexagon's area from the full circle's area {{pi * 6^2}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q05",
        question:
          "A solid metal cylinder of base radius {{6 cm}} and height {{16 cm}} is melted down and recast into identical solid spheres of radius {{2 cm}} with no waste. How many spheres are made?",
        options: ["{{18}}", "{{72}}", "{{27}}", "{{54}}"],
        answerIndex: 3,
        explanation:
          "Cylinder volume {{= pi * 6^2 * 16 = 576 * pi cm^3}}, and one sphere has volume {{(4/3) * pi * 2^3 = (32/3) * pi cm^3}}. Dividing gives {{576 / (32/3) = (576 * 3) / 32 = 54}} spheres. {{18}} omits the {{/ 3}} in the sphere volume formula, and {{72}} ignores the {{4/3}} factor completely.",
        difficulty: "core",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Keep {{pi}} exact: cylinder volume is {{pi * 6^2 * 16}} and each sphere is {{(4/3) * pi * 2^3}}.",
          "Divide the cylinder volume by the sphere volume, remembering dividing by {{32/3}} means multiplying by {{3/32}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q06",
        question:
          "A solid ornament consists of a vertical cylinder of radius {{4 cm}} and height {{9 cm}} topped by a cone of the same base radius {{4 cm}} and vertical height {{3 cm}}. Find the exact **total exterior surface area** of the ornament.",
        options: ["{{124 * pi cm^2}}", "{{108 * pi cm^2}}", "{{92 * pi cm^2}}", "{{100 * pi cm^2}}"],
        answerIndex: 1,
        explanation:
          "Cone slant height {{l = sqrt(4^2 + 3^2) = 5 cm}}. Exposed surfaces are the cylinder's circular base ({{pi * 4^2 = 16 * pi}}), the cylinder's curved wall ({{2 * pi * 4 * 9 = 72 * pi}}), and the cone's curved surface ({{pi * 4 * 5 = 20 * pi}}), summing to {{108 * pi cm^2}}. {{124 * pi cm^2}} wrongly includes the hidden internal join circle, and {{100 * pi cm^2}} uses vertical height {{3}} instead of slant height {{5}}.",
        difficulty: "core",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Find the cone's slant height {{l = sqrt(4^2 + 3^2)}} first.",
          "Add ONLY the exterior faces: bottom circular base + cylinder curved wall + cone curved surface.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q07",
        question:
          "A rectangular-based right pyramid has base dimensions {{12 cm}} by {{15 cm}} and volume {{540 cm^3}}. What is its vertical height?",
        options: ["{{9 cm}}", "{{3 cm}}", "{{6 cm}}", "{{27 cm}}"],
        answerIndex: 0,
        explanation:
          "Base area {{B = 12 * 15 = 180 cm^2}}. Substituting into pyramid volume {{V = (1/3) * B * h}} gives {{(1/3) * 180 * h = 540 => 60h = 540 => h = 9 cm}}. {{3 cm}} forgets the {{1/3}} factor in the pyramid volume formula.",
        difficulty: "core",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Calculate base area {{B = 12 * 15 = 180 cm^2}}.",
          "Substitute into {{V = (1/3) * B * h}} and solve for {{h}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q08",
        question:
          "A solid frustum of a cone has top radius {{6 cm}}, bottom radius {{12 cm}} and **slant height** {{10 cm}} along its sloping side. Find the exact **volume** of the frustum.",
        options: ["{{840 * pi cm^3}}", "{{768 * pi cm^3}}", "{{672 * pi cm^3}}", "{{384 * pi cm^3}}"],
        answerIndex: 2,
        explanation:
          "The horizontal step between top and bottom rims is {{12 - 6 = 6 cm}}, so by Pythagoras the frustum's vertical height is {{sqrt(10^2 - 6^2) = 8 cm}}. Since {{r : R = 6 : 12 = 1 : 2}}, the removed top cone has vertical height {{h = 8 cm}} and the full cone has {{H = 16 cm}}. Volume {{= (1/3) * pi * 12^2 * 16 - (1/3) * pi * 6^2 * 8 = 768 * pi - 96 * pi = 672 * pi cm^3}}. {{840 * pi cm^3}} mistakenly uses the slant height {{10 cm}} instead of vertical height {{8 cm}}.",
        difficulty: "challenge",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Drop a vertical height inside the frustum's cross-section: it forms a right-angled triangle with hypotenuse {{10 cm}} and horizontal base {{12 - 6 = 6 cm}}.",
          "Once you find the frustum's vertical height {{8 cm}}, use similar triangles ({{6/12 = 1/2}}) to get small height {{h = 8 cm}} and full height {{H = 16 cm}}.",
          "Subtract {{(1/3) * pi * 6^2 * 8}} from {{(1/3) * pi * 12^2 * 16}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q09",
        question:
          "Two mathematically similar copper bells cast from the same alloy have curved surface areas {{40 cm^2}} and {{90 cm^2}}. If the heavier bell has mass {{810 g}}, what is the mass of the lighter bell?",
        options: ["{{240 g}}", "{{360 g}}", "{{540 g}}", "{{160 g}}"],
        answerIndex: 0,
        explanation:
          "Area ratio {{40 / 90 = 4 / 9}}, so linear scale factor {{k = sqrt(4 / 9) = 2 / 3}} and mass/volume scale factor {{k^3 = 8 / 27}}. Lighter mass {{= 810 * (8 / 27) = 240 g}}. {{360 g}} multiplies by the area ratio {{4 / 9}}, while {{540 g}} multiplies by the linear ratio {{2 / 3}}.",
        difficulty: "core",
        guideRef: "area-volume-similarity",
        hints: [
          "Simplify {{40 / 90 = 4 / 9}} and take the square root to cross the linear bridge {{k}}.",
          "Same alloy means mass scales with volume as {{k^3}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q10",
        question:
          "Three mathematically similar solids {{A, B, C}} satisfy: the surface area of {{B}} is {{4}} times the surface area of {{A}}, and the volume of {{C}} is {{27}} times the volume of {{B}}. What is the ratio of corresponding lengths {{L_A : L_C}}?",
        options: ["{{1 : 108}}", "{{1 : 12}}", "{{1 : 5}}", "{{1 : 6}}"],
        answerIndex: 3,
        explanation:
          "From {{A}} to {{B}}, {{k_1^2 = 4 => k_1 = 2}}. From {{B}} to {{C}}, {{k_2^3 = 27 => k_2 = 3}}. Combining consecutive scale factors multiplies them: {{k_1 * k_2 = 2 * 3 = 6}}, so {{L_A : L_C = 1 : 6}}. {{1 : 5}} adds {{2 + 3}} instead of multiplying, and {{1 : 108}} multiplies {{4 * 27}} without taking roots.",
        difficulty: "core",
        guideRef: "area-volume-similarity",
        hints: [
          "Find the linear scale factor from {{A}} to {{B}} using {{sqrt(4)}}, and from {{B}} to {{C}} using {{cbrt(27)}}.",
          "Multiply the two linear scale factors together.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q11",
        question:
          "Two mathematically similar cylindrical water tanks hold {{128 litres}} and {{432 litres}}. The smaller tank has base **radius** {{12 cm}}. What is the base **diameter** of the larger tank?",
        options: ["{{18 cm}}", "{{27 cm}}", "{{36 cm}}", "{{54 cm}}"],
        answerIndex: 2,
        explanation:
          "Volume ratio {{k^3 = 432 / 128 = 27 / 8}}, so linear scale factor {{k = cbrt(27 / 8) = 3 / 2}}. Larger radius {{= 12 * (3 / 2) = 18 cm}}, giving larger **diameter** {{= 2 * 18 = 36 cm}}. {{18 cm}} stops at the radius instead of doubling for the diameter, while {{54 cm}} scales the diameter by {{k^2 = 9 / 4}}.",
        difficulty: "core",
        guideRef: "area-volume-similarity",
        hints: [
          "Divide {{432}} and {{128}} by {{16}} to reveal the cube ratio {{27 / 8}}, then take the cube root for {{k}}.",
          "Scale the radius by {{k}} and remember to double it to get the **diameter**.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q12",
        question:
          "A solid cone of vertical height {{10 cm}} is sliced parallel to its base at distance {{h}} below the apex so that the **curved surface area** of the top small cone equals the **curved surface area** of the bottom frustum. Find the exact value of {{h}}.",
        options: ["{{5 cm}}", "{{5 * sqrt(2) cm}}", "{{10 / cbrt(2) cm}}", "{{2.5 cm}}"],
        answerIndex: 1,
        explanation:
          "If the top cone and bottom frustum have equal curved surface areas, then the top cone holds exactly {{1/2}} of the full cone's curved surface area. Thus {{k^2 = 1 / 2 => k = 1 / sqrt(2) = sqrt(2) / 2}}, giving {{h = 10 * (sqrt(2) / 2) = 5 * sqrt(2) cm}}. {{5 cm}} halves the height directly, while {{10 / cbrt(2) cm}} uses cube root as if **volumes** were equal instead of areas.",
        difficulty: "challenge",
        guideRef: "area-volume-similarity",
        hints: [
          "If top cone curved SA equals frustum curved SA, what fraction of the **full** cone's curved SA is the top cone?",
          "Set the area scale factor {{k^2 = (h / 10)^2}} equal to {{1 / 2}}.",
          "Take the square root and rationalise {{10 / sqrt(2)}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q13",
        question:
          "Points {{A, B, C, D}} lie in order around a circle with centre {{O}}. Side {{AB}} is extended past {{B}} to {{E}} so that exterior angle {{∠CBE = 74°}}. Find the non-reflex central angle {{∠AOC}}.",
        options: ["{{74°}}", "{{106°}}", "{{212°}}", "{{148°}}"],
        answerIndex: 3,
        explanation:
          "Along straight line {{ABE}}, {{∠ABC = 180° - 74° = 106°}}. Opposite angles of cyclic quadrilateral {{ABCD}} sum to {{180°}}, so {{∠ADC = 180° - 106° = 74°}}. By angle at the centre = {{2 ×}} angle at circumference, {{∠AOC = 2 * 74° = 148°}}. {{212°}} doubles {{106°}} to give the reflex central angle instead of the non-reflex angle.",
        difficulty: "core",
        guideRef: "circle-theorems-angles",
        hints: [
          "Find interior angle {{∠ABC}} on straight line {{ABE}}, then use cyclic quadrilateral {{ABCD}} to find {{∠ADC}}.",
          "Double acute {{∠ADC}} to get the non-reflex central angle {{∠AOC}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q14",
        question:
          "{{AB}} is a diameter of a circle with centre {{O}}. Points {{C}} and {{D}} lie on the circumference on **opposite** sides of {{AB}}. Given {{∠BAC = 31°}} and {{∠BAD = 43°}}, find {{∠CBD}}.",
        options: ["{{106°}}", "{{74°}}", "{{12°}}", "{{90°}}"],
        answerIndex: 0,
        explanation:
          "Since {{AB}} is a diameter, {{∠ACB = ∠ADB = 90°}} (angles in a semicircle). Thus {{∠ABC = 90° - 31° = 59°}} and {{∠ABD = 90° - 43° = 47°}}, so {{∠CBD = 59° + 47° = 106°}} (confirmed by cyclic quad {{ACBD}}: {{∠CAD = 74° => ∠CBD = 180° - 74° = 106°}}). {{12°}} subtracts {{59° - 47°}} as if {{C}} and {{D}} were on the same side of {{AB}}.",
        difficulty: "core",
        guideRef: "circle-theorems-angles",
        hints: [
          "Use diameter {{AB}} to identify right angles {{∠ACB = 90°}} and {{∠ADB = 90°}} (or add {{∠BAC + ∠BAD}} to get {{∠CAD}}).",
          "Combine {{∠ABC}} and {{∠ABD}} (or subtract {{∠CAD}} from {{180°}} in cyclic quadrilateral {{ACBD}}).",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q15",
        question:
          "Points {{P, Q, R, S}} lie in order around a circle, with chord {{PQ}} parallel to chord {{SR}}. Given {{∠QPS = (5x + 6)°}} and {{∠QRS = (2x + 27)°}}, find {{∠PSR}}.",
        options: ["{{111°}}", "{{41°}}", "{{69°}}", "{{21°}}"],
        answerIndex: 2,
        explanation:
          "Opposite angles of cyclic quadrilateral {{PQRS}} sum to {{180°}}: {{(5x + 6) + (2x + 27) = 180 => 7x = 147 => x = 21}}, giving {{∠QPS = 111°}}. Because {{PQ ∥ SR}}, co-interior angles sum to {{180°}}, so {{∠PSR = 180° - 111° = 69°}}. {{111°}} stops at {{∠QPS}}, while {{41°}} wrongly sets the opposite angles equal.",
        difficulty: "core",
        guideRef: "circle-theorems-angles",
        hints: [
          "Solve {{(5x + 6) + (2x + 27) = 180}} using opposite angles of cyclic quadrilateral {{PQRS}}.",
          "Find {{∠QPS}}, then use parallel chords {{PQ ∥ SR}} (co-interior angles sum to {{180°}}) to get {{∠PSR}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q16",
        question:
          "Two parallel chords {{AB}} and {{CD}} lie on **opposite** sides of the centre {{O}} of a circle of radius {{10 cm}}. Given {{AB = 16 cm}} and {{CD = 12 cm}}, find the perpendicular distance between the two chords.",
        options: ["{{2 cm}}", "{{14 cm}}", "{{28 cm}}", "{{4 cm}}"],
        answerIndex: 1,
        explanation:
          "Perpendiculars from {{O}} bisect each chord into halves of {{8 cm}} and {{6 cm}}. By Pythagoras, their distances from {{O}} are {{sqrt(10^2 - 8^2) = 6 cm}} and {{sqrt(10^2 - 6^2) = 8 cm}}. Because the chords lie on **opposite** sides of {{O}}, the distance between them is {{6 + 8 = 14 cm}}. {{2 cm}} subtracts {{8 - 6}}, which applies only when both chords are on the same side of {{O}}.",
        difficulty: "challenge",
        guideRef: "circle-theorems-angles",
        hints: [
          "Remember a perpendicular from {{O}} bisects each chord, giving half-chords {{8 cm}} and {{6 cm}}.",
          "Use Pythagoras with radius {{10 cm}} to find the distance from {{O}} to each chord separately.",
          "Because the chords lie on **opposite** sides of {{O}}, should you add or subtract the two distances?",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q17",
        question:
          "Tangents {{PA}} and {{PB}} from an external point {{P}} touch a circle with centre {{O}} and radius {{5 cm}} at {{A}} and {{B}}. Given {{OP = 13 cm}}, find the exact **area** of quadrilateral {{OAPB}}.",
        options: ["{{60 cm^2}}", "{{30 cm^2}}", "{{65 cm^2}}", "{{120 cm^2}}"],
        answerIndex: 0,
        explanation:
          "Tangent perpendicular to radius gives {{∠OAP = ∠OBP = 90°}}. By Pythagoras, {{PA = sqrt(13^2 - 5^2) = 12 cm}}, so {{△OAP}} has area {{(1/2) * 5 * 12 = 30 cm^2}}. By symmetry, kite {{OAPB}} has area {{2 * 30 = 60 cm^2}}. {{30 cm^2}} gives only one right-angled triangle, while {{65 cm^2}} multiplies {{5 * 13}} using the hypotenuse instead of the perpendicular leg.",
        difficulty: "core",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Draw {{OP}} to split kite {{OAPB}} into two congruent right-angled triangles ({{∠OAP = ∠OBP = 90°}}).",
          "Find tangent length {{PA}} by Pythagoras, compute the area of {{△OAP}}, and double it.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q18",
        question:
          "Line {{SAT}} is a tangent at {{A}} to a circle with centre {{O}}. Chord {{AB}} makes acute angle {{∠BAT = 37°}} with the tangent. Find the non-reflex central angle {{∠AOB}}.",
        options: ["{{106°}}", "{{53°}}", "{{37°}}", "{{74°}}"],
        answerIndex: 3,
        explanation:
          "Because tangent {{SAT}} is perpendicular to radius {{OA}}, {{∠OAB = 90° - 37° = 53°}}. In isosceles {{△OAB}} ({{OA = OB}}), {{∠AOB = 180° - 2 * 53° = 74°}} (equivalently via alternate segment theorem, circumference angle is {{37°}}, so central angle is {{2 * 37° = 74°}}). {{106°}} wrongly puts {{37°}} inside {{△OAB}} as {{∠OAB}}.",
        difficulty: "core",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Radius {{OA}} meets tangent {{SAT}} at {{90°}}, so find {{∠OAB = 90° - 37°}} first.",
          "Use isosceles triangle {{OAB}} ({{OA = OB}}) to calculate {{∠AOB}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q19",
        question:
          "Chords {{AB}} and {{CD}} intersect inside a circle at {{P}}. Given {{AP = 6 cm}}, {{PB = 10 cm}}, and total chord length {{CD = 19 cm}} with {{CP < PD}}, find the length of {{CP}}.",
        options: ["{{15 cm}}", "{{4 cm}}", "{{9.5 cm}}", "{{6 cm}}"],
        answerIndex: 1,
        explanation:
          "Let {{CP = x}}, so {{PD = 19 - x}}. By intersecting chords {{AP * PB = CP * PD}}, {{6 * 10 = x(19 - x) => x^2 - 19x + 60 = 0 => (x - 4)(x - 15) = 0}}. Since {{CP < PD}}, {{CP = 4 cm}} (and {{PD = 15 cm}}). {{15 cm}} chooses the longer segment {{PD}}, and {{9.5 cm}} wrongly assumes {{P}} bisects {{CD}}.",
        difficulty: "core",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Let {{CP = x}} so that {{PD = 19 - x}}, then substitute into {{AP * PB = CP * PD}}.",
          "Rearrange to {{x^2 - 19x + 60 = 0}}, factorise, and pick the smaller root since {{CP < PD}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m5-q20",
        question:
          "A circle is inscribed inside triangle {{ABC}}, touching sides {{AB}}, {{BC}} and {{CA}} at points {{P, Q, R}} respectively. Given {{AB = 13 cm}}, {{BC = 14 cm}} and {{CA = 15 cm}}, find the length of {{AP}}.",
        options: ["{{6.5 cm}}", "{{6 cm}}", "{{7 cm}}", "{{8 cm}}"],
        answerIndex: 2,
        explanation:
          "Tangents from an external point are equal in length, so let {{AP = AR = x}}, {{BP = BQ = y}}, and {{CQ = CR = z}}. Then {{x + y = 13}}, {{y + z = 14}}, and {{z + x = 15}}. Adding all three gives {{2(x + y + z) = 42 => x + y + z = 21}}, so {{AP = x = 21 - 14 = 7 cm}}. {{6.5 cm}} falsely assumes {{P}} is the midpoint of {{AB}}, while {{6 cm}} and {{8 cm}} find {{BP}} and {{CR}} instead.",
        difficulty: "challenge",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Use *tangents from an external point are equal in length* at every vertex: {{AP = AR = x}}, {{BP = BQ = y}}, {{CQ = CR = z}}.",
          "Write three side-length equations ({{x + y = 13}}, {{y + z = 14}}, {{z + x = 15}}) and add them all together.",
          "Halve the total to find {{x + y + z}}, then subtract {{y + z = 14}} to isolate {{x}}.",
        ],
      },
    ],
  },
  {
    id: "mensuration-circles-m6",
    title: "MCQ Paper 6 — Grade 8–9 Mastery & Exam Synthesis",
    questions: [
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q01",
        question:
          "A hollow cone has base radius {{6 cm}} and vertical height {{8 cm}}. Its curved surface is slit straight along a slant edge and laid completely flat to form a sector. What is the **central angle** of this flat sector?",
        options: ["{{270°}}", "{{144°}}", "{{108°}}", "{{216°}}"],
        answerIndex: 3,
        explanation:
          "By Pythagoras, the cone's slant height is {{l = sqrt(6^2 + 8^2) = 10 cm}}, which becomes the sector's radius. The cone's base circumference {{2 * pi * 6 = 12 * pi cm}} becomes the sector's arc length, so {{(theta/360) * 2 * pi * 10 = 12 * pi => theta = (12/20) * 360° = 216°}}. {{270°}} mistakenly uses the vertical height {{8 cm}} instead of slant height {{10 cm}}.",
        difficulty: "core",
        guideRef: "sectors-segments",
        hints: [
          "When unrolled, the cone's **slant height** {{l = sqrt(6^2 + 8^2)}} becomes the sector's radius.",
          "Equate the sector's arc length {{(theta/360) * 2 * pi * l}} to the cone's base circumference {{2 * pi * 6}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q02",
        question:
          "A sector of radius {{r}} and central angle {{theta°}} has an area whose numerical value equals the numerical value of its **arc length** (in consistent units). What must the radius {{r}} be?",
        options: ["{{1}}", "{{2}}", "{{4}}", "{{2 * pi}}"],
        answerIndex: 1,
        explanation:
          "Equating sector area and arc length gives {{(theta/360) * pi * r^2 = (theta/360) * 2 * pi * r}}. Cancelling the non-zero common factor {{(theta/360) * pi * r}} leaves {{r = 2}}, regardless of {{theta}}. {{1}} omits the factor {{2}} in {{2 * pi * r}}, while {{2 * pi}} fails to cancel {{pi}}.",
        difficulty: "challenge",
        guideRef: "sectors-segments",
        hints: [
          "Write down the algebraic formulas for sector area and arc length in terms of {{r}} and {{theta}}.",
          "Set {{(theta/360) * pi * r^2 = (theta/360) * 2 * pi * r}}.",
          "Divide both sides by {{(theta/360) * pi * r}} (valid since {{r > 0}} and {{theta > 0}}).",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q03",
        question:
          "In a circle of radius {{r}}, chord {{AB}} has exact length {{r}}. Find the exact area of the minor segment cut off by chord {{AB}} in terms of {{r}}.",
        options: [
          "{{(pi/6 - sqrt(3)/2) * r^2}}",
          "{{(pi/3 - sqrt(3)/4) * r^2}}",
          "{{(pi/6 - sqrt(3)/4) * r^2}}",
          "{{(pi/6 - 1/4) * r^2}}",
        ],
        answerIndex: 2,
        explanation:
          "Because {{OA = OB = AB = r}}, {{△OAB}} is equilateral, so {{∠AOB = 60°}}. Sector area {{= (60/360) * pi * r^2 = (pi/6) * r^2}} and triangle area {{= (1/2) * r^2 * sin(60°) = (sqrt(3)/4) * r^2}}, leaving {{(pi/6 - sqrt(3)/4) * r^2}}. {{(pi/6 - sqrt(3)/2) * r^2}} forgets the {{1/2}} in the triangle area formula.",
        difficulty: "challenge",
        guideRef: "sectors-segments",
        hints: [
          "Compare the three side lengths of triangle {{OAB}}: {{OA = OB = AB = r}}.",
          "Since {{△OAB}} is equilateral, its central angle is {{60°}}.",
          "Subtract triangle area {{(1/2) * r^2 * sin(60°)}} from sector area {{(60/360) * pi * r^2}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q04",
        question:
          "Two congruent circles, each of radius {{6 cm}}, have centres {{P}} and {{Q}} separated by {{6 * sqrt(2) cm}}, and intersect at {{A}} and {{B}}. Find the exact area of the **overlap** region common to both circles.",
        options: [
          "{{18 * pi - 36 cm^2}}",
          "{{9 * pi - 18 cm^2}}",
          "{{18 * pi - 72 cm^2}}",
          "{{18 * pi - 18 cm^2}}",
        ],
        answerIndex: 0,
        explanation:
          "In {{△PAQ}}, {{6^2 + 6^2 = 72 = (6 * sqrt(2))^2}}, so {{∠PAQ = 90°}} and {{∠APQ = 45°}}. By symmetry {{∠APB = 90°}}, so each circle contributes one {{90°}} minor segment of area {{(90/360) * pi * 6^2 - (1/2) * 6 * 6 = 9 * pi - 18 cm^2}}. Doubling for both halves of the overlap gives {{18 * pi - 36 cm^2}}. {{9 * pi - 18 cm^2}} forgets to double for the second circle's segment.",
        difficulty: "challenge",
        guideRef: "sectors-segments",
        hints: [
          "Check {{PA^2 + QA^2}} against {{PQ^2}} in triangle {{PAQ}} to find {{∠PAQ}} and {{∠APQ}}.",
          "By symmetry across {{PQ}}, central angle {{∠APB = 2 * ∠APQ = 90°}}.",
          "Find one {{90°}} minor segment of radius {{6 cm}}, then double it for the full lens overlap.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q05",
        question:
          "A solid cone of base radius {{r}} and vertical height {{h}} has the **same volume** as a solid hemisphere of radius {{r}}. Express {{h}} in terms of {{r}}.",
        options: ["{{h = 4r}}", "{{h = (2/3)r}}", "{{h = 2r}}", "{{h = r}}"],
        answerIndex: 2,
        explanation:
          "Equating cone volume {{(1/3) * pi * r^2 * h}} and hemisphere volume {{(2/3) * pi * r^3}} and dividing both sides by {{(1/3) * pi * r^2}} gives {{h = 2r}}. {{h = 4r}} mistakenly uses the full sphere volume {{(4/3) * pi * r^3}}, and {{h = (2/3)r}} omits the {{1/3}} in the cone formula.",
        difficulty: "core",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Set {{(1/3) * pi * r^2 * h = (2/3) * pi * r^3}}.",
          "Multiply both sides by {{3}} and divide by {{pi * r^2}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q06",
        question:
          "A **solid** hemisphere of radius {{r}} and a **solid** cone of base radius {{r}} and vertical height {{h}} have the **same total surface area**. What is the exact ratio {{h : r}}?",
        options: ["{{sqrt(3) : 1}}", "{{2 : 1}}", "{{2 * sqrt(2) : 1}}", "{{sqrt(5) : 1}}"],
        answerIndex: 0,
        explanation:
          "A solid hemisphere has total surface area {{3 * pi * r^2}} and a solid cone has total surface area {{pi * r * l + pi * r^2}}. Equating gives {{pi * r * l = 2 * pi * r^2 => l = 2r}}. By Pythagoras, {{h = sqrt((2r)^2 - r^2) = sqrt(3) * r}}, so {{h : r = sqrt(3) : 1}}. {{2 : 1}} stops at the slant height {{l}}, while {{2 * sqrt(2) : 1}} omits the cone's circular base {{pi * r^2}}.",
        difficulty: "challenge",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Write total surface area for BOTH **solid** shapes: solid hemisphere {{3 * pi * r^2}} and solid cone {{pi * r * l + pi * r^2}}.",
          "Solve for slant height {{l}} in terms of {{r}}.",
          "Use Pythagoras {{h = sqrt(l^2 - r^2)}} to convert slant height {{l}} to vertical height {{h}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q07",
        question:
          "A hollow spherical shell is made of uniform steel with outer radius {{6 cm}} and inner radius {{3 cm}}. Find the exact volume of steel in the shell.",
        options: ["{{36 * pi cm^3}}", "{{108 * pi cm^3}}", "{{189 * pi cm^3}}", "{{252 * pi cm^3}}"],
        answerIndex: 3,
        explanation:
          "Subtracting the inner cavity from the outer sphere gives {{(4/3) * pi * (6^3 - 3^3) = (4/3) * pi * (216 - 27) = (4/3) * 189 * pi = 252 * pi cm^3}}. {{36 * pi cm^3}} falls into the trap of computing {{(4/3) * pi * (6 - 3)^3}} instead of {{6^3 - 3^3}}.",
        difficulty: "challenge",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Subtract the volume of the inner empty sphere from the volume of the outer sphere.",
          "Factor out {{(4/3) * pi}} to evaluate {{(4/3) * pi * (6^3 - 3^3)}} — do NOT evaluate {{(6 - 3)^3}}!",
          "Compute {{216 - 27 = 189}} and multiply by {{4/3}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q08",
        question:
          "A frustum of a square-based right pyramid has a square top face of side {{4 cm}}, a square base of side {{10 cm}}, and vertical height {{9 cm}}. Find its exact volume.",
        options: ["{{500 cm^3}}", "{{468 cm^3}}", "{{300 cm^3}}", "{{441 cm^3}}"],
        answerIndex: 1,
        explanation:
          "By similar triangles, {{4 / 10 = h / (h + 9) => 5h = 2h + 18 => h = 6 cm}} and full pyramid height {{H = 15 cm}}. Volume {{= (1/3) * 10^2 * 15 - (1/3) * 4^2 * 6 = 500 - 32 = 468 cm^3}}. {{500 cm^3}} forgets to subtract the removed top pyramid, and {{300 cm^3}} plugs frustum height {{9 cm}} directly into {{(1/3) * 10^2 * 9}}.",
        difficulty: "challenge",
        guideRef: "cones-spheres-frustums",
        hints: [
          "Complete the missing apex above the frustum and set up {{4 / 10 = h / (h + 9)}}.",
          "Find the removed top pyramid height {{h = 6 cm}} and full pyramid height {{H = 15 cm}}.",
          "Subtract {{(1/3) * 4^2 * 6}} from {{(1/3) * 10^2 * 15}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q09",
        question:
          "Two mathematically similar solid cones have total surface areas in the ratio {{9 : 16}}. Given that the sum of their base radii is {{35 cm}}, find the base radius of the larger cone.",
        options: ["{{15 cm}}", "{{20 cm}}", "{{22.4 cm}}", "{{26.25 cm}}"],
        answerIndex: 1,
        explanation:
          "Taking square roots of the area ratio {{9 : 16}} gives the linear ratio {{3 : 4}}. Sharing {{35 cm}} into {{3 + 4 = 7}} parts gives {{1}} part {{= 5 cm}}, so the larger radius is {{4 * 5 = 20 cm}}. {{22.4 cm}} wrongly shares {{35 cm}} in the unrooted area ratio {{9 : 16}}, while {{15 cm}} gives the smaller radius.",
        difficulty: "core",
        guideRef: "area-volume-similarity",
        hints: [
          "Take the square root of {{9 : 16}} to obtain the ratio of their base radii.",
          "Share {{35 cm}} in that linear ratio ({{3 + 4 = 7}} parts) and pick the larger share.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q10",
        question:
          "A solid bronze sculpture is scaled down to create a mathematically similar model from the same bronze whose **mass** is {{51.2%}} of the original's mass. By what percentage is the **surface area** reduced?",
        options: ["{{64%}}", "{{20%}}", "{{36%}}", "{{48.8%}}"],
        answerIndex: 2,
        explanation:
          "Same bronze means mass factor equals volume factor: {{k^3 = 0.512 = (0.8)^3}}, so linear factor {{k = 0.8}}. Surface area scales by {{k^2 = 0.8^2 = 0.64}} ({{64%}} of original), which is a **reduction** of {{100% - 64% = 36%}}. {{64%}} gives the remaining percentage rather than the reduction, and {{20%}} is the linear reduction.",
        difficulty: "challenge",
        guideRef: "area-volume-similarity",
        hints: [
          "Write {{51.2%}} as {{0.512 = 512 / 1000}} and take its cube root to find the linear scale factor {{k}}.",
          "Square {{k}} to find what fraction of the original surface area remains.",
          "Subtract that remaining percentage from {{100%}} to find the percentage **reduction**.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q11",
        question:
          "Two mathematically similar bottles {{A}} and {{B}} have heights {{h_A}} and {{h_B}}. Bottle {{A}} is completely filled with liquid of density {{0.8 g/cm^3}} and holds {{128 g}} of liquid. Bottle {{B}} is completely filled with liquid of density {{1.2 g/cm^3}} and holds {{648 g}} of liquid. Find the ratio {{h_A : h_B}} in simplest form.",
        options: ["{{2 : 3}}", "{{8 : 27}}", "{{4 : 9}}", "{{3 : 2}}"],
        answerIndex: 0,
        explanation:
          "Because the liquids have **different** densities, you must convert each mass to volume first ({{V = m / d}}): {{V_A = 128 / 0.8 = 160 cm^3}} and {{V_B = 648 / 1.2 = 540 cm^3}}. Volume ratio {{160 : 540 = 8 : 27}}, so taking cube roots gives {{h_A : h_B = 2 : 3}}. {{4 : 9}} comes from wrongly taking the square root of the raw mass ratio {{128 : 648 = 16 : 81}}, while {{8 : 27}} forgets the cube root.",
        difficulty: "challenge",
        guideRef: "area-volume-similarity",
        hints: [
          "Mass scales as {{k^3}} ONLY for identical densities! Convert both masses to volumes using {{V = m / d}} first.",
          "Simplify the volume ratio {{V_A : V_B = 160 : 540}} to lowest terms.",
          "Take the cube root of {{8 : 27}} to obtain {{h_A : h_B}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q12",
        question:
          "An inverted conical funnel holds water to a depth of {{6 cm}}, where the circular water surface has area {{12 * pi cm^2}}. More water is poured in until the circular water surface has area {{27 * pi cm^2}}. By what factor has the **volume** of water multiplied?",
        options: ["{{9/4}}", "{{3/2}}", "{{19/8}}", "{{27/8}}"],
        answerIndex: 3,
        explanation:
          "The two cones of water are mathematically similar with surface-area scale factor {{k^2 = (27 * pi) / (12 * pi) = 9 / 4}}. Crossing the linear bridge gives {{k = sqrt(9 / 4) = 3 / 2}}, so the volume multiplies by {{k^3 = (3 / 2)^3 = 27 / 8}}. {{9/4}} uses the area ratio directly, and {{19/8}} computes the added fraction {{(27 - 8)/8}} instead of the total multiplier.",
        difficulty: "challenge",
        guideRef: "area-volume-similarity",
        hints: [
          "The old and new water cones are mathematically similar, so divide their circular surface areas to find {{k^2}}.",
          "Take the square root of {{k^2 = 9 / 4}} to get the linear scale factor {{k}}.",
          "Cube {{k}} to find the volume multiplier {{k^3}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q13",
        question:
          "Points {{A, B, C, D}} lie in order around a circle with centre {{O}} such that {{AB}} is a diameter and chord {{BC}} is equal in length to the radius of the circle. Find {{∠ADC}}.",
        options: ["{{60°}}", "{{30°}}", "{{120°}}", "{{150°}}"],
        answerIndex: 2,
        explanation:
          "Draw radius {{OC}}: since {{OB = OC = BC}} (all equal to the radius), {{△OBC}} is equilateral, giving {{∠OBC = 60°}}, i.e. {{∠ABC = 60°}}. Opposite angles of cyclic quadrilateral {{ABCD}} sum to {{180°}}, so {{∠ADC = 180° - 60° = 120°}}. {{60°}} stops at {{∠ABC}}, while {{30°}} gives {{∠BAC}}.",
        difficulty: "core",
        guideRef: "circle-theorems-angles",
        hints: [
          "Draw radius {{OC}} to see what special triangle {{OBC}} is when {{BC}} equals the radius.",
          "Once you know {{∠ABC = 60°}}, apply *opposite angles of a cyclic quadrilateral sum to {{180°}}*.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q14",
        question:
          "Points {{A, B, C, D}} lie in order around a circle. Given {{∠BAD = 78°}}, {{∠ABD = 44°}} and {{CB = CD}}, find {{∠ADC}}.",
        options: ["{{58°}}", "{{39°}}", "{{83°}}", "{{97°}}"],
        answerIndex: 3,
        explanation:
          "In {{△ABD}}, {{∠ADB = 180° - 78° - 44° = 58°}}. Opposite angles of cyclic quadrilateral {{ABCD}} give {{∠BCD = 180° - 78° = 102°}}. Since {{CB = CD}}, isosceles {{△BCD}} has {{∠BDC = (180° - 102°)/2 = 39°}}, so {{∠ADC = 58° + 39° = 97°}}. {{83°}} finds {{∠ABC = 44° + 39°}} instead of {{∠ADC}}, while {{58°}} stops at {{∠ADB}}.",
        difficulty: "challenge",
        guideRef: "circle-theorems-angles",
        hints: [
          "Find {{∠ADB}} using the angle sum of triangle {{ABD}}.",
          "Use cyclic quadrilateral {{ABCD}} to find {{∠BCD}}, then use isosceles {{△BCD}} ({{CB = CD}}) to get {{∠BDC}}.",
          "Add {{∠ADB + ∠BDC}} to obtain {{∠ADC}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q15",
        question:
          "A circle passes through all four vertices of rectangle {{ABCD}}, where {{AB = 16 cm}} and {{BC = 12 cm}}. Find the exact area of the circle lying **outside** the rectangle.",
        options: [
          "{{400 * pi - 192 cm^2}}",
          "{{100 * pi - 192 cm^2}}",
          "{{100 * pi - 96 cm^2}}",
          "{{64 * pi - 192 cm^2}}",
        ],
        answerIndex: 1,
        explanation:
          "Because {{∠ABC = 90°}}, diagonal {{AC}} must be a **diameter** of the circle (angle in a semicircle). By Pythagoras, {{AC = sqrt(16^2 + 12^2) = 20 cm}}, so radius {{r = 10 cm}} and circle area {{= 100 * pi cm^2}}. Subtracting rectangle area {{16 * 12 = 192 cm^2}} gives {{100 * pi - 192 cm^2}}. {{400 * pi - 192 cm^2}} forgets to halve diameter {{20 cm}} to radius {{10 cm}}.",
        difficulty: "challenge",
        guideRef: "circle-theorems-angles",
        hints: [
          "Since {{∠ABC = 90°}}, what special chord of the circle must diagonal {{AC}} be?",
          "Use Pythagoras to find diagonal (diameter) {{AC}}, then halve it to obtain radius {{r}}.",
          "Subtract the rectangle's area {{16 * 12}} from the circle's area {{pi * r^2}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q16",
        question:
          "Points {{A, B, C, D}} lie in order around a circle, and lines {{AB}} and {{DC}} are extended past {{B}} and {{C}} respectively to meet outside the circle at {{E}}. Given {{∠AED = 24°}} and {{∠ADC = 76°}}, find {{∠BCD}}.",
        options: ["{{100°}}", "{{80°}}", "{{104°}}", "{{52°}}"],
        answerIndex: 0,
        explanation:
          "In triangle {{ADE}}, {{∠DAE = 180° - 76° - 24° = 80°}}, so {{∠DAB = 80°}}. Opposite angles of cyclic quadrilateral {{ABCD}} sum to {{180°}}, giving {{∠BCD = 180° - 80° = 100°}}. {{80°}} stops at {{∠DAB}}, and {{104°}} calculates {{∠ABC = 180° - 76°}} instead of {{∠BCD}}.",
        difficulty: "challenge",
        guideRef: "circle-theorems-angles",
        hints: [
          "Look at the large triangle {{ADE}}: you know two of its interior angles ({{∠AED = 24°}} and {{∠ADE = 76°}}).",
          "Calculate {{∠DAB}} from {{△ADE}}.",
          "Use *opposite angles of a cyclic quadrilateral sum to {{180°}}* in {{ABCD}} to find {{∠BCD}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q17",
        question:
          "Line {{AT}} is a tangent to a circle at {{A}}, and {{B}} lies on the circle so that acute {{∠BAT = 53°}}. Point {{C}} lies on the **minor** arc {{AB}} (on the same side of chord {{AB}} as ray {{AT}}). Find {{∠ACB}}.",
        options: ["{{53°}}", "{{127°}}", "{{106°}}", "{{37°}}"],
        answerIndex: 1,
        explanation:
          "By the alternate segment theorem, any angle {{∠ADB}} on the **major** arc (alternate segment) equals {{53°}}. Since {{ACBD}} is a cyclic quadrilateral, {{∠ACB = 180° - 53° = 127°}}. {{53°}} falls into the trap of applying the alternate segment theorem to the **same** segment instead of the alternate segment.",
        difficulty: "core",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Careful: {{C}} is on the **minor** arc (same side as {{AT}}), NOT in the alternate segment!",
          "Mark an auxiliary point {{D}} on the major arc ({{∠ADB = 53°}} by alternate segment theorem), then use cyclic quadrilateral {{ACBD}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q18",
        question:
          "Two tangents {{PA}} and {{PB}} from external point {{P}} touch a circle at {{A}} and {{B}}, with {{∠APB = 56°}}. Point {{C}} lies on the major arc {{AB}} such that chord {{AC}} is parallel to tangent {{PB}}. Find {{∠ABC}}.",
        options: ["{{62°}}", "{{124°}}", "{{56°}}", "{{118°}}"],
        answerIndex: 2,
        explanation:
          "Because {{PA = PB}}, isosceles {{△PAB}} gives {{∠PAB = ∠PBA = (180° - 56°) / 2 = 62°}}. By the alternate segment theorem, {{∠ACB = ∠PAB = 62°}}, and since {{AC ∥ PB}}, alternate angles along {{AB}} give {{∠CAB = ∠PBA = 62°}}. In {{△ABC}}, {{∠ABC = 180° - 62° - 62° = 56°}}. {{62°}} stops at {{∠ACB}} or {{∠CAB}}, while {{124°}} is the central angle {{∠AOB}}.",
        difficulty: "challenge",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Use equal tangents {{PA = PB}} to find base angles {{∠PAB = ∠PBA = 62°}}.",
          "Apply the alternate segment theorem to get {{∠ACB}}, and parallel lines {{AC ∥ PB}} (alternate angles) to get {{∠CAB}}.",
          "Use the angle sum of triangle {{ABC}} to find {{∠ABC}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q19",
        question:
          "Chords {{AB}} and {{CD}} intersect inside a circle at {{P}}. Given {{AP = (x + 2) cm}}, {{PB = (x - 1) cm}}, {{CP = (x - 2) cm}} and {{PD = (x + 4) cm}}, find the **total length of chord {{AB}}**.",
        options: ["{{6 cm}}", "{{14 cm}}", "{{8 cm}}", "{{13 cm}}"],
        answerIndex: 3,
        explanation:
          "By intersecting chords {{AP * PB = CP * PD}}: {{(x + 2)(x - 1) = (x - 2)(x + 4) => x^2 + x - 2 = x^2 + 2x - 8 => x = 6}}. Substituting gives {{AP = 8 cm}} and {{PB = 5 cm}}, so total chord {{AB = 8 + 5 = 13 cm}}. {{6 cm}} stops at {{x}}, and {{14 cm}} calculates chord {{CD = 4 + 10}} instead of {{AB}}.",
        difficulty: "challenge",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Set up {{(x + 2)(x - 1) = (x - 2)(x + 4)}} using the intersecting chords theorem.",
          "Expand both sides — notice the {{x^2}} terms cancel cleanly to give a linear equation for {{x}}!",
          "Substitute {{x = 6}} into {{AP + PB = (x + 2) + (x - 1)}}.",
        ],
      },
      {
        kind: "mcq",
        id: "mensuration-circles-m6-q20",
        question:
          "From an external point {{P}}, secant {{PAB}} ({{A}} closer to {{P}}) and secant {{PCD}} ({{C}} closer to {{P}}) cut a circle. Given {{PA = 6 cm}}, {{AB = (2x + 2) cm}}, {{PC = 4 cm}} and {{CD = (4x - 2) cm}}, find {{x}}.",
        options: ["{{10}}", "{{5}}", "{{3}}", "{{2}}"],
        answerIndex: 0,
        explanation:
          "Measure whole secants from {{P}}: {{PB = 6 + (2x + 2) = 2x + 8}} and {{PD = 4 + (4x - 2) = 4x + 2}}. Applying {{PA * PB = PC * PD}} gives {{6(2x + 8) = 4(4x + 2) => 12x + 48 = 16x + 8 => 4x = 40 => x = 10}}. {{5}} comes from the classic trap {{PA * AB = PC * CD}} ({{6(2x + 2) = 4(4x - 2)}}), while {{2}} wrongly equates {{AB = CD}}.",
        difficulty: "challenge",
        guideRef: "tangents-alternate-chords",
        hints: [
          "Always measure from external point {{P}}: {{PB = PA + AB = 2x + 8}} and {{PD = PC + CD = 4x + 2}}.",
          "Substitute into {{PA * PB = PC * PD}}: {{6(2x + 8) = 4(4x + 2)}}.",
          "Expand both brackets and solve the linear equation for {{x}}.",
        ],
      },
    ],
  },
];
