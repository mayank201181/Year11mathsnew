import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "vectors-sets-stats-m1",
    title: "MCQ Paper 1 — Core Foundations & Notation",
    questions: [
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q01",
        question:
          "Given the column vectors {{p = col(3, -2)}} and {{q = col(-1, 5)}}, work out {{2p - 3q}}.",
        options: ["{{col(9, 11)}}", "{{col(3, -19)}}", "{{col(3, 11)}}", "{{col(9, -19)}}"],
        answerIndex: 3,
        explanation:
          "{{2p = col(6, -4)}} and {{3q = col(-3, 15)}}. Subtracting component-by-component gives {{col(6 - (-3), -4 - 15) = col(9, -19)}}. {{col(3, -19)}} comes from forgetting that {{6 - (-3) = +9}}.",
        difficulty: "warmup",
        guideRef: "vector-geometry-proofs",
        hints: ["First multiply {{p}} by 2 and {{q}} by 3.", "Watch the double negative in the horizontal component: {{6 - (-3)}}."],
        strategy: "Work component by component",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q02",
        question:
          "Find the magnitude (length) of the column vector {{v = col(-8, 15)}}.",
        options: ["{{13}}", "{{7}}", "{{17}}", "{{23}}"],
        answerIndex: 2,
        explanation:
          "By Pythagoras, {{|v| = sqrt((-8)^2 + 15^2) = sqrt(64 + 225) = sqrt(289) = 17}}. {{7}} comes from subtracting {{15 - 8}} and {{23}} from adding {{8 + 15}}: each component must be squared before adding and square-rooting. (Typing {{-8^2 = -64}} gives {{sqrt(161)}}, which is not a whole number.)",
        difficulty: "warmup",
        guideRef: "vector-geometry-proofs",
        hints: ["Use Pythagoras' theorem {{sqrt(x^2 + y^2)}}.", "Remember squaring {{-8}} gives {{+64}}, not {{-64}}."],
        strategy: "Apply 2D Pythagoras",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q03",
        question:
          "In triangle {{OAB}}, {{OA = a}} and {{OB = b}}. Point {{P}} lies on {{AB}} such that {{AP : PB = 3 : 2}}. Express {{OP}} in terms of {{a}} and {{b}}.",
        options: ["{{(3/5)a + (2/5)b}}", "{{a + (3/2)(b - a)}}", "{{(2/5)a - (3/5)b}}", "{{(2/5)a + (3/5)b}}"],
        answerIndex: 3,
        explanation:
          "{{AB = b - a}} and {{AP = (3/5)AB}} since there are {{3 + 2 = 5}} parts altogether. Thus {{OP = OA + AP = a + (3/5)(b - a)=(2/5)a + (3/5)b}}. Using {{3/2}} instead of {{3/5}} divides by the second ratio part rather than the total parts.",
        difficulty: "core",
        guideRef: "vector-geometry-proofs",
        hints: [
          "First find {{AB}} in terms of {{a}} and {{b}}.",
          "With ratio {{3 : 2}}, {{AP}} is {{3/5}} of {{AB}}, then use {{OP = OA + AP}}.",
        ],
        strategy: "Route nose-to-tail through A",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q04",
        question:
          "Given {{ξ = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10}}}, {{A = {2, 3, 5, 7}}}, and {{B = {1, 3, 5, 7, 9}}}, find {{n(A' ∩ B)}}.",
        options: ["{{6}}", "{{3}}", "{{2}}", "{{5}}"],
        answerIndex: 2,
        explanation:
          "{{A' ∩ B}} means elements in {{B}} that are NOT in {{A}}. Removing {{3, 5, 7}} from {{B}} leaves `{1, 9}`, which contains {{2}} elements. {{3}} is {{n(A ∩ B)}}, the trap of ignoring the complement dash.",
        difficulty: "warmup",
        guideRef: "sets-venn-diagrams",
        hints: ["{{A'}} means not in {{A}}, and {{∩}} means in both.", "Which members of {{B}} are NOT prime numbers in {{A}}?"],
        strategy: "Filter elements step by step",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q05",
        question:
          "In a universal set {{ξ}} with {{n(ξ) = 45}}, {{n(A) = 24}}, {{n(B) = 19}}, and {{n((A ∪ B)') = 8}}. Find {{n(A ∩ B)}}.",
        options: ["{{8}}", "{{2}}", "{{6}}", "{{14}}"],
        answerIndex: 2,
        explanation:
          "Since {{8}} elements lie outside both sets, {{n(A ∪ B)=45 - 8 = 37}}. By inclusion–exclusion, {{n(A ∩ B)=24 + 19 - 37 = 6}}. {{2}} is the trap of computing {{45 - (24 + 19)}} while forgetting the {{8}} outside.",
        difficulty: "core",
        guideRef: "sets-venn-diagrams",
        hints: [
          "First subtract the {{8}} outside elements from {{45}} to get {{n(A ∪ B)}}.",
          "Now use {{n(A)+n(B)-n(A ∩ B)=n(A ∪ B)}}.",
        ],
        strategy: "Inclusion–exclusion with outside region",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q06",
        question:
          "Which set notation represents the region of a Venn diagram containing the elements that belong to set {{P}} **only** (in {{P}}, and not in {{Q}})?",
        options: ["{{(P ∩ Q)'}}", "{{P ∩ Q'}}", "{{P ∪ Q'}}", "{{P' ∩ Q}}"],
        answerIndex: 1,
        explanation:
          "\"In {{P}} AND not in {{Q}}\" translates directly to {{P ∩ Q'}}. {{(P ∩ Q)'}} means everything outside the central lens (including outside {{P}} altogether), which is a classic Venn shading trap.",
        difficulty: "warmup",
        guideRef: "sets-venn-diagrams",
        hints: ["Replace 'AND' with {{∩}} and 'not in Q' with {{Q'}}."],
        strategy: "Translate English connectives to set symbols",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q07",
        question:
          "A bag contains 5 red beads and 3 green beads. Two beads are taken at random **without replacement**. Find the probability that both beads are red.",
        options: ["{{25/64}}", "{{9/15}}", "{{5/14}}", "{{5/16}}"],
        answerIndex: 2,
        explanation:
          "First bead red is {{5/8}}; with one red removed, 4 red remain out of 7 beads, so {{(5/8) * (4/7) = 20/56 = 5/14}}. {{25/64}} assumes replacement ({{(5/8)^2}}), and {{5/16}} reduces the numerator to 4 while forgetting to reduce the denominator from 8 to 7.",
        difficulty: "core",
        guideRef: "conditional-probability-trees",
        hints: [
          "There are 8 beads at the start.",
          "After picking 1 red bead without replacement, how many red beads and how many total beads remain?",
        ],
        strategy: "Update both numerator and denominator",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q08",
        question:
          "A pouch holds 4 white counters and 5 black counters. Two counters are drawn at random **without replacement**. What is the probability of getting **one counter of each colour**?",
        options: ["{{40/81}}", "{{4/9}}", "{{5/18}}", "{{5/9}}"],
        answerIndex: 3,
        explanation:
          "There are TWO valid orders — White then Black OR Black then White: {{(4/9)*(5/8) + (5/9)*(4/8) = 20/72 + 20/72 = 40/72 = 5/9}}. {{5/18}} ({{20/72}}) is the classic Edexcel trap of calculating only WB and forgetting BW.",
        difficulty: "core",
        guideRef: "conditional-probability-trees",
        hints: [
          "List the two possible orders that give one white and one black.",
          "Work out {{P(WB) + P(BW)}} using denominators 9 then 8.",
        ],
        strategy: "Sum both orders (WB + BW)",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q09",
        question:
          "In a group of 60 students, 25 play tennis, 30 swim, and 10 both play tennis and swim. Given that a randomly chosen student swims, what is the probability that this student also plays tennis?",
        options: ["{{2/11}}", "{{1/3}}", "{{2/5}}", "{{1/6}}"],
        answerIndex: 1,
        explanation:
          "\"Given that the student swims\" restricts the denominator to the {{30}} swimmers, of whom {{10}} also play tennis: {{P(T | S) = 10/30 = 1/3}}. {{1/6}} ({{10/60}}) wrongly uses the entire group instead of the condition.",
        difficulty: "core",
        guideRef: "conditional-probability-trees",
        hints: [
          "Conditional probability restricts the sample space to the 30 swimmers.",
          "Divide {{n(\"tennis and swim\")}} by {{n(\"swim\")}}.",
        ],
        strategy: "Restrict denominator to the given set",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q10",
        question:
          "In a cumulative frequency table, the class {{20 < t <= 35}} has cumulative frequency {{48}}. Which point should be plotted on the cumulative frequency graph for this row?",
        options: ["{{(27.5, 48)}}", "{{(15, 48)}}", "{{(35, 48)}}", "{{(20, 48)}}"],
        answerIndex: 2,
        explanation:
          "Cumulative frequency counts values less than or equal to the **upper class boundary**, so plot at {{(35, 48)}}. {{(27.5, 48)}} uses the midpoint — midpoints are for grouped mean, never cumulative frequency!",
        difficulty: "warmup",
        guideRef: "cumulative-frequency-quartiles",
        hints: ["Cumulative frequency answers 'how many are ≤ the upper limit?'."],
        strategy: "Plot CF at upper boundaries",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q11",
        question:
          "A cumulative frequency curve is drawn for {{120}} sunflowers. Reading across gives {{Q_1 = 18}} cm and {{Q_3 = 43}} cm. What is the interquartile range, and at what cumulative frequency value was {{Q_3}} read?",
        options: ["IQR = {{25}} cm, read at CF = {{90}}", "IQR = {{25}} cm, read at CF = {{30}}", "IQR = {{61}} cm, read at CF = {{90}}", "IQR = {{25}} cm, read at CF = {{75}}"],
        answerIndex: 0,
        explanation:
          "{{IQR = Q_3 - Q_1 = 43 - 18 = 25}} cm, and {{Q_3}} sits three-quarters of the way up {{N = 120}}, which is {{(3/4) * 120 = 90}}. Reading at CF = {{75}} confuses {{75%}} of {{120}} with the raw number {{75}}!",
        difficulty: "core",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "{{IQR = Q_3 - Q_1}}.",
          "Three-quarters of {{120}} is NOT {{75}} — calculate {{0.75 * 120}}.",
        ],
        strategy: "Take 3N/4 of the actual total N",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q12",
        question:
          "Masses {{m}} (kg) of 20 suitcases: {{0 < m <= 10}} ({{f = 5}}), {{10 < m <= 20}} ({{f = 9}}), {{20 < m <= 40}} ({{f = 6}}). Work out an estimate for the mean mass.",
        options: ["{{113.3}} kg", "{{23.5}} kg", "{{15}} kg", "{{17}} kg"],
        answerIndex: 3,
        explanation:
          "Midpoints are {{5}}, {{15}}, and {{30}}. Then {{sum(f * x) = 5(5) + 9(15) + 6(30) = 25 + 135 + 180 = 340}}. Dividing by total frequency {{20}} gives {{340 / 20 = 17}} kg. {{113.3}} kg comes from dividing {{340}} by {{3}} rows instead of {{20}} suitcases!",
        difficulty: "core",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Find each interval's midpoint ({{5}}, {{15}}, and {{30}} — notice the third class has width 20!).",
          "Divide {{sum(f * x)}} by total frequency {{20}}.",
        ],
        strategy: "Multiply midpoints by frequencies",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q13",
        question:
          "In a grouped table for a histogram, the class {{15 <= t < 35}} has frequency {{50}}. What is its **Frequency Density**?",
        options: ["{{1.43}}", "{{50}}", "{{2.0}}", "{{2.5}}"],
        answerIndex: 3,
        explanation:
          "Class width is {{35 - 15 = 20}}, so {{FD = 50 / 20 = 2.5}}. {{1.43}} ({{50/35}}) divides by the upper bound instead of the class width.",
        difficulty: "warmup",
        guideRef: "histograms-frequency-density",
        hints: ["First find the class width {{35 - 15}}, then divide frequency by class width."],
        strategy: "FD = Frequency ÷ Class Width",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q14",
        question:
          "On a histogram, the bar for {{20 <= m < 45}} has a Frequency Density of {{1.8}}. How many items lie in this class?",
        options: ["{{13.9}}", "{{45}}", "{{81}}", "{{36}}"],
        answerIndex: 1,
        explanation:
          "Frequency equals bar area = {{Width * FD = (45 - 20) * 1.8 = 25 * 1.8 = 45}}. {{36}} multiplies by the lower bound {{20}}, and {{13.9}} divides {{25 / 1.8}} instead of multiplying.",
        difficulty: "warmup",
        guideRef: "histograms-frequency-density",
        hints: ["In a histogram, area of bar = class width × frequency density."],
        strategy: "Area = Width × FD",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q15",
        question:
          "In a histogram, the interval {{10 <= x < 25}} contains {{36}} items. Estimate how many items lie in the sub-interval {{15 <= x < 25}}.",
        options: ["{{36}}", "{{12}}", "{{21.6}}", "{{24}}"],
        answerIndex: 3,
        explanation:
          "The class width is {{25 - 10 = 15}}, so {{FD = 36 / 15 = 2.4}}. The sub-interval {{15 <= x < 25}} has width {{10}}, giving {{10 * 2.4 = 24}} items (two-thirds of the bar). {{12}} finds {{10 <= x < 15}} instead.",
        difficulty: "core",
        guideRef: "histograms-frequency-density",
        hints: [
          "Find the Frequency Density of {{10 <= x < 25}} (or notice what fraction of width {{15}} is spanned by {{15}} to {{25}}).",
          "Multiply width {{10}} by the Frequency Density.",
        ],
        strategy: "Take proportional bar area",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q16",
        question:
          "Point {{A}} has position vector {{OA = col(4, -3)}} and the displacement vector from {{A}} to {{B}} is {{AB = col(-7, 9)}}. What is the position vector {{OB}}?",
        options: ["{{col(-3, 6)}}", "{{col(11, -12)}}", "{{col(-11, 12)}}", "{{col(-3, -12)}}"],
        answerIndex: 0,
        explanation:
          "Routing nose-to-tail gives {{OB = OA + AB = col(4 + (-7), -3 + 9) = col(-3, 6)}}. {{col(-11, 12)}} computes {{AB - OA}} and {{col(11, -12)}} computes {{OA - AB}}, reversing the vector addition.",
        difficulty: "warmup",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Route from {{O}} to {{B}} via {{A}}: {{OB = OA + AB}}.",
          "Add the horizontal components {{4 + (-7)}} and the vertical components {{-3 + 9}}.",
        ],
        strategy: "Add position and displacement vectors nose-to-tail",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q17",
        question:
          "Let {{ξ = {1, 2, 3, 4, 5, 6}}}, {{E = {2, 4, 6}}}, and {{O = {1, 3, 5}}}. Which statement correctly describes the intersection {{E ∩ O}} and its cardinality {{n(E ∩ O)}}?",
        options: [
          "{{E ∩ O = {0}}} and {{n(E ∩ O) = 0}}",
          "{{E ∩ O = ∅}} and {{n(E ∩ O) = 0}}",
          "{{E ∩ O = ∅}} and {{n(E ∩ O) = 1}}",
          "{{E ∩ O = {0}}} and {{n(E ∩ O) = 1}}",
        ],
        answerIndex: 1,
        explanation:
          "Even numbers {{E}} and odd numbers {{O}} have no elements in common, so their intersection is the empty set {{∅}} with cardinality {{n(∅) = 0}}. Writing `{0}` is a classic error because zero is itself an element, so `{0}` has cardinality {{1}}.",
        difficulty: "warmup",
        guideRef: "sets-venn-diagrams",
        hints: [
          "Check whether any number belongs to both {{E}} and {{O}}.",
          "Remember the empty set is written {{∅}}, never `{0}`.",
        ],
        strategy: "Distinguish empty set ∅ from {0}",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q18",
        question:
          "A biased spinner lands on Blue with probability {{0.35}} and on Red otherwise. The spinner is spun twice independently. What is the probability that it lands on **Red** both times?",
        options: ["{{0.4225}}", "{{0.1225}}", "{{1.30}}", "{{0.8775}}"],
        answerIndex: 0,
        explanation:
          "Branches from the same node sum to {{1}}, so {{P(\"Red\") = 1 - 0.35 = 0.65}}. Multiplying along the Red-then-Red branch gives {{0.65 * 0.65 = 0.4225}}. {{1.30}} wrongly adds {{0.65 + 0.65}}, and {{0.8775}} is {{1 - 0.35^2}}, the probability of at least one Red.",
        difficulty: "warmup",
        guideRef: "conditional-probability-trees",
        hints: [
          "First find {{P(\"Red\") = 1 - 0.35}}.",
          "Multiply along the branch for Red AND Red.",
        ],
        strategy: "Complement at node, then multiply along branches",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q19",
        question:
          "A frequency table for waiting times {{t}} (minutes) begins with {{10 < t <= 20}} ({{f = 9}}) followed by {{20 < t <= 30}} ({{f = 14}}). Which first three points should be plotted to start the cumulative frequency graph?",
        options: [
          "{{(10, 0)}}, {{(20, 9)}}, {{(30, 23)}}",
          "{{(0, 0)}}, {{(20, 9)}}, {{(30, 23)}}",
          "{{(10, 0)}}, {{(20, 9)}}, {{(30, 14)}}",
          "{{(10, 0)}}, {{(15, 9)}}, {{(25, 23)}}",
        ],
        answerIndex: 0,
        explanation:
          "A cumulative frequency curve starts at `(lowest boundary, 0) = (10, 0)` and plots running totals at upper class boundaries: {{(20, 9)}} and {{(30, 9 + 14) = (30, 23)}}. Plotting {{(0, 0)}} ignores the lowest boundary {{10}}, and {{(30, 14)}} forgets to add the previous {{9}}.",
        difficulty: "warmup",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Start at `(lowest boundary, 0)`, which is {{(10, 0)}} rather than {{(0, 0)}}.",
          "Plot running totals at the upper boundaries {{20}} and {{30}}.",
        ],
        strategy: "Anchor at lowest boundary, accumulate at upper bounds",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m1-q20",
        question:
          "On a histogram, a bar starting at {{x = 12}} represents a frequency of {{45}} and is drawn with a Frequency Density of {{2.5}}. What is the **upper boundary** of this class interval?",
        options: ["{{18}}", "{{30}}", "{{57}}", "{{112.5}}"],
        answerIndex: 1,
        explanation:
          "Rearranging `Frequency = Class Width × FD` gives {{Class Width = 45 / 2.5 = 18}}. Adding this width to the lower boundary {{12}} yields the upper boundary {{12 + 18 = 30}}. Stopping at {{18}} gives only the class width, while {{57}} wrongly adds the raw frequency {{45}} to {{12}}.",
        difficulty: "core",
        guideRef: "histograms-frequency-density",
        hints: [
          "Find the class width first using `Class Width = Frequency ÷ FD`.",
          "Add that class width to the starting boundary {{12}}.",
        ],
        strategy: "Recover class width from Area ÷ FD",
      },
    ],
  },
  {
    id: "vectors-sets-stats-m2",
    title: "MCQ Paper 2 — Multi-Step Higher Exam Traps",
    questions: [
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q01",
        question:
          "Relative to origin {{O}}, {{OA = 2a + b}} and {{OB = 5a - 3b}}. Find {{AB}} in terms of {{a}} and {{b}}.",
        options: ["{{-3a + 4b}}", "{{7a - 2b}}", "{{3a - 2b}}", "{{3a - 4b}}"],
        answerIndex: 3,
        explanation:
          "{{AB = OB - OA = (5a - 3b)-(2a + b)=3a - 4b}}. {{-3a + 4b}} computes {{OA - OB}} (actually {{BA}}), and {{3a - 2b}} forgets to distribute the minus sign onto {{+b}}.",
        difficulty: "core",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Use {{AB = OB - OA}} (destination minus start).",
          "Put brackets around {{(2a + b)}} before subtracting.",
        ],
        strategy: "Destination minus start with brackets",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q02",
        question: "Which of the following vectors is parallel to {{6a - 9b}}?",
        options: ["{{3a - 6b}}", "{{4a - 6b}}", "{{6a + 9b}}", "{{9a - 6b}}"],
        answerIndex: 1,
        explanation:
          "Factorising gives {{6a - 9b = 3(2a - 3b)}} and {{4a - 6b = 2(2a - 3b) = (2/3)(6a - 9b)}}, a non-zero scalar multiple so they are parallel. None of the other vectors share the {{2 : -3}} coefficient ratio.",
        difficulty: "core",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Factorise {{6a - 9b = 3(2a - 3b)}}.",
          "Look for another scalar multiple of {{(2a - 3b)}}.",
        ],
        strategy: "Factorise to reveal direction vector",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q03",
        question:
          "In parallelogram {{ABCD}}, {{AB = p}} and {{AD = q}}. {{M}} is the midpoint of {{BC}}. Express {{AM}} in terms of {{p}} and {{q}}.",
        options: ["{{(1/2)p + q}}", "{{p + (1/2)q}}", "{{p - (1/2)q}}", "{{(1/2)(p + q)}}"],
        answerIndex: 1,
        explanation:
          "Opposite sides of a parallelogram are equal and parallel, so {{BC = AD = q}} and {{BM = (1/2)q}}. Routing {{A -> B -> M}} gives {{AM = p + (1/2)q}}. {{(1/2)(p + q)}} finds the midpoint of diagonal {{AC}} instead of side {{BC}}.",
        difficulty: "core",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Sketch parallelogram {{ABCD}} in order round the perimeter so {{BC}} is parallel to {{AD}}.",
          "Use {{AM = AB + BM}}.",
        ],
        strategy: "Label vertices cyclically around the polygon",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q04",
        question:
          "Sets {{A}} and {{B}} satisfy {{A ⊂ B}} inside {{ξ}}, with {{n(A) = 9}}, {{n(B) = 21}}, and {{n(ξ) = 30}}. What are {{n(A ∪ B)}} and {{n(A ∩ B)}}?",
        options: ["{{n(A ∪ B) = 30}} and {{n(A ∩ B) = 0}}", "{{n(A ∪ B) = 12}} and {{n(A ∩ B) = 9}}", "{{n(A ∪ B) = 21}} and {{n(A ∩ B) = 12}}", "{{n(A ∪ B) = 21}} and {{n(A ∩ B) = 9}}"],
        answerIndex: 3,
        explanation:
          "{{A ⊂ B}} means circle {{A}} sits completely inside circle {{B}}. Therefore every member of {{A}} is already in {{B}}, giving {{A ∪ B = B}} ({{n = 21}}) and {{A ∩ B = A}} ({{n = 9}}). {{12}} is {{n(B ∩ A')}}, the ring around {{A}}.",
        difficulty: "core",
        guideRef: "sets-venn-diagrams",
        hints: [
          "{{A ⊂ B}} means {{A}} is a subset completely inside {{B}}.",
          "Draw circle {{A}} wholly inside circle {{B}} and inspect their union and overlap.",
        ],
        strategy: "Draw concentric circles for subsets",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q05",
        question:
          "In a 2-set Venn diagram with {{n(ξ) = 40}}, the '{{A}} only' region has {{2x + 1}} elements, {{A ∩ B}} has {{x}} elements, '{{B}} only' has {{3x - 4}} elements, and {{7}} elements lie outside both circles. Find {{n(A)}}.",
        options: ["{{6}}", "{{19}}", "{{13}}", "{{25}}"],
        answerIndex: 1,
        explanation:
          "Summing all four disjoint regions gives {{(2x + 1) + x + (3x - 4) + 7 = 40 => 6x + 4 = 40 => x = 6}}. Crucially, {{n(A)}} includes BOTH '{{A}} only' and the overlap: {{(2(6) + 1) + 6 = 13 + 6 = 19}}. Stopping at {{x = 6}} or '{{A}} only' = {{13}} loses the final mark!",
        difficulty: "core",
        guideRef: "sets-venn-diagrams",
        hints: [
          "Sum all four regions equal to {{40}} to find {{x}}.",
          "Careful: {{n(A)}} is the whole of circle {{A}}, which is {{(2x + 1) + x}}.",
        ],
        strategy: "Answer for the whole set requested, not just x",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q06",
        question: "Which expression is identically equal to {{(A ∪ B)'}} for all sets {{A}} and {{B}}?",
        options: ["{{A' ∩ B'}}", "{{A ∩ B'}}", "{{(A ∩ B)'}}", "{{A' ∪ B'}}"],
        answerIndex: 0,
        explanation:
          "Outside {{A ∪ B}} means an element is in **neither** {{A}} **nor** {{B}} — i.e. NOT in {{A}} **AND** NOT in {{B}}, written {{A' ∩ B'}} (De Morgan's Law). {{A' ∪ B'}} equals {{(A ∩ B)'}}, which includes the 'only' crescents.",
        difficulty: "core",
        guideRef: "sets-venn-diagrams",
        hints: [
          "{{(A ∪ B)'}} is the region completely outside both circles.",
          "Must an element there fail {{A}} AND fail {{B}}, or just one of them?",
        ],
        strategy: "Test regions against verbal meaning",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q07",
        question:
          "Whether it rains on Saturday is independent of Sunday. Given {{P(\"rain Saturday\") = 0.3}} and {{P(\"rain Sunday\") = 0.4}}, find the probability that it rains on **at least one** of the two days.",
        options: ["{{0.58}}", "{{0.46}}", "{{0.12}}", "{{0.70}}"],
        answerIndex: 0,
        explanation:
          "{{P(\"at least one rainy day\") = 1 - P(\"dry both days\") = 1 - (0.7 * 0.6) = 1 - 0.42 = 0.58}}. Adding {{0.3 + 0.4 = 0.70}} double-counts the {{0.3 * 0.4 = 0.12}} weekend when it rains on **both** days!",
        difficulty: "core",
        guideRef: "conditional-probability-trees",
        hints: [
          "What is the probability of NO rain on Saturday AND NO rain on Sunday?",
          "Use {{1 - P(\"neither day\")}}.",
        ],
        strategy: "Use 1 − P(none)",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q08",
        question:
          "A deck of 10 cards consists of 4 Aces and 6 Kings. Three cards are dealt without replacement. Find the probability that **at least one** of the three cards is an Ace.",
        options: ["{{98/125}}", "{{29/30}}", "{{5/6}}", "{{1/6}}"],
        answerIndex: 2,
        explanation:
          "The opposite of 'at least one Ace' is 'all 3 cards are Kings': {{P(KKK) = (6/10) * (5/9) * (4/8) = 120/720 = 1/6}}. Subtracting from {{1}} gives {{1 - 1/6 = 5/6}}. {{98/125}} wrongly uses replacement ({{1 - 0.6^3}}).",
        difficulty: "challenge",
        guideRef: "conditional-probability-trees",
        hints: [
          "Don't list 7 branches — find {{P(\"zero Aces\") = P(\"all 3 Kings\")}} instead!",
          "Multiply the three dependent King probabilities: {{(6/10) * (5/9) * (4/8)}}.",
          "Subtract that product from {{1}}.",
        ],
        strategy: "Complement rule on multi-stage tree",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q09",
        question:
          "On any school morning, the probability Sam's bus is late is {{0.2}}. If the bus is late, the probability Sam misses assembly is {{0.7}}; if the bus is on time, the probability Sam misses assembly is {{0.1}}. Find the overall probability Sam misses assembly.",
        options: ["{{0.22}}", "{{0.30}}", "{{0.80}}", "{{0.14}}"],
        answerIndex: 0,
        explanation:
          "Sam can miss assembly via two mutually exclusive paths: (bus late AND misses) OR (bus on time AND misses) = {{0.2 * 0.7 + 0.8 * 0.1 = 0.14 + 0.08 = 0.22}}. {{0.14}} forgets the second branch where the bus is on time.",
        difficulty: "core",
        guideRef: "conditional-probability-trees",
        hints: [
          "If {{P(\"late\") = 0.2}}, then {{P(\"on time\") = 0.8}}.",
          "Sum the two branches ending in 'misses assembly'.",
        ],
        strategy: "Law of total probability across tree branches",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q10",
        question:
          "A cumulative frequency curve for the heights of {{80}} trees passes through {{(12, 54)}}, where height is in metres. Estimate how many trees are **taller than** {{12}} m.",
        options: ["{{54}}", "{{34}}", "{{68}}", "{{26}}"],
        answerIndex: 3,
        explanation:
          "Cumulative frequency {{54}} means {{54}} trees have height **{{12}} m or less**. Therefore {{80 - 54 = 26}} trees are taller than {{12}} m. Answering {{54}} forgets to subtract from the total {{N = 80}}.",
        difficulty: "core",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "The vertical axis counts trees *up to* {{12}} m.",
          "Subtract {{54}} from the total number of trees ({{80}}).",
        ],
        strategy: "Subtract CF(k) from N for 'above k'",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q11",
        question:
          "In a mock exam, Set A had median {{68%}} and {{IQR = 11%}}, while Set B had median {{68%}} and {{IQR = 24%}}. Which statement earns full marks when comparing the two sets?",
        options: ["Both sets achieved the same average mark (68%), and Set A's marks were more consistent (smaller IQR).", "Set B performed better overall because its IQR of 24% is higher than 11%.", "Both sets achieved the same average mark, and Set A's marks are more accurate.", "Set B's marks were more consistent because 24% covers a wider range of students."],
        answerIndex: 0,
        explanation:
          "Median measures central average (equal at {{68%}}), while IQR measures spread of the middle {{50%}}: a **smaller** IQR ({{11% < 24%}}) means **less spread / more consistent** marks. 'More accurate' says nothing about spread: accuracy means closeness to a true value.",
        difficulty: "core",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Does a smaller IQR mean scores are closer together or further apart?",
          "Use 'more consistent' for spread — never 'more accurate'.",
        ],
        strategy: "Compare median (average) + IQR (consistency)",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q12",
        question:
          "Lengths {{L}} of beetles, measured to the nearest millimetre, are grouped as `10–14` ({{f = 8}}) and `15–19` ({{f = 12}}). At what horizontal value should cumulative frequency {{8}} be plotted?",
        options: ["{{14.5}}", "{{15}}", "{{14}}", "{{12}}"],
        answerIndex: 0,
        explanation:
          "Because lengths were rounded to the nearest mm, `10–14` actually represents the continuous interval {{9.5 <= L < 14.5}}, whose upper class boundary is {{14.5}}. Plotting at {{14}} ignores the rounding gap between {{14}} and {{15}}.",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Notice the gap between `14` and `15` for continuous lengths rounded to the nearest mm.",
          "Expand `10–14` to its true continuous interval boundaries.",
          "What is the upper bound of values that round down to `14`?",
        ],
        strategy: "Close gaps using continuous class boundaries",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q13",
        question:
          "An incomplete histogram has no scale on its Frequency Density axis. The bar for {{0 <= x < 10}} represents frequency {{25}} and is drawn {{5}} cm tall. The bar for {{10 <= x < 25}} is drawn {{4}} cm tall. Find the frequency of {{10 <= x < 25}}.",
        options: ["{{20}}", "{{30}}", "{{60}}", "{{37.5}}"],
        answerIndex: 1,
        explanation:
          "For {{0 <= x < 10}}, {{FD = 25 / 10 = 2.5}}, which is drawn {{5}} cm tall (scale: {{2}} cm per {{1}} unit of FD). Thus {{4}} cm corresponds to {{FD = 2.0}}, giving frequency {{(25 - 10) * 2.0 = 15 * 2.0 = 30}}. {{20}} forgets that the second bar is {{15}} units wide rather than {{10}}.",
        difficulty: "core",
        guideRef: "histograms-frequency-density",
        hints: [
          "Use the first bar to find its Frequency Density ({{25 / 10 = 2.5}}) and compare with {{5}} cm.",
          "Find the Frequency Density of the {{4}} cm bar, then multiply by width {{25 - 10 = 15}}.",
        ],
        strategy: "Calibrate the unlabelled FD axis from the known bar",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q14",
        question:
          "A histogram consists of three bars: {{0 <= t < 10}} (`FD = 1.4`), {{10 <= t < 20}} (`FD = 3.2`), and {{20 <= t < 40}} (`FD = 0.7`). Estimate the **median** value of {{t}}.",
        options: ["{{20}}", "{{15}}", "{{19.4}}", "{{16.25}}"],
        answerIndex: 1,
        explanation:
          "Bar areas (frequencies) are {{10(1.4) = 14}}, {{10(3.2) = 32}}, and {{20(0.7) = 14}}, giving total {{N = 60}}. The median sits at area {{60 / 2 = 30}}. Subtracting the first bar leaves {{30 - 14 = 16}} needed inside {{10 <= t < 20}}, which takes width {{16 / 3.2 = 5}}, so {{t = 10 + 5 = 15}}.",
        difficulty: "challenge",
        guideRef: "histograms-frequency-density",
        hints: [
          "Find all three bar areas to get total frequency {{N}}, then halve {{N}}.",
          "Subtract the first bar's area (`14`) from `N/2 = 30`.",
          "Divide the remaining needed area (`16`) by `FD = 3.2` and add to `t = 10`.",
        ],
        strategy: "Slice histogram area at N/2",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q15",
        question:
          "Given column vectors {{a = col(4, -3)}} and {{b = col(-2, k)}}, and {{2a + b = col(6, 5)}}, find the value of {{k}}.",
        options: ["{{-1}}", "{{2}}", "{{11}}", "{{8}}"],
        answerIndex: 2,
        explanation:
          "Looking at the vertical components: {{2(-3) + k = 5 => -6 + k = 5 => k = 11}}. {{-1}} comes from doing {{5 - 6}} instead of {{5 - (-6)}}.",
        difficulty: "warmup",
        guideRef: "vector-geometry-proofs",
        hints: ["Set up an equation from the bottom component: {{2(-3) + k = 5}}."],
        strategy: "Equate corresponding vector components",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q16",
        question:
          "In a universal set {{ξ}} with {{n(ξ) = 55}}, sets {{A}} and {{B}} satisfy {{n(A) = 27}}, {{n(B) = 24}}, and {{n(A ∩ B) = 13}}. Find {{n((A ∩ B)')}}.",
        options: ["{{17}}", "{{25}}", "{{38}}", "{{42}}"],
        answerIndex: 3,
        explanation:
          "{{(A ∩ B)'}} means everything in {{ξ}} **outside** the intersection {{A ∩ B}}, so {{n((A ∩ B)')=n(ξ) - n(A ∩ B)=55 - 13 = 42}}. {{17}} computes {{n((A ∪ B)')}}, confusing the complement of the intersection with the complement of the union, while {{25}} forgets the {{17}} elements outside both circles.",
        difficulty: "core",
        guideRef: "sets-venn-diagrams",
        hints: [
          "Recall that for any set {{X}}, {{n(X') = n(ξ) - n(X)}}.",
          "Here {{X = A ∩ B}} — do not confuse {{(A ∩ B)'}} with {{(A ∪ B)'}}!",
        ],
        strategy: "Use n(X′) = n(ξ) − n(X) directly",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q17",
        question:
          "In a survey of 50 pupils, 22 play hockey, 18 play rugby, and 6 play both sports. Given that a randomly chosen pupil does **not** play rugby, find the probability that this pupil plays hockey.",
        options: ["{{11/16}}", "{{8/25}}", "{{1/2}}", "{{3/16}}"],
        answerIndex: 2,
        explanation:
          "There are {{50 - 18 = 32}} pupils who do NOT play rugby. Among them, {{22 - 6 = 16}} play hockey only, giving {{P(H | R') = 16 / 32 = 1/2}}. {{11/16}} (`22/32`) forgets to remove the {{6}} pupils who play both sports, while {{8/25}} (`16/50`) wrongly divides by all {{50}} pupils.",
        difficulty: "core",
        guideRef: "conditional-probability-trees",
        hints: [
          "First find how many pupils do NOT play rugby: {{50 - 18}}.",
          "Of those pupils, how many play hockey (i.e. hockey only, excluding the {{6}} who also play rugby)?",
        ],
        strategy: "Restrict both numerator and denominator to the complement R′",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q18",
        question:
          "A cumulative frequency curve for the reaction times of {{120}} drivers passes through {{(0.4, 27)}} and {{(0.7, 99)}}, where time is in seconds. Estimate the **percentage** of drivers with a reaction time between {{0.4}} s and {{0.7}} s.",
        options: ["{{72%}}", "{{82.5%}}", "{{40%}}", "{{60%}}"],
        answerIndex: 3,
        explanation:
          "The number of drivers between {{0.4}} s and {{0.7}} s is {{99 - 27 = 72}}. Converting to a percentage of {{120}} gives {{(72 / 120) * 100% = 60%}}. Answering {{72%}} reports the raw count {{72}} as if the total were {{100}}, and {{82.5%}} forgets to subtract the {{27}} drivers below {{0.4}} s.",
        difficulty: "core",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Subtract the two cumulative frequencies {{99 - 27}} to find the count in that interval.",
          "Divide that count by total drivers {{120}} and multiply by {{100}}.",
        ],
        strategy: "Difference cumulative frequencies, then express over N",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q19",
        question:
          "In a histogram, the class {{10 <= m < 20}} has frequency {{30}} and the class {{20 <= m < 45}} also has frequency {{30}}. What is the ratio of the height of the first bar to the height of the second bar, in its simplest form?",
        options: ["{{1 : 1}}", "{{2 : 5}}", "{{5 : 2}}", "{{2 : 1}}"],
        answerIndex: 2,
        explanation:
          "Bar height equals Frequency Density: {{FD_1 = 30 / 10 = 3.0}} and {{FD_2 = 30 / 25 = 1.2}}. The ratio of heights is {{3.0 : 1.2 = 30 : 12 = 5 : 2}}. {{1 : 1}} assumes equal frequencies produce equal heights, while {{2 : 5}} gives the ratio of class widths ({{10 : 25}}) instead of inverting for heights.",
        difficulty: "core",
        guideRef: "histograms-frequency-density",
        hints: [
          "Calculate `FD = Frequency ÷ Class Width` for both classes.",
          "Simplify the ratio {{3.0 : 1.2}} to whole numbers.",
        ],
        strategy: "Compare Frequency Densities rather than raw frequencies",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m2-q20",
        question:
          "A histogram has no numbers on its Frequency Density axis. The bar {{0 <= v < 8}} represents {{28}} cars and is {{7}} cm tall. The bar {{8 <= v < 20}} is {{5}} cm tall. Estimate how many cars had a speed {{v}} in the interval {{12 <= v < 20}}.",
        options: ["{{30}}", "{{10}}", "{{20}}", "{{40}}"],
        answerIndex: 2,
        explanation:
          "For {{0 <= v < 8}}, {{FD = 28 / 8 = 3.5}}, drawn {{7}} cm tall, so {{2}} cm represents {{1}} unit of FD. Thus the {{5}} cm bar has {{FD = 5 / 2 = 2.5}}. The slice {{12 <= v < 20}} has width {{20 - 12 = 8}}, giving {{8 * 2.5 = 20}} cars. {{30}} counts the whole {{8 <= v < 20}} bar, and {{40}} wrongly uses height {{5}} cm directly as FD.",
        difficulty: "challenge",
        guideRef: "histograms-frequency-density",
        hints: [
          "Use the first bar to find {{FD = 28 / 8 = 3.5}} and match it to {{7}} cm to calibrate the vertical scale.",
          "Convert the {{5}} cm height of the second bar into its true Frequency Density (`2.5`).",
          "Multiply the sub-interval width {{20 - 12 = 8}} by `FD = 2.5`.",
        ],
        strategy: "Calibrate FD scale first, then slice the target bar",
      },
    ],
  },
  {
    id: "vectors-sets-stats-m3",
    title: "MCQ Paper 3 — Grade 8–9 Synthesis & Reasoning",
    questions: [
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q01",
        question:
          "In triangle {{OAB}}, {{OA = 3a}} and {{OB = 3b}}. Point {{M}} lies on {{OA}} with {{OM = a}}, and point {{N}} lies on {{OB}} with {{ON = b}}. Which geometric statement about {{MN}} and {{AB}} is completely true?",
        options: ["{{MN = a - b}} and {{AB = 3a - 3b}}.", "{{AB}} is parallel to {{MN}} and {{3}} times the length of {{MN}}.", "{{AB}} is parallel to {{MN}} and twice the length of {{MN}}.", "Points {{M}}, {{N}} and {{B}} are collinear."],
        answerIndex: 1,
        explanation:
          "{{MN = ON - OM = b - a}}, while {{AB = OB - OA = 3b - 3a = 3(b - a)=3 * MN}}. Because {{AB = 3 * MN}}, {{AB}} is parallel to {{MN}} and {{3}} times its length. Confusing {{NB = 2b}} with {{OB = 3b}} produces the factor-of-2 trap.",
        difficulty: "core",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Express both {{MN}} and {{AB}} in terms of {{a}} and {{b}}.",
          "Factorise {{AB}} and compare with {{MN}}.",
        ],
        strategy: "Compare factorised displacement vectors",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q02",
        question:
          "Points {{P}}, {{Q}}, and {{R}} lie in order on a straight line such that {{PQ = 6a - 4b}} and {{QR = 9a - 6b}}. Find the ratio {{PQ : PR}} in its simplest form.",
        options: ["{{3 : 5}}", "{{3 : 2}}", "{{2 : 5}}", "{{2 : 3}}"],
        answerIndex: 2,
        explanation:
          "Notice {{PQ = 2(3a - 2b)}} and {{QR = 3(3a - 2b)}}, so {{PR = PQ + QR = 5(3a - 2b)}}. Therefore {{PQ : PR = 2 : 5}}. {{2 : 3}} gives {{PQ : QR}}, forgetting that {{PR}} is the whole segment!",
        difficulty: "core",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Factorise {{PQ = 2(3a - 2b)}} and {{QR = 3(3a - 2b)}}.",
          "Remember the question asks for {{PQ : PR}}, where {{PR = PQ + QR}}.",
        ],
        strategy: "Express collinear segments in a common base vector",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q03",
        question:
          "The column vector {{v = col(k, -12)}} has magnitude {{|v| = 13}}, where {{k < 0}}. Find {{k}}.",
        options: ["{{-1}}", "{{-5}}", "{{5}}", "{{-25}}"],
        answerIndex: 1,
        explanation:
          "{{k^2 + (-12)^2 = 13^2 => k^2 + 144 = 169 => k^2 = 25}}. Since {{k < 0}}, {{k = -5}} (ignoring {{k < 0}} gives the positive root {{+5}}).",
        difficulty: "core",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Square both sides of {{sqrt(k^2 + (-12)^2) = 13}}.",
          "Take the negative square root since {{k < 0}}.",
        ],
        strategy: "Solve magnitude equation and check sign condition",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q04",
        question:
          "In a 3-set Venn diagram for sets {{A, B, C}}, {{n(A ∩ B ∩ C) = 4}}, {{n(A ∩ B) = 11}}, {{n(A ∩ C) = 9}}, and {{n(A) = 25}}. Find {{n(A ∩ B' ∩ C')}} (elements in {{A}} only).",
        options: ["{{1}}", "{{5}}", "{{9}}", "{{13}}"],
        answerIndex: 2,
        explanation:
          "Work outward from the centre {{4}}: '{{A}} and {{B}} only' = {{11 - 4 = 7}}, and '{{A}} and {{C}} only' = {{9 - 4 = 5}}. Subtracting all three overlapping parts inside {{A}} gives {{25 - (7 + 4 + 5) = 25 - 16 = 9}}. Doing {{25 - 11 - 9 = 5}} subtracts the centre {{4}} twice!",
        difficulty: "challenge",
        guideRef: "sets-venn-diagrams",
        hints: [
          "Put {{4}} in the central {{A ∩ B ∩ C}} region first.",
          "Subtract {{4}} from {{11}} and from {{9}} to get the two petals inside {{A}} (`7` and `5`).",
          "Subtract `7 + 4 + 5` from `n(A)=25`.",
        ],
        strategy: "Work from innermost 3-way intersection outward",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q05",
        question:
          "Let {{ξ = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12}}}, {{E = {\"even numbers\"}}}, and {{F = {\"factors of 12\"}}}. Find {{n(E ∪ F)}}.",
        options: ["{{12}}", "{{10}}", "{{8}}", "{{4}}"],
        answerIndex: 2,
        explanation:
          "{{E = {2, 4, 6, 8, 10, 12}}} ({{6}} elements) and {{F = {1, 2, 3, 4, 6, 12}}} ({{6}} elements), with overlap {{E ∩ F = {2, 4, 6, 12}}} ({{4}} elements). By inclusion–exclusion, {{n(E ∪ F) = 6 + 6 - 4 = 8}} (`{1, 2, 3, 4, 6, 8, 10, 12}`). {{12}} simply adds {{6 + 6}} without subtracting the overlap.",
        difficulty: "core",
        guideRef: "sets-venn-diagrams",
        hints: [
          "List all 6 factors of 12.",
          "Count distinct elements in {{E}} or {{F}} without double-counting `{2, 4, 6, 12}`.",
        ],
        strategy: "List members explicitly before counting",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q06",
        question:
          "Given {{n(ξ) = 60}}, {{n(A) = 32}}, {{n(B') = 25}}, and {{n(A ∩ B) = 18}}, find {{n((A ∪ B)')}}.",
        options: ["{{21}}", "{{11}}", "{{7}}", "{{49}}"],
        answerIndex: 1,
        explanation:
          "First deduce {{n(B)=60 - 25 = 35}} (don't use {{25}} as {{n(B)}}!). Then {{n(A ∪ B)=32 + 35 - 18 = 49}}, so {{n((A ∪ B)')=60 - 49 = 11}}. Using {{25}} directly as {{n(B)}} gives {{60 - (32 + 25 - 18) = 21}}.",
        difficulty: "core",
        guideRef: "sets-venn-diagrams",
        hints: [
          "Careful: you are given {{n(B')=25}}, so find {{n(B)=60 - 25}} first!",
          "Find {{n(A ∪ B)}}, then subtract from {{60}}.",
        ],
        strategy: "Convert complements before inclusion–exclusion",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q07",
        question:
          "A jar holds {{n}} sweets, of which {{3}} are lemon. Two sweets are chosen at random without replacement. Given that {{P(\"both sweets are lemon\") = 1/12}}, which quadratic equation must {{n}} satisfy?",
        options: ["{{n^2 - n - 72 = 0}}", "{{n^2 - 72 = 0}}", "{{n^2 + n - 72 = 0}}", "{{n^2 - n - 108 = 0}}"],
        answerIndex: 0,
        explanation:
          "{{P(\"both lemon\") = (3/n) * (2/(n - 1)) = 6 / (n(n - 1)) = 1/12}}. Cross-multiplying gives {{n(n - 1) = 72 => n^2 - n - 72 = 0}} (so {{n = 9}}). {{n^2 - n - 108 = 0}} keeps the second numerator as {{3}} instead of {{2}}!",
        difficulty: "challenge",
        guideRef: "conditional-probability-trees",
        hints: [
          "Write the 1st pick as {{3/n}} and the 2nd pick without replacement as {{2/(n - 1)}}.",
          "Equate {{6 / (n(n - 1)) = 1/12}}.",
          "Cross-multiply {{n(n - 1) = 72}} and rearrange to equal zero.",
        ],
        strategy: "Form algebraic probability equation without replacement",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q08",
        question:
          "A box holds 10 pens: 4 are broken and 6 work. Three pens are selected at random without replacement. Find the probability that **all three** pens work.",
        options: ["{{27/125}}", "{{1/5}}", "{{1/3}}", "{{1/6}}"],
        answerIndex: 3,
        explanation:
          "Multiply across all three dependent draws: {{(6/10) * (5/9) * (4/8) = 120 / 720 = 1/6}}. {{27/125}} ({{(6/10)^3}}) assumes replacement.",
        difficulty: "core",
        guideRef: "conditional-probability-trees",
        hints: [
          "Write three fractions whose numerators drop `6, 5, 4` and denominators drop `10, 9, 8`.",
          "Multiply and simplify {{120 / 720}}.",
        ],
        strategy: "Chain conditional probabilities across 3 draws",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q09",
        question:
          "Events {{A}} and {{B}} satisfy {{P(A) = 0.5}}, {{P(B) = 0.4}}, and {{P(A ∪ B) = 0.7}}. Find {{P(A | B)}}.",
        options: ["{{0.5}}", "{{0.28}}", "{{0.4}}", "{{0.2}}"],
        answerIndex: 0,
        explanation:
          "First find {{P(A ∩ B)=P(A)+P(B)-P(A ∪ B)=0.5 + 0.4 - 0.7 = 0.2}}. Then {{P(A | B)=P(A ∩ B)/P(B)=0.2 / 0.4 = 0.5}}. Dividing by {{P(A)=0.5}} instead gives {{P(B | A)=0.4}}.",
        difficulty: "challenge",
        guideRef: "conditional-probability-trees",
        hints: [
          "Recall {{P(A ∪ B)=P(A)+P(B)-P(A ∩ B)}}.",
          "Substitute `0.7 = 0.5 + 0.4 − P(A ∩ B)` to find the intersection.",
          "Divide {{P(A ∩ B)}} by {{P(B)}}.",
        ],
        strategy: "Combine addition law with conditional probability formula",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q10",
        question:
          "A **cumulative frequency** table shows: {{0 < w <= 10}} (`CF = 7`), {{10 < w <= 25}} (`CF = 23`), {{25 < w <= 50}} (`CF = 40`). What is the **frequency** of the middle class {{10 < w <= 25}}?",
        options: ["{{17}}", "{{30}}", "{{23}}", "{{16}}"],
        answerIndex: 3,
        explanation:
          "To recover individual class frequencies from cumulative totals, subtract consecutive cumulative frequencies: {{23 - 7 = 16}}. Reading {{23}} straight off treats cumulative frequency as raw class frequency!",
        difficulty: "core",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Notice the column gives **cumulative** frequency (`up to 25` includes the first `7`).",
          "Subtract the previous cumulative total from {{23}}.",
        ],
        strategy: "Difference consecutive CF values to recover f",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q11",
        question:
          "Commute times {{t}} (mins) for 30 teachers are: {{0 < t <= 10}} ({{f = 6}}), {{10 < t <= 20}} ({{f = 11}}), {{20 < t <= 30}} ({{f = 8}}), {{30 < t <= 50}} ({{f = 5}}). Which interval contains the **median**?",
        options: ["{{10 < t <= 20}}", "{{0 < t <= 10}}", "{{20 < t <= 30}}", "{{30 < t <= 50}}"],
        answerIndex: 0,
        explanation:
          "With {{30}} teachers in grouped continuous data, the median position is at {{30/2 = 15}} (or {{15.5}} discrete). Running totals are {{6}}, {{6 + 11 = 17}}, {{25}}, {{30}} — both {{15}} and {{15.5}} fall inside the second class {{10 < t <= 20}}.",
        difficulty: "warmup",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Keep a running cumulative total of frequencies: `6, 17, 25, 30`.",
          "Find which interval reaches the halfway mark of `30`.",
        ],
        strategy: "Track running cumulative totals to pass N/2",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q12",
        question:
          "On a histogram with no vertical scale labels, the total area of all bars is {{48}} cm², representing {{120}} apples. How many apples are represented by a shaded region of area {{14}} cm²?",
        options: ["{{35}}", "{{28}}", "{{5.6}}", "{{42}}"],
        answerIndex: 0,
        explanation:
          "Area is directly proportional to frequency: {{120 / 48 = 2.5}} apples per cm², so {{14 * 2.5 = 35}} apples. {{5.6}} divides {{14 / 2.5}} the wrong way round.",
        difficulty: "core",
        guideRef: "histograms-frequency-density",
        hints: [
          "Find how many apples are represented by {{1}} cm² ({{120 / 48}}).",
          "Multiply that scale constant by {{14}} cm².",
        ],
        strategy: "Use area proportionality across the histogram",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q13",
        question:
          "Integer quiz scores {{s}} are grouped as `1–10`, `11–15`, and `16–30`. When drawing a continuous histogram, what is the true class width of `11–15`?",
        options: ["{{4.5}}", "{{5.5}}", "{{4}}", "{{5}}"],
        answerIndex: 3,
        explanation:
          "Integers `11, 12, 13, 14, 15` span the continuous boundary interval {{10.5 <= s < 15.5}}, which has width {{15.5 - 10.5 = 5}} (five distinct integer scores!). Subtracting {{15 - 11 = 4}} loses a full unit of width.",
        difficulty: "challenge",
        guideRef: "histograms-frequency-density",
        hints: [
          "Notice there is a rounding gap between `10` and `11`, and between `15` and `16`.",
          "Expand discrete `11–15` to continuous boundaries `10.5` to `15.5`.",
          "Calculate {{15.5 - 10.5}}.",
        ],
        strategy: "Expand discrete intervals by ±0.5 before finding width",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q14",
        question:
          "A histogram has just two bars: {{0 <= x < 10}} with `FD = 3`, and {{10 <= x < 30}} with `FD = 2`. One item is picked at random from all items in the histogram. Estimate {{P(x >= 15)}}.",
        options: ["{{3/7}}", "{{2/5}}", "{{4/7}}", "{{1/2}}"],
        answerIndex: 0,
        explanation:
          "Total items = {{10(3) + 20(2) = 30 + 40 = 70}}. Items with {{x >= 15}} occupy width {{30 - 15 = 15}} of the second bar, giving {{15 * 2 = 30}} items. Thus {{P(x >= 15) = 30 / 70 = 3/7}}. {{4/7}} uses the whole {{10 <= x < 30}} bar.",
        difficulty: "challenge",
        guideRef: "histograms-frequency-density",
        hints: [
          "Calculate total histogram area (`10 × 3 + 20 × 2`) for the denominator.",
          "Find the area of the slice from {{x = 15}} to {{x = 30}} (`15 × 2`) for the numerator.",
          "Simplify `30 / 70`.",
        ],
        strategy: "Probability from histogram = shaded area ÷ total area",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q15",
        question:
          "In triangle {{OAB}}, {{OA = a}} and {{OB = b}}. {{X}} is the midpoint of {{OA}}, and {{Y}} lies on {{XB}} such that {{XY : YB = 1 : 2}}. Find {{OY}} in terms of {{a}} and {{b}}.",
        options: ["{{(1/6)a + (1/3)b}}", "{{(1/2)a + (1/3)b}}", "{{(1/3)a + (1/3)b}}", "{{(1/3)a + (2/3)b}}"],
        answerIndex: 2,
        explanation:
          "{{OX = (1/2)a}}, so {{XB = OB - OX = b - (1/2)a}}. Since {{XY : YB = 1 : 2}}, {{XY = (1/3)XB = (1/3)b - (1/6)a}}. Routing {{OY = OX + XY = (1/2)a - (1/6)a + (1/3)b = (1/3)a + (1/3)b}}. {{(1/2)a + (1/3)b}} forgets to subtract {{(1/6)a}} inside {{XB}}.",
        difficulty: "challenge",
        guideRef: "vector-geometry-proofs",
        hints: [
          "First write {{OX = (1/2)a}} and {{XB = b - (1/2)a}}.",
          "With ratio `1 : 2`, take {{XY = (1/3)XB}}.",
          "Route {{OY = OX + XY}} and collect like terms in {{a}}.",
        ],
        strategy: "Break multi-ratio triangles into two nose-to-tail steps",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q16",
        question:
          "In a 3-set Venn diagram with {{n(ξ) = 50}}, sets {{A}} and {{C}} are disjoint ({{A ∩ C = ∅}}). Given {{n(A) = 19}}, {{n(B) = 24}}, {{n(C) = 16}}, {{n(A ∩ B) = 7}}, and {{n((A ∪ B ∪ C)') = 4}}, find {{n(B ∩ C)}}.",
        options: ["{{2}}", "{{6}}", "{{10}}", "{{13}}"],
        answerIndex: 1,
        explanation:
          "Since {{A ∩ C = ∅}}, there is no triple overlap and {{n(A ∪ B ∪ C)=50 - 4 = 46}}. Let {{n(B ∩ C)=x}}: summing disjoint regions gives {{12 + 7 + (17 - x) + x + (16 - x) = 52 - x = 46}}, so {{x = 6}}. {{2}} forgets the {{4}} elements outside all circles, and {{10}} gives `C only` ({{16 - 6}}) instead of {{n(B ∩ C)}}.",
        difficulty: "challenge",
        guideRef: "sets-venn-diagrams",
        hints: [
          "Because {{A ∩ C = ∅}}, draw {{A}} and {{C}} separate with {{B}} overlapping each one.",
          "First find {{n(A ∪ B ∪ C)=50 - 4 = 46}} and let {{n(B ∩ C)=x}}.",
          "Express all five inner regions in terms of {{x}} and equate their sum to {{46}}.",
        ],
        strategy: "Use disjoint condition to eliminate triple overlap",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q17",
        question:
          "A box contains 4 blue discs and 5 yellow discs. Two discs are picked at random **without replacement**. Given that **at least one** of the two discs is blue, find the probability that **both** discs are blue.",
        options: ["{{1/6}}", "{{3/8}}", "{{3/10}}", "{{3/13}}"],
        answerIndex: 3,
        explanation:
          "Over denominator {{9 * 8 = 72}}: {{P(BB) = 12/72}} and {{P(YY) = 20/72}}, so {{P(\"at least one blue\") = 1 - 20/72 = 52/72}}. Restricting to this condition gives {{P(BB | \"at least one blue\") = (12/72) / (52/72) = 12/52 = 3/13}}. {{3/8}} wrongly assumes the first disc specifically was blue, and {{1/6}} is unconditional {{P(BB)}}.",
        difficulty: "challenge",
        guideRef: "conditional-probability-trees",
        hints: [
          "Calculate {{P(BB) = (4/9)*(3/8) = 12/72}} and {{P(YY) = (5/9)*(4/8) = 20/72}}.",
          "Use {{P(\"at least one blue\") = 1 - P(YY) = 52/72}} for the restricted denominator.",
          "Evaluate {{(12/72) / (52/72)}} and simplify.",
        ],
        strategy: "Condition on 'at least one' using 1 − P(none) as denominator",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q18",
        question:
          "Heights {{h}} (cm) of 20 plants are grouped as {{0 < h <= 10}} ({{f = 5}}), {{10 < h <= 20}} ({{f = 9}}), and {{20 < h <= 30}} ({{f = 6}}). What is the exact **greatest possible value (upper bound)** of the true mean height?",
        options: ["{{15.5}} cm", "{{10.5}} cm", "{{20.5}} cm", "{{30}} cm"],
        answerIndex: 2,
        explanation:
          "To maximise the true mean, place every plant at the upper boundary of its interval ({{10}}, {{20}}, {{30}}): {{(5(10) + 9(20) + 6(30)) / 20 = (50 + 180 + 180) / 20 = 410 / 20 = 20.5}} cm. {{15.5}} cm uses midpoints (the estimated mean), and {{10.5}} cm uses lower bounds (the least possible mean).",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "To make the mean as large as possible, assume every plant sits at the top of its class.",
          "Multiply the upper boundaries (`10, 20, 30`) by the frequencies (`5, 9, 6`).",
          "Divide the maximum possible total `410` by `20` plants.",
        ],
        strategy: "Use upper class boundaries to bound the true mean above",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q19",
        question:
          "A cumulative frequency polygon for {{60}} test scores joins {{(20, 9)}} straight to {{(40, 33)}}. Using linear interpolation, estimate the **lower quartile {{Q_1}}**.",
        options: ["{{30}}", "{{25}}", "{{15}}", "{{37.5}}"],
        answerIndex: 1,
        explanation:
          "For {{N = 60}}, {{Q_1}} lies at {{CF = 60 / 4 = 15}}. Across the segment from {{(20, 9)}} to {{(40, 33)}}, cumulative frequency rises by {{33 - 9 = 24}}, and we need {{15 - 9 = 6}} of that rise: {{Q_1 = 20 + (6/24) * (40 - 20) = 20 + 5 = 25}}. {{15}} stops at the vertical CF value, and {{30}} wrongly takes the class midpoint.",
        difficulty: "core",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Find the vertical target {{N/4 = 60 / 4 = 15}}.",
          "Compute the fraction {{(15 - 9) / (33 - 9)}} of the interval width {{40 - 20}} and add to {{20}}.",
        ],
        strategy: "Interpolate linearly at CF = N/4",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m3-q20",
        question:
          "On a histogram of exam times {{t}} (minutes), the bar {{0 <= t < 20}} has Frequency Density {{1.5}}, and the bar {{20 <= t < 50}} has Frequency Density {{2.0}}. Estimate the value {{k}} such that **{{40%}}** of the students took **longer than** {{k}} minutes.",
        options: ["{{23}}", "{{30}}", "{{36}}", "{{32}}"],
        answerIndex: 3,
        explanation:
          "Bar areas are {{20(1.5) = 30}} and {{30(2.0) = 60}}, so {{N = 90}} students altogether. {{40%}} of {{90}} is {{36}} students taking longer than {{k}} minutes (working back from {{t = 50}} inside the second bar): {{(50 - k) * 2.0 = 36 => 50 - k = 18 => k = 32}}. {{23}} measures {{36}} students from the left instead of from the right!",
        difficulty: "challenge",
        guideRef: "histograms-frequency-density",
        hints: [
          "Find total area {{N = 20(1.5) + 30(2.0) = 90}}, then calculate {{40%}} of {{90}} (`36` students).",
          "Because the question says **longer than {{k}}**, place an area of {{36}} at the **right** end (below {{t = 50}}).",
          "Solve {{(50 - k) * 2.0 = 36}} for {{k}}.",
        ],
        strategy: "Slice target tail area backwards from the upper end",
      },
    ],
  },
  {
    id: "vectors-sets-stats-m4",
    title: "MCQ Paper 4 — Applied Fluency & Core Skills",
    questions: [
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q01",
        question:
          "Points {{A}} and {{B}} have position vectors {{OA = col(-6, 4)}} and {{OB = col(10, -2)}}. What is the position vector of {{M}}, the midpoint of {{AB}}?",
        options: ["{{col(8, -3)}}", "{{col(4, 2)}}", "{{col(2, 1)}}", "{{col(-8, 3)}}"],
        answerIndex: 2,
        explanation:
          "The midpoint position vector averages the two endpoints: {{OM = (1/2)(OA + OB) = (1/2)col(-6 + 10, 4 + (-2)) = col(2, 1)}}. {{col(8, -3)}} computes {{(1/2)(OB - OA) = AM}}, the displacement from {{A}} to {{M}}, rather than the position vector from {{O}}.",
        difficulty: "warmup",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Use {{OM = (1/2)(OA + OB)}} (or {{OA + (1/2)AB}}).",
          "Average the horizontal components {{-6}} and {{10}}, then average {{4}} and {{-2}}.",
        ],
        strategy: "Average endpoint position vectors for a midpoint",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q02",
        question:
          "Find the exact magnitude of the column vector {{w = col(-6, 3)}}, leaving your answer as a simplified surd.",
        options: ["{{3*sqrt(5)}}", "{{3*sqrt(3)}}", "{{5*sqrt(3)}}", "{{9}}"],
        answerIndex: 0,
        explanation:
          "By Pythagoras, {{|w| = sqrt((-6)^2 + 3^2) = sqrt(36 + 9) = sqrt(45) = sqrt(9 * 5) = 3*sqrt(5)}}. {{3*sqrt(3)}} comes from subtracting the squares, {{sqrt(36 - 9) = sqrt(27)}}, while {{9}} adds {{6 + 3}} without squaring.",
        difficulty: "core",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Apply {{|w| = sqrt(x^2 + y^2)}}, remembering {{(-6)^2 = +36}}.",
          "Simplify {{sqrt(45)}} by extracting the largest square factor {{9}}.",
        ],
        strategy: "Pythagoras then simplify the surd",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q03",
        question:
          "In a regular hexagon {{ABCDEF}} with centre {{O}}, {{OA = a}} and {{OB = b}}. Using the equal parallel sides of the hexagon, express {{AC}} in terms of {{a}} and {{b}}.",
        options: ["{{b - a}}", "{{2b - a}}", "{{a + b}}", "{{b - 2a}}"],
        answerIndex: 3,
        explanation:
          "A regular hexagon divides into six congruent equilateral triangles around {{O}}, so {{OABC}} is a rhombus with {{BC}} equal and opposite to {{OA}}: {{BC = -a}}. Routing {{A -> B -> C}} gives {{AC = AB + BC = (b - a)+(-a)=b - 2a}}. {{b - a}} stops at {{AB}} (or {{OC}}) without completing the second leg.",
        difficulty: "core",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Sketch regular hexagon {{ABCDEF}} with centre {{O}}: triangle {{OAB}} and triangle {{OBC}} are equilateral.",
          "Notice edge {{BC}} is parallel and equal in length to {{OA}}, pointing in the opposite direction ({{BC = -a}}), then add {{AB + BC}}.",
        ],
        strategy: "Match opposite parallel edges in a regular hexagon",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q04",
        question:
          "To prove that points {{D}}, {{E}}, and {{F}} lie on a straight line, Amina correctly simplifies {{DE = 4(2a - b)}} and {{EF = 6(2a - b)}} and writes {{EF = (3/2) * DE}}. Which additional statement **completes the proof**?",
        options: [
          "State that {{EF}} is longer than {{DE}} because {{3/2 > 1}}.",
          "State that {{DE}} and {{EF}} are parallel and share the common point {{E}}.",
          "State that {{a}} and {{b}} are equal unit vectors of length {{1}}.",
          "State that {{DF}} is perpendicular to the vector {{2a - b}}.",
        ],
        answerIndex: 1,
        explanation:
          "Showing {{EF = (3/2) * DE}} only proves the two segments are **parallel** (like railway tracks). To put them on the same straight line you need BOTH facts: they are parallel AND they share the common point {{E}}. Comparing lengths ({{3/2 > 1}}) never proves collinearity.",
        difficulty: "core",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Why aren't two parallel line segments automatically on the same straight line?",
          "Remember the P + P checklist: Parallel + common Point.",
        ],
        strategy: "Check both conditions for collinearity (Parallel + common Point)",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q05",
        question:
          "Let {{A = {2, 4, 6, 8, 10}}}. Which of the following set statements is **true**?",
        options: [
          "{{ {4, 6} ∈ A }}",
          "{{4 ⊂ A}}",
          "{{ {2, 8} ⊂ A }}",
          "{{6 ∉ A}}",
        ],
        answerIndex: 2,
        explanation:
          "Because every member of `{2, 8}` belongs to {{A}}, `{2, 8}` is a subset of {{A}}, written {{ {2, 8} ⊂ A }}. Using {{∈}} for `{4, 6}` treats a set as a single element, whereas writing {{4 ⊂ A}} uses the subset symbol for an individual number rather than a set.",
        difficulty: "warmup",
        guideRef: "sets-venn-diagrams",
        hints: [
          "{{∈}} links a single element to a set; {{⊂}} links a set (with curly braces) to a set.",
          "Check which option matches curly braces with {{⊂}}.",
        ],
        strategy: "Match ∈ to single elements and ⊂ to sets",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q06",
        question:
          "Let {{ξ = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15}}}, {{P = {\"prime numbers\"}}}, and {{M = {\"multiples of 3\"}}}. Find {{n((P ∪ M)')}}.",
        options: ["{{4}}", "{{10}}", "{{6}}", "{{5}}"],
        answerIndex: 3,
        explanation:
          "{{P = {2, 3, 5, 7, 11, 13}}} ({{6}} primes; {{1}} is NOT prime!) and {{M = {3, 6, 9, 12, 15}}} ({{5}} multiples of 3), overlapping only at `{3}`. Hence {{n(P ∪ M) = 6 + 5 - 1 = 10}}, leaving {{n((P ∪ M)') = 15 - 10 = 5}} elements (`{1, 4, 8, 10, 14}`). Answering {{4}} is the classic trap of counting {{1}} as a prime number.",
        difficulty: "core",
        guideRef: "sets-venn-diagrams",
        hints: [
          "List every prime from {{1}} to {{15}} carefully — remember {{1}} is NOT prime and {{2}} IS prime.",
          "Find {{n(P ∪ M)}} without double-counting {{3}}, then subtract from {{15}}.",
        ],
        strategy: "List sets explicitly, then subtract union from n(ξ)",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q07",
        question:
          "In a sports club of 64 members, {{n(C) = 38}} cycle, {{n(R) = 34}} run, and twice as many members do **both** sports as do **neither** sport. How many members do **both** sports?",
        options: ["{{16}}", "{{8}}", "{{18}}", "{{22}}"],
        answerIndex: 0,
        explanation:
          "Let {{n((C ∪ R)') = x}}, so {{n(C ∩ R) = 2x}}. Summing all four disjoint Venn regions gives {{(38 - 2x) + 2x + (34 - 2x) + x = 64 => 72 - x = 64 => x = 8}}. Therefore the number doing both sports is {{2x = 16}}. Stopping at {{8}} gives the number doing neither, while {{22}} and {{18}} give the two 'only' regions.",
        difficulty: "core",
        guideRef: "sets-venn-diagrams",
        hints: [
          "Let `neither` = {{x}} and `both` = {{2x}}, then write `cycle only` = {{38 - 2x}} and `run only` = {{34 - 2x}}.",
          "Sum all four regions equal to {{64}} to find {{x}}, then remember to double it for `both`!",
        ],
        strategy: "Label intersection and outside algebraically, then sum to n(ξ)",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q08",
        question:
          "Which region of a Venn diagram is described by the set expression {{(A ∩ B') ∪ (A' ∩ B)}}?",
        options: [
          "Elements that belong to both {{A}} and {{B}}.",
          "Elements that belong to **exactly one** of {{A}} or {{B}}.",
          "Elements that belong to neither {{A}} nor {{B}}.",
          "Elements that belong to {{A}}, to {{B}}, or to both.",
        ],
        answerIndex: 1,
        explanation:
          "{{A ∩ B'}} is '{{A}} only' and {{A' ∩ B}} is '{{B}} only'. Taking their union {{∪}} combines both crescents while excluding the central overlap {{A ∩ B}} and the outside, giving elements in **exactly one** of the two sets. Including the overlap would describe {{A ∪ B}} instead.",
        difficulty: "core",
        guideRef: "sets-venn-diagrams",
        hints: [
          "Decode each bracket separately: what does {{A ∩ B'}} mean, and what does {{A' ∩ B}} mean?",
          "What do you get when you combine '{{A}} only' OR '{{B}} only'?",
        ],
        strategy: "Break compound set expressions into disjoint Venn regions",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q09",
        question:
          "A jar contains 2 red, 3 blue, and 5 green sweets. Two sweets are taken at random **without replacement**. Find the probability that the first sweet is **red** and the second sweet is **green**.",
        options: ["{{2/9}}", "{{1/10}}", "{{4/45}}", "{{1/9}}"],
        answerIndex: 3,
        explanation:
          "First sweet red has probability {{2/10}}. Because a red sweet was removed, all {{5}} green sweets remain out of {{9}} sweets left, so {{P(R_1 ∩ G_2) = (2/10) * (5/9) = 10/90 = 1/9}}. {{4/45}} wrongly reduces green from {{5}} to {{4}}, and {{2/9}} doubles the answer even though the exact order (red first, green second) was specified.",
        difficulty: "warmup",
        guideRef: "conditional-probability-trees",
        hints: [
          "Notice the exact order is fixed: first red, then green (do NOT add green-then-red).",
          "After taking 1 red sweet, how many green sweets and how many total sweets remain?",
        ],
        strategy: "Keep untouched colour numerators fixed while reducing total by 1",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q10",
        question:
          "When Leo plays a two-set badminton match, the probability he wins the first set is {{0.6}}. If he wins the first set, the probability he wins the second set is {{0.7}}; if he loses the first set, the probability he wins the second set is {{0.4}}. Find the probability that Leo wins **exactly one** of the two sets.",
        options: ["{{0.34}}", "{{0.18}}", "{{0.58}}", "{{0.76}}"],
        answerIndex: 0,
        explanation:
          "Winning exactly one set occurs via Win-then-Lose OR Lose-then-Win: {{0.6 * (1 - 0.7) + (1 - 0.6) * 0.4 = 0.6(0.3) + 0.4(0.4) = 0.18 + 0.16 = 0.34}}. {{0.18}} counts only Win-then-Lose, and {{0.76}} (`1 - 0.24`) wrongly includes winning both sets ('at least one').",
        difficulty: "core",
        guideRef: "conditional-probability-trees",
        hints: [
          "Draw a two-stage tree: branches leaving each node must sum to {{1}}.",
          "Calculate {{P(WL) + P(LW)}} and add the two branch products.",
        ],
        strategy: "Sum both single-win branches (WL + LW)",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q11",
        question:
          "A survey of 80 commuters records transport mode and weather: on Dry days, 24 cycle and 32 drive; on Wet days, 6 cycle and 18 drive. One cyclist is selected at random. What is the probability that they cycled on a **Wet** day?",
        options: ["{{3/40}}", "{{1/5}}", "{{1/4}}", "{{3/10}}"],
        answerIndex: 1,
        explanation:
          "Selecting from the cyclists restricts the denominator to total cyclists: {{24 + 6 = 30}}, of whom {{6}} cycled on a Wet day, giving {{P(\"Wet\" | \"Cycle\") = 6 / 30 = 1/5}}. {{3/40}} (`6/80`) uses all commuters instead of cyclists, and {{1/4}} (`6/24`) reverses the condition to {{P(\"Cycle\" | \"Wet\")}}.",
        difficulty: "core",
        guideRef: "conditional-probability-trees",
        hints: [
          "The commuter is chosen FROM the cyclists — find the total number of cyclists ({{24 + 6}}).",
          "Divide the Wet-day cyclists ({{6}}) by total cyclists.",
        ],
        strategy: "Restrict denominator to the given row/column total",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q12",
        question:
          "For two events {{X}} and {{Y}}, it is known that {{P(X) = 0.45}}, {{P(Y) = 0.4}}, and the conditional probability {{P(X | Y) = 0.35}}. Work out {{P(X ∪ Y)}}.",
        options: ["{{0.67}}", "{{0.50}}", "{{0.71}}", "{{0.85}}"],
        answerIndex: 2,
        explanation:
          "Rearranging {{P(X | Y) = P(X ∩ Y) / P(Y)}} gives {{P(X ∩ Y) = 0.35 * 0.4 = 0.14}}. Then {{P(X ∪ Y) = P(X) + P(Y) - P(X ∩ Y) = 0.45 + 0.4 - 0.14 = 0.71}}. {{0.67}} assumes independence ({{0.45 * 0.4 = 0.18}}), and {{0.50}} subtracts {{P(X | Y) = 0.35}} directly instead of {{P(X ∩ Y)}}.",
        difficulty: "challenge",
        guideRef: "conditional-probability-trees",
        hints: [
          "First find {{P(X ∩ Y)}} from {{P(X | Y) = P(X ∩ Y) / P(Y)}}.",
          "Multiply {{0.35 * 0.4}} to get {{P(X ∩ Y) = 0.14}}.",
          "Apply the addition law {{P(X ∪ Y) = P(X) + P(Y) - P(X ∩ Y)}}.",
        ],
        strategy: "Find P(X ∩ Y) = P(X | Y) × P(Y) before using the union law",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q13",
        question:
          "From a cumulative frequency curve for 200 marathon times, the lower quartile is {{Q_1 = 215}} minutes and the interquartile range is {{IQR = 48}} minutes. What is the upper quartile {{Q_3}}, and approximately how many runners took **longer than** {{Q_3}}?",
        options: [
          "{{Q_3 = 263}} minutes; {{50}} runners",
          "{{Q_3 = 263}} minutes; {{150}} runners",
          "{{Q_3 = 167}} minutes; {{50}} runners",
          "{{Q_3 = 263}} minutes; {{25}} runners",
        ],
        answerIndex: 0,
        explanation:
          "Since {{IQR = Q_3 - Q_1}}, we have {{Q_3 = 215 + 48 = 263}} minutes. The upper quartile sits at {{75%}} of {{200}} ({{CF = 150}}), leaving the top {{25%}} ({{200 - 150 = 50}} runners) above {{Q_3}}. Answering {{150}} counts runners *below* {{Q_3}}, and {{25}} confuses {{25%}} with {{25}} runners.",
        difficulty: "warmup",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Rearrange {{IQR = Q_3 - Q_1}} to find {{Q_3}}.",
          "{{Q_3}} marks three-quarters of the data — what quarter of {{200}} runners lies **above** {{Q_3}}?",
        ],
        strategy: "Use Q₃ = Q₁ + IQR and top 25% = N/4",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q14",
        question:
          "Lengths {{L}} (cm) of 40 fish are grouped as: {{10 < L <= 15}} ({{f = 6}}), {{15 < L <= 20}} ({{f = 10}}), {{20 < L <= 30}} ({{f = 16}}), and {{30 < L <= 40}} ({{f = 8}}). Calculate an estimate for the mean length.",
        options: ["{{27.25}} cm", "{{19.25}} cm", "{{22.5}} cm", "{{23.25}} cm"],
        answerIndex: 3,
        explanation:
          "The four class midpoints are {{12.5}}, {{17.5}}, {{25}}, and {{35}}. Summing {{f * x}} gives {{6(12.5) + 10(17.5) + 16(25) + 8(35) = 75 + 175 + 400 + 280 = 930}}, so estimated mean = {{930 / 40 = 23.25}} cm. {{27.25}} cm uses upper bounds instead of midpoints, and {{22.5}} cm averages the four midpoints without weighting by frequency.",
        difficulty: "core",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Find each midpoint carefully: {{12.5}}, {{17.5}}, {{25}}, and {{35}} (note the wider final two classes).",
          "Calculate {{sum(f * x)}} and divide by total fish {{40}}.",
        ],
        strategy: "Weight unequal-class midpoints by frequencies",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q15",
        question:
          "In a 100 m swim trial, Squad X had median {{64.2}} s and {{IQR = 6.8}} s, while Squad Y had median {{67.5}} s and {{IQR = 4.1}} s. Which comparison is completely correct?",
        options: [
          "Squad Y swam faster on average and had more consistent times than Squad X.",
          "Squad X swam faster on average and had more consistent times than Squad Y.",
          "Squad X swam faster on average, but Squad Y's times were more consistent.",
          "Squad Y swam faster on average, and Squad X's times were more consistent.",
        ],
        answerIndex: 2,
        explanation:
          "In a race, a **lower** median time means faster swimming on average, so Squad X ({{64.2}} s < {{67.5}} s) was faster. Meanwhile, a **smaller** IQR means less spread, so Squad Y ({{4.1}} s < {{6.8}} s) was more consistent. Confusing lower time with worse performance wrongly credits Squad Y for speed.",
        difficulty: "core",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "In a timed race, is a smaller median time faster or slower?",
          "Which squad has the smaller IQR (more consistent times)?",
        ],
        strategy: "Interpret lower median in race context + smaller IQR = more consistent",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q16",
        question:
          "Battery lifespans {{h}} (hours) of 80 tablets are grouped as: {{4 < h <= 6}} ({{f = 12}}), {{6 < h <= 8}} ({{f = 24}}), {{8 < h <= 10}} ({{f = 21}}), {{10 < h <= 14}} ({{f = 15}}), and {{14 < h <= 18}} ({{f = 8}}). Which interval contains the **upper quartile {{Q_3}}**?",
        options: [
          "{{8 < h <= 10}}",
          "{{10 < h <= 14}}",
          "{{6 < h <= 8}}",
          "{{14 < h <= 18}}",
        ],
        answerIndex: 1,
        explanation:
          "The running cumulative totals are {{12}}, {{36}}, {{57}}, {{72}}, and {{80}}. The upper quartile sits at {{3N/4 = (3/4) * 80 = 60}}, which falls between {{57}} and {{72}}, placing {{Q_3}} in {{10 < h <= 14}}. Picking {{8 < h <= 10}} stops at {{CF = 57}}, just short of {{60}}.",
        difficulty: "core",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Compute {{3N/4 = 0.75 * 80 = 60}}.",
          "Keep a running total of frequencies (`12, 36, 57, 72, 80`) to see which class first passes `60`.",
        ],
        strategy: "Track running CF past 3N/4",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q17",
        question:
          "A student draws a histogram for continuous mass data with class intervals of widths {{5}}, {{10}}, and {{20}} kg. Which rule must hold true for every bar on the histogram?",
        options: [
          "The area of each bar is proportional to the frequency of its class.",
          "The height of each bar equals the cumulative frequency of its class.",
          "The width of every bar must be made equal before plotting frequencies.",
          "Gaps of equal width must be left between consecutive class bars.",
        ],
        answerIndex: 0,
        explanation:
          "In a histogram with continuous unequal intervals, bars touch with no gaps and the vertical axis shows Frequency Density (`Frequency ÷ Class Width`), guaranteeing that **bar area represents frequency**. Plotting raw or cumulative frequency directly as height distorts wider intervals.",
        difficulty: "warmup",
        guideRef: "histograms-frequency-density",
        hints: [
          "Recall the fundamental histogram equation linking bar width, bar height (FD), and frequency.",
          "Why does a histogram divide frequency by class width?",
        ],
        strategy: "Anchor every histogram property to Area = Frequency",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q18",
        question:
          "Heights of saplings rounded to the nearest centimetre are grouped as `20–24`, `25–39`, and `40–59`. The group `25–39` contains {{45}} saplings. What is the **Frequency Density** of this bar on a continuous histogram?",
        options: ["{{3.21}}", "{{2.25}}", "{{3.0}}", "{{1.15}}"],
        answerIndex: 2,
        explanation:
          "Rounded to the nearest cm, `25–39` spans continuous boundaries {{24.5 <= h < 39.5}}, giving true class width {{39.5 - 24.5 = 15}} (15 distinct integer centimetres). Therefore {{FD = 45 / 15 = 3.0}}. {{3.21}} (`45/14`) falls into the trap of computing width as {{39 - 25 = 14}} without closing the rounding gaps.",
        difficulty: "core",
        guideRef: "histograms-frequency-density",
        hints: [
          "Expand `25–39` by ±0.5 to close the gaps with `24` and `40`.",
          "Divide frequency {{45}} by the continuous class width {{39.5 - 24.5}}.",
        ],
        strategy: "Expand discrete classes to continuous boundaries before dividing",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q19",
        question:
          "A histogram of {{90}} delivery weights {{w}} (kg) has three bars: {{0 <= w < 5}} (`FD = 3.6`), {{5 <= w < 15}} (`FD = 4.2`), and {{15 <= w < 40}} (`FD = h`). Find the exact value of {{h}}.",
        options: ["{{30}}", "{{1.2}}", "{{0.75}}", "{{2.0}}"],
        answerIndex: 1,
        explanation:
          "First two bar areas are {{5(3.6) = 18}} and {{10(4.2) = 42}}, leaving {{90 - (18 + 42) = 30}} deliveries for {{15 <= w < 40}}. Dividing by its class width {{40 - 15 = 25}} gives {{h = 30 / 25 = 1.2}}. {{30}} stops at the missing frequency without dividing by width {{25}}, and {{0.75}} wrongly divides by the upper bound {{40}}.",
        difficulty: "core",
        guideRef: "histograms-frequency-density",
        hints: [
          "Find the frequencies of the first two bars (`5 × 3.6` and `10 × 4.2`) and subtract from `90`.",
          "Divide the remaining frequency by class width {{40 - 15 = 25}}.",
        ],
        strategy: "Find remaining frequency from N, then divide by class width",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m4-q20",
        question:
          "A histogram has three bars: {{0 <= x < 10}} (`FD = 1.2`), {{10 <= x < 20}} (`FD = 2.0`), and {{20 <= x < 40}} (`FD = 0.9`). Calculate an estimate for the **mean** of {{x}}.",
        options: ["{{15.4}}", "{{16.7}}", "{{24.8}}", "{{18}}"],
        answerIndex: 3,
        explanation:
          "Recover class frequencies using `Width × FD`: {{10(1.2) = 12}}, {{10(2.0) = 20}}, and {{20(0.9) = 18}} (total {{N = 50}}). Multiplying by midpoints {{5}}, {{15}}, {{30}} gives {{12(5) + 20(15) + 18(30) = 60 + 300 + 540 = 900}}, so estimated mean = {{900 / 50 = 18}}. {{15.4}} weights midpoints by Frequency Density instead of frequency, and {{24.8}} uses upper bounds instead of midpoints.",
        difficulty: "challenge",
        guideRef: "histograms-frequency-density",
        hints: [
          "First recover the frequency of each bar using `Width × FD` (`12, 20, 18`).",
          "Find the three class midpoints (`5, 15, 30`) and sum {{f * x}}.",
          "Divide {{900}} by total frequency {{50}}.",
        ],
        strategy: "Convert histogram areas into a grouped table, then compute ∑fx ÷ ∑f",
      },
    ],
  },
  {
    id: "vectors-sets-stats-m5",
    title: "MCQ Paper 5 — Multi-Step Reasoning & Exam Traps",
    questions: [
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q01",
        question:
          "Points {{A}}, {{B}}, and {{C}} have position vectors {{OA = col(2, -1)}}, {{OB = col(7, 3)}}, and {{OC = col(5, 9)}}. Given that {{ABCD}} is a parallelogram (vertices in order around the perimeter), find the position vector {{OD}}.",
        options: ["{{col(4, -7)}}", "{{col(0, 5)}}", "{{col(10, 13)}}", "{{col(14, 11)}}"],
        answerIndex: 1,
        explanation:
          "Tracing {{A -> B -> C -> D}} around the perimeter makes side {{AD}} equal and parallel to {{BC}}. Since {{BC = OC - OB = col(-2, 6)}}, we get {{OD = OA + BC = col(2 + (-2), -1 + 6) = col(0, 5)}}. {{col(10, 13)}} computes {{OC + AB}}, which places {{D}} at the fourth vertex of {{ABDC}} instead of {{ABCD}}.",
        difficulty: "core",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Sketch {{A}}, {{B}}, {{C}}, {{D}} in cyclic order around the perimeter so {{AD = BC}}.",
          "Compute {{BC = OC - OB}} and add it to {{OA}}.",
        ],
        strategy: "Match equal directed opposite sides around the cyclic perimeter",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q02",
        question:
          "In triangle {{OAB}}, {{OA = a}} and {{OB = b}}. The line {{AB}} is extended past {{B}} to a point {{P}} such that {{AB : BP = 2 : 3}}. Express {{OP}} in terms of {{a}} and {{b}}.",
        options: [
          "{{(3/5)a + (2/5)b}}",
          "{{(2/5)a + (3/5)b}}",
          "{{-(2/3)a + (5/3)b}}",
          "{{-(3/2)a + (5/2)b}}",
        ],
        answerIndex: 3,
        explanation:
          "Since {{P}} lies **beyond** {{B}} with {{AB : BP = 2 : 3}}, {{BP = (3/2)AB = (3/2)(b - a)}}. Routing {{OP = OB + BP = b + (3/2)b - (3/2)a = -(3/2)a + (5/2)b}}. {{(3/5)a + (2/5)b}} mistakenly treats {{P}} as lying *between* {{A}} and {{B}}, while {{-(2/3)a + (5/3)b}} inverts {{3/2}} to {{2/3}}.",
        difficulty: "core",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Sketch {{A}}, {{B}}, and {{P}} in order along the line: {{AB}} is {{2}} parts and {{BP}} is {{3}} parts.",
          "Write {{BP = (3/2)(b - a)}} and route {{OP = OB + BP}}.",
        ],
        strategy: "Compare extended segment BP directly to AB",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q03",
        question:
          "Column vectors {{u = col(3, -5)}} and {{v = col(2k - 1, 15)}} are parallel. Find the value of {{k}}.",
        options: ["{{-4}}", "{{5}}", "{{-5}}", "{{4}}"],
        answerIndex: 0,
        explanation:
          "Comparing bottom components gives the scalar multiplier {{15 / (-5) = -3}}, so {{v = -3 * u = col(-9, 15)}}. Setting {{2k - 1 = -9}} gives {{2k = -8}}, so {{k = -4}}. {{5}} uses multiplier {{+3}} instead of {{-3}}, forgetting that {{15}} and {{-5}} have opposite signs.",
        difficulty: "core",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Find the scalar multiple linking {{-5}} to {{15}} (watch the negative sign!).",
          "Multiply the horizontal component {{3}} by that scalar and equate to {{2k - 1}}.",
        ],
        strategy: "Use the known component pair to lock the signed scalar multiple",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q04",
        question:
          "In trapezium {{OABC}}, {{OA = 6a}}, {{OC = 3c}}, and {{AB = 6c}} (parallel to {{OC}}). Point {{M}} is the midpoint of {{OA}} and point {{N}} lies on {{BC}} such that {{BN : NC = 1 : 2}}. Express {{MN}} in terms of {{a}} and {{c}}.",
        options: ["{{4a + 5c}}", "{{-a + 4c}}", "{{a + 5c}}", "{{5a + 7c}}"],
        answerIndex: 2,
        explanation:
          "Route {{OB = OA + AB = 6a + 6c}}, so {{BC = OC - OB = 3c - (6a + 6c) = -6a - 3c}}. With {{BN : NC = 1 : 2}}, {{BN = (1/3)BC = -2a - c}}. Routing {{M -> A -> B -> N}} gives {{MN = 3a + 6c + (-2a - c)=a + 5c}}. {{4a + 5c}} finds {{ON}} instead of {{MN}}, and {{-a + 4c}} mistakenly takes {{(2/3)BC}} instead of {{(1/3)BC}}.",
        difficulty: "challenge",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Find {{OB = OA + AB = 6a + 6c}}, then deduce {{BC = OC - OB}}.",
          "Since {{BN : NC = 1 : 2}}, compute {{BN = (1/3)BC = -2a - c}}.",
          "Route {{MN = MA + AB + BN}} (remember {{MA = 3a}}, half of {{OA}}).",
        ],
        strategy: "Find side vector BC first, then route nose-to-tail M → A → B → N",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q05",
        question:
          "Let {{ξ = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10}}}, {{A = {1, 2, 3, 6}}}, and {{B = {2, 4, 6, 8, 10}}}. Which set equals {{A' ∪ B'}}?",
        options: [
          "{{ {1, 3, 4, 5, 7, 8, 9, 10} }}",
          "{{ {5, 7, 9} }}",
          "{{ {1, 3, 4, 8, 10} }}",
          "{{ {2, 6} }}",
        ],
        answerIndex: 0,
        explanation:
          "By De Morgan's Law, {{A' ∪ B' = (A ∩ B)'}}, meaning every element in {{ξ}} EXCEPT those in the overlap {{A ∩ B = {2, 6}}}. Removing `2` and `6` leaves `{1, 3, 4, 5, 7, 8, 9, 10}`. `{5, 7, 9}` is {{A' ∩ B' = (A ∪ B)'}}, the classic error of confusing union with intersection under complements.",
        difficulty: "core",
        guideRef: "sets-venn-diagrams",
        hints: [
          "List {{A'}} (everything in {{ξ}} not in {{A}}) and {{B'}} (everything in {{ξ}} not in {{B}}).",
          "Take their **union** {{∪}} — or use De Morgan's Law {{A' ∪ B' = (A ∩ B)'}}.",
        ],
        strategy: "Apply De Morgan's Law A′ ∪ B′ = (A ∩ B)′",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q06",
        question:
          "Fifty visitors at a museum are classified into set {{G}} (visited the Gallery, {{n(G) = 22}}) and set {{T}} (visited the Theatre, {{n(T) = 28}}), with {{n(G ∩ T) = 9}} visiting both. Find {{n(G ∪ T')}}.",
        options: ["{{13}}", "{{31}}", "{{44}}", "{{22}}"],
        answerIndex: 1,
        explanation:
          "Fill the four disjoint regions: `G only` = {{13}}, `both` = {{9}}, `T only` = {{19}}, and `outside` = {{50 - 41 = 9}}. The union {{G ∪ T'}} includes every region EXCEPT `T only`, giving {{50 - 19 = 31}} (equivalently {{13 + 9 + 9 = 31}}). {{13}} computes {{n(G ∩ T')}}, confusing union {{∪}} with intersection {{∩}}, while {{44}} double-counts `G only`.",
        difficulty: "core",
        guideRef: "sets-venn-diagrams",
        hints: [
          "Fill all four disjoint Venn regions first (`13, 9, 19, 9`).",
          "{{G ∪ T'}} means 'visited the Gallery OR did not visit the Theatre' — which single region is excluded?",
        ],
        strategy: "Partition into 4 disjoint Venn regions before summing",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q07",
        question:
          "In a 3-set Venn diagram for languages French ({{F}}), German ({{G}}), and Spanish ({{S}}), {{n(F ∩ G ∩ S) = 5}}, {{n(F ∩ G) = 14}}, {{n(G ∩ S) = 12}}, and {{n(F ∩ S) = 10}}. How many students study **at least two** of these three languages?",
        options: ["{{36}}", "{{21}}", "{{31}}", "{{26}}"],
        answerIndex: 3,
        explanation:
          "Working outward from the centre {{5}}: the three pairwise-only petals are {{14 - 5 = 9}}, {{12 - 5 = 7}}, and {{10 - 5 = 5}}. Adding those three petals PLUS the {{5}} studying all three gives {{9 + 7 + 5 + 5 = 26}}. {{36}} (`14 + 12 + 10`) counts the {{5}} trilingual students three times, while {{21}} counts **exactly two** and drops the central {{5}}.",
        difficulty: "challenge",
        guideRef: "sets-venn-diagrams",
        hints: [
          "Put {{5}} in the central triple overlap {{F ∩ G ∩ S}} first.",
          "Subtract {{5}} from {{14}}, {{12}}, and {{10}} to get the three pairwise-only petals (`9, 7, 5`).",
          "'At least two' includes both the three petals AND the central {{5}}.",
        ],
        strategy: "Fill centre first, then sum the 3 petals plus the centre",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q08",
        question:
          "In a group of 44 students, {{n(D) = 2x + 6}} do Drama, {{n(M) = 3x - 2}} do Music, {{n(D ∩ M) = x}} do both, and {{4}} do neither. Find the number of students who do **Music only**.",
        options: ["{{25}}", "{{9}}", "{{16}}", "{{15}}"],
        answerIndex: 2,
        explanation:
          "Subtract the overlap {{x}} from each whole circle first: `Drama only` = {{(2x + 6) - x = x + 6}} and `Music only` = {{(3x - 2) - x = 2x - 2}}. Summing all four regions gives {{(x + 6) + x + (2x - 2) + 4 = 44 => 4x + 8 = 44 => x = 9}}. Hence `Music only` = {{2(9) - 2 = 16}}. {{25}} is total {{n(M)}} including both subjects, and {{9}} stops at {{x}}.",
        difficulty: "core",
        guideRef: "sets-venn-diagrams",
        hints: [
          "Notice {{n(D)}} and {{n(M)}} are WHOLE circles, so subtract {{x}} to get `Drama only` and `Music only`.",
          "Solve {{4x + 8 = 44}} for {{x}}, then evaluate `Music only` = {{2x - 2}}.",
        ],
        strategy: "Subtract x from whole-circle totals before summing regions",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q09",
        question:
          "A bag holds 4 red balls and 5 white balls. Three balls are drawn at random **without replacement**. Find the probability that **exactly two** of the three balls are red.",
        options: ["{{5/42}}", "{{5/14}}", "{{80/243}}", "{{17/42}}"],
        answerIndex: 1,
        explanation:
          "There are **three** mutually exclusive orders with two reds and one white (`RRW`, `RWR`, `WRR`), each having probability {{(4 * 3 * 5) / (9 * 8 * 7) = 60 / 504}}. Adding all three gives {{180 / 504 = 5/14}}. {{5/42}} (`60/504`) counts only one order (`RRW`), and {{80/243}} wrongly assumes replacement.",
        difficulty: "core",
        guideRef: "conditional-probability-trees",
        hints: [
          "List every 3-draw order that contains two reds and one white (`RRW`, `RWR`, `WRR`).",
          "Notice all three branches share the numerator {{4 * 3 * 5 = 60}} over {{9 * 8 * 7 = 504}} — multiply by {{3}} and simplify.",
        ],
        strategy: "Count all 3 permutations of RRW over N(N − 1)(N − 2)",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q10",
        question:
          "A factory has two machines. Machine X makes {{60%}} of all bolts and Machine Y makes {{40%}}. Of Machine X's bolts, {{5%}} are faulty; of Machine Y's bolts, {{10%}} are faulty. One bolt is chosen at random and found to be **faulty**. Find the probability that it was made by **Machine Y**.",
        options: ["{{1/25}}", "{{3/7}}", "{{2/3}}", "{{4/7}}"],
        answerIndex: 3,
        explanation:
          "Find both faulty branches: {{P(X ∩ F) = 0.60 * 0.05 = 0.03}} and {{P(Y ∩ F) = 0.40 * 0.10 = 0.04}}, giving total {{P(F) = 0.03 + 0.04 = 0.07}}. Conditioning on being faulty gives {{P(Y | F) = 0.04 / 0.07 = 4/7}}. {{1/25}} (`0.04`) forgets to divide by {{P(F)}}, and {{2/3}} (`10/15`) ignores the `60%` vs `40%` output share.",
        difficulty: "challenge",
        guideRef: "conditional-probability-trees",
        hints: [
          "Compute both branch products ending in 'faulty': `0.60 × 0.05` and `0.40 × 0.10`.",
          "Add them to find overall {{P(\"faulty\") = 0.07}}.",
          "Divide {{P(Y ∩ \"faulty\")}} by total {{P(\"faulty\")}}.",
        ],
        strategy: "Reverse tree condition: target faulty branch ÷ all faulty branches",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q11",
        question:
          "A packet contains 3 mint, 4 toffee, and 2 fudge sweets. Two sweets are eaten at random **without replacement**. Find the probability that the two sweets are of **different** flavours.",
        options: ["{{13/18}}", "{{5/18}}", "{{13/36}}", "{{52/81}}"],
        answerIndex: 0,
        explanation:
          "Use the complement over {{9 * 8 = 72}}: {{P(\"same\") = (3*2 + 4*3 + 2*1) / 72 = (6 + 12 + 2) / 72 = 20 / 72 = 5/18}}. Therefore {{P(\"different\") = 1 - 5/18 = 13/18}}. {{5/18}} forgets to subtract from {{1}}, while {{13/36}} counts only one order for each distinct pair.",
        difficulty: "core",
        guideRef: "conditional-probability-trees",
        hints: [
          "Rather than summing 6 different-flavour branches, calculate {{P(\"same flavour\")}} first.",
          "Compute {{(3*2 + 4*3 + 2*1) / (9 * 8)}} and subtract from {{1}}.",
        ],
        strategy: "Use 1 − P(same colour) for 3-colour bags",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q12",
        question:
          "A bag contains {{5}} green counters and {{b}} blue counters. Two counters are drawn at random **without replacement**. Given that {{P(\"both green\") = 5/33}}, find the number of **blue** counters {{b}}.",
        options: ["{{12}}", "{{6}}", "{{7}}", "{{11}}"],
        answerIndex: 2,
        explanation:
          "Let total counters be {{N = b + 5}}. Then {{(5/N) * (4/(N - 1)) = 5/33 => 20 / (N(N - 1)) = 5/33 => N(N - 1) = 132}}. Since {{12 * 11 = 132}}, {{N = 12}}, so the number of **blue** counters is {{b = 12 - 5 = 7}}. Answering {{12}} reports total counters {{N}} instead of subtracting the {{5}} green counters!",
        difficulty: "challenge",
        guideRef: "conditional-probability-trees",
        hints: [
          "Let total counters be {{N = b + 5}} and write {{(5/N) * (4/(N - 1)) = 5/33}}.",
          "Simplify to {{N(N - 1) = 132}} and solve for positive integer {{N}}.",
          "Subtract the {{5}} green counters from {{N}} to find {{b}}.",
        ],
        strategy: "Solve for total N = b + 5 first, then recover b",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q13",
        question:
          "Class 11A has {{24}} students with a mean test score of {{72.5}}, and Class 11B has {{16}} students with a mean test score of {{80}}. Calculate the **combined mean** test score for all {{40}} students.",
        options: ["{{76.25}}", "{{77}}", "{{74.5}}", "{{75.5}}"],
        answerIndex: 3,
        explanation:
          "Means combine via total sums: Class 11A total = {{24 * 72.5 = 1740}} and Class 11B total = {{16 * 80 = 1280}}. Dividing the grand total {{3020}} by {{40}} gives {{3020 / 40 = 75.5}}. {{76.25}} wrongly averages {{(72.5 + 80) / 2}} without weighting by the unequal class sizes.",
        difficulty: "core",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Find the total marks scored by Class 11A (`24 × 72.5`) and by Class 11B (`16 × 80`).",
          "Add both totals and divide by {{24 + 16 = 40}} students.",
        ],
        strategy: "Combine means through weighted totals (n₁x̄₁ + n₂x̄₂) ÷ (n₁ + n₂)",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q14",
        question:
          "A **cumulative frequency** table for 40 parcel masses {{m}} (kg) gives: {{0 < m <= 10}} (`CF = 8`), {{10 < m <= 20}} (`CF = 26`), and {{20 < m <= 40}} (`CF = 40`). Calculate an estimate for the **mean** mass.",
        options: ["{{22.0}} kg", "{{18.25}} kg", "{{25}} kg", "{{40.75}} kg"],
        answerIndex: 1,
        explanation:
          "First difference consecutive cumulative frequencies to recover individual class frequencies: {{8}}, {{26 - 8 = 18}}, and {{40 - 26 = 14}}. Multiplying by midpoints {{5}}, {{15}}, {{30}} gives {{8(5) + 18(15) + 14(30) = 40 + 270 + 420 = 730}}, so mean = {{730 / 40 = 18.25}} kg. {{40.75}} kg mistakenly multiplies midpoints by the cumulative totals `8, 26, 40`!",
        difficulty: "core",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Careful: you are given **cumulative** frequencies — subtract consecutive rows to recover raw frequencies (`8, 18, 14`).",
          "Multiply raw frequencies by midpoints (`5, 15, 30`) and divide by `40`.",
        ],
        strategy: "Recover raw frequencies from CF before computing ∑fx ÷ ∑f",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q15",
        question:
          "In a sample of 100 household incomes, the single highest income is accidentally recorded ten times too large. Which measure of spread is **unaffected** by this extreme outlier, and why?",
        options: [
          "The interquartile range, because it only depends on the middle {{50%}} between {{Q_1}} and {{Q_3}}.",
          "The range, because the maximum value cancels out when subtracting the minimum.",
          "The interquartile range, because it averages all values above and below the median.",
          "The range, because cumulative frequency curves ignore the highest class interval.",
        ],
        answerIndex: 0,
        explanation:
          "The interquartile range ({{IQR = Q_3 - Q_1}}) measures the spread of the central {{50%}} of data, ignoring the bottom {{25%}} and top {{25%}} so an extreme maximum leaves {{Q_1}} and {{Q_3}} untouched. By contrast, `Range = Max − Min` shoots up dramatically when the maximum increases.",
        difficulty: "warmup",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Does moving the single largest value change `Max − Min`, or does it leave {{Q_1}} and {{Q_3}} unchanged?",
        ],
        strategy: "Link IQR to resistance against outliers",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q16",
        question:
          "The top {{20%}} of {{150}} candidates in a coding exam earn a distinction. On the cumulative frequency polygon of scores, a straight segment joins {{(70, 108)}} to {{(80, 132)}}. Estimate the minimum score needed for a distinction.",
        options: ["{{71.9}}", "{{78}}", "{{72}}", "{{75}}"],
        answerIndex: 3,
        explanation:
          "The top {{20%}} of {{150}} is {{30}} candidates, so the cut-off sits at {{CF = 150 - 30 = 120}} (the 80th percentile). Across {{(70, 108)}} to {{(80, 132)}}, CF rises by {{24}}, and we need {{120 - 108 = 12}} (exactly half of {{24}}), giving {{70 + (12/24) * 10 = 75}}. {{71.9}} interpolates at {{Q_3}} (`75%`) instead of `80%`, while {{78}} takes `80%` directly along the x-interval.",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Top {{20%}} of {{150}} means {{30}} candidates — subtract {{30}} from {{150}} to get the cut-off {{CF = 120}}.",
          "Find what fraction of the rise {{132 - 108 = 24}} is needed to climb from {{108}} to {{120}}.",
          "Apply that fraction to the score width {{80 - 70 = 10}} and add to {{70}}.",
        ],
        strategy: "Convert 'top p%' to CF = N(1 − p/100) before interpolating",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q17",
        question:
          "A histogram of call lengths {{t}} (minutes) has bars: {{0 <= t < 10}} (`FD = 1.6`), {{10 <= t < 20}} (`FD = 2.5`), and {{20 <= t < 40}} (`FD = 1.1`). Estimate how many calls lasted between {{5}} and {{30}} minutes.",
        options: ["{{63}}", "{{19}}", "{{44}}", "{{52}}"],
        answerIndex: 2,
        explanation:
          "Split {{5 <= t < 30}} across all three bars: `5 to 10` has width {{5}} giving {{5 * 1.6 = 8}}; `10 to 20` is the full middle bar giving {{10 * 2.5 = 25}}; `20 to 30` has width {{10}} giving {{10 * 1.1 = 11}}. Total = {{8 + 25 + 11 = 44}} calls. {{19}} forgets the full middle bar (`8 + 11`), and {{63}} sums all three full bars.",
        difficulty: "core",
        guideRef: "histograms-frequency-density",
        hints: [
          "Break {{5 <= t < 30}} into three pieces: `5–10`, `10–20` (full bar), and `20–30`.",
          "Multiply each sub-width (`5, 10, 10`) by its bar's Frequency Density and add.",
        ],
        strategy: "Sum sub-bar areas across every overlapped interval",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q18",
        question:
          "On a histogram drawn on 1 cm squared paper with no scale on the vertical axis, the bar {{0 <= x < 10}} is {{2}} cm wide and {{6}} cm tall and represents {{36}} items. The remaining two bars have areas of {{15}} cm² and {{9}} cm² on the grid. Find the **total** number of items represented by the entire histogram.",
        options: ["{{108}}", "{{72}}", "{{60}}", "{{144}}"],
        answerIndex: 0,
        explanation:
          "The first bar has grid area {{2 * 6 = 12}} cm² representing {{36}} items, so {{1}} cm² represents {{36 / 12 = 3}} items. Total grid area is {{12 + 15 + 9 = 36}} cm², giving {{36 * 3 = 108}} items altogether. {{72}} forgets to include the first bar's {{36}} items, and {{60}} adds cm² directly to item count.",
        difficulty: "core",
        guideRef: "histograms-frequency-density",
        hints: [
          "Calculate the grid area of the first bar (`2 × 6 = 12` cm²) and divide {{36}} by {{12}} to find items per cm².",
          "Multiply total grid area (`12 + 15 + 9`) by that constant.",
        ],
        strategy: "Calibrate items per cm² from the known bar",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q19",
        question:
          "A histogram of journey times {{t}} (minutes) has bars: {{0 <= t < 10}} (`FD = 2.0`), {{10 <= t < 25}} (`FD = 2.4`), and {{25 <= t < 45}} (`FD = 1.2`). One journey is chosen at random from those lasting **at least {{10}} minutes**. Estimate the probability that it lasted **at least {{25}} minutes**.",
        options: ["{{3/10}}", "{{2/5}}", "{{3/5}}", "{{1/3}}"],
        answerIndex: 1,
        explanation:
          "Bar frequencies (`Width × FD`) are {{10(2.0) = 20}}, {{15(2.4) = 36}}, and {{20(1.2) = 24}}. Restricting to journeys with {{t >= 10}} gives denominator {{36 + 24 = 60}}, of which {{24}} satisfy {{t >= 25}}, so {{P(t >= 25 | t >= 10) = 24 / 60 = 2/5}}. {{3/10}} (`24/80`) uses all {{80}} journeys, and {{1/3}} (`1.2 / 3.6`) wrongly uses FD heights instead of bar areas!",
        difficulty: "challenge",
        guideRef: "histograms-frequency-density",
        hints: [
          "Find all three frequencies using `Width × FD` (`20, 36, 24`).",
          "Conditioning on {{t >= 10}} sets the denominator to {{36 + 24 = 60}}, not {{80}}.",
          "Divide the {{t >= 25}} frequency (`24`) by `60` and simplify.",
        ],
        strategy: "Condition on restricted bar areas rather than full N or FD heights",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m5-q20",
        question:
          "A histogram has three bars: {{0 <= m < 8}} (`FD = 1.5`), {{8 <= m < 20}} (`FD = 2.5`), and {{20 <= m < 40}} (`FD = 1.1`). Estimate the **lower quartile {{Q_1}}** of {{m}}.",
        options: ["{{16}}", "{{10}}", "{{9.6}}", "{{14.4}}"],
        answerIndex: 2,
        explanation:
          "Bar areas are {{8(1.5) = 12}}, {{12(2.5) = 30}}, and {{20(1.1) = 22}}, giving total {{N = 64}}. The lower quartile sits at cumulative area {{64 / 4 = 16}}. After the first bar (`12`), we need {{16 - 12 = 4}} inside {{8 <= m < 20}} (`FD = 2.5`), requiring width {{4 / 2.5 = 1.6}}, so {{Q_1 = 8 + 1.6 = 9.6}}. {{14.4}} divides `16 / 2.5` without subtracting the first bar's `12`!",
        difficulty: "challenge",
        guideRef: "histograms-frequency-density",
        hints: [
          "Compute all three bar areas (`12, 30, 22`) to get {{N = 64}}, then find {{N/4 = 16}}.",
          "Subtract the first bar's area (`12`) from `16` to see how much area (`4`) is needed inside {{8 <= m < 20}}.",
          "Divide `4` by `FD = 2.5` and add to {{m = 8}}.",
        ],
        strategy: "Accumulate bar areas to N/4 and divide remainder by FD",
      },
    ],
  },
  {
    id: "vectors-sets-stats-m6",
    title: "MCQ Paper 6 — Grade 8–9 Exam Mastery",
    questions: [
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q01",
        question:
          "In triangle {{OAB}}, {{OA = a}} and {{OB = b}}. Point {{P}} lies on {{OA}} such that {{OP : PA = 3 : 1}}, and {{Q}} is the midpoint of {{AB}}. The straight line {{PQ}} is extended to meet {{OB}} extended at {{R}}, where {{OR = k * b}}. Find the exact value of {{k}}.",
        options: ["{{3}}", "{{2}}", "{{5/4}}", "{{3/2}}"],
        answerIndex: 3,
        explanation:
          "{{OP = (3/4)a}} and {{OQ = (1/2)a + (1/2)b}}, so {{PQ = OQ - OP = -(1/4)a + (1/2)b}}. For {{R}} on {{PQ}} extended, {{OR = OP + t * PQ = (3/4 - t/4)a + (t/2)b}}. Because {{OR = k * b}} has zero {{a}}-component, {{3/4 - t/4 = 0 => t = 3}}, giving {{k = t/2 = 3/2}}. Answering {{3}} stops at the scalar {{t}} instead of {{k}}, and {{2}} mistakenly uses {{OP = (2/3)a}}.",
        difficulty: "challenge",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Find {{OP = (3/4)a}}, {{OQ = (1/2)(a + b)}}, and displacement {{PQ = OQ - OP}}.",
          "Write {{OR = OP + t * PQ}} and group the {{a}} and {{b}} coefficients separately.",
          "Since {{OR = k * b}} lies on {{OB}} extended, set the {{a}}-coefficient to {{0}} to find {{t}}, then read {{k = t/2}}.",
        ],
        strategy: "Set the unwanted base-vector coefficient to zero at the intersection",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q02",
        question:
          "Vectors {{a}} and {{b}} are non-zero and non-parallel. Given that {{(2p - q)a + (p + 3q)b = 11a - 5b}}, find the value of {{p + q}}.",
        options: ["{{7}}", "{{1}}", "{{4}}", "{{-1}}"],
        answerIndex: 1,
        explanation:
          "Because {{a}} and {{b}} are non-parallel, equate their coefficients separately: {{2p - q = 11}} and {{p + 3q = -5}}. Multiplying the first by {{3}} and adding gives {{7p = 28 => p = 4}}, then {{q = 2(4) - 11 = -3}}. Thus {{p + q = 4 + (-3) = 1}}. {{7}} drops the minus sign on {{q = -3}}, and {{4}} stops at {{p}}.",
        difficulty: "challenge",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Equate the {{a}}-coefficients (`2p − q = 11`) and the {{b}}-coefficients (`p + 3q = −5`).",
          "Solve the simultaneous equations by eliminating {{q}} to find {{p = 4}} and {{q = -3}}.",
          "Calculate {{p + q}}, watching the negative sign on {{q}}.",
        ],
        strategy: "Equate coefficients of non-parallel vectors to form simultaneous equations",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q03",
        question:
          "Points {{A}} and {{B}} have position vectors {{OA = col(2, -1)}} and {{OB = col(k, 5)}}, where {{k < 0}}. Given that the length {{|AB| = 10}}, find {{k}}.",
        options: ["{{-8}}", "{{10}}", "{{-6}}", "{{-10}}"],
        answerIndex: 2,
        explanation:
          "{{AB = OB - OA = col(k - 2, 5 - (-1)) = col(k - 2, 6)}}. Using Pythagoras, {{(k - 2)^2 + 6^2 = 10^2 => (k - 2)^2 = 64}}, so {{k - 2 = 8}} ({{k = 10}}) or {{k - 2 = -8}} ({{k = -6}}). Because {{k < 0}}, {{k = -6}}. {{10}} ignores the negative condition, and {{-8}} forgets to add {{2}} when solving {{k - 2 = -8}}.",
        difficulty: "core",
        guideRef: "vector-geometry-proofs",
        hints: [
          "First find {{AB = OB - OA = col(k - 2, 6)}} (watch {{5 - (-1) = 6}}!).",
          "Solve {{(k - 2)^2 + 36 = 100}} and select the solution with {{k < 0}}.",
        ],
        strategy: "Form displacement vector AB, square magnitude, then filter by sign",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q04",
        question:
          "In triangle {{OAB}}, {{OA = 3a}} and {{OB = 6b}}. Point {{P}} lies on the line segment {{AB}} such that {{OP = (9/5)a + (12/5)b}}. Find the ratio {{AP : PB}} in its simplest form.",
        options: ["{{2 : 3}}", "{{3 : 2}}", "{{3 : 4}}", "{{2 : 5}}"],
        answerIndex: 0,
        explanation:
          "Compute {{AB = 6b - 3a}} and {{AP = OP - OA = -(6/5)a + (12/5)b = (2/5)(6b - 3a) = (2/5)AB}}. Hence {{PB = (3/5)AB}}, giving {{AP : PB = 2 : 3}}. {{3 : 4}} wrongly takes the ratio of raw coefficients {{9/5 : 12/5}} ignoring that {{OA = 3a}} and {{OB = 6b}} have different scales, while {{2 : 5}} gives {{AP : AB}}.",
        difficulty: "challenge",
        guideRef: "vector-geometry-proofs",
        hints: [
          "Find both {{AB = OB - OA = 6b - 3a}} and {{AP = OP - OA}}.",
          "Factorise {{AP = (2/5)(6b - 3a)}} to see what fraction of {{AB}} is covered by {{AP}}.",
          "Convert {{AP = (2/5)AB}} into the part-to-part ratio {{AP : PB}} (not {{AP : AB}}!).",
        ],
        strategy: "Compare AP directly with AB before converting fraction to ratio",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q05",
        question:
          "In a school of 80 sixth-formers taking Biology ({{B}}), Chemistry ({{C}}), and Maths ({{M}}): {{n(B ∩ C ∩ M) = 6}}, {{n(B ∩ C) = 15}}, {{n(C ∩ M) = 14}}, and {{n(C) = 36}}. One Chemistry student is chosen at random. Find the probability that this student takes **Biology and Chemistry, but not Maths**.",
        options: ["{{5/12}}", "{{9/80}}", "{{13/36}}", "{{1/4}}"],
        answerIndex: 3,
        explanation:
          "Conditioning on Chemistry sets the denominator to {{n(C)=36}}. Working outward from the triple overlap {{6}}, the number taking Biology and Chemistry but NOT Maths is {{n(B ∩ C ∩ M') = 15 - 6 = 9}}. Thus the probability is {{9 / 36 = 1/4}}. {{5/12}} (`15/36`) forgets to exclude the {{6}} Maths students, and {{9/80}} wrongly divides by all {{80}} students.",
        difficulty: "challenge",
        guideRef: "sets-venn-diagrams",
        hints: [
          "Restrict the sample space to the {{36}} Chemistry students.",
          "Find the petal `B and C only` by subtracting {{n(B ∩ C ∩ M) = 6}} from {{n(B ∩ C)=15}}.",
          "Divide `9` by `36` and simplify.",
        ],
        strategy: "Subtract triple overlap inside the conditioned circle",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q06",
        question:
          "Inside a universal set {{ξ}}, set {{A}} is a subset of set {{B}} ({{A ⊂ B}}), and set {{C}} overlaps both {{A}} and {{B}}. Given {{n(A) = 14}}, {{n(B) = 38}}, {{n(B ∩ C) = 11}}, and {{n(A ∩ C) = 5}}, find {{n(B ∩ A' ∩ C')}}.",
        options: ["{{13}}", "{{24}}", "{{18}}", "{{27}}"],
        answerIndex: 2,
        explanation:
          "Because {{A ⊂ B}}, circle {{A}} sits wholly inside {{B}}, so {{A ∩ C = 5}} sits inside {{B ∩ C = 11}}. Partitioning {{B}} into disjoint pieces gives: `A and C` = {{5}}, `A only` = {{14 - 5 = 9}}, `B and C (not A)` = {{11 - 5 = 6}}, leaving {{n(B ∩ A' ∩ C') = 38 - (5 + 9 + 6) = 18}}. {{13}} (`38 - 14 - 11`) subtracts the {{5}} elements of {{A ∩ C}} twice!",
        difficulty: "challenge",
        guideRef: "sets-venn-diagrams",
        hints: [
          "Draw circle {{A}} completely inside circle {{B}}, with circle {{C}} cutting across both.",
          "Find the three disjoint regions inside {{B}} that lie in {{A}} or {{C}}: `5`, `14 − 5 = 9`, and `11 − 5 = 6`.",
          "Subtract their sum (`20`) from {{n(B)=38}}.",
        ],
        strategy: "Draw A nested inside B and partition B into 4 disjoint pieces",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q07",
        question:
          "In a class of 25 students, 14 study Geography, 12 study History, and 6 study both. Two students are chosen at random **without replacement**. Find the probability that **both** students study **neither** subject.",
        options: ["{{1/25}}", "{{1/30}}", "{{1/20}}", "{{19/30}}"],
        answerIndex: 1,
        explanation:
          "First use inclusion–exclusion: {{n(G ∪ H) = 14 + 12 - 6 = 20}}, so {{25 - 20 = 5}} students study neither. Picking two without replacement gives {{(5/25) * (4/24) = (1/5) * (1/6) = 1/30}}. {{1/25}} (`(5/25)^2`) assumes replacement, and {{1/20}} (`(6/25)*(5/24)`) uses the `6` studying both subjects instead of the `5` studying neither.",
        difficulty: "core",
        guideRef: "sets-venn-diagrams",
        hints: [
          "Use {{n(G ∪ H) = 14 + 12 - 6}} to find how many students study **neither** subject (`25 − 20 = 5`).",
          "Multiply {{(5/25) * (4/24)}} and simplify.",
        ],
        strategy: "Solve Venn outside count first, then multiply without replacement",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q08",
        question:
          "In a universal set {{ξ}} with {{n(ξ) = 40}}, sets {{A}} and {{B}} satisfy {{n(A) = 27}} and {{n(B) = 21}}. What are the **minimum** and **maximum** possible values of {{n(A ∩ B)}}?",
        options: [
          "Minimum {{8}}, maximum {{21}}",
          "Minimum {{0}}, maximum {{21}}",
          "Minimum {{8}}, maximum {{27}}",
          "Minimum {{6}}, maximum {{21}}",
        ],
        answerIndex: 0,
        explanation:
          "Because {{n(A ∪ B)<=40}}, inclusion–exclusion forces {{n(A ∩ B)=27 + 21 - n(A ∪ B)>=48 - 40 = 8}} (sets cannot be disjoint since {{48 > 40}}!). At the other extreme, the overlap cannot exceed the smaller set, so maximum {{n(A ∩ B)=21}} when {{B ⊂ A}}. Claiming minimum {{0}} ignores that {{27 + 21}} overflows {{40}}.",
        difficulty: "core",
        guideRef: "sets-venn-diagrams",
        hints: [
          "For minimum overlap, push {{A}} and {{B}} as far apart as possible so {{n(A ∪ B)=40}}.",
          "For maximum overlap, tuck the smaller circle completely inside the larger circle.",
        ],
        strategy: "Bound intersection using n(A ∪ B) ≤ n(ξ) and A ∩ B ⊂ B",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q09",
        question:
          "A box contains {{4}} black pens and {{n}} blue pens (where {{n > 4}}). Two pens are taken at random **without replacement**. Given that {{P(\"both pens are blue\") = 1/3}}, find the value of {{n}}.",
        options: ["{{10}}", "{{5}}", "{{6}}", "{{8}}"],
        answerIndex: 2,
        explanation:
          "Total pens = {{n + 4}}. Without replacement, {{(n/(n + 4)) * ((n - 1)/(n + 3)) = 1/3}}. Cross-multiplying gives {{3n(n - 1) = (n + 4)(n + 3) => 3n^2 - 3n = n^2 + 7n + 12 => 2n^2 - 10n - 12 = 0 => n^2 - 5n - 6 = 0 => (n - 6)(n + 1) = 0}}, so {{n = 6}}. {{10}} reports total pens {{6 + 4}} instead of blue pens {{n}}.",
        difficulty: "challenge",
        guideRef: "conditional-probability-trees",
        hints: [
          "Write total pens as {{n + 4}} and form {{(n/(n + 4)) * ((n - 1)/(n + 3)) = 1/3}}.",
          "Cross-multiply and simplify to {{n^2 - 5n - 6 = 0}}.",
          "Factorise {{(n - 6)(n + 1) = 0}} and take the positive root.",
        ],
        strategy: "Clear (n + 4)(n + 3) to solve the resulting quadratic",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q10",
        question:
          "A bag contains 3 red, 2 yellow, and 4 blue marbles (9 altogether). Three marbles are taken at random **without replacement**. Find the probability that all three marbles are **different colours** (one of each).",
        options: ["{{1/21}}", "{{2/7}}", "{{1/7}}", "{{16/81}}"],
        answerIndex: 1,
        explanation:
          "One specific order (e.g. Red, Yellow, Blue) has probability {{(3/9) * (2/8) * (4/7) = 24 / 504 = 1/21}}. Because there are {{3 * 2 * 1 = 6}} distinct orders (`RYB, RBY, YRB, YBR, BRY, BYR`), multiply by {{6}}: {{6 * (1/21) = 6/21 = 2/7}}. {{1/21}} forgets the other five orders, and {{1/7}} multiplies by {{3}} instead of {{6}}.",
        difficulty: "challenge",
        guideRef: "conditional-probability-trees",
        hints: [
          "Find the probability of one fixed order, such as Red then Yellow then Blue: {{(3/9)*(2/8)*(4/7)}}.",
          "Count ALL possible orders of the three letters `R, Y, B` (there are `6`, not `3`!).",
          "Multiply {{1/21}} by `6` and simplify.",
        ],
        strategy: "Multiply single-order branch product by all 3! = 6 orderings",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q11",
        question:
          "A bag holds 3 green counters and 5 purple counters. One counter is drawn at random and **not** replaced; instead, **2 counters of the opposite colour** are placed into the bag before a second counter is drawn. Find the probability that the **two counters drawn are the same colour**.",
        options: ["{{13/28}}", "{{13/32}}", "{{23/36}}", "{{13/36}}"],
        answerIndex: 3,
        explanation:
          "Removing 1 counter and inserting 2 changes the total from {{8}} to {{9}} on the second draw! Branch `GG`: {{(3/8) * (2/9) = 6/72}} (now 2 green, 7 purple). Branch `PP`: {{(5/8) * (4/9) = 20/72}} (now 5 green, 4 purple). Summing gives {{26 / 72 = 13/36}}. {{13/28}} uses denominator {{7}} as if no counters were added, and {{23/36}} computes different colours.",
        difficulty: "challenge",
        guideRef: "conditional-probability-trees",
        hints: [
          "Track the exact bag total before the 2nd pick: `8 − 1 + 2 = 9` counters!",
          "Find {{P(GG) = (3/8)*(2/9)}} and {{P(PP) = (5/8)*(4/9)}}.",
          "Sum both over denominator {{72}} and simplify.",
        ],
        strategy: "Update exact bag counts on each branch before multiplying",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q12",
        question:
          "Events {{A}} and {{B}} satisfy {{P(A) = 0.6}}, {{P(B) = 0.5}}, and {{P(A ∪ B) = 0.8}}. Are events {{A}} and {{B}} independent, and what is {{P(A | B)}}?",
        options: [
          "Independent, because {{P(A | B) = 0.6 = P(A)}}.",
          "Dependent, because {{P(A ∩ B) = 0.3}} is not zero.",
          "Independent, because {{P(A | B) = 0.5 = P(B)}}.",
          "Dependent, because {{P(A) + P(B) = 1.1}} exceeds {{1}}.",
        ],
        answerIndex: 0,
        explanation:
          "By the addition law, {{P(A ∩ B)=0.6 + 0.5 - 0.8 = 0.3}}. Then {{P(A | B)=0.3 / 0.5 = 0.6 = P(A)}} (equivalently {{P(A)*P(B)=0.3 = P(A ∩ B)}}), proving {{A}} and {{B}} are **independent**. Claiming they are dependent because {{P(A ∩ B)!=0}} confuses independence with mutual exclusivity!",
        difficulty: "core",
        guideRef: "conditional-probability-trees",
        hints: [
          "First find {{P(A ∩ B)=P(A)+P(B)-P(A ∪ B)}}.",
          "Compute {{P(A | B)=P(A ∩ B)/P(B)}} and check whether it equals {{P(A)}}.",
        ],
        strategy: "Test independence via P(A | B) = P(A)",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q13",
        question:
          "Masses {{m}} (g) of 25 items are grouped as: {{0 < m <= 10}} ({{f = 7}}), {{10 < m <= 20}} ({{f = 10}}), and {{20 < m <= k}} ({{f = 8}}). Given that the estimated mean mass is {{18.6}} g, find the value of {{k}}.",
        options: ["{{35}}", "{{50}}", "{{45}}", "{{70}}"],
        answerIndex: 1,
        explanation:
          "Total {{sum(f * x) = 25 * 18.6 = 465}}. The first two classes contribute {{7(5) + 10(15) = 35 + 150 = 185}}, leaving {{465 - 185 = 280}} for the third class of frequency {{8}}. Its midpoint is {{280 / 8 = 35}}, so {{(20 + k) / 2 = 35 => 20 + k = 70 => k = 50}}. {{35}} stops at the class midpoint without solving for upper boundary {{k}}!",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Multiply total items {{25}} by mean {{18.6}} to get {{sum(f * x) = 465}}.",
          "Subtract {{7(5) + 10(15) = 185}} and divide by {{8}} to find the midpoint of {{20 < m <= k}} (`35`).",
          "Solve {{(20 + k) / 2 = 35}} for {{k}}.",
        ],
        strategy: "Work backwards from ∑fx = N × mean to find the missing midpoint, then upper bound",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q14",
        question:
          "A group of 60 cyclists recorded times with median {{42}} minutes and {{IQR = 11}} minutes. Due to a timing-clock fault, **3 minutes** are subtracted from every cyclist's time. What are the corrected median and IQR?",
        options: [
          "Median {{39}} minutes, {{IQR = 8}} minutes",
          "Median {{42}} minutes, {{IQR = 11}} minutes",
          "Median {{39}} minutes, {{IQR = 11}} minutes",
          "Median {{45}} minutes, {{IQR = 11}} minutes",
        ],
        answerIndex: 2,
        explanation:
          "Subtracting {{3}} minutes from every value shifts {{Q_1}}, Median, and {{Q_3}} all down by {{3}}, so the corrected median is {{42 - 3 = 39}} minutes. However, {{(Q_3 - 3) - (Q_1 - 3) = Q_3 - Q_1 = 11}} minutes: shifting all data by a constant leaves every measure of spread completely unchanged! Subtracting {{3}} from the IQR (`8`) is the classic trap.",
        difficulty: "core",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "If every single time drops by {{3}} minutes, what happens to the middle value (median)?",
          "What happens to the gap {{Q_3 - Q_1}} when BOTH {{Q_3}} and {{Q_1}} drop by {{3}}?",
        ],
        strategy: "Constant shifts move averages but preserve spread (IQR)",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q15",
        question:
          "A cumulative frequency polygon for {{80}} exam marks joins the points {{(0, 0)}}, {{(20, 10)}}, {{(40, 35)}}, {{(60, 75)}}, and {{(80, 80)}} with straight segments. Using linear interpolation, estimate the **interquartile range (IQR)**.",
        options: ["{{24.5}}", "{{40}}", "{{20}}", "{{28.5}}"],
        answerIndex: 0,
        explanation:
          "{{Q_1}} sits at {{CF = 80/4 = 20}} between {{(20, 10)}} and {{(40, 35)}}: {{Q_1 = 20 + ((20 - 10)/(35 - 10)) * 20 = 20 + 8 = 28}}. {{Q_3}} sits at {{CF = (3 * 80)/4 = 60}} between {{(40, 35)}} and {{(60, 75)}}: {{Q_3 = 40 + ((60 - 35)/(75 - 35)) * 20 = 40 + 12.5 = 52.5}}. Thus {{IQR = 52.5 - 28 = 24.5}}. {{40}} subtracts the vertical CF targets {{60 - 20}} instead of horizontal marks!",
        difficulty: "challenge",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Find {{Q_1}} at {{CF = 20}} by interpolating between {{(20, 10)}} and {{(40, 35)}}.",
          "Find {{Q_3}} at {{CF = 60}} by interpolating between {{(40, 35)}} and {{(60, 75)}}.",
          "Subtract {{Q_3 - Q_1}} (`52.5 − 28`).",
        ],
        strategy: "Interpolate Q₁ at N/4 and Q₃ at 3N/4, then subtract",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q16",
        question:
          "On a cumulative frequency polygon for {{120}} runners, a straight line segment connects {{(30, 48)}} to {{(40, 88)}}, where time is in minutes. Estimate how many runners took **longer than {{35}} minutes**.",
        options: ["{{68}}", "{{20}}", "{{32}}", "{{52}}"],
        answerIndex: 3,
        explanation:
          "Since {{35}} is halfway between {{30}} and {{40}}, linear interpolation gives {{CF(35) = (48 + 88) / 2 = 68}} runners taking {{35}} minutes or less. Subtracting from {{N = 120}} gives {{120 - 68 = 52}} runners taking **longer than** {{35}} minutes. {{68}} forgets to subtract from {{120}}, and {{20}} (`88 - 68`) omits the {{32}} runners above {{40}} minutes.",
        difficulty: "core",
        guideRef: "cumulative-frequency-quartiles",
        hints: [
          "Interpolate the cumulative frequency at {{t = 35}} (halfway between `48` and `88`).",
          "Subtract that cumulative total (`68`) from total runners {{120}}.",
        ],
        strategy: "Interpolate CF(k) first, then compute N − CF(k)",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q17",
        question:
          "A histogram has two bars: {{0 <= x < 10}} (`FD = 0.8`) and {{10 <= x < 25}} (`FD = 0.8`). Two items are chosen at random **without replacement** from all items in the histogram. Estimate the probability that **both** items satisfy {{x >= 15}}.",
        options: ["{{4/25}}", "{{14/95}}", "{{33/95}}", "{{2/5}}"],
        answerIndex: 1,
        explanation:
          "Bar frequencies are {{10(0.8) = 8}} and {{15(0.8) = 12}}, giving total {{N = 20}} items. The sub-interval {{15 <= x < 25}} has width {{10}}, containing {{10 * 0.8 = 8}} items. Picking two without replacement gives {{(8/20) * (7/19) = 56 / 380 = 14/95}}. {{4/25}} assumes replacement, and {{33/95}} uses all {{12}} items in {{10 <= x < 25}} instead of slicing at {{15}}.",
        difficulty: "challenge",
        guideRef: "histograms-frequency-density",
        hints: [
          "Calculate total items {{N = 10(0.8) + 15(0.8) = 20}}.",
          "Find how many items lie in {{15 <= x < 25}}: `(25 − 15) × 0.8 = 8`.",
          "Multiply {{(8/20) * (7/19)}} without replacement and simplify.",
        ],
        strategy: "Recover slice count and total N from bar areas, then draw without replacement",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q18",
        question:
          "On a histogram, the class {{0 <= t < 12}} has frequency {{36}} and is drawn {{6}} cm tall. The next class {{12 <= t < k}} has frequency {{45}} and is drawn {{5}} cm tall. Find the value of {{k}}.",
        options: ["{{18}}", "{{21}}", "{{27}}", "{{30}}"],
        answerIndex: 3,
        explanation:
          "For the first bar, {{FD_1 = 36 / 12 = 3.0}}, drawn {{6}} cm tall (scale: {{2}} cm per {{1}} unit of FD). Hence the {{5}} cm bar has {{FD_2 = 5 / 2 = 2.5}}, giving class width {{45 / 2.5 = 18}} and upper boundary {{k = 12 + 18 = 30}}. {{18}} stops at class width without adding {{12}}, and {{21}} treats {{5}} cm directly as `FD = 5`.",
        difficulty: "challenge",
        guideRef: "histograms-frequency-density",
        hints: [
          "Find {{FD_1 = 36 / 12 = 3.0}} and match it to {{6}} cm to unlock the scale (`2 cm = 1 FD`).",
          "Convert {{5}} cm to {{FD_2 = 2.5}}, then compute class width {{45 / 2.5}}.",
          "Add that class width (`18`) to the lower boundary {{12}}.",
        ],
        strategy: "Calibrate FD scale, convert height to FD, then find Width = f ÷ FD",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q19",
        question:
          "A histogram with no numbers on its Frequency Density axis has three bars: {{0 <= x < 10}} is {{3}} cm tall, {{10 <= x < 25}} is {{4}} cm tall, and {{25 <= x < 45}} is {{1.5}} cm tall. Estimate the **median** of {{x}}.",
        options: ["{{22.5}}", "{{25}}", "{{17.5}}", "{{15}}"],
        answerIndex: 2,
        explanation:
          "Because Frequency Density is proportional to bar height, proportional bar areas (`Width × Height`) are {{10(3) = 30}}, {{15(4) = 60}}, and {{20(1.5) = 30}}, totalling {{120}}. Halfway is {{60}}; after the first bar (`30`), we need {{30}} inside {{10 <= x < 25}} (height `4`), taking width {{30 / 4 = 7.5}}, so median = {{10 + 7.5 = 17.5}}. {{22.5}} wrongly halves the x-axis span {{45 / 2}}.",
        difficulty: "challenge",
        guideRef: "histograms-frequency-density",
        hints: [
          "Even without FD numbers, `Width × Height (cm)` is strictly proportional to frequency: find `30, 60, 30`.",
          "Halve total area (`120 ÷ 2 = 60`) and subtract the first bar (`30`).",
          "Divide the remaining `30` by height `4` cm and add to {{x = 10}}.",
        ],
        strategy: "Use Width × Height directly as proportional area when FD scale is absent",
      },
      {
        kind: "mcq",
        id: "vectors-sets-stats-m6-q20",
        question:
          "A grouped table of house prices {{p}} (£1000s) has four classes: {{100 <= p < 150}} ({{f = 35}}), {{150 <= p < 180}} ({{f = 30}}), {{180 <= p < 200}} ({{f = 26}}), and {{200 <= p < 300}} ({{f = 40}}). Which class will have the **tallest bar** on a histogram?",
        options: [
          "{{180 <= p < 200}}",
          "{{200 <= p < 300}}",
          "{{100 <= p < 150}}",
          "{{150 <= p < 180}}",
        ],
        answerIndex: 0,
        explanation:
          "Bar height is Frequency Density (`f ÷ width`): `35/50 = 0.70`, `30/30 = 1.00`, `26/20 = 1.30`, and `40/100 = 0.40`. Thus {{180 <= p < 200}} has the tallest bar (`FD = 1.30`). Choosing {{200 <= p < 300}} falls for the highest raw frequency (`40`), even though its huge width (`100`) actually makes it the **shortest** bar (`FD = 0.40`)!",
        difficulty: "core",
        guideRef: "histograms-frequency-density",
        hints: [
          "The tallest bar on a histogram has the largest **Frequency Density**, NOT necessarily the largest raw frequency.",
          "Compute `f ÷ Class Width` for all four intervals (`50, 30, 20, 100`).",
        ],
        strategy: "Compare Frequency Densities rather than raw class frequencies",
      },
    ],
  },
];
