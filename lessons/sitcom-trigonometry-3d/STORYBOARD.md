# Storyboard — Q.E.D. Panic, Ep 7: The Obtuse 55.5° Incident
**Topic:** `trigonometry-3d` (*Sine & Cosine Rules, 3D Trig & Trig Graphs*)  
**Source of truth:** `lib/topics/trigonometry-3d/guide.ts`  
**Cast:** Ananya (`ananya`), Dr Tan (`dr_tan`), Surd (`surd`), Gradient (`grad`), Bound (`bound`), Narrator (`narr`)  
**Sets:** Room M9 (`ym11Room`), Spotlight Stage (`ym11StageBg`), Character Confessionals (`ym11Conf`), Title Card (`ym11Title`)  
**Topic helpers (`lessons/sitcom-trigonometry-3d/lib.js`):** `ep7Pill`, `ep7Eq`, `ep7Frac`, `ep7RightMark`

---

## 0. `cold`: The Obtuse 55.5° Incident (`card: False`)
Layout: Room M9 cold-open crisis → rapid character confessionals → Room M9 roadmap → full 5-cast title card (`Q.E.D. PANIC · Episode 7`).
- `open`: Room M9 establishing slow zoom; pill `Room M9 · Edexcel 4MA1 Higher · Singapore`.
- `ananya1`: Ananya shocked beside crime-scene equation box `sin⁻¹(0.8243…) = 55.5°` with red tab `OBTUSE ANGLE?!`.
- `bound1`: Bound confessional with alert card comparing acute `55.5°` vs obtuse `180° − 55.5° = 124.5°` and stamp `ACUTE TRAP!`.
- `surd1`: Surd confessional protesting `sin 60° ≈ 0.87` vs exact `√3 / 2`; camera shake.
- `grad1`: Gradient confessional displaying a mini preview sine wave showing two dots at the same height on `0° ≤ x ≤ 360°`.
- `tan1`: Dr Tan in Room M9 with two-habit roadmap card: **1. Extract clean 2D triangles · 2. Check symmetry for hidden angles**.
- `title`: Full `Q.E.D. PANIC — Episode 7: The Obtuse 55.5° Incident` title card with 5-cast lineup along the base.

---

## 1. `exact`: Exact trig surds & elevation
Layout: Room M9 for SOHCAHTOA & worked examples; Spotlight Stage for animated reference triangles & cliff diagram.  
**Showpiece:** Animated equilateral triangle of side `2` slicing down its altitude into the `1–√3–2` right triangle beside the `1–1–√2` isosceles triangle, feeding the Root Ladder (`√0/2` to `√4/2`).
- `soh`: Annotated right triangle showing `H`, `O`, `A` relative to `θ` with SOHCAHTOA formula bar.
- `tri1`: **Showpiece part 1** — equilateral triangle (side `2`) animates a vertical dashed slice down the centre, splitting base into `1 + 1` and revealing height `√(2² − 1²) = √3` with `30°` and `60°`.
- `tri2`: **Showpiece part 2** — `1–1–√2` (`45°`) triangle slides in alongside `1–√3–2`, lighting up `sin 60° = √3/2`, `cos 60° = ½`, `sin 45° = √2/2`, `tan 30° = √3/3`.
- `ladder`: Animated 5-column exact values table (`0°, 30°, 45°, 60°, 90°`) with Root Ladder header `√0/2, √1/2, √2/2, √3/2, √4/2`, cosine reversing, and `tan 90° = undefined` highlighted.
- `work1`: `ym11Steps` panel for `sin 60° × cos 30° + tan 45°` revealing substitution step 1.
- `work2`: Steps 2 & 3 reveal `(√3/2)(√3/2) = 3/4` and `3/4 + 4/4 = 7/4`, capped with green stamp `7/4 EXACT`.
- `elev`: Bespoke horizontal cliff-and-buoy diagram with parallel dashed horizontal sightlines and flashing alternate-angle arcs (depression = elevation), striking out the vertical-wall misconception.
- `cliff`: Cliff diagram fills in `42 m`, `28°`, and step card `tan 28° = 42/d → d = 42 ÷ tan 28° = 78.990… = 79.0 m`.

---

## 2. `threed`: 3D Pythagoras & shadow angles
Layout: Spotlight Stage for 3D cuboid & pyramid wireframes; Room M9 / Bound confessional for calculator memory warning.  
**Showpiece:** Animated 3D wireframe cuboid `ABCDEFGH` (`12 × 9 × 8 cm`) with overhead torch illuminating floor shadow `AC = 15 cm`, glowing space diagonal `AG = 17 cm`, and the flat 2D triangle `ACG` physically sliding out to the right!
- `pencil`: 3D wireframe cuboid `ABCDEFGH` (`12 cm`, `9 cm`, `8 cm`) with glowing `16.5 cm` pencil testing corner-to-corner fit.
- `diag`: Floor diagonal `AC = √(12² + 9²) = 15 cm` illuminates first, then vertical edge `CG = 8 cm` and space diagonal `AG = √(15² + 8²) = 17 cm` (`0.5 cm` to spare!) + `d = √(l² + w² + h²)`.
- `proj`: Overhead torch beam drops perpendicular `GC` to foot `C`, highlighting orthogonal projection shadow `AC` on plane `ABCD`.
- `angle1`: **Showpiece** — shaded internal triangle `ACG` slides out horizontally into a flat 2D right-angled triangle (`AC = 15`, `CG = 8`, right angle at `C`), solving `tan(∠GAC) = 8/15 → 28.1°`.
- `mem`: Bound confessional with warning card: keep unrounded surds (`√85`) in calculator memory until the final step.
- `pyr1`: Bespoke 3D square pyramid `VABCD` highlighting sloping **EDGE** `VC` and corner half-diagonal `OC` (triangle `VOC` in sky blue).
- `pyr2`: Same pyramid switches highlight to sloping **FACE** `VBC`, dropping to edge midpoint `M` of `BC` and showing `OM` in amber (triangle `VOM`) with side-by-side label `EDGE → C (OC) vs FACE → M (OM)`.
- `pyrwork`: Pyramid face worked example (`10 cm` square base, `VO = 12 cm`, `OM = 5 cm`) solving `tan(∠VMO) = 12/5 = 2.4 → 67.4°`, tagged with roof-pitch & crane note.

---

## 3. `sinerule`: Sine Rule & the obtuse trap
Layout: Spotlight Stage for Rule Selector & swinging SSA triangle; Room M9 for worked examples.  
**Showpiece:** Sine vs Cosine Rule Decision Selector + animated SSA compass-arc triangle where side `QR = 9 cm` literally swings along an arc between acute `R₂ (55.5°)` and obtuse `R₁ (124.5°)`.
- `choose`: Bespoke **Rule Selector Panel** showing triangle with glowing opposite-pair arrow (`angle ↔ opposite side`) locking onto `SINE RULE` (vs no opposite pair → `COSINE RULE`).
- `form`: Twin formula cards (`a / sin A = b / sin B` for sides; `sin A / a = sin B / b` for angles — unknown on top!) plus mini height proof `h = b sin A = a sin B`.
- `side1`: Worked example triangle `ABC` (`∠A = 42°`, `∠B = 73°`, `BC = 11 cm`) with opposite arrows and `b / sin 73° = 11 / sin 42°`.
- `side2`: Calculation completes `b = (11 sin 73°) / sin 42° = 15.7209… = 15.7 cm` (1 d.p.).
- `ambig1`: Confessional alert comparing `sin 50° = 0.7660…` and `sin 130° = 0.7660…` (`sin(180° − θ) = sin θ`), stamping `sin⁻¹ ONLY SHOWS ACUTE!`.
- `ambig2`: **Showpiece** — animated SSA triangle `PQR` (`∠P = 32°`, `PQ = 14 cm`) with dashed compass arc; `9 cm` arm swings smoothly between blue `R₂` (acute) and red `R₁` (obtuse).
- `obt1`: Worked example steps card (`sin R / 14 = sin 32° / 9`) beside the glowing obtuse `R₁` triangle.
- `obt2`: Calculation shows `sin R = 0.8243… → acute 55.519…° → obtuse 180° − 55.519…° = 124.5°`, stamped `124.5° OBTUSE`.

---

## 4. `cosarea`: Cosine Rule & area ½ab sin C
Layout: Spotlight Stage for Rule Selector & opening compass triangle; Room M9 / confessionals for BIDMAS trap & SSS + Area.  
**Showpiece:** Animated compass-arm triangle (`b = 7 cm`, `c = 8 cm`) opening smoothly from `90°` (`a = √113`) out to `120°` (`a = 13 cm`), flipping `−2bc cos A` from `0` to `+56`!
- `choose`: Rule Selector Panel locks onto `COSINE RULE` with glowing `SAS` (two sides + included angle) and `SSS` (three sides) badges.
- `sas`: Formula panel `a² = b² + c² − 2bc cos A`, animating `A = 90° → cos 90° = 0` fading out `−2bc cos A` to reveal Pythagoras `a² = b² + c²`.
- `obt1`: **Showpiece** — compass triangle with `7 cm` and `8 cm` arms opens from `90°` to `120°`, stretching `BC` longer as equation `BC² = 7² + 8² − 2(7)(8) cos 120°` appears.
- `obt2`: Bound confessional `ym11Compare` contrasting WRONG (`49 + 64 − 112 = 1` / forgetting `√169`) vs RIGHT (`113 − (−56) = 169 → BC = √169 = 13 cm`).
- `sss1`: SSS formula panel `cos A = (b² + c² − a²) / (2bc)` with colour-coded match between angle `A` and subtracted `−a²` (largest angle ↔ longest side).
- `sss2`: `ym11Steps` panel for `8 m, 11 m, 15 m` plot: `cos C = (64 + 121 − 225) / 176 = −40/176 = −5/22 → C = 103.1366…° = 103.1°`.
- `area1`: Glowing SAS V-sandwich diagram highlighting `a`, `b`, and included angle `C` with formula `Area = ½ab sin C`.
- `area2`: Step panel computes `Area = ½ × 8 × 11 × sin(103.1366…°) = 42.848… = 42.8 m²` (unrounded angle badge!).

---

## 5. `beargraphs`: Bearings & trig graphs (0°–360°)
Layout: Spotlight Stage for bearing map & animated 0°–360° trig waves.  
**Showpiece:** Parallel North-arrow ferry journey (`050°`, `230°`, `170°` → `60°` → `14 km`) followed by an animated `0°–360°` `sin x`, `cos x`, `tan x` wave canvas with sweeping horizontal solution line `y = k` illuminating paired roots and dashed `tan` asymptotes!
- `nc3`: Compass rose & `N-C-3` checklist card (North · Clockwise · 3 Digits: `050°`, `065°`, never `65°`; needle on **FROM**).
- `back`: Parallel North arrows at `A` and `B` highlighting co-interior `180°` and back-bearing `050° + 180° = 230°`.
- `ferry`: Full ferry triangle `ABC` (`10 km`, `16 km`, `230° − 170° = 60°`) + Cosine Rule steps `AC² = 100 + 256 − 160 = 196 → AC = 14 km`.
- `waves`: **Showpiece** — `0°–360°` coordinate grid boots up, tracing `y = sin x` (sky) and `y = cos x` (coral) with period `360°` and range `−1 ≤ y ≤ 1`.
- `sinw`: `y = sin x` highlighted with peak `(90°, 1)`, trough `(270°, −1)`, horizontal line `y = 0.5` lighting up dots at `30°` and `180° − 30° = 150°`.
- `cosw`: `y = cos x` highlighted with mirror axis `x = 180°`, trough `(180°, −1)`, horizontal line `y = −0.5` lighting up dots at `120°` and `360° − 120° = 240°`.
- `tanw`: `y = tan x` branches draw across `0°–360°` with pulsing dashed vertical asymptotes at `90°` and `270°`, period `180°` bracket, and paired dots `x` and `x + 180°`.
- `cast`: Four-quadrant **CAST** wheel (`All`, `Sine 180°−θ`, `Tan 180°+θ`, `Cos 360°−θ`) spinning into focus.

---

## 6. `recap`: Save yourself some marks (`short: "★"`)
Layout: Room M9 intro + 3 memory hooks stacked cleanly, then 6 rapid confessional exam traps (`t1`..`t6`) using `ym11Card` with `TRAP N` badges.
- `intro`: Banner `SAVE YOURSELF SOME MARKS — 3 memory hooks + 6 Edexcel 4MA1 traps`.
- `hooks`: Three concise tick cards popping sequentially: Root Ladder (`√0/2..√4/2`), `N-C-3`, and `CAST`.
- `t1`–`t6`: Rapid confessional trap cards (`RAD/DEG & premature rounding`, `Vertical depression & pyramid OC vs OM`, `Acute 55.5° instead of obtuse 124.5°`, `Cosine BIDMAS / −cos / √169`, `Non-included ½ab sin C & 2-digit bearings`, `Missing second root & tan 180° − x`).

---

## 7. `quiz`: Quick-fire quiz (`short: "?"`)
Layout: `ym11QuizScene` with 5 rapid-fire IGCSE Higher questions (`pause: 4.0` countdown ring) → Practise outro card (hidden before `sting1`) → callback stinger panel (`DEG: sin 30° = 0.5`, `∠PRQ = 124.5°`, `√3/2 EXACT`) stamped `Q.E.D. — 90° ELEVATION!`.
- `intro`: Title & instructions.
- `q1`/`a1`: Exact value `2 cos 60° + (sin 45°)²` → `3/2`.
- `q2`/`a2`: Cuboid `8 × 6 × 24 cm` space diagonal → `26 cm`.
- `q3`/`a3`: Obtuse `θ` with `sin θ = 0.5` → `150°`.
- `q4`/`a4`: Cosine Rule `PQ = 3`, `PR = 5`, `∠QPR = 120°` → `QR = 7 cm`.
- `q5`/`a5`: `cos x = −0.5` on `0° ≤ x ≤ 360°` and period of `tan x` → `120°, 240°` and `180°`.
- `outro`: Practise call-to-action (hides before `sting1`).
- `sting1`/`sting2`: Ananya's corrected mock check-off card + Surd's 90° elevation punchline + `Q.E.D.!` stamp.
