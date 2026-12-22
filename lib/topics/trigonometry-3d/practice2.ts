import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "trigonometry-3d-p3",
    title: "Written Paper 3 — Exact Values, 3D Geometry & Rules",
    questions: [
      {
        kind: "written",
        id: "trigonometry-3d-p3-q01",
        question:
          "Without using a calculator, show that {{(sin 45° + cos 45°)^2 + 4 tan 30° sin 60° = 4}}. Show every exact substitution and surd simplification step clearly.",
        marks: 3,
        modelAnswer:
          "Substitute exact values {{sin 45° = sqrt(2)/2}}, {{cos 45° = sqrt(2)/2}}, {{tan 30° = sqrt(3)/3}} and {{sin 60° = sqrt(3)/2}}. The bracket simplifies to {{(sqrt(2)/2 + sqrt(2)/2)^2 = (sqrt(2))^2 = 2}}. The product term evaluates to {{4 * (sqrt(3)/3) * (sqrt(3)/2) = 4 * (3/6) = 2}}. Adding both parts gives {{2 + 2 = 4}} as required.",
        markScheme: [
          {
            point: "B1: Substitutes all four exact surd values accurately (√2/2 or 1/√2 twice, √3/3 or 1/√3, and √3/2)",
            keywords: ["sqrt(2)/2", "√2/2", "sqrt(3)/3", "√3/3"],
          },
          {
            point: "M1: Simplifies (√2/2 + √2/2)² = (√2)² = 2, or expands to ½ + 1 + ½ = 2",
            keywords: ["(sqrt(2))^2 = 2", "(√2)² = 2", "(sqrt(2))^2", "= 2."],
          },
          {
            point: "A1: Evaluates 4 × (√3/3) × (√3/2) = 4 × 3/6 = 2 and shows 2 + 2 = 4 clearly",
            keywords: ["2 + 2 = 4", "3/6", "12/6"],
          },
        ],
        commonError:
          "Expanding {{(sin 45° + cos 45°)^2}} as {{(sin 45°)^2 + (cos 45°)^2 = 1}} (dropping the middle term {{2 sin 45° cos 45° = 1}}), or confusing {{tan 30°}} with {{sqrt(3)}}.",
        difficulty: "warmup",
        guideRef: "pythagoras-exact-trig",
        hints: [
          "Write down exact values from the {{1}}-{{1}}-{{sqrt(2)}} and {{1}}-{{sqrt(3)}}-{{2}} reference triangles first.",
          "Combine {{sqrt(2)/2 + sqrt(2)/2 = sqrt(2)}} inside the bracket BEFORE squaring.",
        ],
        strategy: "Substitute exact surds before expanding",
      },
      {
        kind: "written",
        id: "trigonometry-3d-p3-q02",
        question:
          "From the top of a vertical {{48}} m observation tower, two boats {{P}} and {{Q}} lie due East of the base of the tower on calm horizontal sea. The angle of depression to the nearer boat {{P}} is {{37°}}, and the angle of depression to the further boat {{Q}} is {{19°}}. Calculate the distance {{PQ}} between the two boats in metres, correct to 1 decimal place, showing all working.",
        marks: 4,
        modelAnswer:
          "Because the horizontal eyeline is parallel to the sea, alternate angles give angles of elevation {{37°}} at {{P}} and {{19°}} at {{Q}}. Horizontal distance to {{P}} is {{d_P = 48 / (tan 37°) = 63.698...}} m. Horizontal distance to {{Q}} is {{d_Q = 48 / (tan 19°) = 139.402...}} m. Subtracting gives separation {{PQ = 139.402 - 63.698 = 75.704... = 75.7}} m (1 d.p.).",
        markScheme: [
          {
            point: "B1: Places both angles correctly: 37° at P and 19° at Q (alternate angles), or 53° and 71° between the tower and each line of sight",
            keywords: ["alternate", "elevation", "eyeline"],
          },
          {
            point: "M1: Finds horizontal distance to nearer boat d_P = 48 / tan 37° ≈ 63.70 m",
            keywords: ["63.69", "63.7", "48 / (tan 37"],
          },
          {
            point: "M1: Finds horizontal distance to further boat d_Q = 48 / tan 19° ≈ 139.40 m",
            keywords: ["139.4", "139.40", "48 / (tan 19"],
          },
          {
            point: "A1: Subtracts unrounded distances to obtain PQ = 75.7 m (1 d.p.)",
            keywords: ["75.7", "75.70"],
          },
        ],
        commonError:
          "Measuring depression downwards from the vertical tower ({{48 tan 37°}} and {{48 tan 19°}}), or computing {{48 / tan(37° - 19°)}}.",
        difficulty: "core",
        guideRef: "pythagoras-exact-trig",
        hints: [
          "Sketch two overlapping right-angled triangles sharing the vertical {{48}} m tower.",
          "Find the distance from the foot of the tower to {{P}} and to {{Q}} separately using {{d = 48 / (tan theta)}}, then subtract.",
        ],
        strategy: "Split into two overlapping right-angled triangles",
      },
      {
        kind: "written",
        id: "trigonometry-3d-p3-q03",
        question:
          "Cuboid {{ABCDEFGH}} has horizontal base {{ABCD}} with {{AB = 14}} cm, {{BC = 10}} cm and vertical height {{CG = 7}} cm. (a) Calculate the exact length of space diagonal {{AG}} in simplified surd form. (b) Calculate the angle between space diagonal {{AG}} and the **vertical face {{ADHE}}**, correct to 1 decimal place.",
        marks: 4,
        modelAnswer:
          "(a) Using 3D Pythagoras, {{AG = sqrt(14^2 + 10^2 + 7^2) = sqrt(196 + 100 + 49) = sqrt(345)}} cm (since {{345 = 3 * 5 * 23}} has no square factor). (b) Drop a perpendicular from {{G}} onto plane {{ADHE}}: its foot is {{H}}, with {{GH = 14}} cm, so the orthogonal shadow on face {{ADHE}} is face diagonal {{AH = sqrt(10^2 + 7^2) = sqrt(149)}} cm. In right-angled triangle {{AGH}}, {{tan(angle GAH) = GH / AH = 14 / sqrt(149) = 1.1469...}}, giving {{angle GAH = 48.9°}} (1 d.p.).",
        markScheme: [
          {
            point: "A1: Applies 3D Pythagoras to obtain exact space diagonal AG = √345 cm",
            keywords: ["sqrt(345)", "√345", "196 + 100 + 49"],
          },
          {
            point: "M1: Identifies H as the foot of the perpendicular on ADHE and finds shadow AH = √(10² + 7²) = √149 cm",
            keywords: ["sqrt(149)", "√149", "12.206", "12.21"],
          },
          {
            point: "M1: Sets up trigonometry in right triangle AGH: tan(∠GAH) = 14 / √149 (or sin = 14 / √345)",
            keywords: ["14 / sqrt(149)", "14 / √149", "1.146", "14 / sqrt(345)"],
          },
          {
            point: "A1: Evaluates angle between AG and vertical face ADHE as 48.9° (1 d.p.)",
            keywords: ["48.9", "48.91"],
          },
        ],
        commonError:
          "Finding the angle between {{AG}} and the horizontal floor {{ABCD}} ({{tan^(-1)(7 / sqrt(296)) = 22.1°}}) instead of dropping perpendicular {{GH}} onto vertical face {{ADHE}}.",
        difficulty: "core",
        guideRef: "three-dimensional-trig",
        hints: [
          "For (a), substitute {{14, 10, 7}} into {{sqrt(l^2 + w^2 + h^2)}}.",
          "For (b), drop perpendicularly from {{G}} onto plane {{ADHE}} — it meets {{ADHE}} at corner {{H}}, so the shadow is {{AH}}!",
        ],
        strategy: "Drop a perpendicular to locate the shadow on a vertical plane",
      },
      {
        kind: "written",
        id: "trigonometry-3d-p3-q04",
        question:
          "A right pyramid {{VABCD}} has a horizontal **rectangular** base with {{AB = 16}} cm and {{BC = 12}} cm, and vertical height {{VO = 15}} cm above centre {{O}}. Showing full working, calculate to 1 decimal place: (a) the angle between sloping face {{VBC}} and base {{ABCD}}, (b) the angle between sloping face {{VAB}} and base {{ABCD}}, and (c) explain briefly why face {{VAB}} is steeper than face {{VBC}}.",
        marks: 5,
        modelAnswer:
          "(a) Let {{M}} be the midpoint of {{BC}}; {{OM}} is parallel to {{AB}}, so {{OM = 16 / 2 = 8}} cm. In right-angled triangle {{VOM}}, {{tan(angle VMO) = 15 / 8 = 1.875}}, giving {{angle VMO = 61.9°}} (1 d.p.). (b) Let {{N}} be the midpoint of {{AB}}; {{ON}} is parallel to {{BC}}, so {{ON = 12 / 2 = 6}} cm. In right-angled triangle {{VON}}, {{tan(angle VNO) = 15 / 6 = 2.5}}, giving {{angle VNO = 68.2°}} (1 d.p.). (c) Both faces rise to the same vertical height of {{15}} cm, but face {{VAB}} climbs over a shorter horizontal distance ({{6}} cm versus {{8}} cm), making its gradient larger and therefore steeper.",
        markScheme: [
          {
            point: "M1: Finds distance to midpoint M of BC as OM = 16 ÷ 2 = 8 cm",
            keywords: ["om = 8", "16 / 2 = 8", "1.875"],
          },
          {
            point: "A1: Calculates angle between face VBC and base = tan⁻¹(15/8) = 61.9° (1 d.p.)",
            keywords: ["61.9", "61.93"],
          },
          {
            point: "M1: Finds distance to midpoint N of AB as ON = 12 ÷ 2 = 6 cm",
            keywords: ["on = 6", "12 / 2 = 6", "2.5"],
          },
          {
            point: "A1: Calculates angle between face VAB and base = tan⁻¹(15/6) = 68.2° (1 d.p.)",
            keywords: ["68.2", "68.20"],
          },
          {
            point: "R1: Explains that equal height over a shorter horizontal distance (6 cm < 8 cm) yields a larger gradient",
            keywords: ["shorter horizontal", "larger", "gradient", "same vertical"],
          },
        ],
        commonError:
          "Swapping {{OM}} and {{ON}} (using half of {{BC}} for face {{VBC}} instead of half of {{AB}}), or using half-diagonal {{OC = 10}} cm instead of edge midpoints.",
        difficulty: "challenge",
        guideRef: "three-dimensional-trig",
        hints: [
          "Draw rectangle {{ABCD}} flat from above with centre {{O}} and mark midpoints {{M}} of {{BC}} and {{N}} of {{AB}}.",
          "Notice {{OM}} runs across the {{16}} cm width ({{OM = 8}} cm), while {{ON}} runs across the {{12}} cm depth ({{ON = 6}} cm)!",
          "Compare {{tan^(-1)(15/8)}} and {{tan^(-1)(15/6)}}, then link steepness to vertical rise over horizontal run.",
        ],
        strategy: "Draw a top-down plan of the rectangular base",
      },
      {
        kind: "written",
        id: "trigonometry-3d-p3-q05",
        question:
          "In triangle {{LMN}}, {{LM = 17}} cm, {{MN = 12}} cm and {{angle MLN = 38°}}. Given that **angle {{LNM}} is obtuse**, calculate: (a) the size of {{angle LNM}}, and (b) the length of side {{LN}}, giving both answers correct to 1 decimal place.",
        marks: 4,
        modelAnswer:
          "(a) Side {{MN = 12}} cm is opposite {{38°}} and {{LM = 17}} cm is opposite {{angle LNM}}. By the Sine Rule, {{sin(angle LNM) / 17 = (sin 38°) / 12}}, so {{sin(angle LNM) = (17 sin 38°)/12 = 0.87218...}}. The acute reference angle is {{60.71°}}, so obtuse {{angle LNM = 180° - 60.71° = 119.29° = 119.3°}} (1 d.p.). (b) The third angle is {{angle LMN = 180° - 38° - 119.29° = 22.71°}}. By the Sine Rule again, {{LN = (12 sin 22.71°)/(sin 38°) = 7.526... = 7.5}} cm (1 d.p.).",
        markScheme: [
          {
            point: "M1: Applies Sine Rule sin(∠LNM) = (17 sin 38°)/12 ≈ 0.8722 to get acute angle 60.7°",
            keywords: ["0.872", "60.7", "60.71"],
          },
          {
            point: "A1: Subtracts from 180° to find obtuse ∠LNM = 119.3° (1 d.p.)",
            keywords: ["119.3", "119.29"],
          },
          {
            point: "M1: Uses angle sum of a triangle to find ∠LMN = 180° − 38° − 119.29° = 22.7°",
            keywords: ["22.7", "22.71"],
          },
          {
            point: "A1: Applies Sine Rule LN = (12 sin 22.71°)/(sin 38°) = 7.5 cm (1 d.p.)",
            keywords: ["7.5", "7.52", "7.53"],
          },
        ],
        commonError:
          "Stopping at the acute calculator angle {{60.7°}} for {{angle LNM}}, which then yields the wrong third angle ({{81.3°}}) and wrong length {{LN = 19.3}} cm.",
        difficulty: "core",
        guideRef: "sine-rule-ambiguous",
        hints: [
          "Set up {{sin(angle LNM)/17 = (sin 38°)/12}} and remember to compute {{180° - theta}} for the obtuse angle.",
          "Find {{angle LMN = 180° - 38° - angle LNM}} before applying the Sine Rule a second time for {{LN}}.",
        ],
        strategy: "Check for the obtuse Sine Rule branch before finding remaining sides",
      },
      {
        kind: "written",
        id: "trigonometry-3d-p3-q06",
        question:
          "Radar station {{B}} is {{18}} km due East of radar station {{A}}. An aircraft {{P}} is detected on a bearing of {{038°}} from {{A}} and on a bearing of {{316°}} from {{B}}. Calculate, to 1 decimal place: (a) the distance {{AP}} from station {{A}} to the aircraft, and (b) the shortest (perpendicular) distance from the aircraft to the straight line {{AB}}.",
        marks: 4,
        modelAnswer:
          "(a) Since {{AB}} runs due East ({{090°}}), interior {{angle PAB = 90° - 38° = 52°}}. At {{B}}, due West ({{BA}}) is {{270°}}, so {{angle PBA = 316° - 270° = 46°}}. Hence {{angle APB = 180° - 52° - 46° = 82°}}. By the Sine Rule, {{AP / (sin 46°) = 18 / (sin 82°)}}, giving {{AP = (18 sin 46°)/(sin 82°) = 13.075... = 13.1}} km (1 d.p.). (b) Dropping a perpendicular {{PM}} onto {{AB}} forms right-angled triangle {{AMP}}, so shortest distance {{PM = AP sin 52° = 13.075 * sin 52° = 10.30... = 10.3}} km (1 d.p.).",
        markScheme: [
          {
            point: "M1: Converts bearings to interior angles ∠PAB = 52°, ∠PBA = 46° and deduces ∠APB = 82°",
            keywords: ["52", "46", "82"],
          },
          {
            point: "M1: Applies Sine Rule AP = (18 sin 46°)/(sin 82°)",
            keywords: ["18 sin 46", "sin 82", "13.07", "13.08"],
          },
          {
            point: "A1: States distance AP = 13.1 km (1 d.p.)",
            keywords: ["13.1"],
          },
          {
            point: "A1: Projects perpendicularly PM = AP sin 52° = 10.3 km (1 d.p.)",
            keywords: ["10.3", "10.30"],
          },
        ],
        commonError:
          "Using bearing {{38°}} directly as {{angle PAB}} instead of subtracting from {{90°}}, or forgetting to drop a perpendicular in part (b).",
        difficulty: "challenge",
        guideRef: "sine-rule-ambiguous",
        hints: [
          "Draw North lines at {{A}} and {{B}} along the horizontal West-East segment {{AB}}.",
          "Find {{angle PAB = 90° - 38°}}, {{angle PBA = 316° - 270°}} and {{angle APB = 180° - angle PAB - angle PBA}}.",
          "After finding {{AP}} via the Sine Rule, keep it unrounded and compute {{AP sin(angle PAB)}} for the perpendicular height.",
        ],
        strategy: "Convert bearings to interior angles, then drop an altitude",
      },
      {
        kind: "written",
        id: "trigonometry-3d-p3-q07",
        question:
          "A triangular garden {{PQR}} has sides {{PQ = 12}} m, {{PR = 15}} m and {{QR = 21}} m. (a) Calculate the size of the largest angle in the garden, to 1 decimal place. (b) Calculate the area of the garden in m², correct to 1 decimal place.",
        marks: 4,
        modelAnswer:
          "(a) The largest angle lies opposite the longest side {{QR = 21}} m, which is {{angle QPR}}. By the SSS Cosine Rule, {{cos(angle QPR) = (12^2 + 15^2 - 21^2)/(2 * 12 * 15) = (144 + 225 - 441)/360 = -72/360 = -0.2}}. Thus {{angle QPR = cos^(-1)(-0.2) = 101.537...° = 101.5°}} (1 d.p.). (b) Using included {{angle QPR}} between sides {{12}} m and {{15}} m, {{\"Area\" = (1/2)(12)(15) sin(101.537°) = 90 * 0.9798... = 88.18... = 88.2}} m² (1 d.p.).",
        markScheme: [
          {
            point: "M1: Substitutes into SSS Cosine Rule opposite longest side 21 m: cos P = (12² + 15² − 21²)/(2 × 12 × 15)",
            keywords: ["-72/360", "-0.2", "-1/5", "144 + 225 - 441"],
          },
          {
            point: "A1: Obtains largest angle ∠QPR = 101.5° (1 d.p.)",
            keywords: ["101.5", "101.54"],
          },
          {
            point: "M1: Uses Area = ½ × 12 × 15 × sin(101.537°) with the included angle",
            keywords: ["90 sin", "90 * 0.979", "88.18"],
          },
          {
            point: "A1: Evaluates total area = 88.2 m² (1 d.p.)",
            keywords: ["88.2"],
          },
        ],
        commonError:
          "Dropping the minus sign on {{-0.2}} (obtaining {{78.5°}} instead of {{101.5°}}), or pairing {{angle QPR}} with side {{21}} m inside {{(1/2)ab sin C}}.",
        difficulty: "core",
        guideRef: "cosine-rule-triangle-area",
        hints: [
          "The largest angle {{angle QPR}} is opposite the longest side {{21}} m, so subtract {{21^2}} in the numerator.",
          "In part (b), make sure you use the two sides sandwiching {{angle QPR}} ({{12}} m and {{15}} m).",
        ],
        strategy: "SSS Cosine Rule into SAS triangle area",
      },
      {
        kind: "written",
        id: "trigonometry-3d-p3-q08",
        question:
          "A chord {{AB}} subtends an angle of {{112°}} at the centre {{O}} of a circle of radius {{9}} cm. Showing full working, calculate to 1 decimal place: (a) the length of chord {{AB}} using the Cosine Rule, (b) the area of the minor sector {{OAB}}, and (c) the area of the minor segment enclosed between chord {{AB}} and minor arc {{AB}}.",
        marks: 5,
        modelAnswer:
          "(a) In isosceles triangle {{OAB}} with {{OA = OB = 9}} cm, {{AB^2 = 9^2 + 9^2 - 2(9)(9) cos 112° = 162 - 162(-0.3746...) = 162 + 60.69 = 222.69}}, so {{AB = sqrt(222.69) = 14.92... = 14.9}} cm (1 d.p.). (b) Minor sector area {{= (112/360) * pi * 9^2 = 25.2 pi = 79.168... = 79.2}} cm² (1 d.p.). (c) Area of triangle {{OAB = (1/2)(9)(9) sin 112° = 40.5 * 0.9272... = 37.551...}} cm². Subtracting gives minor segment area {{= 79.168 - 37.551 = 41.617... = 41.6}} cm² (1 d.p.).",
        markScheme: [
          {
            point: "M1: Applies Cosine Rule AB² = 9² + 9² − 2(9)(9) cos 112° ≈ 222.69",
            keywords: ["222.6", "222.7", "162 + 60.69"],
          },
          {
            point: "A1: Takes square root to find chord length AB = 14.9 cm (1 d.p.)",
            keywords: ["14.9", "14.92"],
          },
          {
            point: "A1: Computes minor sector area (112/360) × π × 9² = 25.2π ≈ 79.2 cm² (1 d.p.)",
            keywords: ["79.2", "79.17", "25.2 pi"],
          },
          {
            point: "M1: Calculates triangle OAB area = ½ × 9 × 9 × sin 112° ≈ 37.55 cm²",
            keywords: ["37.55", "37.6", "40.5"],
          },
          {
            point: "A1: Subtracts triangle from sector for minor segment area = 41.6 cm² (1 d.p.)",
            keywords: ["41.6", "41.62"],
          },
        ],
        commonError:
          "Subtracting {{60.69}} instead of adding when {{cos 112° < 0}}, or computing the circumference formula {{2 pi r}} instead of sector area {{pi r^2}}.",
        difficulty: "challenge",
        guideRef: "cosine-rule-triangle-area",
        hints: [
          "Both {{OA}} and {{OB}} are radii of length {{9}} cm, so triangle {{OAB}} is isosceles with included angle {{112°}}.",
          "Remember {{cos 112°}} is negative, making {{-2(9)(9) cos 112°}} positive!",
          "For (c), subtract triangle area {{(1/2)r^2 sin 112°}} from the unrounded sector area.",
        ],
        strategy: "Minor segment = minor sector minus isosceles triangle",
      },
      {
        kind: "written",
        id: "trigonometry-3d-p3-q09",
        question:
          "Two yachts leave marina {{M}} at {{10:00}}. Yacht {{A}} sails at a constant speed of {{7}} km/h on a bearing of {{042°}}, while Yacht {{B}} sails at a constant speed of {{8}} km/h on a bearing of {{162°}}. After {{2}} hours, calculate: (a) the exact straight-line distance between Yacht {{A}} and Yacht {{B}}, and (b) the three-figure bearing of Yacht {{B}} **from** Yacht {{A}}, to the nearest degree.",
        marks: 4,
        modelAnswer:
          "(a) After {{2}} hours, {{MA = 7 * 2 = 14}} km and {{MB = 8 * 2 = 16}} km. Since both bearings are from {{M}}, {{angle AMB = 162° - 42° = 120°}}. By the Cosine Rule, {{AB^2 = 14^2 + 16^2 - 2(14)(16) cos 120° = 196 + 256 - 448(-0.5) = 452 + 224 = 676}}, giving exact distance {{AB = sqrt(676) = 26}} km. (b) By the Sine Rule, {{sin(angle MAB) / 16 = (sin 120°) / 26 => sin(angle MAB) = (16 * sqrt(3)/2)/26 = (8 sqrt(3))/26 = 0.5329...}}, giving {{angle MAB = 32.2°}}. At {{A}}, the back-bearing of {{M}} is {{042° + 180° = 222°}}, and ray {{AB}} lies anticlockwise of {{AM}} by {{32.2°}}, so bearing of {{B}} from {{A}} is {{222° - 32.2° = 189.8° ≈ 190°}}.",
        markScheme: [
          {
            point: "M1: Finds distances MA = 14 km, MB = 16 km and included angle ∠AMB = 162° − 42° = 120°",
            keywords: ["14", "16", "120"],
          },
          {
            point: "A1: Applies Cosine Rule with cos 120° = −0.5 to get AB² = 676 and exact AB = 26 km",
            keywords: ["676", "26"],
          },
          {
            point: "M1: Uses Sine (or Cosine) Rule to find interior angle ∠MAB ≈ 32.2°",
            keywords: ["32.2", "0.532", "0.533"],
          },
          {
            point: "A1: Uses back-bearing 222° at A and subtracts 32.2° to obtain bearing 190° (accept 189.8°)",
            keywords: ["222", "190", "189.8"],
          },
        ],
        commonError:
          "Forgetting to multiply speeds by {{2}} hours, or adding {{32.2°}} onto {{222°}} (giving {{254°}}) instead of checking the sketch to see {{B}} lies just west of due South from {{A}} ({{222° - 32.2° = 189.8°}}, so {{190°}}).",
        difficulty: "core",
        guideRef: "bearings-and-trig-graphs",
        hints: [
          "Compute both legs after {{2}} hours ({{14}} km and {{16}} km) and find {{angle AMB = 162° - 42° = 120°}}.",
          "Sketch a fresh North line at {{A}}: the back-bearing to {{M}} is {{222°}}, and {{B}} sits slightly clockwise of due South ({{180°}}) so subtract {{angle MAB}} from {{222°}}.",
        ],
        strategy: "Draw fresh North arrows at both M and A to check turn direction",
      },
      {
        kind: "written",
        id: "trigonometry-3d-p3-q10",
        question:
          "Solve the equation {{4 cos x + 3 = 0}} for {{0° <= x <= 360°}}, giving both answers correct to 1 decimal place. Explain clearly using the symmetry of the graph {{y = cos x}} how the second solution is obtained from the first.",
        marks: 4,
        modelAnswer:
          "Rearranging gives {{4 cos x = -3}}, so {{cos x = -0.75}}. Taking the inverse cosine gives the principal obtuse solution {{x = cos^(-1)(-0.75) = 138.590...° = 138.6°}} (1 d.p.). Because the curve {{y = cos x}} is symmetric about the vertical line {{x = 180°}} (with {{cos(360° - x) = cos x}}), reflecting the first root across {{x = 180°}} gives the second solution {{x = 360° - 138.590° = 221.409...° = 221.4°}} (1 d.p.).",
        markScheme: [
          {
            point: "M1: Rearranges accurately to cos x = −3/4 (or −0.75)",
            keywords: ["-0.75", "-3/4"],
          },
          {
            point: "A1: Finds principal solution x = 138.6° (1 d.p.)",
            keywords: ["138.6", "138.59"],
          },
          {
            point: "R1: States that y = cos x is symmetric about x = 180° (or uses cos(360° − x) = cos x)",
            keywords: ["x = 180", "360° - x", "360 - x", "symmetric about"],
          },
          {
            point: "A1: Obtains second solution x = 221.4° (1 d.p.)",
            keywords: ["221.4", "221.41"],
          },
        ],
        commonError:
          "Dropping the minus sign to solve {{cos x = +0.75}} (getting {{41.4°}} and {{318.6°}}), or applying the sine symmetry rule {{180° - 138.6° = 41.4°}}.",
        difficulty: "challenge",
        guideRef: "bearings-and-trig-graphs",
        hints: [
          "Isolate {{cos x}} first by subtracting {{3}} and dividing by {{4}}.",
          "Sketch {{y = cos x}} from {{0°}} to {{360°}} and draw the horizontal line {{y = -0.75}} — notice both crossings sit symmetrically around the trough at {{x = 180°}}.",
          "Subtract your principal calculator angle from {{360°}} to find the second root.",
        ],
        strategy: "Sketch the cosine wave and reflect across x = 180°",
      },
    ],
  },
  {
    id: "trigonometry-3d-p4",
    title: "Written Paper 4 — Grade 8–9 Multi-Step Synthesis",
    questions: [
      {
        kind: "written",
        id: "trigonometry-3d-p4-q01",
        question:
          "In a right-angled triangle, {{theta}} is an acute angle such that {{tan theta = sqrt(2)}}. Without using a calculator, (a) find the exact values of {{sin theta}} and {{cos theta}} with rationalised denominators, and (b) verify that {{(sin theta)^2 + (cos theta)^2 = 1}} and evaluate {{3 sin theta cos theta}} in simplest surd form.",
        marks: 4,
        modelAnswer:
          "(a) Set Opposite {{= sqrt(2)}} and Adjacent {{= 1}}; by Pythagoras, Hypotenuse {{= sqrt((sqrt(2))^2 + 1^2) = sqrt(3)}}. Hence {{sin theta = sqrt(2)/sqrt(3) = sqrt(6)/3}} and {{cos theta = 1/sqrt(3) = sqrt(3)/3}}. (b) Squaring and adding gives {{(sqrt(6)/3)^2 + (sqrt(3)/3)^2 = 6/9 + 3/9 = 9/9 = 1}}. Finally, {{3 sin theta cos theta = 3 * (sqrt(6)/3) * (sqrt(3)/3) = sqrt(18)/3 = (3 sqrt(2))/3 = sqrt(2)}}.",
        markScheme: [
          {
            point: "M1: Draws right triangle with O = √2, A = 1 and finds hypotenuse H = √(2 + 1) = √3",
            keywords: ["sqrt(3)", "√3", "hypotenuse"],
          },
          {
            point: "A1: Rationalises both exact ratios: sin θ = √6/3 and cos θ = √3/3",
            keywords: ["sqrt(6)/3", "√6/3", "sqrt(3)/3", "√3/3"],
          },
          {
            point: "A1: Verifies (√6/3)² + (√3/3)² = 6/9 + 3/9 = 1 explicitly (or 2/3 + 1/3 = 1 from √2/√3 and 1/√3)",
            keywords: ["6/9 + 3/9", "9/9"],
          },
          {
            point: "A1: Evaluates 3 sin θ cos θ = √18 / 3 = √2 in simplest surd form",
            keywords: ["sqrt(18)/3", "3 sqrt(2)", "= sqrt(2)", "= √2"],
          },
        ],
        commonError:
          "Leaving denominators unrationalised as {{sqrt(2)/sqrt(3)}} and {{1/sqrt(3)}}, or miscomputing {{(sqrt(2))^2 + 1^2}} as {{5}} instead of {{3}}.",
        difficulty: "core",
        guideRef: "pythagoras-exact-trig",
        hints: [
          "Write {{tan theta = sqrt(2)/1}}, so Opposite {{= sqrt(2)}} and Adjacent {{= 1}}.",
          "Find Hypotenuse {{= sqrt(3)}}, then multiply numerator and denominator of {{sin theta}} and {{cos theta}} by {{sqrt(3)}}.",
        ],
        strategy: "Build a reference right-angled triangle from a surd ratio",
      },
      {
        kind: "written",
        id: "trigonometry-3d-p4-q02",
        question:
          "A vertical communications mast {{RT}} stands directly on the flat roof {{R}} of a vertical {{25}} m high building {{FR}}. From point {{P}} on horizontal ground {{40}} m from the foot {{F}} of the building, the angle of elevation to the top {{T}} of the mast is {{54°}}. Calculate, correct to 1 decimal place: (a) the angle of elevation from {{P}} to the roof {{R}}, (b) the height {{RT}} of the mast, and (c) the straight-line distance {{PT}} from {{P}} to the top of the mast.",
        marks: 4,
        modelAnswer:
          "(a) In right-angled triangle {{PFR}}, {{tan(angle RPF) = 25 / 40 = 0.625}}, so {{angle RPF = 32.005...° = 32.0°}} (1 d.p.). (b) In larger right-angled triangle {{PFT}}, total vertical height {{FT = 40 tan 54° = 55.055...}} m. Subtracting the building height gives mast height {{RT = 55.055 - 25 = 30.055... = 30.1}} m (1 d.p.). (c) Using CAH in triangle {{PFT}}, {{cos 54° = 40 / PT => PT = 40 / (cos 54°) = 68.052... = 68.1}} m (1 d.p.) (equivalently {{sqrt(40^2 + 55.055^2) = 68.1}} m).",
        markScheme: [
          {
            point: "A1: Computes angle of elevation to roof tan⁻¹(25/40) = 32.0° (1 d.p.)",
            keywords: ["0.625", "32.0"],
          },
          {
            point: "M1: Finds total height FT = 40 tan 54° ≈ 55.06 m",
            keywords: ["55.05", "55.06", "55.1"],
          },
          {
            point: "A1: Subtracts building height 25 m to obtain mast height RT = 30.1 m (1 d.p.)",
            keywords: ["30.1", "30.05", "30.06"],
          },
          {
            point: "A1: Finds straight-line distance PT = 40 / cos 54° = 68.1 m (1 d.p.)",
            keywords: ["68.1", "68.05"],
          },
        ],
        commonError:
          "Computing {{40 tan(54° - 32°)}} directly to find {{RT}} (forgetting that {{tan(A - B) != tan A - tan B}}), or multiplying {{40 * cos 54°}} instead of dividing.",
        difficulty: "core",
        guideRef: "pythagoras-exact-trig",
        hints: [
          "Split into two nested right-angled triangles sharing horizontal base {{PF = 40}} m: triangle {{PFR}} and triangle {{PFT}}.",
          "Find the full height {{FT}} first, then subtract {{25}} m to get {{RT}}; use {{cos 54° = 40 / PT}} for the hypotenuse.",
        ],
        strategy: "Work from the full outer right-angled triangle",
      },
      {
        kind: "written",
        id: "trigonometry-3d-p4-q03",
        question:
          "A right-angled triangular prism (wedge) {{ABCDEF}} has horizontal rectangular base {{ABED}} with {{AB = 12}} cm and {{BE = 10}} cm, and vertical rectangular back wall {{BCFE}} of height {{BC = 9}} cm. Point {{M}} is the midpoint of top edge {{CF}}. Showing full working, calculate: (a) the exact length of the horizontal shadow of {{AM}} on base {{ABED}}, (b) the exact length of {{AM}} in simplified surd form, and (c) the angle between {{AM}} and the horizontal base {{ABED}}, correct to 1 decimal place.",
        marks: 4,
        modelAnswer:
          "(a) Drop a vertical perpendicular from {{M}} onto base {{ABED}}: its foot is midpoint {{N}} of edge {{BE}}, so {{BN = 10 / 2 = 5}} cm. In horizontal right-angled triangle {{ABN}}, shadow {{AN = sqrt(12^2 + 5^2) = sqrt(169) = 13}} cm. (b) Vertical rise {{MN = 9}} cm, so in right-angled triangle {{AMN}}, {{AM = sqrt(13^2 + 9^2) = sqrt(169 + 81) = sqrt(250) = 5 sqrt(10)}} cm. (c) Required angle is {{angle MAN}}: {{tan(angle MAN) = 9 / 13}}, giving {{angle MAN = 34.695...° = 34.7°}} (1 d.p.).",
        markScheme: [
          {
            point: "M1: Drops perpendicular from M to midpoint N of BE (BN = 5 cm) and finds shadow AN = √(12² + 5²) = 13 cm",
            keywords: ["bn = 5", "an = sqrt(12^2 + 5^2)", "13"],
          },
          {
            point: "M1: Applies Pythagoras in vertical triangle AMN: AM = √(13² + 9²) = √250",
            keywords: ["sqrt(250)", "√250", "169 + 81"],
          },
          {
            point: "A1: Simplifies exact surd AM = 5√10 cm",
            keywords: ["5 sqrt(10)", "5√10"],
          },
          {
            point: "A1: Evaluates angle between AM and base = tan⁻¹(9/13) = 34.7° (1 d.p.)",
            keywords: ["34.7", "34.70"],
          },
        ],
        commonError:
          "Using the full base diagonal {{AE = sqrt(12^2 + 10^2) = sqrt(244)}} cm instead of half-edge shadow {{AN = 13}} cm, or leaving {{sqrt(250)}} unsimplified.",
        difficulty: "core",
        guideRef: "three-dimensional-trig",
        hints: [
          "Locate the foot {{N}} directly below {{M}} on the horizontal floor — because {{M}} is the midpoint of {{CF}}, {{N}} is the midpoint of {{BE}} ({{BN = 5}} cm).",
          "Use Pythagoras on {{5, 12}} for {{AN}}, then Pythagoras on {{AN, 9}} for {{AM}} and {{tan^(-1)(9 / AN)}} for the angle.",
        ],
        strategy: "Project the top midpoint vertically onto the floor edge",
      },
      {
        kind: "written",
        id: "trigonometry-3d-p4-q04",
        question:
          "A right square-based pyramid {{VABCD}} has horizontal square base {{ABCD}} of side {{10}} cm and sloping edges {{VA = VB = VC = VD = 13}} cm. Show full working to calculate: (a) the exact vertical height {{VO}} above centre {{O}} in surd form, (b) the angle between sloping edge {{VC}} and base {{ABCD}}, to 1 decimal place, and (c) the angle {{angle AVC}} between opposite sloping edges {{VA}} and {{VC}}, to 1 decimal place.",
        marks: 5,
        modelAnswer:
          "(a) Base diagonal {{AC = sqrt(10^2 + 10^2) = 10 sqrt(2)}} cm, so half-diagonal {{OC = 5 sqrt(2)}} cm (with {{OC^2 = 50}}). In right-angled triangle {{VOC}}, {{VO = sqrt(13^2 - 50) = sqrt(169 - 50) = sqrt(119)}} cm. (b) In right-angled triangle {{VOC}}, {{cos(angle VCO) = (5 sqrt(2))/13 = 0.5439...}} (or {{tan(angle VCO) = sqrt(119)/(5 sqrt(2))}}), giving edge-to-base angle {{angle VCO = 57.048...° = 57.0°}} (1 d.p.). (c) In isosceles triangle {{VAC}}, {{angle AVC = 180° - 2(57.048°) = 65.90...° = 65.9°}} (1 d.p.) — verified by Cosine Rule {{cos(angle AVC) = (169 + 169 - 200)/338 = 138/338 = 69/169 => 65.9°}}.",
        markScheme: [
          {
            point: "M1: Finds base diagonal AC = 10√2 cm and half-diagonal OC = 5√2 cm (OC² = 50)",
            keywords: ["5 sqrt(2)", "5√2", "oc^2 = 50", "10 sqrt(2)"],
          },
          {
            point: "A1: Uses Pythagoras to obtain exact vertical height VO = √(169 − 50) = √119 cm",
            keywords: ["sqrt(119)", "√119", "10.91"],
          },
          {
            point: "M1: Sets up trig in △VOC for edge-to-base angle (cos = 5√2/13 or tan = √119/(5√2))",
            keywords: ["0.543", "0.544", "5 sqrt(2))/13", "sqrt(119)/(5 sqrt(2))"],
          },
          {
            point: "A1: Evaluates edge-to-base angle ∠VCO = 57.0° (1 d.p.)",
            keywords: ["57.0", "57.05"],
          },
          {
            point: "A1: Finds opposite-edge angle ∠AVC = 180° − 2(57.05°) = 65.9° (or via Cosine Rule 69/169)",
            keywords: ["65.9", "69/169", "138/338"],
          },
        ],
        commonError:
          "Using {{OC = 5}} cm (half the side instead of half the diagonal {{5 sqrt(2)}} cm), which wrongly yields {{VO = 12}} cm.",
        difficulty: "challenge",
        guideRef: "three-dimensional-trig",
        hints: [
          "Compute full diagonal {{AC = sqrt(10^2 + 10^2) = 10 sqrt(2)}} cm and halve it to get {{OC = 5 sqrt(2)}} cm.",
          "Keep exact {{OC^2 = 50}} when finding {{VO = sqrt(13^2 - 50)}}.",
          "Notice triangle {{VAC}} is isosceles with base angles both equal to {{angle VCO}}, so {{angle AVC = 180° - 2 * angle VCO}}!",
        ],
        strategy: "Extract diagonal slice △VAC and halve into △VOC",
      },
      {
        kind: "written",
        id: "trigonometry-3d-p4-q05",
        question:
          "In triangle {{GHK}}, {{GH = 15}} cm, {{HK = 10}} cm and {{angle HGK = 37°}}. (a) Show why there are **two** possible sizes for {{angle GKH}} and calculate both values to 1 decimal place. (b) Using the **obtuse** value of {{angle GKH}}, calculate the perimeter of triangle {{GHK}} to 1 decimal place.",
        marks: 4,
        modelAnswer:
          "(a) By the Sine Rule, {{sin(angle GKH) / 15 = (sin 37°) / 10 => sin(angle GKH) = (15 sin 37°)/10 = 0.90272... < 1}}. Because {{sin(180° - theta) = sin theta}} and {{HK = 10 < GH = 15}}, both acute {{angle GKH = 64.52° = 64.5°}} and obtuse {{angle GKH = 180° - 64.52° = 115.48° = 115.5°}} give valid triangles (since {{37° + 115.5° = 152.5° < 180°}}). (b) With obtuse {{angle GKH = 115.48°}}, {{angle GHK = 180° - 37° - 115.48° = 27.52°}}. By the Sine Rule, {{GK = (10 sin 27.52°)/(sin 37°) = 7.677...}} cm, so perimeter {{= 15 + 10 + 7.677 = 32.677... = 32.7}} cm (1 d.p.).",
        markScheme: [
          {
            point: "M1: Applies Sine Rule sin(∠GKH) = (15 sin 37°)/10 ≈ 0.9027 < 1 and notes sin(180° − θ) = sin θ gives two valid angles (or shows 15 sin 37° ≈ 9.03 < 10 < 15)",
            keywords: ["0.902", "0.903", "180° - theta", "152.5"],
          },
          {
            point: "A1: Calculates both acute 64.5° and obtuse 115.5° (1 d.p.)",
            keywords: ["64.5", "115.5"],
          },
          {
            point: "M1: Finds third angle ∠GHK = 27.52° and side GK = (10 sin 27.52°)/(sin 37°) ≈ 7.68 cm",
            keywords: ["27.5", "7.68", "7.67"],
          },
          {
            point: "A1: Adds all three sides for perimeter = 32.7 cm (1 d.p.)",
            keywords: ["32.7", "32.68"],
          },
        ],
        commonError:
          "Stopping after finding {{GK = 7.7}} cm without adding {{15 + 10}} cm for the perimeter, or using acute {{64.5°}} in part (b).",
        difficulty: "core",
        guideRef: "sine-rule-ambiguous",
        hints: [
          "Compute {{sin(angle GKH) = (15 sin 37°)/10}} and verify that {{37° + (180° - theta) < 180°}}.",
          "With the obtuse angle, find {{angle GHK}}, use the Sine Rule for {{GK}}, and add all three sides {{15 + 10 + GK}}.",
        ],
        strategy: "Check angle sum feasibility for the obtuse SSA branch",
      },
      {
        kind: "written",
        id: "trigonometry-3d-p4-q06",
        question:
          "A surveyor maps a triangular lake {{PQR}} from shore. She measures {{PQ = 85}} m, {{angle RPQ = 58°}} and {{angle PQR = 74°}}. Showing full working, calculate to 1 decimal place: (a) the lengths of shores {{PR}} and {{QR}} using the Sine Rule, and (b) the shortest straight-line length of a wooden bridge built from vertex {{R}} directly perpendicular to shore {{PQ}}.",
        marks: 5,
        modelAnswer:
          "(a) Third angle {{angle PRQ = 180° - 58° - 74° = 48°}} (opposite {{PQ = 85}} m). By the Sine Rule, {{PR = (85 sin 74°)/(sin 48°) = 109.948... = 109.9}} m (1 d.p.), and {{QR = (85 sin 58°)/(sin 48°) = 96.999... = 97.0}} m (1 d.p.). (b) Drop a perpendicular {{RN}} onto shore {{PQ}}: in right-angled triangle {{PNR}}, bridge length {{RN = PR sin 58° = 109.948 * sin 58° = 93.241... = 93.2}} m (1 d.p.) (verified by {{QR sin 74° = 96.999 * sin 74° = 93.2}} m).",
        markScheme: [
          {
            point: "B1: Uses angle sum of a triangle to find ∠PRQ = 180° − 58° − 74° = 48°",
            keywords: ["48°", "= 48"],
          },
          {
            point: "M1: Applies Sine Rule PR = (85 sin 74°)/(sin 48°) and QR = (85 sin 58°)/(sin 48°)",
            keywords: ["sin 48", "109.95", "96.99"],
          },
          {
            point: "A1: Obtains PR = 109.9 m and QR = 97.0 m (both to 1 d.p.)",
            keywords: ["109.9", "97.0"],
          },
          {
            point: "M1: Uses right triangle altitude RN = PR sin 58° (or QR sin 74°)",
            keywords: ["pr sin 58", "qr sin 74", "93.24"],
          },
          {
            point: "A1: Evaluates shortest bridge length = 93.2 m (1 d.p.)",
            keywords: ["93.2"],
          },
        ],
        commonError:
          "Pairing {{PQ = 85}} m with {{58°}} or {{74°}} instead of finding opposite {{angle PRQ = 48°}} first, or rounding {{PR}} early before part (b).",
        difficulty: "challenge",
        guideRef: "sine-rule-ambiguous",
        hints: [
          "First find {{angle PRQ = 180° - 58° - 74°}} so you have a complete opposite pair with {{PQ = 85}} m.",
          "Apply the Sine Rule twice: {{PR}} is opposite {{74°}} and {{QR}} is opposite {{58°}}.",
          "The shortest distance from {{R}} to {{PQ}} is the perpendicular height {{PR sin 58°}} (check it equals {{QR sin 74°}}!).",
        ],
        strategy: "Find third angle first, then cross-check altitude from both sides",
      },
      {
        kind: "written",
        id: "trigonometry-3d-p4-q07",
        question:
          "In triangle {{ABC}}, {{AB = (x + 3)}} cm, {{AC = (x + 4)}} cm, {{BC = 13}} cm and {{angle BAC = 120°}}. (a) Use the Cosine Rule to form and simplify a quadratic equation in {{x}}, showing every algebraic step. (b) Solve your equation to find the value of {{x}}, and hence state the exact area of triangle {{ABC}} in simplified surd form.",
        marks: 5,
        modelAnswer:
          "(a) By the Cosine Rule, {{13^2 = (x + 3)^2 + (x + 4)^2 - 2(x + 3)(x + 4) cos 120°}}. Since {{cos 120° = -1/2}}, {{-2 cos 120° = +1}}, giving {{169 = (x^2 + 6x + 9) + (x^2 + 8x + 16) + (x^2 + 7x + 12)}}. Collecting like terms gives {{169 = 3x^2 + 21x + 37}}, so {{3x^2 + 21x - 132 = 0}}, which divides by {{3}} to {{x^2 + 7x - 44 = 0}}. (b) Factorising gives {{(x + 11)(x - 4) = 0}}, so {{x = -11}} or {{x = 4}}. Since lengths must be positive, {{x = 4}} (giving {{AB = 7}} cm and {{AC = 8}} cm). Exact area {{= (1/2)(7)(8) sin 120° = 28 * (sqrt(3)/2) = 14 sqrt(3)}} cm².",
        markScheme: [
          {
            point: "M1: Substitutes into Cosine Rule with cos 120° = −½ so −2(x + 3)(x + 4) cos 120° = +(x + 3)(x + 4)",
            keywords: ["-1/2", "+1", "169 ="],
          },
          {
            point: "M1: Expands all three quadratics accurately to reach 3x² + 21x + 37 = 169",
            keywords: ["3x^2 + 21x + 37", "3x^2 + 21x - 132", "x^2 + 7x + 12"],
          },
          {
            point: "A1: Simplifies to x² + 7x − 44 = 0",
            keywords: ["x^2 + 7x - 44 = 0", "x^2 + 7x - 44"],
          },
          {
            point: "A1: Factorises (x + 11)(x − 4) = 0 and rejects negative root to state x = 4",
            keywords: ["(x + 11)(x - 4)", "x = 4"],
          },
          {
            point: "A1: Computes exact area ½ × 7 × 8 × sin 120° = 14√3 cm²",
            keywords: ["14 sqrt(3)", "14√3"],
          },
        ],
        commonError:
          "Writing {{cos 120° = +1/2}} instead of {{-1/2}}, which collapses the coefficient of {{x^2}} to {{1}} and produces the wrong quadratic.",
        difficulty: "challenge",
        guideRef: "cosine-rule-triangle-area",
        hints: [
          "Recall {{cos 120° = -1/2}}, so {{-2(x + 3)(x + 4) cos 120°}} turns into {{+(x + 3)(x + 4)}}!",
          "Expand {{(x + 3)^2}}, {{(x + 4)^2}} and {{(x + 3)(x + 4)}}, collect terms, and divide through by {{3}}.",
          "After finding {{x > 0}}, substitute back to get {{AB}} and {{AC}}, then use {{(1/2)ab sin 120°}} with {{sin 120° = sqrt(3)/2}}.",
        ],
        strategy: "Watch the sign of cos 120° when forming an algebraic Cosine Rule equation",
      },
      {
        kind: "written",
        id: "trigonometry-3d-p4-q08",
        question:
          "Quadrilateral {{PQRS}} has {{PQ = 9}} cm, {{QR = 12}} cm, {{angle PQR = 104°}}, {{RS = 14}} cm and {{PS = 10}} cm. Showing every step clearly, calculate: (a) the length of diagonal {{PR}}, to 2 decimal places, (b) the size of {{angle PSR}}, to 1 decimal place, and (c) the total area of quadrilateral {{PQRS}}, to 1 decimal place.",
        marks: 5,
        modelAnswer:
          "(a) By the Cosine Rule in triangle {{PQR}}, {{PR^2 = 9^2 + 12^2 - 2(9)(12) cos 104° = 225 - 216(-0.2419...) = 225 + 52.255 = 277.255}}, giving {{PR = 16.651... = 16.65}} cm (2 d.p.). (b) By the SSS Cosine Rule in triangle {{PSR}}, {{cos(angle PSR) = (10^2 + 14^2 - 277.255)/(2 * 10 * 14) = 18.745 / 280 = 0.06695...}}, giving {{angle PSR = 86.16...° = 86.2°}} (1 d.p.). (c) Area of triangle {{PQR = (1/2)(9)(12) sin 104° = 52.396}} cm², and area of triangle {{PSR = (1/2)(10)(14) sin 86.16° = 69.843}} cm². Total area {{= 52.396 + 69.843 = 122.239... = 122.2}} cm² (1 d.p.).",
        markScheme: [
          {
            point: "M1: Applies SAS Cosine Rule in △PQR with cos 104° < 0 to get PR² ≈ 277.26",
            keywords: ["277.2", "277.3", "52.25", "52.26"],
          },
          {
            point: "A1: Takes square root to find diagonal PR = 16.65 cm (2 d.p.)",
            keywords: ["16.65"],
          },
          {
            point: "M1: Applies SSS Cosine Rule in △PSR: cos(∠PSR) = (10² + 14² − PR²)/280 ≈ 0.0669",
            keywords: ["0.0669", "0.067", "18.74", "18.75", "280"],
          },
          {
            point: "A1: Obtains ∠PSR = 86.2° (1 d.p.)",
            keywords: ["86.2", "86.16"],
          },
          {
            point: "A1: Computes both triangle areas (52.40 + 69.84) for total area 122.2 cm² (1 d.p.)",
            keywords: ["52.4", "69.8", "122.2"],
          },
        ],
        commonError:
          "Dropping the negative sign on {{cos 104°}} in part (a) (obtaining {{PR = 13.14}} cm), or rounding {{PR}} to {{16.7}} cm before part (b).",
        difficulty: "challenge",
        guideRef: "cosine-rule-triangle-area",
        hints: [
          "Split quadrilateral {{PQRS}} along diagonal {{PR}} into two triangles: SAS triangle {{PQR}} and SSS triangle {{PSR}}.",
          "Keep the exact unrounded {{PR^2 = 277.255...}} in memory to plug straight into {{cos(angle PSR) = (10^2 + 14^2 - PR^2)/(2 * 10 * 14)}}!",
          "Find each triangle's area using {{(1/2)ab sin C}} and add them together.",
        ],
        strategy: "Bridge two joined triangles across their shared diagonal",
      },
      {
        kind: "written",
        id: "trigonometry-3d-p4-q09",
        question:
          "Three villages {{A}}, {{B}} and {{C}} are connected by straight roads of lengths {{AB = 14}} km, {{BC = 18}} km and {{AC = 12}} km. Village {{B}} lies on a bearing of {{064°}} from village {{A}}, and village {{C}} lies further South than road {{AB}} so that turning clockwise from {{AB}} to {{AC}} sweeps interior {{angle BAC}}. Showing full working, calculate: (a) interior {{angle BAC}} to 1 decimal place, (b) the three-figure bearing of {{C}} **from** {{A}} to the nearest degree, and (c) the three-figure bearing of {{A}} **from** {{C}} to the nearest degree.",
        marks: 5,
        modelAnswer:
          "(a) Opposite {{angle BAC}} is {{BC = 18}} km. By the SSS Cosine Rule, {{cos(angle BAC) = (14^2 + 12^2 - 18^2)/(2 * 14 * 12) = (196 + 144 - 324)/336 = 16/336 = 1/21 = 0.04762...}}. Thus {{angle BAC = cos^(-1)(1/21) = 87.27...° = 87.3°}} (1 d.p.). (b) Turning clockwise from North at {{A}} to {{AB}} ({{064°}}) and then clockwise through {{angle BAC}} gives bearing of {{C}} from {{A}} {{= 064° + 87.27° = 151.27° ≈ 151°}}. (c) Since {{151° < 180°}}, add {{180°}} for the back-bearing of {{A}} from {{C}}: {{151° + 180° = 331°}}.",
        markScheme: [
          {
            point: "M1: Applies SSS Cosine Rule with −18² in numerator: cos(∠BAC) = (14² + 12² − 18²)/(2 × 14 × 12)",
            keywords: ["16/336", "1/21", "0.0476", "336"],
          },
          {
            point: "A1: Evaluates interior angle ∠BAC = 87.3° (1 d.p.)",
            keywords: ["87.3", "87.27"],
          },
          {
            point: "M1: Adds clockwise to bearing 064° at A: 064° + 87.27°",
            keywords: ["151.27", "151.3", "64 + 87"],
          },
          {
            point: "A1: States bearing of C from A = 151° (nearest degree)",
            keywords: ["151"],
          },
          {
            point: "A1: Adds 180° to obtain back-bearing of A from C = 331°",
            keywords: ["331"],
          },
        ],
        commonError:
          "Subtracting {{14^2}} or {{12^2}} instead of {{18^2}} in the Cosine Rule, or subtracting {{151°}} from {{360°}} instead of adding {{180°}} for the back-bearing.",
        difficulty: "challenge",
        guideRef: "bearings-and-trig-graphs",
        hints: [
          "Identify the side opposite {{angle BAC}} — it is {{BC = 18}} km, so subtract {{18^2}} in the SSS Cosine Rule.",
          "Draw a North arrow at {{A}} showing ray {{AB}} at {{064°}} and ray {{AC}} rotated clockwise by {{angle BAC}}.",
          "Add {{180°}} to your bearing of {{C}} from {{A}} to reverse direction for {{A}} from {{C}}.",
        ],
        strategy: "Combine SSS Cosine Rule with clockwise North-line rotations",
      },
      {
        kind: "written",
        id: "trigonometry-3d-p4-q10",
        question:
          "Consider the transformed trigonometric curve {{y = 1 + 4 sin(2x)}} for {{0° <= x <= 360°}}. (a) State its period, maximum value, and minimum value. (b) Solve the equation {{1 + 4 sin(2x) = 3}} for {{0° <= x <= 360°}}, showing clearly how you obtain **all four** solutions in degrees.",
        marks: 5,
        modelAnswer:
          "(a) Horizontal stretch by scale factor {{1/2}} halves the period from {{360°}} to {{180°}}. Since {{-1 <= sin(2x) <= 1}}, maximum value is {{1 + 4(1) = 5}} and minimum value is {{1 + 4(-1) = -3}}. (b) Rearranging gives {{4 sin(2x) = 2 => sin(2x) = 0.5}}. Let {{u = 2x}}; across {{0° <= x <= 360°}}, the transformed range is {{0° <= u <= 720°}}. Solving {{sin u = 0.5}} in the first cycle gives {{u = 30°}} and {{180° - 30° = 150°}}; adding {{360°}} for the second cycle gives {{u = 390°}} and {{510°}}. Dividing all four roots by {{2}} yields {{x = 15°, 75°, 195°, 255°}}.",
        markScheme: [
          {
            point: "B1: States period = 180°, maximum value = 5 and minimum value = −3",
            keywords: ["180°", "maximum value is 5", "= 5", "-3"],
          },
          {
            point: "M1: Rearranges equation cleanly to sin(2x) = 0.5 (or 1/2)",
            keywords: ["0.5", "1/2", "4 sin(2x) = 2"],
          },
          {
            point: "M1: Finds the first-cycle roots 2x = 30° and 150° (searching 0° ≤ 2x ≤ 720°, or adding the 180° period afterwards)",
            keywords: ["720", "150"],
          },
          {
            point: "M1: Adds 360° to find second-cycle values 2x = 390° and 510° (or adds period 180° to 15° and 75°)",
            keywords: ["390", "510"],
          },
          {
            point: "A1: Divides by 2 to state all four exact solutions x = 15°, 75°, 195°, 255°",
            keywords: ["15°", "75°", "195°", "255°"],
          },
        ],
        commonError:
          "Stopping after finding {{x = 15°}} and {{x = 75°}} (forgetting to expand the range to {{720°}} before dividing by {{2}}), or quoting period {{720°}} instead of {{180°}}.",
        difficulty: "challenge",
        guideRef: "bearings-and-trig-graphs",
        hints: [
          "For (a), replace {{sin(2x)}} with {{+1}} and {{-1}} for the max and min; remember {{2x}} completes two waves in {{360°}}.",
          "For (b), isolate {{sin(2x) = 0.5}} and double the angle range to {{0° <= 2x <= 720°}} BEFORE taking {{sin^(-1)}}.",
          "Find all four angles for {{2x}} across two full {{360°}} cycles, then divide every single one by {{2}}.",
        ],
        strategy: "Adjust the domain to 0° ≤ 2x ≤ 720° before dividing by 2",
      },
    ],
  },
];
