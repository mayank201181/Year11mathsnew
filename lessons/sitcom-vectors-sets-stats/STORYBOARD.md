# Storyboard — Q.E.D. Panic Ep 8: The Missing Shared Point

**Topic:** Vectors, Sets, Conditional Probability & Histograms (`lib/topics/vectors-sets-stats/guide.ts`)  
**Kit:** `["sitcom", "ym11"]` + episode helper `lib.js` (`ep8*`)  
**Stage:** `1200 × 750`, top-left (`x < 560, y < 100`) clear for chapter tag.  
**Cast:** Ananya (`ananya`), Dr Tan (`dr_tan`), Surd (`surd`), Gradient (`grad`), Bound (`bound`), Narrator (`narr`).

---

## 00_cold: The Missing Shared Point (`cold`, `card: False`)
Room M9 mockumentary opening; cuts between classroom and character confessionals before the 5-cast title card.
- `open`: Room M9 slow push-in (`cam: [1, 1.05]`), location pill `Room M9 · Edexcel 4MA1 Higher · Singapore`.
- `ananya1`: Ananya at board with "MOCK CRIME SCENE" card listing her three blunders (`OQ = 3 OP ∴ collinear`, `4/10 × 4/10`, unequal histogram bars drawn height `20`).
- `surd1`: Surd confessional with animated parallel railway tracks diverging — stamped `MISSING SHARED POINT!`.
- `bound1`: Bound confessional with animated 10-counter bag ejecting a red counter while a glowing ghost tenth counter tries to sneak back in — stamped `PHANTOM COUNTER!`.
- `grad1`: Gradient in Room M9 beside a fake-height 5-yr vs 20-yr bar comparison showing the wide bar visually bloated 4× by area.
- `tan1`: Dr Tan with 5-skill roadmap card.
- `title`: `ym11Title` card ("Episode 8: The Missing Shared Point") with all 5 cast puppets lined up along the bottom.

## 01_vectors: Vectors, ratios & collinearity (`vectors`)
Dark stage + Room M9; **Showpiece 1:** animated triangle `OAB` with ratio divider `P (2 : 3)` and collinear extension ray `O → P → Q` proving BOTH parallel scalar multiple AND glowing shared point `O`.
- `def`: Vector vs scalar comparison + column vector `(x, y)` displacement arrow panel.
- `mag`: Right-angle triangle for `(3, −4)` showing `3² + (−4)² = 9 + 16 = 25 → |v| = 5`, highlighting `(−4)² = +16`.
- `rev`: Animated scaling/reversing arrows (`BA = −AB`, `2a`, `−1.5a`) on dark panel.
- `disc`: Triangle `OAB` discovery animation: backwards path `A → O` (`−a`) + forwards `O → B` (`+b`) = `b − a`, striking through `a − b`.
- `ratio`: Bar/segment divider showing `AP : PB = 2 : 3` split into `2 + 3 = 5` equal ticks (`2/5` green vs `2/3` red cross).
- `work1` & `work2`: **FLAGSHIP SHOWPIECE 1** — Animated vector triangle `OAB` (`OA = a`, `OB = b`) placing `P` at `2/5` along `AB`, drawing `OP = (3/5)a + (2/5)b = (1/5)(3a + 2b)`, then firing the collinear ray out to `Q` (`OQ = (3/5)(3a + 2b) = 3 OP`) alongside progressive factorised proof card.
- `collin`: Pulsing gold highlight ring around common vertex `O` + dual checklist badges (`1. Parallel: OQ = 3 OP ✓`, `2. Shared point O ✓`) contrasting with separate railway tracks.
- `realv`: `P + P = Parallel + Point` hook + Air Traffic nose-to-tail & Ray-Tracing `OP = a + t(b − a)` card.

## 02_sets: Set notation & Venn diagrams (`sets`)
Room M9 + stage; **Showpiece 2:** live animated 2-circle Venn diagram solving Spanish/History (`30` total) algebraically outward from `x`, plus cycling animated Venn-shading gallery (`∩`, `∪`, `′`).
- `disc` & `overlap` & `check30`: **FLAGSHIP SHOWPIECE 2** — Universal rectangle `ξ (30)` with overlapping `S (18)` and `H (15)` circles and `5` outside: first flashes double-counted centre (`18 + 15 + 5 = 38`), labels `18 − x`, `x`, `15 − x`, `5`, solves `38 − x = 30 → x = 8`, then transitions cleanly to disjoint counts `10, 8, 7, 5` summing to `30`.
- `sym1`: Symbol reference card (`ξ`, `∈`, `∉`, `⊂`) with mini subset-inside-circle graphic.
- `sym2` & `sym3`: Live animated Venn Shading Gallery showing glowing shaded regions for **`A ∩ B`** (Cap traps overlap), **`A ∪ B`** (Cup holds all), and **`A′`** (Complement outside `A`), plus `∅` (`≠ {0}`) and `n(A)` cardinality note.
- `work1` & `work2`: Worked 2-set Venn panel (`n(ξ) = 50, n(A) = 26, n(B) = 22, n((A ∪ B)′) = 9`) solving `n(A ∪ B) = 41 → x = 7` and highlighting `A′ ∩ B = 15` (`B` only) crescent.
- `three`: 3-circle Venn concentric outward-fill animation (`A ∩ B ∩ C` pulsing first, then pairwise petals, then "only" regions).

## 03_prob: Trees & conditional probability (`prob`)
Stage + Room M9; **Showpiece 3:** animated counter bag physically ejecting a red counter (`10 → 9`) synced with a branching without-replacement probability tree highlighting shrunk denominators and unsimplified `/90` outcomes.
- `bag` & `drop`: Animated bag of `4R, 6B` (`10`) ejecting 1 red counter so `3R, 6B` (`9`) remain; crosses out `(4/10)(4/10)` and spotlights `(4/10)(3/9) = 12/90 = 2/15`.
- `tree` & `traps`: **FLAGSHIP SHOWPIECE 3** — Full 2-stage animated probability tree (`4/10, 6/10` → glowing `/9` branches `3/9, 6/9, 4/9, 5/9` → `RR 12/90, RB 24/90, BR 24/90, BB 30/90`, sum `90/90 = 1`), then illuminates BOTH `RB` & `BR` paths (`48/90`) and pops `P(at least one) = 1 − P(none)` shortcut.
- `cond`: Conditional probability `P(A | B) = P(A ∩ B) / P(B)` spotlight diagram dimming everything outside circle `B` so denominator shrinks strictly to `n(B)`.
- `choc1` & `choc2`: Maya's chocolates (`5D, 7M`, `12 → 11`, denom `132`) progressive 4-step proof card for `(a) DM + MD = 70/132 = 35/66` and `(b) P(MM | same) = 42/62 = 21/31`.
- `algmed`: Algebraic `n(n − 1)` quadratic alert + medical screening `P(condition | positive test)` card.

## 04_cumfreq: Grouped mean, CF curves & IQR (`cumfreq`)
Room M9 + stage; **Showpiece 4:** animated Cumulative Frequency S-curve (`N = 80`) drawing smoothly through upper-boundary dots and firing horizontal/vertical dashed beams for `Q₁ = 16`, `Med = 25`, `Q₃ = 35`, and `IQR = 19`.
- `disc` & `ceil`: Split visual for `10 < t ≤ 20` (`f = 18`) contrasting Midpoint `15` (Mean) vs Ceiling `20` (CF) with hook `Mean = Midpoints · Cumul = Ceilings`.
- `mean1`, `mean2`, `mean3`: Animated grouped-frequency table for 40 parcels (`0–10, 10–20, 20–40, 40–60`, midpoints `5, 15, 30, 50`, `f·x = 30, 210, 360, 400`, `Σ(f·x) = 1000`, `Σf = 40`, Mean `25 g`), stamping out `÷ 4 rows`.
- `cfplot` & `quart`: **FLAGSHIP SHOWPIECE 4** — Animated CF S-curve (`N = 80`) plotting points strictly at upper bounds, drawing smooth S-curve, then firing tracer beams from `CF = 20 → Q₁ = 16`, `CF = 40 → Med = 25`, `CF = 60 → Q₃ = 35`, plus glowing `IQR = 35 − 16 = 19` span bracket.
- `more`: Dual panel showing `More than k = N − CF(k)` and 2-mark Edexcel comparison rule (Median + IQR in context; **more consistent** ✓ vs "more accurate" ✗).

## 05_histograms: Histograms & frequency density (`histograms`)
Stage + Room M9; **Showpiece 5:** animated unequal-width histogram of 80 patients (`Area = Frequency`) with live vertical laser slice at `t = 20` shading `16 + 12 = 28` patients!
- `disc` & `fddef`: Animated bar morph comparing `15–20` (width `5`) vs `20–40` (width `20`), both `f = 20`: starts distorted at equal height `20`, then smoothly morphs into true Frequency Density heights `4` vs `1` so both bars have equal visual area (`20`)!
- `area`: Formula panel (`FD = Frequency ÷ Width` ⇔ `Frequency = Width × FD = Area`) + continuous boundary expansion `1–5, 6–10 → 0.5–5.5, 5.5–10.5`.
- `calib`: Unlabelled grid-square calibration visual (`width 10, f = 30 → FD = 3` matching `6` grid squares → `2 squares = 1 FD`).
- `work1` & `slice`: **FLAGSHIP SHOWPIECE 5** — Animated 4-bar hospital waiting-time histogram (`0–5` `FD 2.4` `f=12`, `5–15` `FD 3.2` `f=32`, `15–30` `FD 1.6` `f=24`, `30–50` `FD 0.6` `f=12`, total `80`), then drops a glowing vertical slice line at `t = 20` shading `10 × 1.6 = 16` plus `12` = **`28` patients > 20 mins**!
- `medinc`: Histogram median slicing rule (`cumulative area = N/2`) + real-world income brackets (`$100k–$250k`) card.

## 06_recap: Save yourself some marks (`recap`, `short: "★"`)
Banner + 3 memory-hook cards (`P + P = Parallel + Point`, `∪ = Cup / ∩ = Cap`, `Mean = Midpoints · Cumul = Ceilings`) + 6 rapid confessional trap cards (`t1`–`t6`).

## 07_quiz: Quick-fire quiz (`quiz`, `short: "?"`)
`ym11QuizScene` with 5 rapid-fire IGCSE questions (`pause: 4.0` timer ring), `outro` hidden cleanly before `sting1`, and callback stinger panel showing Ananya's 3-item peace offering (Golden `O` Shared-Point Card, Shrinking Bag `10 → 9`, Frequency-Density Bar) + Bound's `Q.E.D. — MORE CONSISTENT!` stamp.
