# Storyboard — Q.E.D. Panic, Episode 4: The Wrong-Way Shift
Topic: `sequences-functions-graphs` (*Arithmetic Series, Functions & Curve Transformations*)
Guide source: `lib/topics/sequences-functions-graphs/guide.ts`
Kit: `["sitcom", "ym11"]` + episode helpers `lessons/sitcom-sequences-functions-graphs/lib.js` (`ep4*`)

## 00_cold (`cold`): The Wrong-Way Shift
No chapter card. Room M9 mockumentary cold open -> confessional reactions -> full 5-cast title card (`Q.E.D. PANIC · Episode 4: The Wrong-Way Shift`).
- `open`: Room M9 establishing shot with pill `Room M9 · Edexcel 4MA1 Higher · Singapore`.
- `ananya1`: Ananya shocked beside crime-scene card: `y = f(x + 3)` moving `(2, 5) → (5, 5)` AND `f⁻¹(x) = 1 / f(x)` with red `ILLEGAL!` stamp.
- `grad1`: Gradient confessional; shows `f(x + 3)` must move **left** to `(−1, 5)` and `f⁻¹(x)` is an inverse mirror, never `1/f(x)`.
- `surd1`: Surd confessional; Gauss `1 + 2 + … + 100 = 5,050` card + warning not to drop the `2` in `2a`.
- `bound1`: Bound in Room M9; domain exclusion shield (`x ≠ 4`, `x ≥ 4`) and rejecting `n = −12.5`.
- `tan1`: Dr Tan in Room M9 with 5-part roadmap card (Series · Functions · Quadratics & Normals · Curve Families · Transformations).
- `title`: `ym11Title` card (`Episode 4: The Wrong-Way Shift`) with all five cast members lined up along the bottom.

## 01_series (`series`): Arithmetic series & quadratic sequences
Room M9 + Spotlight Stage. **Showpiece 1:** Animated Gauss pairing staircase snapping into an `n × (a + l)` rectangle. **Showpiece 2:** Animated quadratic second-difference arches (`2a = 4 → a = 2`).
- `gauss`: Discovery card showing `1 + 2 + … + 100` stacked over `100 + 99 + … + 1` → 100 pairs of `101` → half of `10,100` = `5,050`.
- `stair`: **SHOWPIECE 1** — Indigo staircase bars (`a, a+d, a+2d, l`) rise; reversed amber bars drop and interlock into height `a + l = 2a + (n − 1)d`, revealing `S_n = (n/2)(a + l) = (n/2)(2a + (n − 1)d)`.
- `defs`: Arithmetic sequence/series definitions, `u_n = a + (n − 1)d` (`n − 1` jumps, never `nd`), negative `d` in brackets, and warning never to drop `2` in `2a`.
- `auditorium`: Real-world stadium/concert hall seating tiers card using `S_n` for total capacity.
- `sim1`: Worked example steps card (rows 1–2): `u₅ = 23 → a + 4d = 23` and `S₁₀ = 240 → 5(2a + 9d) = 240 → 2a + 9d = 48`.
- `sim2`: Worked example steps card (rows 3–4): double eq (1) to `2a + 8d = 46`, subtract for `d = 2`, back-sub for `a = 15`.
- `quadn`: Bound confessional solving `S_n = K`: `(n − 12)(2n + 25) = 0` → `n = 12` tick, `n = −12.5` crossed out with stamp `n ∈ ℤ⁺`.
- `qseq1`: **SHOWPIECE 2** — Animated difference cascade for `5, 12, 23, 38, 57`: first diffs `7, 11, 15, 19`, second diffs `4, 4, 4`, badge `2a = 4 → a = 2`.
- `qseq2`: Remainder table subtracting `2n²` (`2, 8, 18, 32, 50`) leaving `3, 4, 5, 6, 7 = n + 2` → final `u_n = 2n² + n + 2`.

## 02_functions (`functions`): Domain, composite & inverse functions
Room M9 + Spotlight Stage. **Showpiece 1:** Animated two-stage function pipeline (`x = 2 → g → 5 → f → 25` vs `gf(2) = 7`). **Showpiece 2:** Animated `y = x` diagonal mirror reflection for `f⁻¹(x)`.
- `domdef`: Function, domain (inputs), and range (outputs) card + two exclusion traps (`5/(2x − 7)` excludes `x = 3.5`; `√(x − 4)` excludes `x < 4`).
- `qrange`: Range of quadratic `f(x) = (x − 3)² + 5` → `f(x) ≥ 5` (red cross on `x ≥ 5`, green tick on `f(x) ≥ 5`).
- `compdisc`: **SHOWPIECE 1** — Animated pipeline! Glowing orb `2` flows top track `g(x)=x+3 → 5 → f(x)=x² → 25` (`fg(2) = 25`), vs lower track `f → 4 → g → 7` (`gf(2) = 7`), with `"Hug x First!"` pill.
- `compwarn`: Misconception compare card (`f(x) = 2x, g(x) = x + 5`): wrong `2x + 5` vs right `2(x + 5) = 2x + 10`, plus SGD→GBP + £3 wire-fee real-world badge.
- `compwork`: 4-step worked card for `f(x) = x² − 4`, `g(x) = 2x + 1`: `fg(x) = (2x + 1)² − 4 = 4x² + 4x − 3`, solve `= 21` → `(2x + 1)² = 25` → `x = 2` or `x = −3`.
- `invmirror`: **SHOWPIECE 2** — Animated axes with dashed `y = x` mirror line, blue curve `y = f(x)`, point `(a, b)` reflecting to `(b, a)`, rose curve `y = f⁻¹(x)`, domain/range swap note, and stamp `NOT 1/f(x)`.
- `invshort`: Shortcut card for `f⁻¹(x) = k` → apply `f` to get `x = f(k)` with zero algebra.
- `invwork1`: Rational inverse 4-step card (steps 1–2) for `f(x) = (2x + 3)/(x − 4)`: swap `x = (2y + 3)/(y − 4)`, expand `xy − 4x = 2y + 3`.
- `invwork2`: Rational inverse 4-step card (steps 3–4): collect `xy − 2y = 4x + 3`, factorise `y(x − 2) = 4x + 3` → `f⁻¹(x) = (4x + 3)/(x − 2)`, exclude `x = 2`.

## 03_quadratics (`quadratics`): Quadratics, turning points & normals
Room M9 + Spotlight Stage. **Showpiece 1:** Four-landmark animated parabola `y = x² − 4x − 5`. **Showpiece 2:** Animated 90° anticlockwise segment rotation proving `m₁ m₂ = −1`.
- `landmarks`: **SHOWPIECE 1** — Axes drawing parabola `y = x² − 4x − 5 = (x − 2)² − 9`; landmarks pop sequentially: U-shape (`a > 0`), `(0, −5)`, roots `(−1, 0)` & `(5, 0)`, dashed `x = 2`, vertex `(2, −9)`.
- `ctsa1`: Completing the square (`a ≠ 1`) steps card (rows 1–2) for `y = 2x² − 12x + 11`: factor `2(x² − 6x) + 11`, complete inside `2[(x − 3)² − 9] + 11`.
- `ctsa2`: Steps card (rows 3–4): distribute `2 × (−9) = −18` → `2(x − 3)² − 7`, minimum vertex `(3, −7)` (flip inside, keep outside!).
- `perprot`: **SHOWPIECE 2** — Animated coordinate grid: segment `(0, 0) → (3, 1)` (`m₁ = 1/3`) rotates 90° anticlockwise to `(−1, 3)` (`m₂ = −3`), right-angle box lights up, `m₁ m₂ = −1`.
- `perprule`: "Flip It & Switch It" compare card (`2/5 → −5/2`, NOT `−2/5` or `+5/2`) + normal & point-slope `y − y₁ = m(x − x₁)` card.
- `bisect1`: Worked perpendicular bisector card (rows 1–2) for `A(−2, 7)` & `B(4, 3)`: midpoint `M = (1, 5)`, gradient `m_AB = −4/6 = −2/3`.
- `bisect2`: Worked card (rows 3–4): `m_⊥ = +3/2`, `y − 5 = (3/2)(x − 1)` → `2y − 10 = 3x − 3` → integer form `3x − 2y + 7 = 0`.

## 04_curves (`curves`): Cubic, reciprocal & exponential graphs
Room M9 + Spotlight Stage. **Showpiece 1:** 2×2 animated curve-family gallery with red dashed asymptotes. **Showpiece 2:** Animated graphical equation solve overlaying straight line `y = 2x + 3` onto cubic `y = x³ − 4x + 1`.
- `asymp`: Asymptote definition + **SHOWPIECE 1** 2×2 animated gallery panel showing cubic S-wave, reciprocal `k/x`, squared reciprocal `k/x²`, and exponential `a·bˣ`.
- `cubicnote`: Zoomed cubic rules card: smooth curve (never ruler lines!), up to 3 roots & 2 turning points, repeated bracket `(x + 2)(x − 1)²` touches/bounces at `x = 1`.
- `recipshift`: Shifted reciprocal card `y = k/(x − p) + q`: vertical asymptote `x = p`, horizontal asymptote `y = q`, never bridge branches across `x = p`.
- `expwork`: Exponential `y = a·bˣ` card: `(0, a)` y-intercept, `y = 0` asymptote, worked example through `(0, 6)` & `(3, 48)` → `a = 6`, `b³ = 8 → b = 2`, plus Carbon-14 decay note.
- `graphdisc`: **SHOWPIECE 2** — Plotted cubic `y = x³ − 4x + 1` on axes; rearrangement banner turns `x³ − 6x − 2 = 0` into `x³ − 4x + 1 = 2x + 3`; straight line `y = 2x + 3` draws across; intersection dots drop vertical dashed guides to x-axis!
- `graphwork`: Worked example steps card: plotted `y = x³ − 3x² + 2`, target `x³ − 3x² − 2x + 5 = 0` → add `2x − 3` → draw `y = 2x − 3`, read **x-coordinates only**!

## 05_transforms (`transforms`): Transformations of graphs y = f(x)
Room M9 + Spotlight Stage. **Showpiece 1:** Animated parabola shifting left under `f(x + 4)` and flipping across the x-axis under `−f(x)`. **Showpiece 2:** Animated stretch comparison `k f(x)` vs `f(kx)`.
- `discshift`: Discovery card `y = x²` vs `y = (x + 3)²` (`x + 3 = 0 → x = −3`, 3 left) + golden mnemonic pill **IHO & OVO**.
- `shiftanim`: **SHOWPIECE 1** — Coordinate axes with blue `f(x)` vertex `(2, −2)`; green arrow slides curve left 4 to `f(x + 4)` vertex `(−2, −2)`; rose reflection flips `f(x)` across x-axis to `−f(x)` vertex `(2, 2)`.
- `refstr`: **SHOWPIECE 2** — Animated stretch & reflection panel comparing `−f(x)` (x-axis) vs `f(−x)` (y-axis), and `k f(x)` (vertical ×k) vs `f(kx)` (horizontal ÷k, scale factor `1/k`).
- `tmatrix`: All 6 transformations summary matrix card (`(x, y)` coordinate rules).
- `tpwork`: Worked example card for `A(6, −4)`: (a) `f(x + 2) − 5 → (4, −9)`, (b) `f(3x) → (2, −4)`, (c) `−f(−x) → (−6, 4)`.
- `multistep`: Multi-step flip card: minimum `P(4, −6)` on `y = −2f(x − 1) + 5` → `x = 5`, `y = −2(−6) + 5 = 17` → **maximum `(5, 17)`**!
- `trigword`: Trig & Edexcel wording card: `y = cos(x − 60°)` = **translation by column vector `(60, 0)`**, max `(60°, 1)` + audio equaliser (`k f(t)`, `f(2t)`, `f(t − d)`).

## 06_recap (`recap`): Save yourself some marks
Room M9 + Confessional rapid-fire.
- `intro`: Banner card `SAVE YOURSELF SOME MARKS — 3 hooks + 6 Edexcel traps`.
- `hooks`: 3 stacked green/gold tick cards: **IHO & OVO**, **Hug x First!**, **Flip It & Switch It**.
- `t1`–`t6`: 6 confessional trap cards (`TRAP 1`..`TRAP 6`) covering series `2a` & rejecting `n = −12.5`, `fg(x)` order / `f⁻¹(x) ≠ 1/f(x)` / range `f(x)`, completing square `a` distribution & perp gradient, smooth curves / x-only graphical solutions, `f(x+3)` & `f(2x)` opposite horizontal action, and `−f(x)` x-axis reflection + column-vector wording.

## 07_quiz (`quiz`): Quick-fire quiz
Uses `ym11QuizScene` (5 questions `q1..q5` with `pause: 4.0`, `a1..a5`, `outro` hidden before `sting1`), plus bespoke callback stinger panel (`sting1`, `sting2`) showing Ananya's peace offering (clean vector `(−3, 0)` shift to `(−1, 5)`, `y = x` mirror chart, and Bound's `Q.E.D. — EXACT!` stamp).
