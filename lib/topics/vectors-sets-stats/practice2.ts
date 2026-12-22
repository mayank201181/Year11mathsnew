import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "vectors-sets-stats-p3",
    title: "Written Paper 3 — Structured Methods & Explanations",
    questions: [
      {
        kind: "written",
        id: "vectors-sets-stats-p3-q01",
        question:
          "Given column vectors {{u = col(5, -1)}} and {{v = col(-1, 3)}}, show full working to: (a) find the column vector {{w = 2u + 3v}}, and (b) calculate the exact magnitude {{|w|}} as a simplified surd.",
        marks: 3,
        modelAnswer:
          "(a) Multiply each vector by its scalar first: {{2u = col(10, -2)}} and {{3v = col(-3, 9)}}. Adding component-by-component gives {{w = col(10 + (-3), -2 + 9) = col(7, 7)}}. (b) By Pythagoras, {{|w| = sqrt(7^2 + 7^2) = sqrt(49 + 49) = sqrt(98) = sqrt(49 * 2) = 7*sqrt(2)}}.",
        markScheme: [
          {
            point: "M1: Scales both column vectors accurately to 2u = (10, −2) and 3v = (−3, 9)",
            keywords: ["(10, -2)", "(-3, 9)", "10, -2"],
          },
          {
            point: "A1: Combines components accurately to obtain w = (7, 7)",
            keywords: ["(7, 7)", "7, 7"],
          },
          {
            point: "A1: Applies Pythagoras to obtain √98 and simplifies to 7√2",
            keywords: ["sqrt(98)", "7*sqrt(2)", "7√2"],
          },
        ],
        commonError:
          "Adding magnitudes |2u| + |3v| separately instead of combining into one column vector first, or leaving √98 unsimplified.",
        difficulty: "warmup",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Compute {{2u}} and {{3v}} separately before adding horizontal and vertical entries.",
          "Apply {{|w| = sqrt(x^2 + y^2)}} to {{col(7, 7)}} and extract the square factor {{49}}.",
        ],
        strategy: "Combine components before applying Pythagoras",
      },
      {
        kind: "written",
        id: "vectors-sets-stats-p3-q02",
        question:
          "In triangle {{OAB}}, {{OA = 6a}} and {{OB = 6b}}. Point {{M}} is the midpoint of {{OA}}, point {{N}} lies on {{AB}} with {{AN : NB = 1 : 2}}, and point {{T}} has position vector {{OT = 7a + 8b}}. Prove completely using vectors that {{M}}, {{N}}, and {{T}} lie on a straight line.",
        marks: 4,
        modelAnswer:
          "First, {{OM = 3a}} and {{AB = OB - OA = 6b - 6a}}. Since {{AN : NB = 1 : 2}}, {{AN = (1/3)(6b - 6a) = 2b - 2a}}, giving {{ON = OA + AN = 6a + 2b - 2a = 4a + 2b}}. Therefore {{MN = ON - OM = (4a + 2b) - 3a = a + 2b}}. Next, {{MT = OT - OM = (7a + 8b) - 3a = 4a + 8b = 4(a + 2b) = 4 * MN}}. Because {{MT}} is a scalar multiple of {{MN}}, the vectors are parallel, and since they share the common vertex {{M}}, the three points are collinear.",
        markScheme: [
          {
            point: "M1: Finds AB = 6b − 6a and uses AN = (1/3)AB = 2b − 2a (for example to get ON = 4a + 2b)",
            keywords: ["4a + 2b", "6b - 6a"],
          },
          {
            point: "A1: Finds one vector along the line, e.g. MN = a + 2b (or NT = 3a + 6b)",
            keywords: ["a + 2b"],
          },
          {
            point: "M1: Finds a second vector along the line, e.g. MT = 4(a + 2b) or NT = 3(a + 2b), and shows it is a multiple of the first, so they are parallel",
            keywords: ["4(a + 2b)", "3(a + 2b)", "parallel", "scalar multiple"],
          },
          {
            point: "R1: States that the two vectors share a common point (M, N or T) to complete the collinearity proof",
            keywords: ["common", "share", "shared"],
          },
        ],
        commonError:
          "Using AN = (1/2)AB instead of (1/3)AB for ratio 1 : 2, or omitting the shared-point statement at the end.",
        difficulty: "core",
        guideRef: "vector-geometry-proofs",
        hints: [
          "With {{AN : NB = 1 : 2}}, there are {{1 + 2 = 3}} parts, so {{AN = (1/3)(6b - 6a)}}.",
          "Find both {{MN = ON - OM}} and {{MT = OT - OM}}, factorise, and state BOTH parallel AND shared vertex {{M}}.",
        ],
        strategy: "Route via O, factorise both vectors, and write Parallel + common Point",
      },
      {
        kind: "written",
        id: "vectors-sets-stats-p3-q03",
        question:
          "In a survey of 60 adults about streaming services {{P}} and {{Q}}, {{x}} subscribe to both, {{3x - 2}} subscribe to {{P}} only, {{2x + 4}} subscribe to {{Q}} only, and {{10}} subscribe to neither. Show full algebraic working to find: (a) the value of {{x}}, (b) {{n(P')}}, and (c) the probability that a randomly selected subscriber to {{Q}} also subscribes to {{P}}.",
        marks: 3,
        modelAnswer:
          "(a) All four regions are disjoint, so {{(3x - 2) + x + (2x + 4) + 10 = 60}}, simplifying to {{6x + 12 = 60 => 6x = 48 => x = 8}}. (b) The regions outside {{P}} are `Q only` ({{2(8) + 4 = 20}}) plus `neither` ({{10}}), giving {{n(P') = 20 + 10 = 30}} adults. (c) Total subscribers to {{Q}} is {{n(Q) = 8 + 20 = 28}}, of whom {{8}} also use {{P}}, so {{P(P | Q) = 8/28 = 2/7}}.",
        markScheme: [
          {
            point: "M1: Sums all four disjoint regions to form 6x + 12 = 60 and solves x = 8",
            keywords: ["6x + 12", "x = 8", "48"],
          },
          {
            point: "A1: Evaluates n(P′) = 30 (Q only 20 plus neither 10)",
            keywords: ["30", "= 30"],
          },
          {
            point: "A1: Restricts denominator to n(Q) = 28 to obtain 8/28 = 2/7",
            keywords: ["2/7", "8/28"],
          },
        ],
        commonError:
          "Using 'Q only' (20) or universal total (60) as the denominator in part (c) instead of total n(Q) = 8 + 20 = 28.",
        difficulty: "core",
        guideRef: "sets-venn-diagrams",
        hints: [
          "Sum all four disjoint expressions equal to {{60}} to solve for {{x}}.",
          "For part (c), condition on total {{n(Q) = x + (2x + 4)}}, NOT just `Q only`.",
        ],
        strategy: "Solve algebraic Venn regions first, then restrict denominator to n(Q)",
      },
      {
        kind: "written",
        id: "vectors-sets-stats-p3-q04",
        question:
          "Let {{ξ = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12}}}, {{A = {\"multiples of 3\"}}}, and {{B = {\"factors of 12\"}}}. By listing the elements of each set, verify that {{(A ∪ B)' = A' ∩ B'}} and explain in words why these two set expressions always identify the same Venn region.",
        marks: 3,
        modelAnswer:
          "Listing members gives {{A = {3, 6, 9, 12}}} and {{B = {1, 2, 3, 4, 6, 12}}}. Their union is {{A ∪ B = {1, 2, 3, 4, 6, 9, 12}}}, so its complement is {{(A ∪ B)' = {5, 7, 8, 10, 11}}}. Separately, {{A' = {1, 2, 4, 5, 7, 8, 10, 11}}} and {{B' = {5, 7, 8, 9, 10, 11}}}, whose intersection is {{A' ∩ B' = {5, 7, 8, 10, 11}}}. Both match because an element lying outside the union belongs to neither circle — it is simultaneously not in {{A}} and not in {{B}}.",
        markScheme: [
          {
            point: "M1: Lists A = {3, 6, 9, 12}, B = {1, 2, 3, 4, 6, 12} and union A ∪ B accurately",
            keywords: ["3, 6, 9, 12", "1, 2, 3, 4, 6, 12"],
          },
          {
            point: "A1: Shows both (A ∪ B)′ and A′ ∩ B′ equal {5, 7, 8, 10, 11}",
            keywords: ["5, 7, 8, 10, 11"],
          },
          {
            point: "R1: Explains verbally that both select elements outside both circles / in neither set",
            keywords: ["outside", "neither"],
          },
        ],
        commonError:
          "Forgetting 1 or 12 when listing factors of 12, or confusing A′ ∩ B′ with A′ ∪ B′.",
        difficulty: "core",
        guideRef: "sets-venn-diagrams",
        hints: [
          "List every factor of {{12}} in pairs: `1 × 12`, `2 × 6`, `3 × 4`.",
          "Compute both sides independently and check that they yield `{5, 7, 8, 10, 11}`, then explain in terms of being in neither circle.",
        ],
        strategy: "Verify De Morgan's Law by explicit listing and verbal interpretation",
      },
      {
        kind: "written",
        id: "vectors-sets-stats-p3-q05",
        question:
          "A pouch holds 6 gold tokens, 4 silver tokens, and 2 bronze tokens. Two tokens are drawn at random **without replacement**. Showing all branch products over a common denominator, calculate: (a) the probability that both tokens are the **same** colour, and (b) the probability that both tokens were **gold**, given that they were the same colour. Give both answers as fractions in simplest form.",
        marks: 4,
        modelAnswer:
          "(a) With {{12}} tokens initially and {{11}} remaining on the second draw, keep common denominator {{12 * 11 = 132}}: {{P(GG) = (6/12)*(5/11) = 30/132}}, {{P(SS) = (4/12)*(3/11) = 12/132}}, and {{P(BB) = (2/12)*(1/11) = 2/132}}. Adding all three matching branches gives {{P(\"same\") = (30 + 12 + 2) / 132 = 44/132 = 1/3}}. (b) Restricting to the matching-colour outcomes gives {{P(GG | \"same\") = (30/132) / (44/132) = 30/44 = 15/22}}.",
        markScheme: [
          {
            point: "M1: Computes dependent products 30/132, 12/132, and 2/132 over 12 × 11 = 132",
            keywords: ["30/132", "12/132", "2/132", "132"],
          },
          {
            point: "A1: Sums matching branches to 44/132 and simplifies to 1/3",
            keywords: ["44/132", "1/3"],
          },
          {
            point: "M1: Applies conditional probability P(GG | same) = 30/44",
            keywords: ["30/44", "30 / 44"],
          },
          {
            point: "A1: Simplifies final conditional probability to 15/22",
            keywords: ["15/22", "15 / 22"],
          },
        ],
        commonError:
          "Forgetting to reduce the denominator from 12 to 11 on the second draw, or dividing 30/132 by 1 instead of 44/132 in part (b).",
        difficulty: "core",
        guideRef: "conditional-probability-trees",
        hints: [
          "Leave GG, SS, and BB over the unsimplified denominator {{12 * 11 = 132}} while adding.",
          "For part (b), notice the common denominator {{132}} cancels cleanly in {{(30/132) / (44/132)}}.",
        ],
        strategy: "Keep unsimplified N(N − 1) denominator across matching branches",
      },
      {
        kind: "written",
        id: "vectors-sets-stats-p3-q06",
        question:
          "Each morning, a commuter's train is delayed with probability {{0.25}}, independently from day to day. Over a 4-day working week, calculate the probability that the train is delayed on **at least one** morning, giving your answer to 4 decimal places. Also explain why simply multiplying {{4 * 0.25 = 1}} is mathematically invalid.",
        marks: 3,
        modelAnswer:
          "The probability of arriving on time on any morning is {{1 - 0.25 = 0.75}}. Over four independent mornings, {{P(\"on time all 4 days\") = 0.75^4 = 81/256 = 0.31640625}}. Subtracting from {{1}} yields {{P(\"at least one delay\") = 1 - 0.31640625 = 0.68359375}}, which rounds to {{0.6836}} (4 d.p.). Simply computing {{4 * 0.25 = 1}} is invalid because delays on different mornings are not mutually exclusive — the train can be delayed on more than one day, so adding probabilities double-counts overlapping outcomes.",
        markScheme: [
          {
            point: "M1: Uses complement on time (0.75) to compute P(zero delays) = 0.75⁴ = 0.3164... (or 81/256)",
            keywords: ["0.75^4", "0.3164", "81/256"],
          },
          {
            point: "A1: Subtracts from 1 and rounds accurately to 0.6836 (4 d.p.)",
            keywords: ["0.6836", "0.68359", "175/256"],
          },
          {
            point: "R1: Explains the daily delay events are not mutually exclusive / adding double-counts multi-delay overlaps; accept 'a probability of 1 would make a delay certain, but the train could be on time all 4 days'",
            keywords: ["mutually exclusive", "double-count", "overlap", "more than one"],
          },
        ],
        commonError:
          "Computing 1 − 0.25⁴ = 0.9961 (subtracting 'all 4 delayed' instead of 'zero delayed').",
        difficulty: "core",
        guideRef: "conditional-probability-trees",
        hints: [
          "The opposite of 'at least one delay' is 'zero delays' (on time all 4 days).",
          "Calculate {{1 - 0.75^4}}, then explain why adding probabilities only works for mutually exclusive events.",
        ],
        strategy: "Use 1 − P(none) and contrast independence with mutual exclusivity",
      },
      {
        kind: "written",
        id: "vectors-sets-stats-p3-q07",
        question:
          "The table records distances {{d}} (km) cycled by 50 club members: {{0 < d <= 10}} ({{f = 8}}), {{10 < d <= 20}} ({{f = 15}}), {{20 < d <= 40}} ({{f = 19}}), and {{40 < d <= 60}} ({{f = 8}}). (a) Calculate an estimate for the mean distance. (b) Explain clearly why this value is only an estimate.",
        marks: 3,
        modelAnswer:
          "(a) Class midpoints are {{5}}, {{15}}, {{30}}, and {{50}}. Multiplying {{f * x}} gives {{8(5) + 15(15) + 19(30) + 8(50) = 40 + 225 + 570 + 400 = 1235}}. Dividing by total frequency {{50}} yields {{1235 / 50 = 24.7}} km. (b) Because the raw data are grouped into intervals, the exact individual distances are unknown, so the calculation assumes every value in each interval sits at its midpoint.",
        markScheme: [
          {
            point: "M1: Finds correct unequal-class midpoints (5, 15, 30, 50) and computes ∑fx = 1235",
            keywords: ["1235", "570", "225"],
          },
          {
            point: "A1: Divides by total frequency 50 to obtain 24.7 km",
            keywords: ["24.7"],
          },
          {
            point: "R1: Explains exact individual values are unknown inside classes so midpoints are assumed",
            keywords: ["midpoint", "exact", "unknown"],
          },
        ],
        commonError:
          "Taking midpoints 25 and 45 instead of 30 and 50 for the wider classes, or dividing 1235 by 4 rows instead of 50 cyclists.",
        difficulty: "core",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Check every class midpoint carefully: notice the last two intervals have width {{20}}, giving midpoints {{30}} and {{50}}.",
          "Divide {{sum(f * x)}} by {{50}}, then explain what information is lost when data are grouped.",
        ],
        strategy: "∑fx ÷ ∑f using true midpoints, then explain information loss",
      },
      {
        kind: "written",
        id: "vectors-sets-stats-p3-q08",
        question:
          "Two factories each tested {{160}} lightbulbs for lifespan (in hours). Factory A had {{Q_1 = 920}}, median {{1040}}, {{Q_3 = 1130}}, and cumulative frequency {{124}} at {{1150}} hours. Factory B had {{Q_1 = 860}}, median {{985}}, {{Q_3 = 1140}}, and cumulative frequency {{136}} at {{1150}} hours. (a) Calculate the IQR of each factory and compare their bulb lifespans in context. (b) Find how many more bulbs from Factory A than Factory B lasted longer than {{1150}} hours.",
        marks: 4,
        modelAnswer:
          "(a) Factory A has {{IQR = 1130 - 920 = 210}} hours and Factory B has {{IQR = 1140 - 860 = 280}} hours. Factory A's bulbs lasted longer on average because its median ({{1040}} hours) exceeds Factory B's ({{985}} hours). Factory A's lifespans were also more consistent since its interquartile range ({{210}} hours) is smaller than Factory B's ({{280}} hours). (b) Above {{1150}} hours: Factory A had {{160 - 124 = 36}} bulbs and Factory B had {{160 - 136 = 24}} bulbs, so Factory A had {{36 - 24 = 12}} more bulbs.",
        markScheme: [
          {
            point: "M1: Calculates both IQRs accurately: 210 hours (Factory A) and 280 hours (Factory B)",
            keywords: ["210", "280"],
          },
          {
            point: "R1: Compares medians in context — Factory A bulbs last longer on average (1040 > 985)",
            keywords: ["longer on average", "higher on average", "greater average"],
          },
          {
            point: "R1: Compares IQRs in context — Factory A bulbs are more consistent / less spread out (210 < 280)",
            keywords: ["consistent", "less spread", "less varied"],
          },
          {
            point: "A1: Subtracts CF values from 160 (36 vs 24) to obtain 12 more bulbs",
            keywords: ["36", "24", "12"],
          },
        ],
        commonError:
          "Saying Factory A is 'more accurate' instead of 'more consistent', or taking 136 − 124 without recognising which factory has MORE bulbs above 1150 hours.",
        difficulty: "core",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Compute {{Q_3 - Q_1}} for both factories and make two separate contextual comments: average (median) + consistency (IQR).",
          "For 'longer than {{1150}} hours', subtract each cumulative frequency from {{160}} before comparing.",
        ],
        strategy: "Compare average + consistency in context, and use N − CF(k) for 'above k'",
      },
      {
        kind: "written",
        id: "vectors-sets-stats-p3-q09",
        question:
          "A histogram of runner ages {{a}} (years) has no labels on the Frequency Density axis. The bar {{10 <= a < 20}} has frequency {{35}} and height {{7}} cm. The bar {{20 <= a < 35}} has height {{4.8}} cm, and the bar {{35 <= a < 55}} has height {{2.2}} cm. Showing all working, find: (a) the vertical axis scale, (b) the total number of runners across all three bars, and (c) an estimate for the number of runners aged between {{30}} and {{45}}.",
        marks: 4,
        modelAnswer:
          "(a) For {{10 <= a < 20}}, width is {{10}}, so {{FD = 35 / 10 = 3.5}}. Since {{7}} cm represents {{FD = 3.5}}, the vertical scale is {{2}} cm per {{1}} unit of Frequency Density ({{1}} cm = {{0.5}} FD). (b) Bar {{20 <= a < 35}} (width {{15}}) has {{FD = 4.8 / 2 = 2.4}}, giving frequency {{15 * 2.4 = 36}}; bar {{35 <= a < 55}} (width {{20}}) has {{FD = 2.2 / 2 = 1.1}}, giving frequency {{20 * 1.1 = 22}}. Total runners = {{35 + 36 + 22 = 93}} runners. (c) Ages {{30}} to {{35}} (width {{5}}) give {{5 * 2.4 = 12}}, and ages {{35}} to {{45}} (width {{10}}) give {{10 * 1.1 = 11}}, totalling {{12 + 11 = 23}} runners.",
        markScheme: [
          {
            point: "M1: Finds FD = 3.5 for 10 ≤ a < 20 and deduces scale 2 cm = 1 FD (or 1 cm = 0.5 FD)",
            keywords: ["3.5", "2 cm", "0.5"],
          },
          {
            point: "M1: Converts heights to FD = 2.4 and 1.1 and computes bar frequencies 36 and 22",
            keywords: ["2.4", "1.1", "36", "22"],
          },
          {
            point: "A1: Sums frequencies accurately to find total 93 runners",
            keywords: ["93", "= 93"],
          },
          {
            point: "A1: Slices both bars (5 × 2.4 = 12 and 10 × 1.1 = 11) to estimate 23 runners",
            keywords: ["23", "12 + 11"],
          },
        ],
        commonError:
          "Using bar heights 4.8 and 2.2 directly as Frequency Densities instead of dividing by the scale factor 2.",
        difficulty: "core",
        guideRef: "histograms-frequency-density",
        hints: [
          "Calculate {{FD = 35 / 10 = 3.5}} for the first bar and compare with {{7}} cm to unlock the scale.",
          "Convert {{4.8}} cm and {{2.2}} cm into Frequency Densities before multiplying by widths (`15`, `20`) and sub-widths (`5`, `10`).",
        ],
        strategy: "Calibrate FD scale from the known bar, then recover areas",
      },
      {
        kind: "written",
        id: "vectors-sets-stats-p3-q10",
        question:
          "A histogram shows daily rainfall {{r}} (mm) across four bars: {{0 <= r < 5}} (`FD = 3.2`), {{5 <= r < 10}} (`FD = 2.8`), {{10 <= r < 20}} (`FD = 2.5`), and {{20 <= r < 40}} (`FD = 0.75`). Show full working to: (a) find the total number of days recorded, and (b) estimate the **median** rainfall in mm.",
        marks: 4,
        modelAnswer:
          "(a) Multiply each class width by its Frequency Density: {{5(3.2) = 16}}, {{5(2.8) = 14}}, {{10(2.5) = 25}}, and {{20(0.75) = 15}}. Total days = {{16 + 14 + 25 + 15 = 70}}. (b) The median sits at cumulative area {{70 / 2 = 35}}. The first two bars accumulate {{16 + 14 = 30}} days, so we need {{35 - 30 = 5}} more days inside {{10 <= r < 20}} (`FD = 2.5`). Required extra width = {{5 / 2.5 = 2}} mm, giving estimated median = {{10 + 2 = 12}} mm.",
        markScheme: [
          {
            point: "M1: Computes all four bar areas (Width × FD) as 16, 14, 25, and 15",
            keywords: ["16", "14", "15"],
          },
          {
            point: "A1: Sums frequencies to total 70 days and identifies median target area 35",
            keywords: ["70", "35"],
          },
          {
            point: "M1: Subtracts first two bars (30) from 35 and divides 5 by FD = 2.5 to get width 2",
            keywords: ["5 / 2.5", "5 ÷ 2.5", "35 - 30"],
          },
          {
            point: "A1: Adds 2 to lower boundary 10 to conclude median = 12 mm",
            keywords: ["12 mm", "= 12"],
          },
        ],
        commonError:
          "Dividing 35 directly by 2.5 without subtracting the 30 days in the first two bars, or forgetting to add the lower class boundary 10.",
        difficulty: "challenge",
        guideRef: "histograms-frequency-density",
        hints: [
          "Calculate all four bar frequencies (`5 × 3.2`, `5 × 2.8`, `10 × 2.5`, `20 × 0.75`) and sum to find {{N}}.",
          "Find {{N/2 = 35}} and accumulate bar areas from the left (`16`, then `30`) to locate the median class.",
          "Divide the remaining needed area (`35 − 30 = 5`) by `FD = 2.5` and add to {{r = 10}}.",
        ],
        strategy: "Accumulate histogram areas to N/2, then interpolate width = remainder ÷ FD",
      },
    ],
  },
  {
    id: "vectors-sets-stats-p4",
    title: "Written Paper 4 — Higher Proofs & Problem Solving",
    questions: [
      {
        kind: "written",
        id: "vectors-sets-stats-p4-q01",
        question:
          "In triangle {{OAB}}, {{OA = a}} and {{OB = b}}. Point {{C}} lies on {{OA}} such that {{OC : CA = 1 : 2}}, and point {{D}} lies on {{OB}} such that {{OD : DB = 3 : 1}}. The lines {{AD}} and {{BC}} intersect at point {{X}}. By writing {{AX = k * AD}} and {{BX = m * BC}} and expressing {{OX}} in two different ways, find the exact ratio {{AX : XD}} and express {{OX}} in terms of {{a}} and {{b}}.",
        marks: 5,
        modelAnswer:
          "From the ratios, {{OC = (1/3)a}} and {{OD = (3/4)b}}. Route 1 along {{AD}} with {{AX = k * AD}}: {{AD = (3/4)b - a}}, so {{OX = a + k((3/4)b - a) = (1 - k)a + (3k/4)b}}. Route 2 along {{BC}} with {{BX = m * BC}}: {{BC = (1/3)a - b}}, so {{OX = b + m((1/3)a - b) = (m/3)a + (1 - m)b}}. Since {{a}} and {{b}} are non-parallel, equate coefficients: {{1 - k = m/3}} (so {{m = 3 - 3k}}) and {{3k/4 = 1 - m}}. Substituting gives {{3k/4 = 1 - (3 - 3k) = 3k - 2 => 3k = 12k - 8 => 9k = 8 => k = 8/9}} (and {{m = 1/3}}). Therefore {{AX : XD = 8 : 1}}, and {{OX = (1/9)a + (2/3)b}}.",
        markScheme: [
          {
            point: "M1: Writes OC = (1/3)a and OD = (3/4)b accurately from ratios",
            keywords: ["1/3", "3/4"],
          },
          {
            point: "M1: Expresses OX via line AD as (1 − k)a + (3k/4)b",
            keywords: ["(1 - k)a", "3k/4", "(3/4)k"],
          },
          {
            point: "M1: Expresses OX via line BC as (m/3)a + (1 − m)b",
            keywords: ["(1 - m)b", "m/3", "(1/3)m"],
          },
          {
            point: "A1: Equates coefficients and solves simultaneously to find k = 8/9",
            keywords: ["8/9"],
          },
          {
            point: "A1: Deduces AX : XD = 8 : 1 and OX = (1/9)a + (2/3)b",
            keywords: ["8 : 1", "8:1", "(1/9)a + (2/3)b"],
          },
        ],
        commonError:
          "Writing AX : XD = 8 : 9 instead of 8 : 1 when AX = (8/9)AD (forgetting XD = 1/9 of AD).",
        difficulty: "challenge",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Convert ratios into fractions of the full sides first: {{OC = (1/3)a}} and {{OD = (3/4)b}}.",
          "Express {{OX}} twice — once as {{OA + k * AD}} and once as {{OB + m * BC}} — collecting {{a}} and {{b}} terms.",
          "Equate the {{a}}-coefficients and {{b}}-coefficients to solve for {{k}} and {{m}}, then convert {{k = 8/9}} into {{AX : XD}}.",
        ],
        strategy: "Express intersection OX via two routes and equate coefficients",
      },
      {
        kind: "written",
        id: "vectors-sets-stats-p4-q02",
        question:
          "In trapezium {{OABC}}, {{OA = 4a}}, {{OC = 6c}}, and {{AB = 10c}} (so {{AB}} is parallel to {{OC}}). Point {{P}} lies on {{OA}} with {{OP : PA = 1 : 3}}, and point {{Q}} lies on {{CB}} with {{CQ : QB = 1 : 3}}. Prove using vectors that {{PQ}} is parallel to {{OC}}, and find the exact ratio {{|PQ| : |OC|}} in its simplest form.",
        marks: 4,
        modelAnswer:
          "First route {{OB = OA + AB = 4a + 10c}}, so {{CB = OB - OC = (4a + 10c) - 6c = 4a + 4c}}. From the `1 : 3` ratios, {{OP = (1/4)(4a) = a}} and {{CQ = (1/4)(4a + 4c) = a + c}}, giving {{OQ = OC + CQ = 6c + (a + c) = a + 7c}}. Therefore {{PQ = OQ - OP = (a + 7c) - a = 7c}}. Because {{OC = 6c}}, we have {{PQ = (7/6) * OC}}, a non-zero scalar multiple, proving {{PQ}} is parallel to {{OC}} with exact length ratio {{|PQ| : |OC| = 7 : 6}}.",
        markScheme: [
          {
            point: "M1: Finds CB = 4a + 4c (for example from OB = 4a + 10c)",
            keywords: ["4a + 4c", "4a + 10c"],
          },
          {
            point: "M1: Uses the 1 : 3 ratios to obtain OP = a and CQ = a + c (or OQ = a + 7c), or PA = 3a and QB = 3a + 3c",
            keywords: ["a + 7c", "a + c"],
          },
          {
            point: "A1: Simplifies PQ = 7c and expresses PQ = (7/6)OC to prove parallelism",
            keywords: ["7c", "7/6"],
          },
          {
            point: "A1: States exact simplified ratio |PQ| : |OC| = 7 : 6",
            keywords: ["7 : 6", "7:6"],
          },
        ],
        commonError:
          "Taking CQ = (1/3)CB instead of (1/4)CB for ratio 1 : 3, or writing CB = OC − OB with the wrong sign.",
        difficulty: "challenge",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Find {{OB = OA + AB}} first, then compute {{CB = OB - OC}}.",
          "With ratio `1 : 3`, both {{OP}} and {{CQ}} are {{1/4}} of their respective edges.",
          "Compute {{PQ = OQ - OP}} — notice the {{a}} terms cancel completely, leaving a pure multiple of {{c}}!",
        ],
        strategy: "Route position vectors OP and OQ via origin O before taking OQ − OP",
      },
      {
        kind: "written",
        id: "vectors-sets-stats-p4-q03",
        question:
          "In a survey of 90 gym members who use Weights ({{W}}), Swimming ({{S}}), and Cycling ({{C}}): {{n(W) = 48}}, {{n(S) = 42}}, {{n(C) = 35}}, {{n(W ∩ S) = 18}}, {{n(S ∩ C) = 15}}, {{n(W ∩ C) = 12}}, and {{4}} members use none of the three facilities. Let {{x = n(W ∩ S ∩ C)}}. (a) Form and solve an equation to find {{x}}. (b) Given that a randomly chosen member uses Cycling, find the probability that they use **Cycling only**.",
        marks: 4,
        modelAnswer:
          "(a) Members using at least one facility: {{n(W ∪ S ∪ C) = 90 - 4 = 86}}. Working outward from centre {{x}}: the three petals are {{18 - x}}, {{15 - x}}, and {{12 - x}}, and the three 'only' crescents are {{18 + x}}, {{9 + x}}, and {{8 + x}}. Summing all seven inner regions (or 3-set inclusion–exclusion) gives {{48 + 42 + 35 - 18 - 15 - 12 + x = 86 => 80 + x = 86 => x = 6}}. (b) Inside Cycling, `W and C only` = {{12 - 6 = 6}}, `S and C only` = {{15 - 6 = 9}}, and all three = {{6}}, leaving `Cycling only` = {{35 - (6 + 9 + 6) = 14}}. Restricting to Cycling gives {{P(\"C only\" | C) = 14/35 = 2/5}}.",
        markScheme: [
          {
            point: "M1: Finds n(W ∪ S ∪ C) = 86 and sets up algebraic region sum / inclusion–exclusion (80 + x = 86)",
            keywords: ["86", "18 - x", "80 + x"],
          },
          {
            point: "A1: Solves accurately to find triple overlap x = 6",
            keywords: ["x = 6"],
          },
          {
            point: "M1: Works outward from x = 6 inside circle C to obtain C only = 14",
            keywords: ["14"],
          },
          {
            point: "A1: Divides by n(C) = 35 to find P(C only | C) = 14/35 = 2/5",
            keywords: ["2/5", "14/35"],
          },
        ],
        commonError:
          "Computing C only as 35 − 15 − 12 = 8 (subtracting the central x = 6 twice) or dividing 14 by 90 instead of 35.",
        difficulty: "challenge",
        guideRef: "sets-venn-diagrams",
        hints: [
          "Subtract the {{4}} outside members from {{90}} to get {{n(W ∪ S ∪ C) = 86}}.",
          "Label the three petals {{18 - x}}, {{15 - x}}, {{12 - x}} and express all seven inner regions in terms of {{x}}.",
          "Once {{x = 6}} is found, fill the four disjoint regions inside circle {{C}} and divide `C only` by {{35}}.",
        ],
        strategy: "Express all 7 disjoint 3-set regions in terms of centre x",
      },
      {
        kind: "written",
        id: "vectors-sets-stats-p4-q04",
        question:
          "In a school orchestra of 36 players, {{n(S) = 21}} play strings, {{n(W) = 16}} play woodwind, and {{5}} play neither. (a) Find the number of players who play **both** strings and woodwind. (b) Two players are chosen at random **without replacement** from the orchestra. Find the exact probability that **at least one** of them plays both strings and woodwind.",
        marks: 3,
        modelAnswer:
          "(a) Players in at least one section: {{n(S ∪ W) = 36 - 5 = 31}}. By inclusion–exclusion, {{n(S ∩ W) = 21 + 16 - 31 = 6}} players play both. (b) That leaves {{36 - 6 = 30}} players who do NOT play both. Using the complement shortcut, {{P(\"neither plays both\") = (30/36) * (29/35) = (5/6) * (29/35) = 29/42}}, so {{P(\"at least one plays both\") = 1 - 29/42 = 13/42}}.",
        markScheme: [
          {
            point: "A1: Uses inclusion–exclusion (n(S ∪ W) = 31) to find n(S ∩ W) = 6",
            keywords: ["31", "= 6"],
          },
          {
            point: "M1: Applies 1 − (30/36)(29/35) without replacement (or sums BB + BN + NB = 390/1260)",
            keywords: ["30/36", "29/35", "29/42", "390/1260"],
          },
          {
            point: "A1: Simplifies final probability accurately to 13/42",
            keywords: ["13/42"],
          },
        ],
        commonError:
          "Forgetting to subtract 5 from 36 in part (a), or assuming replacement ((30/36)²) in part (b).",
        difficulty: "core",
        guideRef: "sets-venn-diagrams",
        hints: [
          "Find {{n(S ∪ W) = 36 - 5}} first, then use inclusion–exclusion to find the overlap {{n(S ∩ W)}}.",
          "For part (b), use {{1 - P(\"neither plays both\")}} with denominators {{36}} and {{35}}.",
        ],
        strategy: "Find overlap from Venn, then apply 1 − P(none) without replacement",
      },
      {
        kind: "written",
        id: "vectors-sets-stats-p4-q05",
        question:
          "A tin contains {{n}} biscuits altogether, of which {{6}} are chocolate and the rest are plain. Two biscuits are taken at random **without replacement**. The probability that the two biscuits are of **different** types is {{8/15}}. (a) Show that {{n}} satisfies the quadratic equation {{2n^2 - 47n + 270 = 0}}. (b) Solve this equation to find the possible values of {{n}}, justifying which values are valid.",
        marks: 5,
        modelAnswer:
          "(a) There are {{6}} chocolate and {{n - 6}} plain biscuits. Picking different types has TWO orders (`CP` or `PC`): {{P(\"different\") = (6/n) * ((n - 6)/(n - 1)) + ((n - 6)/n) * (6/(n - 1)) = 12(n - 6) / (n(n - 1))}}. Equating to {{8/15}} and dividing both numerators by {{4}} gives {{3(n - 6) / (n(n - 1)) = 2/15}}. Cross-multiplying yields {{45(n - 6) = 2n(n - 1) => 45n - 270 = 2n^2 - 2n}}, which rearranges to {{2n^2 - 47n + 270 = 0}}. (b) Factorising gives {{(2n - 27)(n - 10) = 0}}, so {{n = 13.5}} or {{n = 10}}. Because the total number of biscuits must be a positive integer, reject {{13.5}} and conclude {{n = 10}}.",
        markScheme: [
          {
            point: "M1: Writes both dependent orders CP + PC = 12(n − 6) / (n(n − 1)) using n − 6 and n − 1 (or 1 − P(same type), which simplifies to the same)",
            keywords: ["12(n - 6)", "n - 6"],
          },
          {
            point: "M1: Equates to 8/15 and clears denominators cleanly (45n − 270 = 2n² − 2n or 180n − 1080 = 8n² − 8n)",
            keywords: ["45n - 270", "180n - 1080", "2n^2 - 2n"],
          },
          {
            point: "M1: Factorises (2n − 27)(n − 10) = 0 (or applies quadratic formula with √49)",
            keywords: ["(2n - 27)(n - 10)", "27/2", "sqrt(49)"],
          },
          {
            point: "A1: Obtains both algebraic roots n = 10 and n = 13.5",
            keywords: ["13.5", "n = 10"],
          },
          {
            point: "R1: Rejects 13.5 because n must be a whole number / integer, concluding n = 10",
            keywords: ["integer", "whole number", "reject"],
          },
        ],
        commonError:
          "Forgetting to include both orders (CP + PC), producing 6(n − 6) instead of 12(n − 6), or accepting 13.5 without rejecting non-integer counts.",
        difficulty: "challenge",
        guideRef: "conditional-probability-trees",
        hints: [
          "Write plain biscuits as {{n - 6}}, and remember 'different types' requires BOTH orders: {{P(CP) + P(PC)}}.",
          "Simplify {{12(n - 6) / (n(n - 1)) = 8/15}} by cancelling a factor of {{4}} before cross-multiplying.",
          "Factorise {{2n^2 - 47n + 270 = 0}} by splitting {{-47n = -20n - 27n}}, then check which root is a valid integer.",
        ],
        strategy: "Include both orders (×2), clear n(n − 1), factorise, and filter integer roots",
      },
      {
        kind: "written",
        id: "vectors-sets-stats-p4-q06",
        question:
          "Bag A contains 4 red cards and 3 blue cards. Bag B contains 2 red cards and 5 blue cards. One card is transferred unseen from Bag A into Bag B, and then one card is selected at random from Bag B. (a) Calculate the overall probability that the card selected from Bag B is **blue**. (b) Given that the card selected from Bag B is **blue**, find the probability that the transferred card from Bag A was **red**. Give both answers as fractions in simplest form.",
        marks: 4,
        modelAnswer:
          "(a) Bag A holds {{7}} cards; after receiving one card, Bag B holds {{8}} cards in both branches. Branch 1 (transfer Red, {{4/7}}): Bag B has {{3}} red and {{5}} blue, so {{P(R_A ∩ B_B) = (4/7) * (5/8) = 20/56}}. Branch 2 (transfer Blue, {{3/7}}): Bag B has {{2}} red and {{6}} blue, so {{P(B_A ∩ B_B) = (3/7) * (6/8) = 18/56}}. Adding both gives {{P(B_B) = 20/56 + 18/56 = 38/56 = 19/28}}. (b) Conditioning on picking Blue from Bag B gives {{P(R_A | B_B) = (20/56) / (38/56) = 20/38 = 10/19}}.",
        markScheme: [
          {
            point: "M1: Updates Bag B to 8 cards and finds P(transfer R, pick B) = (4/7)(5/8) = 20/56",
            keywords: ["20/56", "5/8"],
          },
          {
            point: "M1: Finds P(transfer B, pick B) = (3/7)(6/8) = 18/56",
            keywords: ["18/56", "6/8"],
          },
          {
            point: "A1: Sums both blue-ending branches to 38/56 and simplifies to 19/28",
            keywords: ["38/56", "19/28"],
          },
          {
            point: "A1: Computes reverse conditional probability 20/38 and simplifies to 10/19",
            keywords: ["10/19", "20/38"],
          },
        ],
        commonError:
          "Keeping Bag B's denominator at 7 instead of 8 after transferring a card into it.",
        difficulty: "challenge",
        guideRef: "conditional-probability-trees",
        hints: [
          "Track Bag B's exact contents AFTER the transfer: it now holds **8** cards in both branches.",
          "Calculate {{P(R_A ∩ B_B) = (4/7)(5/8)}} and {{P(B_A ∩ B_B) = (3/7)(6/8)}}, keeping denominator {{56}}.",
          "For part (b), divide the transfer-Red branch (`20/56`) by the total Blue probability (`38/56`).",
        ],
        strategy: "Update target urn count to N + 1 on each branch before Bayes division",
      },
      {
        kind: "written",
        id: "vectors-sets-stats-p4-q07",
        question:
          "The table gives weekly study hours {{h}} for 60 students: {{0 < h <= 4}} ({{f = 8}}), {{4 < h <= 8}} ({{f = a}}), {{8 < h <= 12}} ({{f = b}}), and {{12 < h <= 20}} ({{f = 12}}). Given that the estimated mean weekly study time is {{9.2}} hours, form two equations in {{a}} and {{b}} and solve them to find {{a}} and {{b}}.",
        marks: 4,
        modelAnswer:
          "From the total frequency, {{8 + a + b + 12 = 60 => a + b = 40}}. Class midpoints are {{2}}, {{6}}, {{10}}, and {{16}}, and total {{sum(f * x) = 60 * 9.2 = 552}}. Expanding gives {{8(2) + 6a + 10b + 12(16) = 552 => 16 + 6a + 10b + 192 = 552 => 6a + 10b = 344}}, or {{3a + 5b = 172}}. Substituting {{a = 40 - b}} yields {{3(40 - b) + 5b = 172 => 120 + 2b = 172 => 2b = 52 => b = 26}}, and therefore {{a = 40 - 26 = 14}}.",
        markScheme: [
          {
            point: "M1: Uses total frequency 60 to form a + b = 40",
            keywords: ["a + b = 40", "40 - b", "40 - a"],
          },
          {
            point: "M1: Uses midpoints 2, 6, 10, 16 and ∑fx = 552 to form 6a + 10b = 344 (or 3a + 5b = 172)",
            keywords: ["552", "6a + 10b = 344", "3a + 5b = 172"],
          },
          {
            point: "M1: Eliminates one unknown accurately (e.g. 2b = 52 or 4a = 56)",
            keywords: ["2b = 52", "4a = 56", "4b = 104"],
          },
          {
            point: "A1: Obtains both exact integer frequencies a = 14 and b = 26",
            keywords: ["a = 14", "b = 26"],
          },
        ],
        commonError:
          "Using midpoint 14 instead of 16 for the wider last class 12 < h ≤ 20, or dividing ∑fx by 4 instead of 60.",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Equation 1 comes from total students: {{8 + a + b + 12 = 60}}.",
          "Check the fourth midpoint carefully: {{(12 + 20) / 2 = 16}}, then equate {{sum(f * x) = 60 * 9.2 = 552}}.",
          "Solve {{a + b = 40}} and {{3a + 5b = 172}} simultaneously.",
        ],
        strategy: "Combine ∑f = N and ∑fx = N × mean into simultaneous equations",
      },
      {
        kind: "written",
        id: "vectors-sets-stats-p4-q08",
        question:
          "A cumulative frequency polygon for the finishing times {{t}} (minutes) of {{120}} runners joins {{(20, 0)}}, {{(30, 18)}}, {{(40, 48)}}, {{(50, 96)}}, and {{(60, 120)}} with straight segments. Using linear interpolation, calculate estimates for: (a) the lower quartile {{Q_1}}, (b) the upper quartile {{Q_3}}, and (c) the interquartile range {{IQR}}.",
        marks: 4,
        modelAnswer:
          "(a) For {{N = 120}}, {{Q_1}} sits at {{CF = 120 / 4 = 30}} (between {{(30, 18)}} and {{(40, 48)}}), and {{Q_3}} sits at {{CF = (3 * 120) / 4 = 90}} (between {{(40, 48)}} and {{(50, 96)}}). Interpolating {{Q_1}}: {{30 + ((30 - 18) / (48 - 18)) * 10 = 30 + (12/30) * 10 = 30 + 4 = 34}} minutes. (b) Interpolating {{Q_3}}: {{40 + ((90 - 48) / (96 - 48)) * 10 = 40 + (42/48) * 10 = 40 + 8.75 = 48.75}} minutes. (c) {{IQR = 48.75 - 34 = 14.75}} minutes.",
        markScheme: [
          {
            point: "M1: Identifies vertical quartile targets CF = 30 (N/4) and CF = 90 (3N/4)",
            keywords: ["90"],
          },
          {
            point: "A1: Interpolates lower quartile Q₁ = 30 + (12/30) × 10 = 34 minutes",
            keywords: ["34"],
          },
          {
            point: "A1: Interpolates upper quartile Q₃ = 40 + (42/48) × 10 = 48.75 minutes",
            keywords: ["48.75"],
          },
          {
            point: "A1: Subtracts quartiles accurately to obtain IQR = 14.75 minutes",
            keywords: ["14.75"],
          },
        ],
        commonError:
          "Subtracting vertical cumulative counts (90 − 30 = 60) instead of interpolating horizontal times, or using class midpoints (35 and 45).",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Find the vertical positions {{N/4 = 30}} and {{3N/4 = 90}} and locate the two segments containing them.",
          "For {{Q_1}}, find what fraction of the rise {{48 - 18 = 30}} takes you from {{18}} to {{30}}, then scale width {{10}}.",
          "Repeat between {{(40, 48)}} and {{(50, 96)}} for {{Q_3}}, then compute {{Q_3 - Q_1}}.",
        ],
        strategy: "Linear interpolation at CF = N/4 and CF = 3N/4",
      },
      {
        kind: "written",
        id: "vectors-sets-stats-p4-q09",
        question:
          "Discrete integer reaction scores {{s}} are recorded as: `1–10` (`FD = 1.4`), `11–20` (`FD = 2.4`), `21–35` (`FD = 1.6`), and `36–55` (`FD = 0.9`). Using continuous class boundaries (`0.5, 10.5, 20.5, 35.5, 55.5`), show full working to: (a) find the total number of participants, and (b) estimate the **interquartile range (IQR)** of {{s}}.",
        marks: 4,
        modelAnswer:
          "(a) Continuous widths are {{10}}, {{10}}, {{15}}, and {{20}}. Multiplying by Frequency Density gives frequencies {{10(1.4) = 14}}, {{10(2.4) = 24}}, {{15(1.6) = 24}}, and {{20(0.9) = 18}}, totalling {{N = 14 + 24 + 24 + 18 = 80}} participants. (b) {{Q_1}} sits at area {{80 / 4 = 20}}: after the first bar (`14`), we need {{20 - 14 = 6}} inside `10.5 to 20.5` (`FD = 2.4`), taking width {{6 / 2.4 = 2.5}}, so {{Q_1 = 10.5 + 2.5 = 13}}. {{Q_3}} sits at area {{(3 * 80) / 4 = 60}}: the first two bars total {{14 + 24 = 38}}, leaving {{60 - 38 = 22}} inside `20.5 to 35.5` (`FD = 1.6`), taking width {{22 / 1.6 = 13.75}}, so {{Q_3 = 20.5 + 13.75 = 34.25}}. Hence {{IQR = 34.25 - 13 = 21.25}}.",
        markScheme: [
          {
            point: "M1: Computes continuous bar frequencies 14, 24, 24, 18 and total N = 80",
            keywords: ["14", "24", "18", "80"],
          },
          {
            point: "A1: Interpolates Q₁ from boundary 10.5: 10.5 + (6 / 2.4) = 13",
            keywords: ["= 13", "2.5"],
          },
          {
            point: "A1: Interpolates Q₃ from boundary 20.5: 20.5 + (22 / 1.6) = 34.25",
            keywords: ["34.25", "13.75"],
          },
          {
            point: "A1: Subtracts Q₃ − Q₁ accurately to obtain IQR = 21.25",
            keywords: ["21.25"],
          },
        ],
        commonError:
          "Computing class widths as 10 − 1 = 9 instead of 10.5 − 0.5 = 10, or starting Q₁ and Q₃ interpolation from 11 and 21 instead of continuous boundaries 10.5 and 20.5.",
        difficulty: "challenge",
        guideRef: "histograms-frequency-density",
        hints: [
          "Find continuous widths (`10, 10, 15, 20`) and multiply by each FD to get bar areas summing to {{N = 80}}.",
          "Accumulate areas to {{N/4 = 20}} for {{Q_1}} (starting at {{10.5}}) and to {{3N/4 = 60}} for {{Q_3}} (starting at {{20.5}}).",
          "Subtract {{Q_3 - Q_1}} (`34.25 − 13`).",
        ],
        strategy: "Use continuous boundaries for both widths and quartile interpolation starts",
      },
      {
        kind: "written",
        id: "vectors-sets-stats-p4-q10",
        question:
          "A histogram of call waiting times {{w}} (seconds) has three bars: {{0 <= w < 20}} (`FD = 0.6`), {{20 <= w < 40}} (`FD = 1.0`), and {{40 <= w < 70}} (`FD = 0.6`). (a) Estimate the **mean** waiting time across all calls. (b) Two calls are selected at random **without replacement** from all calls in the histogram. Estimate the probability that **one** call lasted less than {{20}} seconds and the **other** call lasted at least {{50}} seconds, giving your answer as a fraction in simplest form.",
        marks: 5,
        modelAnswer:
          "(a) Bar frequencies (`Width × FD`) are {{20(0.6) = 12}}, {{20(1.0) = 20}}, and {{30(0.6) = 18}}, giving total {{N = 12 + 20 + 18 = 50}} calls. Using class midpoints {{10}}, {{30}}, and {{55}}, {{sum(f * x) = 12(10) + 20(30) + 18(55) = 120 + 600 + 990 = 1710}}, so estimated mean = {{1710 / 50 = 34.2}} seconds. (b) Calls under {{20}} s = {{12}}; calls of {{50}} s or more span width {{70 - 50 = 20}} in the third bar, giving {{20 * 0.6 = 12}} calls. Counting BOTH orders without replacement gives {{2 * (12/50) * (12/49) = 288 / 2450 = 144/1225}}.",
        markScheme: [
          {
            point: "M1: Recovers bar frequencies 12, 20, and 18 (total 50) using Width × FD",
            keywords: ["12", "18"],
          },
          {
            point: "M1: Multiplies frequencies by midpoints 10, 30, 55 to compute ∑fx = 1710",
            keywords: ["1710", "990", "600"],
          },
          {
            point: "A1: Divides 1710 by 50 to obtain estimated mean = 34.2 seconds",
            keywords: ["34.2"],
          },
          {
            point: "M1: Slices third bar from 50 to 70 (12 calls) and multiplies both orders without replacement: 2 × (12/50) × (12/49) = 288/2450",
            keywords: ["12/49", "2450", "288"],
          },
          {
            point: "A1: Simplifies final probability completely to 144/1225",
            keywords: ["144/1225"],
          },
        ],
        commonError:
          "Using all 18 calls in 40 ≤ w < 70 instead of slicing at w = 50 (12 calls), or forgetting to double for both selection orders.",
        difficulty: "challenge",
        guideRef: "histograms-frequency-density",
        hints: [
          "Convert the three bars into frequencies (`12, 20, 18`), then use midpoints (`10, 30, 55`) for the mean.",
          "For part (b), estimate calls with {{w >= 50}} using sub-width {{70 - 50 = 20}} times `FD = 0.6` (`12` calls).",
          "Remember there are TWO orders (short then long, OR long then short) over denominator {{50 * 49 = 2450}}.",
        ],
        strategy: "Recover table and partial slice from histogram, then sum both orders without replacement",
      },
    ],
  },
];
