# Storyboard — Episode 5: The Zero-Gradient Crisis (`sitcom-calculus-kinematics`)

Show: **Q.E.D. Panic** · Year 11 IGCSE Maths (Edexcel 4MA1 Higher, Room M9, Singapore)
Kit: `["sitcom", "ym11"]` + local `lessons/sitcom-calculus-kinematics/lib.js` (`ep5` helpers)
Shining star: **Gradient (`grad`)**

---

## 00 `cold`: The Zero-Gradient Crisis (`card: False`)
Layout: Room M9 wide → Ananya's mock-paper crime scene → Gradient confessional meltdown (`dy/dx = 0` flatline) → Surd confessional → Bound perimeter lock → Dr Tan roadmap → **Q.E.D. PANIC** title card with full 5-cast lineup.
- `open`: Room M9 opening pan with location pill `Room M9 · Edexcel 4MA1 Higher · Singapore`.
- `ananya1`: Two red-framed "CRIME SCENE" equations: `(x³ − 4)/x² → 3x²/2x ❌` and `s = t³ − 6t² + 9t → v = u + at ❌`.
- `grad1`: Gradient confessional with animated EKG slope pulse flattening to a horizontal line (`dy/dx = 0`) + red stamp `INSTANTANEOUS REST!`.
- `surd1`: Surd confessional card contrasting straight line (fixed gradient) vs bending curve (gradient changes everywhere).
- `bound1`: Bound in Room M9 with amber perimeter card warning we must differentiate `s(t)` before judging reversals.
- `tan1`: Dr Tan in Room M9 with emerald roadmap card (`dy/dx · Tangents & Normals · Turning Points · Optimisation · s → v → a`).
- `title`: `ym11Title` for **Episode 5: The Zero-Gradient Crisis** with all 5 cast members across the bottom.

## 01 `powerrule`: Differentiating powers of x (`dy/dx`)
Layout: **Showpiece** animated secant-to-tangent rotation on `y = x²` (`x = 3` to `3 + h`), power rule showcase, E–S–I rewrite table, negative-index trap comparison, and two step-by-step worked examples.
- `chord` & `limit`: **SHOWPIECE** coordinate plane of `y = x²` with fixed point `P(3, 9)` and sliding point `Q(3 + h, (3 + h)²)`. As `h → 0`, the dashed secant chord smoothly rotates into the solid gold tangent (`m = 6 = 2(3)`), updating live `h` and chord gradient `6 + h`.
- `rule`: Power rule equation card `y = axⁿ → dy/dx = nax^(n − 1)` plus linear `kx → k` and constants `c → 0` (`−17`, `π²`).
- `esi`: Gradient confessional with **E–S–I Before dy/dx** badge card (`Expand · Split · Index`).
- `table`: Three-row animated transformation table (`5/x² → 5x⁻² → −10/x³`, `6√x → 6x^(1/2) → 3/√x`, `(2x − 3)(x + 4) → 2x² + 5x − 12 → 4x + 5`).
- `negtrap`: `ym11Compare` red vs green card busting top/bottom differentiation of `(x³ − 4)/x²` and showing `−2 − 1 = −3` (`d/dx(4x⁻²) = −8x⁻³`).
- `work1`: `ym11Steps` worked example `y = (2x⁴ − 5x + 6)/x² → y = 2x² − 5x⁻¹ + 6x⁻² → dy/dx = 4x + 5/x² − 12/x³` highlighting the exact `y =` → `dy/dx =` switch.
- `work2`: `ym11Steps` worked example `y = 8√x − 3x² + 9 → y = 8x^(1/2) − 3x² + 9 → dy/dx = 4/√x − 6x`.

## 02 `tangents`: Gradients, tangents & normals
Layout: **Showpiece** animated tangent & perpendicular normal diagram on `y = x³ − 5x + 4` at `(2, 2)` with animated 90° rotated gradient triangle, constant-`m` exam alert, reverse gradient worked example, and normal equation worked example.
- `machine`: Gradient in spotlight stage with animated `x → [ dy/dx MACHINE ] → m_T` diagram and `90°` normal teaser.
- `disc1` & `disc2`: **SHOWPIECE** plotted curve `y = x³ − 5x + 4` with point `P(2, 2)`. Tangent line (`y = 7x − 12`, green) sweeps in first (`m_T = 7`), followed by perpendicular normal (`x + 7y = 16`, violet dashed) with a crisp 90° right-angle box (`m_N = −1/7`).
- `whyperp`: Animated gradient triangle (run `1`, rise `m_T`) smoothly rotating 90° into run `m_T`, fall `−1`, proving `m_T × m_N = −1`.
- `alert`: Bound confessional with `ym11Compare` card (`y − 3 = (2x − 6)(x − 4) ❌` vs `m_T = 2 → y − 3 = 2(x − 4) ✅`).
- `rev1` & `rev2`: `ym11Steps` reverse problem (`y = x³ − 3x² − 5x + 12`, `dy/dx = 4` → `x = 3, −1` → plug into original `y` → `(3, −3)` and `(−1, 13)`).
- `normex`: `ym11Steps` normal to `y = x² − 6x + 11` at `x = 4` (`(4, 3)`, `m_T = 2`, `m_N = −1/2`, `y = −(1/2)x + 5`).

## 03 `stationary`: Stationary points & second derivative
Layout: **FLAGSHIP SHOWPIECE 1** — animated sliding tangent beam riding along cubic `y = x³ − 6x² + 9x + 2`, hitting flat horizontal tangents at local max `(1, 6)` and local min `(3, 2)` with live slope readout; worked cubic steps; gradient sign table & sad/smiley `d²y/dx²` visual; rollercoaster & `y = x³` inflection callout.
- `def` & `mark`: **SHOWPIECE** plotted cubic `y = x³ − 6x² + 9x + 2` on dark axes. A glowing dot and tilting tangent line slide continuously from `x = −0.2` through `x = 1` (snapping flat horizontal gold at local max `(1, 6)`!) down to `x = 3` (snapping flat horizontal emerald at local min `(3, 2)`!) and up to `x = 4.2`, with a live slope sign pill (`+` / `0` / `−`). `mark` pops a gold method-mark badge: `At a stationary point, dy/dx = 0`.
- `cub1` & `cub2`: `ym11Steps` solving `3x² − 12x + 9 = 0 → x = 1, 3` and substituting into ORIGINAL `y` to obtain `(1, 6)` and `(3, 2)`.
- `sign`: Gradient sign diagram card comparing Max (`+ → 0 → −`, rising/flat/falling arrows) vs Min (`− → 0 → +`, falling/flat/rising arrows).
- `secdef` & `secwork`: Bespoke **Sad Face ∩ (`d²y/dx² < 0`, Max)** vs **Smiley Face ∪ (`d²y/dx² > 0`, Min)** side-by-side concave curves with worked check `d²y/dx² = 6x − 12`: `x = 1 → −6 < 0 (Max)`, `x = 3 → +6 > 0 (Min)`.
- `coaster`: Surd with rollercoaster crest/trough + `y = x³` warning card (`+ → 0 → +` at `(0, 0)` is neither max nor min).

## 04 `optimisation`: Calculus optimisation ("Show that")
Layout: Animated brick-wall 3-sided fence resizing to optimal `10 m × 20 m`, 4-step optimisation recipe, 3D isometric open-topped cuboid tank with full "Show that" working + `V(6) = 108 cm³` and `d²V/dx² = −9 < 0`, and real-world can/profit card.
- `def` & `fence`: **SHOWPIECE** interactive-style top-down diagram of brick wall + 3-sided fence (`x`, `40 − 2x`, `x`) smoothly morphing from narrow to optimal `10 m × 20 m` while live area readout peaks at `A = 200 m²` (`dA/dx = 40 − 4x = 0`).
- `recipe`: `ym11Steps` 4-step calculus optimisation recipe (`1. ELIMINATE`, `2. DIFF`, `3. SOLVE = 0`, `4. ANSWER & JUSTIFY`).
- `tank1` & `tank2`: Custom SVG isometric **open-topped cuboid tank** (square base `x × x`, height `h`, open top highlighted) beside the explicit constraint algebra `x² + 4xh = 108 → h = (108 − x²)/(4x)`.
- `tank3` & `tank4`: `ym11Steps` proving `V = 27x − (1/4)x³`, solving `dV/dx = 27 − (3/4)x² = 0 → x = 6 cm` (`x > 0`), substituting for max volume `108 cm³`, and confirming `d²V/dx² = −9 < 0`.
- `realopt`: Dual real-world card: 330 ml aluminium can (`dA/dr = 0`) & marginal profit (`dP/dx = 0`, `d²P/dx² < 0`).

## 05 `kinematics`: Kinematics: `s → v → a` & reversals
Layout: **FLAGSHIP SHOWPIECE 2** — animated `s → v → a` differentiation escalator + SUVAT warning + Edexcel vocabulary decoder + **animated `v = 0` particle turnaround tracker** on `s = 8t − t²` + cubic double-reversal worked example + rocket telemetry.
- `ladder`: **SHOWPIECE A** — three-tier animated **S → V → A Differentiation Escalator** stepping down with glowing arrows (`d/dt`): `s(t)` Displacement (`m`) → `v = ds/dt` Velocity (`m/s`) → `a = dv/dt` Acceleration (`m/s²`).
- `suvat`: `ym11Compare` red vs green card contrasting illegal SUVAT (`v = u + at` ❌) vs calculus on `s = t³ − 6t² + 9t` (`a = 6t − 12`, varies with `t` ✅).
- `vocab` & `maxv`: Edexcel Kinematics Decoder table card (`Initially → t = 0`, `At O → s = 0`, `Instantaneous rest → v = 0`, `Speed = |v| ≥ 0`, `Max v → a = 0`).
- `turn1` & `turn2`: **SHOWPIECE B** — animated horizontal particle number line for `s = 8t − t²` (`0 ≤ t ≤ 6`). A glowing particle travels right from `O (s = 0, t = 0)` to `s = 16 m` at `t = 4 s` (flashing red **TURNAROUND `v = 0`** badge!), then loops back left to `s = 12 m` at `t = 6 s`, displaying `Net Displacement = 12 m` vs `Total Distance = 16 + 4 = 20 m`.
- `ex1` & `ex2`: `ym11Steps` cubic particle `s = t³ − 9t² + 24t`: rest at `t = 2, 4 s`, `a = −6, +6 m/s²`, and double-reversal total distance `|20 − 0| + |16 − 20| + |20 − 16| = 28 m`.
- `rocket`: Gradient with custom SVG rocket telemetry card (`s(t) → ds/dt → dv/dt` peak g-force).

## 06 `recap`: Save yourself some marks (`short: "★"`)
Layout: Dr Tan banner → Ananya's 3 memory hook cards → 6 rapid confessional trap cards (`t1`–`t6`) across the cast.

## 07 `quiz`: Quick-fire quiz (`short: "?"`)
Layout: Standard `ym11QuizScene` with 5 timed IGCSE questions (`pause: 4.0`) + custom callback stinger panel (index-form rewrite badge, `v = 0` turnaround badge, locked constant-acceleration SUVAT drawer, and `Q.E.D. — STRICTLY INCREASING!` stamp).
