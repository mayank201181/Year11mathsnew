import type { Paper } from "../../types.ts";

export const mcqPapers: Paper[] = [
  {
    id: "calculus-kinematics-m1",
    title: "MCQ Paper 1 — Core Differentiation & Motion",
    questions: [
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q01",
        question: "Given that {{y = 4x^3 - 7x + 11}}, find {{dy/dx}}.",
        options: ["{{12x^2 - 7x + 11}}", "{{4x^2 - 7}}", "{{12x^2 - 7}}", "{{12x^2 + 4}}"],
        answerIndex: 2,
        explanation:
          "Multiply by each power and subtract 1: {{4x^3 -> 12x^2}}, {{-7x -> -7}}, and the constant {{11 -> 0}}, giving {{12x^2 - 7}}. {{12x^2 + 4}} comes from forgetting that standalone constants differentiate to {{0}} (doing {{-7 + 11}}).",
        difficulty: "warmup",
        guideRef: "differentiating-powers",
        hints: [
          "Apply {{d/dx(a x^n) = n a x^(n - 1)}} to each term separately.",
          "Remember {{x = x^1}} and any standalone constant differentiates to {{0}}.",
        ],
        strategy: "Differentiate term-by-term",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q02",
        question: "Find {{dy/dx}} when {{y = 6/x^2}}.",
        options: ["{{3/x}}", "{{12/x^3}}", "{{-12/x}}", "{{-12/x^3}}"],
        answerIndex: 3,
        explanation:
          "Rewrite in index form first: {{y = 6x^(-2)}}. Multiplying by {{-2}} and subtracting {{1}} from the power gives {{-12x^(-3) = -12/x^3}}. {{-12/x}} comes from adding {{1}} to {{-2}} instead of subtracting {{1}}, while {{3/x}} comes from differentiating only the denominator.",
        difficulty: "warmup",
        guideRef: "differentiating-powers",
        hints: [
          "Rewrite {{6/x^2}} in index form {{6x^(-2)}} before differentiating.",
          "Be careful with negative arithmetic: {{-2 - 1 = -3}}.",
        ],
        strategy: "Rewrite in index form a·xⁿ first",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q03",
        question: "**Extension (not on the 4MA1 specification).** Given that {{y = 10 sqrt(x) - 3x}} for {{x > 0}}, find {{dy/dx}}.",
        options: ["{{5/x - 3}}", "{{5/sqrt(x) - 3}}", "{{20/sqrt(x) - 3}}", "{{5 sqrt(x) - 3}}"],
        answerIndex: 1,
        explanation:
          "Since {{sqrt(x) = x^(1/2)}}, we have {{y = 10x^(1/2) - 3x}}. Applying the power rule gives {{(1/2)(10)x^(1/2 - 1) - 3 = 5x^(-1/2) - 3 = 5/sqrt(x) - 3}}. {{5 sqrt(x) - 3}} forgets to subtract {{1}} from the exponent {{1/2}}.",
        difficulty: "core",
        guideRef: "differentiating-powers",
        hints: [
          "Write {{sqrt(x)}} as {{x^(1/2)}}.",
          "What is {{1/2 - 1}}, and how do you write {{x^(-1/2)}} back as a root?",
        ],
        strategy: "Rewrite in index form a·xⁿ first",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q04",
        question: "Given that {{y = (x^4 - 6x)/x^2}} for {{x != 0}}, find {{dy/dx}}.",
        options: ["{{(4x^3 - 6)/(2x)}}", "{{2x - 6/x^2}}", "{{4x^3 - 6}}", "{{2x + 6/x^2}}"],
        answerIndex: 3,
        explanation:
          "Split the single-denominator fraction BEFORE differentiating: {{y = x^4/x^2 - 6x/x^2 = x^2 - 6x^(-1)}}. Differentiating gives {{2x - (-1)(6)x^(-2) = 2x + 6/x^2}}. {{(4x^3 - 6)/(2x)}} is the classic trap of differentiating numerator and denominator separately.",
        difficulty: "core",
        guideRef: "differentiating-powers",
        hints: [
          "Never differentiate top and bottom separately — divide each numerator term by {{x^2}} first.",
          "Rewrite {{y = x^2 - 6x^(-1)}}, then watch the double negative on {{-6 * (-1)}}.",
        ],
        strategy: "Split fractions over a monomial denominator",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q05",
        question: "Find the gradient of the curve {{y = 2x^3 - 5x^2 + 3}} at the point where {{x = -1}}.",
        options: ["{{4}}", "{{16}}", "{{-16}}", "{{-4}}"],
        answerIndex: 1,
        explanation:
          "{{dy/dx = 6x^2 - 10x}}. Substituting {{x = -1}} gives {{6(-1)^2 - 10(-1) = 6(1) + 10 = 16}}. {{-4}} comes from a sign slip on {{-10(-1)}} (or substituting {{x = -1}} into {{y}} instead of {{dy/dx}}).",
        difficulty: "warmup",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Differentiate {{y}} first to obtain the gradient function {{dy/dx}}.",
          "Substitute {{x = -1}} carefully using brackets: {{(-1)^2 = +1}} and {{-10(-1) = +10}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q06",
        question: "What are the coordinates of the stationary point on the curve {{y = x^2 - 8x + 15}}?",
        options: ["{{(4, -1)}}", "{{(-4, 63)}}", "{{(4, 0)}}", "{{(8, 15)}}"],
        answerIndex: 0,
        explanation:
          "At a stationary point, {{dy/dx = 2x - 8 = 0 => x = 4}}. Substituting {{x = 4}} into the original curve gives {{y = 16 - 32 + 15 = -1}}, so {{(4, -1)}}. {{(4, 0)}} comes from substituting {{x = 4}} back into {{dy/dx}} instead of {{y}}.",
        difficulty: "warmup",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Set {{dy/dx = 0}} to find the {{x}}-coordinate of the stationary point.",
          "Substitute that {{x}} into {{y = x^2 - 8x + 15}} to find {{y}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q07",
        question: "Find the equation of the tangent to the curve {{y = x^3 - 2x + 1}} at the point {{(2, 5)}}.",
        options: ["{{y = -1/10 x + 26/5}}", "{{y = 10x - 15}}", "{{y = 12x - 19}}", "{{y = 10x + 5}}"],
        answerIndex: 1,
        explanation:
          "{{dy/dx = 3x^2 - 2}}. At {{x = 2}}, the tangent gradient is {{m_T = 3(4) - 2 = 10}}. Using {{y - 5 = 10(x - 2)}} gives {{y = 10x - 15}}. {{y = 10x + 5}} mistakenly uses {{5}} as the {{y}}-intercept {{c}} without substituting {{x = 2}}.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Evaluate {{dy/dx = 3x^2 - 2}} at {{x = 2}} to find the numerical gradient {{m_T}}.",
          "Use {{y - y_1 = m_T(x - x_1)}} with {{(x_1, y_1) = (2, 5)}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q08",
        question: "What is the gradient of the **normal** to the curve {{y = 3x^2 - 8x + 2}} at the point where {{x = 2}}?",
        options: ["{{1/4}}", "{{4}}", "{{-4}}", "{{-1/4}}"],
        answerIndex: 3,
        explanation:
          "{{dy/dx = 6x - 8}}. At {{x = 2}}, the tangent gradient is {{m_T = 12 - 8 = 4}}. Because the normal is perpendicular to the tangent ({{m_T * m_N = -1}}), {{m_N = -1/4}}. {{4}} is the tangent gradient and {{1/4}} forgets the negative sign.",
        difficulty: "warmup",
        guideRef: "gradients-tangents-normals",
        hints: [
          "First find the tangent gradient {{m_T}} at {{x = 2}}.",
          "The normal is perpendicular to the tangent, so take the negative reciprocal {{-1/m_T}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q09",
        question:
          "A particle moves along a straight line so that its displacement from {{O}} at time {{t}} seconds is {{s = 3t^2 - 12t + 7}} metres. Find its velocity when {{t = 5}} s.",
        options: ["{{22}} m/s", "{{6}} m/s", "{{18}} m/s", "{{30}} m/s"],
        answerIndex: 2,
        explanation:
          "Velocity is {{v = ds/dt = 6t - 12}}. At {{t = 5}}, {{v = 6(5) - 12 = 18}} m/s. {{22}} m/s comes from substituting {{t = 5}} into {{s}} without differentiating, and {{6}} comes from differentiating twice (acceleration).",
        difficulty: "warmup",
        guideRef: "kinematics-calculus",
        hints: [
          "Differentiate displacement {{s}} with respect to {{t}} to find velocity {{v = ds/dt}}.",
          "Substitute {{t = 5}} into your expression for {{v}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q10",
        question:
          "A particle moves along a straight line with displacement {{s = t^3 - 6t^2 + 9t}} metres for {{t >= 0}}. At what time is the particle **first** at instantaneous rest?",
        options: ["{{t = 1}} s", "{{t = 3}} s", "{{t = 2}} s", "{{t = 0}} s"],
        answerIndex: 0,
        explanation:
          "Instantaneous rest means {{v = ds/dt = 0}}. Differentiating gives {{3t^2 - 12t + 9 = 3(t - 1)(t - 3) = 0}}, so {{t = 1}} s or {{t = 3}} s — first at {{t = 1}} s. {{t = 0}} s solves {{s = 0}} (at the origin), and {{t = 2}} s solves {{a = 0}}.",
        difficulty: "core",
        guideRef: "kinematics-calculus",
        hints: [
          "Instantaneous rest means velocity {{v = ds/dt = 0}} (not {{s = 0}}).",
          "Solve the quadratic {{3t^2 - 12t + 9 = 0}} and pick the smaller time.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q11",
        question: "Given that {{y = (3x - 2)(x + 4)}}, find {{dy/dx}}.",
        options: ["{{6x + 10}}", "{{3x + 10}}", "{{3}}", "{{6x - 8}}"],
        answerIndex: 0,
        explanation:
          "Expand the double brackets BEFORE differentiating: {{y = 3x^2 + 12x - 2x - 8 = 3x^2 + 10x - 8}}, so {{dy/dx = 6x + 10}}. {{3}} comes from the invalid shortcut of differentiating {{(3x - 2)}} to {{3}} and {{(x + 4)}} to {{1}} and multiplying them.",
        difficulty: "core",
        guideRef: "differentiating-powers",
        hints: [
          "You cannot differentiate each bracket separately and multiply!",
          "Expand {{(3x - 2)(x + 4)}} fully into {{ax^2 + bx + c}}, then differentiate.",
        ],
        strategy: "Expand brackets before differentiating",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q12",
        question:
          "**Extension (not on the 4MA1 specification).** The curve {{y = 12x - x^3}} has a stationary point at {{(2, 16)}}. What is the value of {{(d^2 y)/(dx^2)}} at {{x = 2}}, and what is the nature of {{(2, 16)}}?",
        options: ["{{(d^2 y)/(dx^2) = -12}}, so it is a local minimum", "{{(d^2 y)/(dx^2) = 0}}, so the test is inconclusive", "{{(d^2 y)/(dx^2) = 12}}, so it is a local minimum", "{{(d^2 y)/(dx^2) = -12}}, so it is a local maximum"],
        answerIndex: 3,
        explanation:
          "{{dy/dx = 12 - 3x^2}}, and differentiating a second time gives {{(d^2 y)/(dx^2) = -6x}}. At {{x = 2}}, {{(d^2 y)/(dx^2) = -12 < 0}}; a negative second derivative bends downwards (∩), proving {{(2, 16)}} is a **local maximum**.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Differentiate {{dy/dx = 12 - 3x^2}} once more to get {{(d^2 y)/(dx^2)}}.",
          "Remember: {{(d^2 y)/(dx^2) < 0}} means a local maximum (∩).",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q13",
        question:
          "A rectangle has perimeter {{36}} m and width {{x}} m, so its area is {{A = x(18 - x)}} m². Using calculus, what is the **maximum** possible area of the rectangle?",
        options: ["{{9}} m²", "{{72}} m²", "{{324}} m²", "{{81}} m²"],
        answerIndex: 3,
        explanation:
          "Expand first: {{A = 18x - x^2}}. Setting {{dA/dx = 18 - 2x = 0}} gives {{x = 9}} m. Substituting {{x = 9}} back into {{A}} gives {{9(18 - 9) = 81}} m². {{9}} is the optimal width {{x}} rather than the maximum area {{A}}.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Expand {{A = 18x - x^2}} and solve {{dA/dx = 0}} for {{x}}.",
          "Check what the question asks for: substitute {{x}} back into {{A}} to get the area!",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q14",
        question:
          "Find the {{x}}-coordinates of all points on the curve {{y = x^3 - 12x + 5}} where the tangent is parallel to the line {{y = 15x - 4}}.",
        options: ["{{x = -1}} and {{x = 1}}", "{{x = 3}} only", "{{x = -3}} and {{x = 3}}", "{{x = -sqrt(5)}} and {{x = sqrt(5)}}"],
        answerIndex: 2,
        explanation:
          "Parallel lines have equal gradients ({{m = 15}}). Setting {{dy/dx = 3x^2 - 12 = 15}} gives {{3x^2 = 27 => x^2 = 9}}, which has **two** roots: {{x = 3}} and {{x = -3}}. Selecting {{x = 3}} only misses the negative square root.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "What is the gradient of {{y = 15x - 4}}?",
          "Solve {{3x^2 - 12 = 15}} and remember {{x^2 = k}} has both positive and negative roots.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q15",
        question:
          "A particle moves in a straight line with velocity {{v = 4t^2 - 16t + 15}} m/s at time {{t}} seconds. Find its acceleration when {{t = 3}} s.",
        options: ["{{24}} m/s²", "{{3}} m/s²", "{{8}} m/s²", "{{-8}} m/s²"],
        answerIndex: 2,
        explanation:
          "Acceleration is {{a = dv/dt = 8t - 16}}. At {{t = 3}}, {{a = 8(3) - 16 = 8}} m/s². {{3}} comes from evaluating {{v(3)}} without differentiating, while {{24}} drops the {{-16}} term.",
        difficulty: "warmup",
        guideRef: "kinematics-calculus",
        hints: [
          "Acceleration is the derivative of velocity: {{a = dv/dt}}.",
          "Differentiate {{4t^2 - 16t + 15}} with respect to {{t}}, then substitute {{t = 3}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q16",
        question: "Given that {{y = 2x^5 - 4x^3 + 6x - pi^2}}, find {{dy/dx}}.",
        options: ["{{10x^4 - 12x^2 + 6 - 2 pi}}", "{{10x^4 - 12x^2 + 6}}", "{{10x^4 - 12x^2 + 6 - pi^2}}", "{{2x^4 - 4x^2 + 6}}"],
        answerIndex: 1,
        explanation:
          "Differentiating term-by-term gives {{2x^5 -> 10x^4}}, {{-4x^3 -> -12x^2}}, {{6x -> 6}}, and because {{pi^2}} is a constant number with no {{x}}, its derivative is {{0}}. {{10x^4 - 12x^2 + 6 - 2 pi}} treats {{pi}} as if it were the variable {{x}}.",
        difficulty: "warmup",
        guideRef: "differentiating-powers",
        hints: [
          "Apply the power rule to each term in {{x}}.",
          "Remember {{pi^2}} is just a constant number, so its derivative with respect to {{x}} is {{0}}.",
        ],
        strategy: "Differentiate term-by-term",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q17",
        question: "A curve has equation {{y = x^2 + 6x - 4}}. At which {{x}}-coordinate is the gradient of the curve equal to {{10}}?",
        options: ["{{x = 2}}", "{{x = 8}}", "{{x = 5}}", "{{x = -2}}"],
        answerIndex: 0,
        explanation:
          "Differentiating gives the gradient function {{dy/dx = 2x + 6}}. Setting {{2x + 6 = 10}} gives {{2x = 4}}, so {{x = 2}}. {{x = 8}} comes from adding {{6}} to {{10}} instead of subtracting {{6}}, and {{x = 5}} ignores the {{+ 6}} term.",
        difficulty: "warmup",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Find {{dy/dx}} first to get a formula for the gradient.",
          "Set your expression for {{dy/dx}} equal to {{10}} and solve for {{x}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q18",
        question: "Find the {{x}}-coordinates of the two stationary points on the curve {{y = 1/3 x^3 - 2x^2 - 5x + 4}}.",
        options: ["{{x = -5}} and {{x = 1}}", "{{x = -1}} and {{x = 5}}", "{{x = 1}} and {{x = 5}}", "{{x = -2}} and {{x = 2}}"],
        answerIndex: 1,
        explanation:
          "Differentiating gives {{dy/dx = x^2 - 4x - 5}}. At stationary points {{dy/dx = 0}}, so {{(x - 5)(x + 1) = 0}}, giving {{x = -1}} and {{x = 5}}. {{x = -5}} and {{x = 1}} comes from reversing the signs when factorising {{x^2 - 4x - 5}}.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Differentiate term-by-term: what is {{d/dx(1/3 x^3)}}?",
          "Set {{x^2 - 4x - 5 = 0}} and factorise carefully.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q19",
        question:
          "A particle moves in a straight line so that its displacement from {{O}} at time {{t}} seconds is {{s = 4t^3 - 3t^2 + 5t}} metres. What is the **initial** velocity of the particle?",
        options: ["{{0}} m/s", "{{-6}} m/s", "{{5}} m/s", "{{11}} m/s"],
        answerIndex: 2,
        explanation:
          "Velocity is {{v = ds/dt = 12t^2 - 6t + 5}}. 'Initial' means {{t = 0}}, so {{v(0) = 5}} m/s. {{0}} m/s evaluates initial displacement {{s(0)}} without differentiating, while {{-6}} m/s evaluates the initial acceleration {{a(0)}}.",
        difficulty: "core",
        guideRef: "kinematics-calculus",
        hints: [
          "Differentiate {{s}} with respect to {{t}} to find the velocity formula {{v = ds/dt}}.",
          "'Initial' always means substituting {{t = 0}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m1-q20",
        question: "The tangent to the curve {{y = 2x^2 - 3x + 1}} at the point {{(3, 10)}} meets the {{y}}-axis at {{(0, c)}}. Find the value of {{c}}.",
        options: ["{{-17}}", "{{10}}", "{{-27}}", "{{1}}"],
        answerIndex: 0,
        explanation:
          "{{dy/dx = 4x - 3}}, so at {{x = 3}} the tangent gradient is {{m_T = 12 - 3 = 9}}. Using {{y - 10 = 9(x - 3)}} gives {{y = 9x - 17}}, so {{c = -17}}. {{10}} mistakenly uses the point's {{y}}-coordinate as the {{y}}-intercept, while {{1}} is the curve's own {{y}}-intercept.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Evaluate {{dy/dx = 4x - 3}} at {{x = 3}} to find the tangent gradient {{m_T}}.",
          "Form {{y - 10 = m_T(x - 3)}} and rearrange into {{y = mx + c}}.",
        ],
      },
    ],
  },
  {
    id: "calculus-kinematics-m2",
    title: "MCQ Paper 2 — Normals, Turning Points & Reversals",
    questions: [
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q01",
        question: "**Extension (not on the 4MA1 specification).** Given that {{y = 4x^(3/2) - 9/x}} for {{x > 0}}, find {{dy/dx}}.",
        options: ["{{6 sqrt(x) + 9/x^2}}", "{{6x^(5/2) + 9/x^2}}", "{{6 sqrt(x) - 9/x^2}}", "{{6/sqrt(x) + 9/x^2}}"],
        answerIndex: 0,
        explanation:
          "Rewrite {{y = 4x^(3/2) - 9x^(-1)}}. Differentiating gives {{(3/2)(4)x^(1/2) - (-1)(9)x^(-2) = 6 sqrt(x) + 9/x^2}}. {{6 sqrt(x) - 9/x^2}} misses the sign change when multiplying {{-9}} by {{-1}}.",
        difficulty: "core",
        guideRef: "differentiating-powers",
        hints: [
          "Write {{-9/x}} as {{-9x^(-1)}} before differentiating.",
          "Check {{(3/2) * 4 = 6}} with new power {{3/2 - 1 = 1/2}}, and {{-9 * (-1) = +9}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q02",
        question: "**Extension (not on the 4MA1 specification).** Find the gradient of the curve {{y = 8/sqrt(x) + x^2}} at the point where {{x = 4}}.",
        options: ["{{6}}", "{{20}}", "{{8.5}}", "{{7.5}}"],
        answerIndex: 3,
        explanation:
          "Write {{y = 8x^(-1/2) + x^2}}, so {{dy/dx = -4x^(-3/2) + 2x}}. At {{x = 4}}, {{4^(3/2) = (sqrt(4))^3 = 8}}, giving {{-4/8 + 2(4) = -0.5 + 8 = 7.5}}. {{8.5}} comes from forgetting the minus sign on {{-1/2}}.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Rewrite {{8/sqrt(x)}} as {{8x^(-1/2)}} so {{dy/dx = -4x^(-3/2) + 2x}}.",
          "Evaluate {{4^(-3/2) = 1 / (sqrt(4))^3 = 1/8}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q03",
        question:
          "Find the equation of the **normal** to {{y = 2x^2 - 5x + 4}} at the point {{(2, 2)}}, giving your answer in the form {{ax + by + c = 0}}.",
        options: ["{{x + 3y - 8 = 0}}", "{{3x - y - 4 = 0}}", "{{x - 3y + 4 = 0}}", "{{x + 3y - 4 = 0}}"],
        answerIndex: 0,
        explanation:
          "{{dy/dx = 4x - 5}}, so at {{x = 2}} the tangent gradient is {{m_T = 3}} and the normal gradient is {{m_N = -1/3}}. Using {{y - 2 = (-1/3)(x - 2)}} and multiplying by {{3}} gives {{3y - 6 = -x + 2 => x + 3y - 8 = 0}}. {{3x - y - 4 = 0}} is the tangent, not the normal.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "At {{x = 2}}, find {{m_T = 4(2) - 5}}, then take {{m_N = -1/m_T}}.",
          "Write {{y - 2 = m_N(x - 2)}} and clear fractions.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q04",
        question: "Find the sum of the {{y}}-coordinates of the two stationary points on {{y = 2x^3 - 9x^2 + 12x - 1}}.",
        options: ["{{9}}", "{{7}}", "{{3}}", "{{0}}"],
        answerIndex: 1,
        explanation:
          "{{dy/dx = 6x^2 - 18x + 12 = 6(x - 1)(x - 2) = 0}}, giving {{x = 1}} and {{x = 2}}. On the curve, {{y(1) = 2 - 9 + 12 - 1 = 4}} and {{y(2) = 16 - 36 + 24 - 1 = 3}}, whose sum is {{4 + 3 = 7}}. {{3}} sums the {{x}}-coordinates ({{1 + 2}}) instead!",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Solve {{6x^2 - 18x + 12 = 0}} for the two stationary {{x}}-values.",
          "Substitute each {{x}} into {{y = 2x^3 - 9x^2 + 12x - 1}} and add the two {{y}}-values.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q05",
        question: "For what set of values of {{x}} is the function {{f(x) = x^3 - 3x^2 - 9x + 7}} **decreasing**?",
        options: ["{{x < 3}}", "{{-1 < x < 3}}", "{{x < -1}} or {{x > 3}}", "{{-3 < x < 1}}"],
        answerIndex: 1,
        explanation:
          "A function is decreasing where {{f'(x) < 0}}. Here {{f'(x) = 3x^2 - 6x - 9 = 3(x - 3)(x + 1) < 0}}. Since {{3(x - 3)(x + 1)}} is a positive-∪ quadratic with roots {{-1}} and {{3}}, it is negative strictly between the roots: {{-1 < x < 3}}.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Decreasing means gradient {{f'(x) < 0}}.",
          "Factorise {{3x^2 - 6x - 9 < 0}} and sketch the ∪-shaped parabola of {{f'(x)}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q06",
        question:
          "An open-topped cylindrical tin has base radius {{r}} cm, height {{h}} cm, and volume {{500 pi}} cm³. Which expression gives its outer surface area {{A}} cm² in terms of {{r}}?",
        options: ["{{pi r^2 + (1000 pi)/r}}", "{{pi r^2 + 1000/r}}", "{{pi r^2 + (500 pi)/r}}", "{{2 pi r^2 + (1000 pi)/r}}"],
        answerIndex: 0,
        explanation:
          "From {{pi r^2 h = 500 pi}}, we get {{h = 500/r^2}}. Because the tin is **open-topped**, it has only ONE circular base plus the curved wall: {{A = pi r^2 + 2 pi r h = pi r^2 + 2 pi r(500/r^2) = pi r^2 + (1000 pi)/r}}. {{2 pi r^2 + (1000 pi)/r}} mistakenly includes a lid.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Rearrange {{pi r^2 h = 500 pi}} to make {{h}} the subject.",
          "An open-topped cylinder has area {{pi r^2 + 2 pi r h}} (one base, not two!).",
        ],
        strategy: "Use constraint to eliminate the second variable",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q07",
        question: "Find the minimum value of {{y = x^2 + 16/x}} for {{x > 0}}.",
        options: ["{{20}}", "{{12}}", "{{8}}", "{{2}}"],
        answerIndex: 1,
        explanation:
          "{{dy/dx = 2x - 16/x^2 = 0 => 2x^3 = 16 => x^3 = 8 => x = 2}}. Since {{(d^2 y)/(dx^2) = 2 + 32/x^3 > 0}} for {{x > 0}}, this is a minimum with value {{y = 2^2 + 16/2 = 4 + 8 = 12}}. {{2}} is the {{x}}-value rather than the minimum {{y}}-value.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Rewrite as {{y = x^2 + 16x^(-1)}} and set {{dy/dx = 0}}.",
          "Multiply through by {{x^2}} to solve {{2x^3 = 16}}, then plug {{x}} back into {{y}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q08",
        question:
          "A particle moves along a line so that {{s = 18t + 3t^2 - t^3}} metres for {{t >= 0}}. What is the **maximum velocity** reached by the particle?",
        options: ["{{36}} m/s", "{{21}} m/s", "{{1}} m/s", "{{18}} m/s"],
        answerIndex: 1,
        explanation:
          "Velocity is {{v = ds/dt = 18 + 6t - 3t^2}}. Maximum **velocity** occurs when {{dv/dt = a = 0}}: {{6 - 6t = 0 => t = 1}} s (with {{(d^2 v)/(dt^2) = -6 < 0}}). At {{t = 1}}, {{v = 18 + 6 - 3 = 21}} m/s. {{18}} m/s is only the initial velocity {{v(0)}}; setting {{v = 0}} (at {{t = 1 + sqrt(7)}}, about {{3.65}} s) finds the time of maximum displacement, not maximum velocity.",
        difficulty: "core",
        guideRef: "kinematics-calculus",
        hints: [
          "First find {{v = ds/dt = 18 + 6t - 3t^2}}.",
          "To maximise **velocity**, differentiate {{v}} and set {{dv/dt = 0}} (do NOT set {{v = 0}}!).",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q09",
        question:
          "A particle has displacement {{s = t^2 - 6t + 8}} metres from {{O}} at time {{t >= 0}}. Find the **speed** of the particle when it first passes through {{O}}.",
        options: ["{{-2}} m/s", "{{6}} m/s", "{{2}} m/s", "{{0}} m/s"],
        answerIndex: 2,
        explanation:
          "Passing through {{O}} means {{s = 0}}: {{(t - 2)(t - 4) = 0}}, so first at {{t = 2}} s. Velocity is {{v = 2t - 6}}, giving {{v(2) = -2}} m/s. Because **speed** is the magnitude {{|v|}}, the speed is {{2}} m/s (never negative!).",
        difficulty: "core",
        guideRef: "kinematics-calculus",
        hints: [
          "Solve {{s = 0}} to find the first time the particle is at the origin {{O}}.",
          "Evaluate {{v = ds/dt}} at that time, and remember speed is {{|v| >= 0}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q10",
        question: "The curve {{y = k x^2 - 12x + 5}} has a stationary point at {{x = 3}}. Find the value of the constant {{k}}.",
        options: ["{{31/9}}", "{{-2}}", "{{4}}", "{{2}}"],
        answerIndex: 3,
        explanation:
          "Differentiating gives {{dy/dx = 2kx - 12}}. Since there is a stationary point at {{x = 3}}, {{2k(3) - 12 = 0 => 6k = 12 => k = 2}}. {{31/9}} comes from setting {{y = 0}} at {{x = 3}} instead of {{dy/dx = 0}}.",
        difficulty: "warmup",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Find {{dy/dx}} in terms of {{k}} and {{x}}.",
          "Substitute {{x = 3}} into {{dy/dx = 0}} and solve for {{k}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q11",
        question: "The tangent to the curve {{y = 8/x}} at the point {{(2, 4)}} crosses the {{x}}-axis at {{P}}. What are the coordinates of {{P}}?",
        options: ["{{(3, 0)}}", "{{(6, 0)}}", "{{(4, 0)}}", "{{(0, 8)}}"],
        answerIndex: 2,
        explanation:
          "{{y = 8x^(-1) => dy/dx = -8/x^2}}. At {{x = 2}}, {{m_T = -2}}, so the tangent is {{y - 4 = -2(x - 2) => y = -2x + 8}}. On the {{x}}-axis, {{y = 0 => x = 4}}, giving {{P(4, 0)}}. {{(0, 8)}} is where the tangent crosses the {{y}}-axis.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Find {{dy/dx = -8/x^2}} at {{x = 2}} to form the tangent equation.",
          "Set {{y = 0}} to find where the tangent meets the {{x}}-axis.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q12",
        question:
          "A particle moves along a line with displacement {{s = 2t^3 - 15t^2 + 24t}} metres for {{t >= 0}}. Find the **total distance** travelled between {{t = 0}} and {{t = 3}} s.",
        options: ["{{31}} m", "{{-9}} m", "{{9}} m", "{{20}} m"],
        answerIndex: 0,
        explanation:
          "Check reversals: {{v = 6t^2 - 30t + 24 = 6(t - 1)(t - 4) = 0}}, so the particle turns around at {{t = 1}} s inside {{(0, 3)}}. Now {{s(0) = 0}}, {{s(1) = 11}} m, and {{s(3) = -9}} m. Total distance {{= |11 - 0| + |-9 - 11| = 11 + 20 = 31}} m! {{9}} m ignores the turnaround at {{t = 1}}.",
        difficulty: "challenge",
        guideRef: "kinematics-calculus",
        hints: [
          "Solve {{v = ds/dt = 0}} to check whether the particle changes direction between {{t = 0}} and {{t = 3}}.",
          "Only {{t = 1}} lies inside {{(0, 3)}}; evaluate {{s(0)}}, {{s(1)}}, and {{s(3)}}.",
          "Add {{|s(1) - s(0)| + |s(3) - s(1)|}}.",
        ],
        strategy: "Split journey at v = 0 times for total distance",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q13",
        question: "**Extension (not on the 4MA1 specification).** Differentiate {{y = (2x - 1)^2 / sqrt(x)}} with respect to {{x}} ({{x > 0}}).",
        options: ["{{6x^(1/2) - 2x^(-1/2) + 1/2 x^(-3/2)}}", "{{4(2x - 1) / (1/(2 sqrt(x)))}}", "{{6x^(1/2) - 2x^(-1/2) - 1/2 x^(-3/2)}}", "{{8x^(1/2) - 4x^(-1/2)}}"],
        answerIndex: 2,
        explanation:
          "Expand the top and divide each term by {{x^(1/2)}}: {{y = (4x^2 - 4x + 1)/x^(1/2) = 4x^(3/2) - 4x^(1/2) + x^(-1/2)}}. Differentiating term-by-term gives {{6x^(1/2) - 2x^(-1/2) - 1/2 x^(-3/2)}}. The {{+ 1/2 x^(-3/2)}} distractor drops the minus sign from {{-1/2}}.",
        difficulty: "challenge",
        guideRef: "differentiating-powers",
        hints: [
          "Expand {{(2x - 1)^2 = 4x^2 - 4x + 1}} first.",
          "Divide every term by {{x^(1/2)}} by subtracting {{1/2}} from each exponent.",
          "Differentiate {{4x^(3/2) - 4x^(1/2) + x^(-1/2)}} term-by-term.",
        ],
        strategy: "Expand, split and rewrite in index form",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q14",
        question:
          "A solid cuboid has dimensions {{x}} cm by {{2x}} cm by {{h}} cm and total surface area {{72}} cm². Which expression gives its volume {{V}} cm³ in terms of {{x}}?",
        options: ["{{48x - 8/3 x^3}}", "{{24x - 4/3 x^3}}", "{{24x - 4x^3}}", "{{12x - 2/3 x^3}}"],
        answerIndex: 1,
        explanation:
          "Total surface area of the 6 faces is {{2(2x^2) + 2(xh) + 2(2xh) = 4x^2 + 6xh = 72}}, so {{xh = (72 - 4x^2)/6 = 12 - 2/3 x^2}}. Volume is {{V = 2x^2 h = 2x(xh) = 2x(12 - 2/3 x^2) = 24x - 4/3 x^3}}. {{12x - 2/3 x^3}} uses {{x^2 h}} instead of {{2x^2 h}}.",
        difficulty: "challenge",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Sum all 6 faces of the solid cuboid: two {{x * 2x}} faces, two {{x * h}} faces, and two {{2x * h}} faces.",
          "Equate {{4x^2 + 6xh = 72}} and rearrange for {{h}} (or {{xh}}).",
          "Substitute into {{V = 2x^2 h}} and simplify.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q15",
        question:
          "On a smooth curve {{y = f(x)}}, a student finds {{dy/dx = -0.4}} at {{x = 2.9}}, {{dy/dx = 0}} at {{x = 3}}, and {{dy/dx = +0.5}} at {{x = 3.1}}. What does this prove about the point at {{x = 3}}?",
        options: ["It is a local minimum", "The curve crosses the x-axis at x = 3", "It is a local maximum", "It is a rising point of inflection"],
        answerIndex: 0,
        explanation:
          "As {{x}} increases through {{3}}, the gradient changes sign from negative (sloping down) through zero (flat) to positive (sloping up): {{- -> 0 -> +}}. That trough shape (∪) proves {{x = 3}} is a **local minimum**.",
        difficulty: "warmup",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Sketch the three mini tangent slopes in order: negative (`\\`), zero (`—`), positive (`/`).",
          "Does `\\ — /` form a peak (maximum) or a trough (minimum)?",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q16",
        question: "Given that {{y = x(3x - 2/x^2)}} for {{x != 0}}, find {{dy/dx}}.",
        options: ["{{6x - 2/x^2}}", "{{3 + 4/x^3}}", "{{6x + 2/x^2}}", "{{6x + 4/x^3}}"],
        answerIndex: 2,
        explanation:
          "Expand the bracket and simplify indices BEFORE differentiating: {{y = 3x^2 - 2/x = 3x^2 - 2x^(-1)}}. Differentiating gives {{6x - 2(-1)x^(-2) = 6x + 2/x^2}}. {{6x - 2/x^2}} misses the double negative {{-2 * (-1) = +2}}, while {{6x + 4/x^3}} forgets to cancel {{x}} with {{x^2}}.",
        difficulty: "core",
        guideRef: "differentiating-powers",
        hints: [
          "Multiply {{x}} into both terms inside the bracket first: what is {{x * (2/x^2)}}?",
          "Rewrite as {{3x^2 - 2x^(-1)}} and watch the sign on {{-2 * (-1)}}.",
        ],
        strategy: "Expand brackets before differentiating",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q17",
        question: "A curve has equation {{y = x^3 - 6x^2 + 11x - 2}}. Find the equation of the **normal** to the curve at the point {{(1, 4)}}.",
        options: ["{{y = 2x + 2}}", "{{y = 1/2 x + 7/2}}", "{{y = -1/2 x + 4}}", "{{y = -1/2 x + 9/2}}"],
        answerIndex: 3,
        explanation:
          "{{dy/dx = 3x^2 - 12x + 11}}, so at {{x = 1}} the tangent gradient is {{m_T = 3 - 12 + 11 = 2}}. The normal gradient is {{m_N = -1/2}}, giving {{y - 4 = (-1/2)(x - 1) => y = -1/2 x + 9/2}}. {{y = 2x + 2}} is the tangent, and {{y = 1/2 x + 7/2}} forgets the minus sign in {{-1/m_T}}.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Evaluate {{dy/dx}} at {{x = 1}} to get {{m_T}}, then take the negative reciprocal {{m_N = -1/m_T}}.",
          "Substitute {{(1, 4)}} and {{m_N}} into {{y - y_1 = m_N(x - x_1)}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q18",
        question:
          "An open-topped rectangular box has a square base of side {{x}} cm, height {{h}} cm, and fixed volume {{32}} cm³. Find the **minimum** outer surface area of the box.",
        options: ["{{64}} cm²", "{{32}} cm²", "{{4}} cm²", "{{48}} cm²"],
        answerIndex: 3,
        explanation:
          "From {{x^2 h = 32}}, we get {{h = 32/x^2}}. Since the box is open-topped, {{A = x^2 + 4xh = x^2 + 128/x}}. Setting {{dA/dx = 2x - 128/x^2 = 0}} gives {{x^3 = 64 => x = 4}} cm (with {{(d^2 A)/(dx^2) = 2 + 256/x^3 > 0}}). Minimum area is {{4^2 + 128/4 = 16 + 32 = 48}} cm². {{64}} cm² adds a lid's area ({{16}} cm²) on top of the correct {{x = 4}} answer.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Write {{h = 32/x^2}} and substitute into the open-topped area {{A = x^2 + 4xh}}.",
          "Solve {{dA/dx = 2x - 128/x^2 = 0}} for {{x}}, then substitute back into {{A}}.",
        ],
        strategy: "Use constraint to eliminate the second variable",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q19",
        question:
          "A particle moves along a straight line with velocity {{v = t^2 - 8t + 12}} m/s for {{t >= 0}}. For what range of values of {{t}} is the particle moving in the **negative direction**?",
        options: ["{{0 <= t < 4}}", "{{t < 2}} or {{t > 6}}", "{{2 < t < 6}}", "{{t > 4}}"],
        answerIndex: 2,
        explanation:
          "Moving in the negative direction means velocity {{v < 0}}. Factorising gives {{(t - 2)(t - 6) < 0}}, which holds strictly between the roots: {{2 < t < 6}}. {{0 <= t < 4}} solves {{a = dv/dt < 0}}, confusing negative acceleration with moving backwards.",
        difficulty: "core",
        guideRef: "kinematics-calculus",
        hints: [
          "Direction of motion depends on the sign of velocity {{v}}, not acceleration {{a}}.",
          "Factorise {{t^2 - 8t + 12 < 0}} and sketch the ∪-shaped parabola.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m2-q20",
        question:
          "A particle moves along a straight line with displacement {{s = t^3 - 3t^2 - 9t + 10}} metres for {{t >= 0}}. Find the **total distance** travelled by the particle during the first {{4}} seconds ({{0 <= t <= 4}}).",
        options: ["{{20}} m", "{{24}} m", "{{10}} m", "{{34}} m"],
        answerIndex: 3,
        explanation:
          "First find reversals: {{v = 3t^2 - 6t - 9 = 3(t - 3)(t + 1) = 0}}, so the only turnaround for {{t >= 0}} is {{t = 3}} s (inside {{(0, 4)}}). Now {{s(0) = 10}}, {{s(3) = -17}}, and {{s(4) = -10}}. Total distance {{= |-17 - 10| + |-10 - (-17)| = 27 + 7 = 34}} m! {{20}} m is only the net displacement magnitude {{|-10 - 10|}}, and {{24}} m forgets that {{s(0) = 10}}.",
        difficulty: "challenge",
        guideRef: "kinematics-calculus",
        hints: [
          "Differentiate {{s}} and solve {{v = 0}} to find any reversal time inside {{(0, 4)}}.",
          "Evaluate {{s(0)}}, {{s(3)}}, and {{s(4)}} — do not assume {{s(0) = 0}}!",
          "Sum the absolute lengths of both legs: {{|s(3) - s(0)| + |s(4) - s(3)|}}.",
        ],
        strategy: "Split journey at v = 0 times for total distance",
      },
    ],
  },
  {
    id: "calculus-kinematics-m3",
    title: "MCQ Paper 3 — Grade 8–9 Exam Problem Solving",
    questions: [
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q01",
        question:
          "The curve {{y = a x^3 + b x}} passes through {{(2, 10)}} and has gradient {{21}} at {{x = 2}}. Find the values of {{a}} and {{b}}.",
        options: ["{{a = 2, b = -3}}", "{{a = 1, b = 1}}", "{{a = 3, b = -7}}", "{{a = 2, b = 3}}"],
        answerIndex: 0,
        explanation:
          "Point {{(2, 10)}} gives {{8a + 2b = 10 => 4a + b = 5}}. Differentiating gives {{dy/dx = 3ax^2 + b}}, so at {{x = 2}}: {{12a + b = 21}}. Subtracting the first equation from the second gives {{8a = 16 => a = 2}}, and {{b = 5 - 8 = -3}}.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Substitute {{(2, 10)}} into {{y = a x^3 + b x}} for one equation in {{a}} and {{b}}.",
          "Substitute {{x = 2}} into {{dy/dx = 3a x^2 + b = 21}} for a second equation, then solve simultaneously.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q02",
        question:
          "The normal to the parabola {{y = x^2 - 4x + 7}} at {{P(3, 4)}} meets the parabola again at {{Q}}. Find the {{x}}-coordinate of {{Q}}.",
        options: ["{{-1/2}}", "{{1}}", "{{1/2}}", "{{5/2}}"],
        answerIndex: 2,
        explanation:
          "{{dy/dx = 2x - 4}}, so at {{x = 3}}, {{m_T = 2}} and {{m_N = -1/2}}. The normal is {{y - 4 = -1/2(x - 3) => y = -1/2 x + 11/2}}. Equating with {{x^2 - 4x + 7}} gives {{2x^2 - 7x + 3 = 0 => (2x - 1)(x - 3) = 0}}, so {{Q}} has {{x = 1/2}}.",
        difficulty: "challenge",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Find the equation of the normal at {{(3, 4)}} using {{m_N = -1/2}}.",
          "Set the normal's {{y}} equal to {{x^2 - 4x + 7}} and multiply by {{2}}.",
          "Since {{x = 3}} is already a root ({{P}}), factor out {{(x - 3)}} to read off {{Q}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q03",
        question:
          "A wire of total length {{60}} cm is cut and joined to form all {{12}} edges of a cuboid frame with a square base of side {{x}} cm and height {{h}} cm. Find the maximum volume enclosed by the frame.",
        options: ["{{64}} cm³", "{{125}} cm³", "{{1000}} cm³", "{{5}} cm³"],
        answerIndex: 1,
        explanation:
          "A square-based cuboid has {{8}} edges of length {{x}} (top and bottom squares) and {{4}} vertical edges of length {{h}}: {{8x + 4h = 60 => h = 15 - 2x}}. Thus {{V = x^2(15 - 2x) = 15x^2 - 2x^3}}. Setting {{dV/dx = 30x - 6x^2 = 0}} gives {{x = 5}} cm ({{x > 0}}), so max {{V = 25(5) = 125}} cm³.",
        difficulty: "challenge",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Count all 12 edges carefully: 4 on the bottom square, 4 on the top square, and 4 vertical heights!",
          "Use {{8x + 4h = 60}} to express {{h = 15 - 2x}}, then form {{V = x^2 h}}.",
          "Solve {{dV/dx = 0}} for {{x > 0}} and substitute back into {{V}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q04",
        question:
          "A particle moves along a straight line so that {{s = t^3 - 12t^2 + 36t + 5}} metres ({{t >= 0}}). What is the distance between the two points where the particle is at instantaneous rest?",
        options: ["{{32}} m", "{{37}} m", "{{4}} m", "{{42}} m"],
        answerIndex: 0,
        explanation:
          "{{v = ds/dt = 3t^2 - 24t + 36 = 3(t - 2)(t - 6) = 0}}, so rest occurs at {{t = 2}} s and {{t = 6}} s. Their positions are {{s(2) = 8 - 48 + 72 + 5 = 37}} m and {{s(6) = 216 - 432 + 216 + 5 = 5}} m. The distance between them is {{|37 - 5| = 32}} m ({{4}} is the time interval!).",
        difficulty: "core",
        guideRef: "kinematics-calculus",
        hints: [
          "Solve {{v = ds/dt = 0}} to find the two times {{t_1}} and {{t_2}}.",
          "Compute {{s(t_1)}} and {{s(t_2)}} and find {{|s(t_1) - s(t_2)|}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q05",
        question: "Find the stationary points of the curve {{y = x + 9/x}} ({{x != 0}}) and state their natures.",
        options: ["{{(-9, -10)}} local maximum and {{(9, 10)}} local minimum", "{{(3, 6)}} only, a local minimum", "{{(3, 6)}} local maximum and {{(-3, -6)}} local minimum", "{{(-3, -6)}} local maximum and {{(3, 6)}} local minimum"],
        answerIndex: 3,
        explanation:
          "{{dy/dx = 1 - 9/x^2 = 0 => x^2 = 9 => x = 3}} or {{-3}}, giving {{(3, 6)}} and {{(-3, -6)}}. The branch with {{x > 0}} is ∪-shaped, so {{(3, 6)}} is a **local minimum**; the branch with {{x < 0}} is ∩-shaped, so {{(-3, -6)}} is a **local maximum** (extension check: {{(d^2 y)/(dx^2) = 18/x^3}} is {{2/3 > 0}} at {{x = 3}} and {{-2/3 < 0}} at {{x = -3}}). Don't judge max/min just by which {{y}} looks larger across an asymptote!",
        difficulty: "challenge",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Solve {{1 - 9/x^2 = 0}} remembering both {{x = 3}} and {{x = -3}}.",
          "Sketch each branch rather than guessing from {{y}}-values: for {{x > 0}}, {{y}} is very large both close to {{x = 0}} and when {{x}} is large, so is that branch ∪-shaped or ∩-shaped?",
          "Do the same for {{x < 0}}. (Extension check: {{(d^2 y)/(dx^2) = 18/x^3}} is positive at a minimum and negative at a maximum.)",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q06",
        question:
          "A sector of a circle of radius {{r}} cm and arc length {{L}} cm has perimeter {{2r + L = 20}} cm and area {{A = 1/2 r L}} cm². Find the maximum possible area of the sector.",
        options: ["{{50}} cm²", "{{100}} cm²", "{{5}} cm²", "{{25}} cm²"],
        answerIndex: 3,
        explanation:
          "Substitute {{L = 20 - 2r}} into {{A = 1/2 r(20 - 2r) = 10r - r^2}}. Setting {{dA/dr = 10 - 2r = 0}} gives {{r = 5}} cm, so maximum area is {{A = 10(5) - 25 = 25}} cm². {{5}} is the optimal radius {{r}}, not the area.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Eliminate {{L}} using {{L = 20 - 2r}} to write {{A}} solely in terms of {{r}}.",
          "Solve {{dA/dr = 0}} for {{r}} and substitute back into {{A}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q07",
        question:
          "A particle moves along a line with velocity {{v = 12t - 3t^2}} m/s for {{t >= 0}}. For what range of values of {{t}} is the particle moving in the **positive direction** while **slowing down**?",
        options: ["{{t > 2}}", "{{2 < t < 4}}", "{{t > 4}}", "{{0 < t < 2}}"],
        answerIndex: 1,
        explanation:
          "Moving in the positive direction requires {{v = 3t(4 - t) > 0 => 0 < t < 4}}. While {{v > 0}}, slowing down requires negative acceleration: {{a = dv/dt = 12 - 6t < 0 => t > 2}}. Combining both inequalities gives {{2 < t < 4}} (for {{t > 4}}, {{v < 0}} and {{a < 0}}, so the particle speeds up backwards!).",
        difficulty: "challenge",
        guideRef: "kinematics-calculus",
        hints: [
          "Positive direction means {{v > 0}}: solve {{12t - 3t^2 > 0}}.",
          "When {{v > 0}}, slowing down means {{a = dv/dt < 0}}: solve {{12 - 6t < 0}}.",
          "Find the overlap of both intervals.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q08",
        question: "**Extension (not on the 4MA1 specification).** Given that {{y = (3x^3 - 2 sqrt(x))/x}} for {{x > 0}}, find {{dy/dx}}.",
        options: ["{{9x^2 - x^(-1/2)}}", "{{6x - x^(-3/2)}}", "{{6x + 2x^(-3/2)}}", "{{6x + x^(-3/2)}}"],
        answerIndex: 3,
        explanation:
          "Divide each term by {{x}} first: {{y = 3x^2 - 2x^(1/2 - 1) = 3x^2 - 2x^(-1/2)}}. Differentiating gives {{6x - 2(-1/2)x^(-3/2) = 6x + x^(-3/2)}}. {{6x - x^(-3/2)}} misses the double negative {{-2 * (-1/2) = +1}}.",
        difficulty: "core",
        guideRef: "differentiating-powers",
        hints: [
          "Split the fraction: {{3x^3/x - 2x^(1/2)/x = 3x^2 - 2x^(-1/2)}}.",
          "Differentiate carefully: {{-2 * (-1/2) = +1}} and {{-1/2 - 1 = -3/2}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q09",
        question:
          "**Extension (not on the 4MA1 specification).** Find the equation of the tangent to {{y = x^3 - 6x^2 + 13x - 5}} at the point where {{(d^2 y)/(dx^2) = 0}}.",
        options: ["{{y = -x + 7}}", "{{y = 5}}", "{{y = x - 2}}", "{{y = x + 3}}"],
        answerIndex: 3,
        explanation:
          "{{dy/dx = 3x^2 - 12x + 13}} and {{(d^2 y)/(dx^2) = 6x - 12 = 0 => x = 2}}. At {{x = 2}}, {{y = 8 - 24 + 26 - 5 = 5}} and {{m_T = 3(4) - 24 + 13 = 1}}. Tangent: {{y - 5 = 1(x - 2) => y = x + 3}}. {{y = 5}} wrongly assumes {{dy/dx = 0}} when only {{(d^2 y)/(dx^2) = 0}}!",
        difficulty: "challenge",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Differentiate twice and solve {{(d^2 y)/(dx^2) = 0}} to find {{x}}.",
          "Evaluate both {{y}} and {{dy/dx}} at that {{x}} — note {{dy/dx}} is NOT zero here!",
          "Form the tangent line {{y - y_1 = m_T(x - x_1)}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q10",
        question: "Find the coordinates of the stationary point on the curve {{y = 54/x^2 + 4x}} for {{x > 0}}.",
        options: ["{{(3, 18)}}", "{{(6, 25.5)}}", "{{(3, 0)}}", "{{(27, 108)}}"],
        answerIndex: 0,
        explanation:
          "Rewrite {{y = 54x^(-2) + 4x}}, so {{dy/dx = -108/x^3 + 4 = 0 => x^3 = 27 => x = 3}}. Substituting {{x = 3}} into {{y}} gives {{54/9 + 4(3) = 6 + 12 = 18}}, hence {{(3, 18)}}. {{(27, 108)}} forgets to take the cube root of {{27}}.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Write {{y = 54x^(-2) + 4x}} and set {{dy/dx = -108x^(-3) + 4 = 0}}.",
          "Take the cube root of {{27}} to get {{x}}, then substitute into {{y}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q11",
        question:
          "Particles {{A}} and {{B}} move on a line with displacements {{s_A = t^3 - 3t^2 + 5t}} and {{s_B = 3t^2 + 5t}} metres. Find the acceleration of {{A}} at the time {{t > 0}} when {{A}} and {{B}} have the **same velocity**.",
        options: ["{{6}} m/s²", "{{18}} m/s²", "{{29}} m/s²", "{{24}} m/s²"],
        answerIndex: 1,
        explanation:
          "{{v_A = 3t^2 - 6t + 5}} and {{v_B = 6t + 5}}. Equating gives {{3t^2 - 12t = 3t(t - 4) = 0}}, so for {{t > 0}}, {{t = 4}} s. Acceleration of {{A}} is {{a_A = dv_A/dt = 6t - 6}}, which at {{t = 4}} equals {{24 - 6 = 18}} m/s². {{6}} m/s² is {{B}}'s acceleration, and {{29}} is the shared velocity.",
        difficulty: "challenge",
        guideRef: "kinematics-calculus",
        hints: [
          "Differentiate {{s_A}} and {{s_B}} to find {{v_A}} and {{v_B}}, then solve {{v_A = v_B}} for {{t > 0}}.",
          "Differentiate {{v_A}} to get {{a_A = 6t - 6}}.",
          "Substitute {{t = 4}} into {{a_A}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q12",
        question:
          "A rectangle in the first quadrant has vertices at {{(0, 0)}}, {{(x, 0)}}, {{(x, 12 - x^2)}}, and {{(0, 12 - x^2)}} where {{0 < x < sqrt(12)}}. Find the maximum area of this rectangle.",
        options: ["{{12}}", "{{2}}", "{{16}}", "{{24}}"],
        answerIndex: 2,
        explanation:
          "Width is {{x}} and height is {{12 - x^2}}, so area {{A = x(12 - x^2) = 12x - x^3}}. Setting {{dA/dx = 12 - 3x^2 = 0}} gives {{x^2 = 4 => x = 2}} ({{x > 0}}). Maximum area {{= 2(12 - 4) = 16}} square units.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Write the rectangle's area as {{A = x(12 - x^2) = 12x - x^3}}.",
          "Solve {{dA/dx = 0}} for {{x > 0}} and substitute back into {{A}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q13",
        question:
          "The straight line {{y = 6x + c}} is a tangent to the curve {{y = x^3 - 6x + 4}} at a point with a **positive** {{x}}-coordinate. Find the value of {{c}}.",
        options: ["{{12}}", "{{20}}", "{{4}}", "{{-12}}"],
        answerIndex: 3,
        explanation:
          "At the point of tangency, the curve's gradient equals {{6}}: {{3x^2 - 6 = 6 => 3x^2 = 12 => x = 2}} (since {{x > 0}}). On the curve at {{x = 2}}, {{y = 8 - 12 + 4 = 0}}, so {{(2, 0)}} lies on {{y = 6x + c}}, giving {{0 = 12 + c => c = -12}}. ({{20}} comes from using {{x = -2}}.)",
        difficulty: "challenge",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Equate {{dy/dx = 3x^2 - 6}} to the line's gradient {{6}} and pick the positive root {{x}}.",
          "Find the curve's {{y}}-coordinate at that {{x}} to get the point of tangency.",
          "Substitute that point into {{y = 6x + c}} to find {{c}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q14",
        question:
          "A particle moves along a straight line with displacement {{s = 32t - t^4}} metres for {{t >= 0}}. Find the **total distance** travelled by the particle from {{t = 0}} to {{t = 3}} s.",
        options: ["{{48}} m", "{{15}} m", "{{81}} m", "{{63}} m"],
        answerIndex: 2,
        explanation:
          "Velocity is {{v = 32 - 4t^3 = 0 => t^3 = 8 => t = 2}} s (a reversal inside {{(0, 3)}}). Evaluating positions: {{s(0) = 0}}, {{s(2) = 64 - 16 = 48}} m, and {{s(3) = 96 - 81 = 15}} m. Total distance {{= |48 - 0| + |15 - 48| = 48 + 33 = 81}} m ({{15}} m is only net displacement!).",
        difficulty: "challenge",
        guideRef: "kinematics-calculus",
        hints: [
          "Solve {{v = ds/dt = 32 - 4t^3 = 0}} to find where the particle reverses direction.",
          "Evaluate {{s(0)}}, {{s(2)}}, and {{s(3)}}.",
          "Add the forward leg {{|s(2) - s(0)|}} and the return leg {{|s(3) - s(2)|}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q15",
        question:
          "A solid closed cylinder of radius {{r}} cm and height {{h}} cm has total surface area {{54 pi}} cm². Find the maximum possible volume of the cylinder.",
        options: ["{{36 pi}} cm³", "{{27 pi}} cm³", "{{54 pi}} cm³", "{{81 pi}} cm³"],
        answerIndex: 2,
        explanation:
          "From {{2 pi r^2 + 2 pi r h = 54 pi}}, divide by {{2 pi r}}: {{h = (27 - r^2)/r}}. Then {{V = pi r^2 h = 27 pi r - pi r^3}}. Setting {{dV/dr = 27 pi - 3 pi r^2 = 0}} gives {{r^2 = 9 => r = 3}} cm, so max {{V = 27 pi(3) - pi(27) = 54 pi}} cm³.",
        difficulty: "challenge",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Use {{2 pi r^2 + 2 pi r h = 54 pi}} to write {{r h = 27 - r^2}}.",
          "Substitute into {{V = pi r(r h) = 27 pi r - pi r^3}}.",
          "Solve {{dV/dr = 0}} for {{r > 0}} and evaluate {{V}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q16",
        question: "Given that {{y = (3x + 4)(2x - 1)/x^2}} for {{x != 0}}, find the exact value of {{dy/dx}} when {{x = 2}}.",
        options: ["{{-1/4}}", "{{-9/4}}", "{{1/4}}", "{{29/4}}"],
        answerIndex: 0,
        explanation:
          "Expand the numerator and split over {{x^2}} first: {{y = (6x^2 + 5x - 4)/x^2 = 6 + 5x^(-1) - 4x^(-2)}}. Differentiating gives {{dy/dx = -5/x^2 + 8/x^3}}, so at {{x = 2}}, {{dy/dx = -5/4 + 8/8 = -1/4}}. {{-9/4}} comes from a sign slip differentiating {{-4x^(-2)}}, and {{29/4}} comes from differentiating top and bottom separately.",
        difficulty: "challenge",
        guideRef: "differentiating-powers",
        hints: [
          "Expand {{(3x + 4)(2x - 1) = 6x^2 + 5x - 4}} before doing anything else.",
          "Divide every term by {{x^2}} to write {{y = 6 + 5x^(-1) - 4x^(-2)}}.",
          "Differentiate term-by-term (watching {{-4 * (-2) = +8}}), then substitute {{x = 2}}.",
        ],
        strategy: "Expand, split and rewrite in index form",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q17",
        question:
          "The tangent to the curve {{y = x^2 - 2x + 6}} at {{A(3, 9)}} and the tangent to the same curve at {{B(-1, 9)}} intersect at the point {{T}}. What are the coordinates of {{T}}?",
        options: ["{{(1, 5)}}", "{{(1, 1)}}", "{{(1, 9)}}", "{{(1, -3)}}"],
        answerIndex: 1,
        explanation:
          "{{dy/dx = 2x - 2}}. At {{A(3, 9)}}, {{m_A = 4}}, giving tangent {{y - 9 = 4(x - 3) => y = 4x - 3}}. At {{B(-1, 9)}}, {{m_B = -4}}, giving tangent {{y - 9 = -4(x + 1) => y = -4x + 5}}. Solving {{4x - 3 = -4x + 5}} gives {{x = 1}} and {{y = 1}}, so {{T(1, 1)}}. {{(1, 5)}} is the parabola's vertex, not the tangent intersection.",
        difficulty: "challenge",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Use {{dy/dx = 2x - 2}} to find the tangent gradients at {{x = 3}} and {{x = -1}}.",
          "Write out the equations of both tangents: {{y = 4x - 3}} and {{y = -4x + 5}}.",
          "Solve the two straight-line equations simultaneously for {{x}} and {{y}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q18",
        question:
          "The curve {{y = a x^3 + b x^2 - 27x + 5}} has stationary points at {{x = -1}} and {{x = 3}}. Find the values of {{a}} and {{b}}.",
        options: ["{{a = 3, b = -9}}", "{{a = 3, b = 9}}", "{{a = 9, b = -18}}", "{{a = -3, b = 9}}"],
        answerIndex: 0,
        explanation:
          "Differentiating gives {{dy/dx = 3a x^2 + 2b x - 27}}. Substituting {{x = -1}} and {{x = 3}} into {{dy/dx = 0}} yields {{3a - 2b = 27}} and {{27a + 6b = 27}} (i.e. {{9a + 2b = 9}}). Adding gives {{12a = 36 => a = 3}}, and then {{2b = 9 - 27 = -18 => b = -9}}. {{a = 9, b = -18}} forgets to divide the coefficients of {{dy/dx}} by {{3}} and {{2}}.",
        difficulty: "challenge",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Differentiate to get {{dy/dx = 3a x^2 + 2b x - 27}}.",
          "Set {{dy/dx = 0}} at {{x = -1}} and at {{x = 3}} to form two linear equations in {{a}} and {{b}}.",
          "Simplify the second equation by dividing by {{3}}, then add the two equations to eliminate {{b}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q19",
        question:
          "A particle moves along a straight line with displacement {{s = t^3 - 9t^2 + 15t + 4}} metres for {{t >= 0}}. What is the **maximum speed** of the particle during the interval {{1 <= t <= 5}}?",
        options: ["{{-12}} m/s", "{{0}} m/s", "{{12}} m/s", "{{15}} m/s"],
        answerIndex: 2,
        explanation:
          "Velocity is {{v = 3t^2 - 18t + 15 = 3(t - 1)(t - 5)}}, which equals {{0}} at both endpoints {{t = 1}} and {{t = 5}}. Setting {{a = dv/dt = 6t - 18 = 0}} gives {{t = 3}} s, where {{v(3) = 27 - 54 + 15 = -12}} m/s. Because speed is {{|v|}}, the maximum speed on {{1 <= t <= 5}} is {{|-12| = 12}} m/s (not {{-12}} m/s, since speed cannot be negative!).",
        difficulty: "challenge",
        guideRef: "kinematics-calculus",
        hints: [
          "Find {{v = ds/dt = 3t^2 - 18t + 15}} and check its values at {{t = 1}} and {{t = 5}}.",
          "Solve {{a = dv/dt = 0}} to find the extreme velocity inside {{1 <= t <= 5}}.",
          "Remember that **speed** is {{|v|}}, which is always non-negative!",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m3-q20",
        question:
          "A closed rectangular tank with a square base of side {{x}} m and height {{h}} m must have a volume of {{4}} m³. Material for the base and lid costs £{{3}} per m², while material for the four vertical sides costs £{{6}} per m². Find the **minimum** total cost of the tank.",
        options: ["£{{60}}", "£{{72}}", "£{{48}}", "£{{96}}"],
        answerIndex: 1,
        explanation:
          "From {{x^2 h = 4}}, we have {{h = 4/x^2}}. Base plus lid area is {{2x^2}} (cost £{{6x^2}}), and four sides have area {{4xh}} (cost £{{24xh = 96/x}}). Total cost {{C = 6x^2 + 96/x}}. Setting {{dC/dx = 12x - 96/x^2 = 0}} gives {{x^3 = 8 => x = 2}} m (with {{(d^2 C)/(dx^2) = 12 + 192/x^3 > 0}}), so min cost {{= 6(4) + 96/2 = 24 + 48 = }}£{{72}}. £{{60}} leaves out the lid's cost (£{{12}}) at {{x = 2}}.",
        difficulty: "challenge",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Express {{h = 4/x^2}} using the fixed volume constraint.",
          "Combine base + lid cost ({{3 * 2x^2}}) with the four vertical sides' cost ({{6 * 4xh}}) to get {{C = 6x^2 + 96/x}}.",
          "Solve {{dC/dx = 0}} for {{x > 0}} and substitute back into {{C}}.",
        ],
        strategy: "Use constraint to eliminate the second variable",
      },
    ],
  },
  {
    id: "calculus-kinematics-m4",
    title: "MCQ Paper 4 — Algebraic Fluency & Curve Gradients",
    questions: [
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q01",
        question: "Given that {{y = 6x^4 - 2x^3 + 5x - 13}}, find {{dy/dx}}.",
        options: ["{{24x^3 - 6x^2 - 8}}", "{{24x^3 - 6x^2 + 5x}}", "{{24x^3 - 6x^2 + 5}}", "{{6x^3 - 2x^2 + 5}}"],
        answerIndex: 2,
        explanation:
          "Applying the power rule term-by-term gives {{6x^4 -> 24x^3}}, {{-2x^3 -> -6x^2}}, {{5x -> 5}}, and {{-13 -> 0}}, yielding {{24x^3 - 6x^2 + 5}}. {{24x^3 - 6x^2 - 8}} comes from wrongly combining {{5}} and {{-13}} instead of differentiating {{-13}} to {{0}}.",
        difficulty: "warmup",
        guideRef: "differentiating-powers",
        hints: [
          "Multiply each coefficient by its exponent and reduce each exponent by {{1}}.",
          "Remember that {{d/dx(5x) = 5}} and the constant {{-13}} differentiates to {{0}}.",
        ],
        strategy: "Differentiate term-by-term",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q02",
        question: "Find {{dy/dx}} when {{y = 15/x^3}} ({{x != 0}}).",
        options: ["{{-45/x^4}}", "{{-45/x^2}}", "{{45/x^4}}", "{{5/x^2}}"],
        answerIndex: 0,
        explanation:
          "Rewrite in index form first: {{y = 15x^(-3)}}. Multiplying by {{-3}} and subtracting {{1}} from {{-3}} gives {{-45x^(-4) = -45/x^4}}. {{-45/x^2}} comes from adding {{1}} to {{-3}} instead of subtracting {{1}}, while {{5/x^2}} differentiates only the denominator.",
        difficulty: "warmup",
        guideRef: "differentiating-powers",
        hints: [
          "Rewrite {{15/x^3}} as {{15x^(-3)}} before differentiating.",
          "Subtract {{1}} from the negative power: {{-3 - 1 = -4}}.",
        ],
        strategy: "Rewrite in index form a·xⁿ first",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q03",
        question: "**Extension (not on the 4MA1 specification).** Given that {{y = 12/sqrt(x) + 4x}} for {{x > 0}}, find {{dy/dx}}.",
        options: ["{{6x^(-3/2) + 4}}", "{{-6x^(1/2) + 4}}", "{{-24x^(-3/2) + 4}}", "{{-6x^(-3/2) + 4}}"],
        answerIndex: 3,
        explanation:
          "Since {{1/sqrt(x) = x^(-1/2)}}, rewrite {{y = 12x^(-1/2) + 4x}}. Applying the power rule gives {{(-1/2)(12)x^(-1/2 - 1) + 4 = -6x^(-3/2) + 4}}. {{6x^(-3/2) + 4}} drops the negative sign from {{-1/2}}, and {{-6x^(1/2) + 4}} adds {{1}} instead of subtracting {{1}}.",
        difficulty: "core",
        guideRef: "differentiating-powers",
        hints: [
          "Write {{12/sqrt(x)}} in index form as {{12x^(-1/2)}}.",
          "Multiply {{12}} by {{-1/2}} and compute the new exponent {{-1/2 - 1}}.",
        ],
        strategy: "Rewrite in index form a·xⁿ first",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q04",
        question: "Given that {{y = (5x^3 - 2x^2 + 7x)/x}} for {{x != 0}}, find {{dy/dx}}.",
        options: ["{{15x^2 - 4x + 7}}", "{{10x - 2}}", "{{10x - 2 + 7}}", "{{10x - 2 - 7/x^2}}"],
        answerIndex: 1,
        explanation:
          "Split the fraction over {{x}} BEFORE differentiating: {{y = 5x^2 - 2x + 7}}. Now differentiate term-by-term ({{7 -> 0}}) to obtain {{dy/dx = 10x - 2}}. {{15x^2 - 4x + 7}} comes from the invalid shortcut of differentiating numerator and denominator separately.",
        difficulty: "core",
        guideRef: "differentiating-powers",
        hints: [
          "Divide each term in the numerator by {{x}} before applying the power rule.",
          "After simplifying {{7x/x = 7}}, remember constants differentiate to {{0}}.",
        ],
        strategy: "Split fractions over a monomial denominator",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q05",
        question: "Find the gradient of the curve {{y = x^3 + 3x^2 - 10x + 4}} at the point where {{x = -2}}.",
        options: ["{{-10}}", "{{14}}", "{{-34}}", "{{28}}"],
        answerIndex: 0,
        explanation:
          "Differentiating gives {{dy/dx = 3x^2 + 6x - 10}}. Substituting {{x = -2}} gives {{3(-2)^2 + 6(-2) - 10 = 12 - 12 - 10 = -10}}. {{28}} comes from substituting {{x = -2}} into {{y}} without differentiating, while {{14}} drops the minus sign on {{6(-2)}}.",
        difficulty: "warmup",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Differentiate {{y}} first to get {{dy/dx = 3x^2 + 6x - 10}}.",
          "Substitute {{x = -2}} carefully using brackets: {{(-2)^2 = +4}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q06",
        question: "Find the equation of the tangent to the curve {{y = 2x^2 - 7x + 9}} at the point {{(3, 6)}}.",
        options: ["{{y = 5x + 6}}", "{{y = -1/5 x + 33/5}}", "{{y = 5x - 9}}", "{{y = 5x - 15}}"],
        answerIndex: 2,
        explanation:
          "{{dy/dx = 4x - 7}}, so at {{x = 3}} the tangent gradient is {{m_T = 12 - 7 = 5}}. Using {{y - 6 = 5(x - 3)}} gives {{y = 5x - 15 + 6 = 5x - 9}}. {{y = 5x + 6}} wrongly uses {{y_1 = 6}} as the {{y}}-intercept, and {{y = -1/5 x + 33/5}} is the normal.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Differentiate {{y}} and substitute {{x = 3}} to find the numerical gradient {{m_T}}.",
          "Expand {{y - 6 = m_T(x - 3)}} and collect the constant terms.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q07",
        question: "What is the gradient of the **normal** to the curve {{y = x^3 - 4x^2 + 9}} at the point where {{x = 3}}?",
        options: ["{{3}}", "{{-1/3}}", "{{1/3}}", "{{-3}}"],
        answerIndex: 1,
        explanation:
          "{{dy/dx = 3x^2 - 8x}}. At {{x = 3}}, the tangent gradient is {{m_T = 27 - 24 = 3}}. Because the normal is perpendicular to the tangent, {{m_N = -1/m_T = -1/3}}. {{3}} is the tangent gradient, and {{1/3}} omits the negative sign.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Find {{dy/dx}} and substitute {{x = 3}} to get the tangent gradient {{m_T}}.",
          "Take the negative reciprocal {{-1/m_T}} for the perpendicular normal.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q08",
        question: "Find the coordinates of the point on the curve {{y = 3x^2 - 12x + 7}} where the gradient is {{6}}.",
        options: ["{{(3, 6)}}", "{{(1, -2)}}", "{{(2, -5)}}", "{{(3, -2)}}"],
        answerIndex: 3,
        explanation:
          "Set {{dy/dx = 6x - 12 = 6}}, which gives {{6x = 18 => x = 3}}. Substitute {{x = 3}} into the original curve: {{y = 3(9) - 12(3) + 7 = 27 - 36 + 7 = -2}}, giving {{(3, -2)}}. {{(3, 6)}} pairs {{x}} with the gradient {{6}} instead of {{y}}, and {{(2, -5)}} solves {{dy/dx = 0}}.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Set {{dy/dx = 6x - 12}} equal to {{6}} and solve for {{x}}.",
          "Substitute your {{x}}-value into {{y = 3x^2 - 12x + 7}} to find the {{y}}-coordinate.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q09",
        question: "Find the coordinates of the stationary point on the curve {{y = 5 + 12x - 2x^2}}.",
        options: ["{{(3, 0)}}", "{{(-3, -49)}}", "{{(3, 23)}}", "{{(6, 5)}}"],
        answerIndex: 2,
        explanation:
          "At a stationary point, {{dy/dx = 12 - 4x = 0 => x = 3}}. Substituting {{x = 3}} into the curve equation gives {{y = 5 + 36 - 18 = 23}}, so {{(3, 23)}}. {{(3, 0)}} plugs {{x = 3}} back into {{dy/dx}} instead of {{y}}, and {{(6, 5)}} mis-differentiates {{-2x^2}} as {{-2x}}.",
        difficulty: "warmup",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Solve {{dy/dx = 12 - 4x = 0}} for {{x}}.",
          "Substitute that {{x}} back into {{y = 5 + 12x - 2x^2}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q10",
        question:
          "**Extension (not on the 4MA1 specification).** The curve {{y = x^3 - 12x + 4}} has a stationary point at {{(2, -12)}}. What is the value of {{(d^2 y)/(dx^2)}} at {{x = 2}}, and what is the nature of {{(2, -12)}}?",
        options: [
          "{{(d^2 y)/(dx^2) = 12}}, so it is a local minimum",
          "{{(d^2 y)/(dx^2) = 12}}, so it is a local maximum",
          "{{(d^2 y)/(dx^2) = -12}}, so it is a local maximum",
          "{{(d^2 y)/(dx^2) = 0}}, so it is a local minimum",
        ],
        answerIndex: 0,
        explanation:
          "{{dy/dx = 3x^2 - 12}}, so {{(d^2 y)/(dx^2) = 6x}}. At {{x = 2}}, {{(d^2 y)/(dx^2) = 12 > 0}}; a positive second derivative bends upwards (∪), proving {{(2, -12)}} is a **local minimum**. Confusing {{y = -12}} with {{(d^2 y)/(dx^2)}} or reversing the sign rule leads to calling it a maximum.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Differentiate {{dy/dx = 3x^2 - 12}} once more to find {{(d^2 y)/(dx^2)}}.",
          "Remember: {{(d^2 y)/(dx^2) > 0}} means a local minimum (∪), while {{< 0}} means a local maximum (∩).",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q11",
        question: "For what set of values of {{x}} is the function {{f(x) = 2x^3 - 3x^2 - 36x + 5}} **increasing**?",
        options: ["{{-2 < x < 3}}", "{{x < -3}} or {{x > 2}}", "{{x > 3}}", "{{x < -2}} or {{x > 3}}"],
        answerIndex: 3,
        explanation:
          "A function is increasing where {{f'(x) > 0}}. Here {{f'(x) = 6x^2 - 6x - 36 = 6(x - 3)(x + 2) > 0}}. Because this is a positive ∪-shaped quadratic with roots {{-2}} and {{3}}, it is positive outside the roots: {{x < -2}} or {{x > 3}}. {{-2 < x < 3}} is where the function is decreasing.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Increasing means the gradient satisfies {{f'(x) > 0}}.",
          "Factorise {{6x^2 - 6x - 36 > 0}} and sketch its ∪-shaped parabola to see where it lies above the {{x}}-axis.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q12",
        question:
          "A rectangular lawn is bordered on one side by a straight garden wall and on the other three sides by {{40}} m of edging. If the two sides perpendicular to the wall each have length {{x}} m, what is the **maximum** possible area of the lawn?",
        options: ["{{100}} m²", "{{200}} m²", "{{10}} m²", "{{400}} m²"],
        answerIndex: 1,
        explanation:
          "Because the wall forms one long side, the {{40}} m of edging covers {{2x + L = 40}}, giving {{L = 40 - 2x}}. Thus {{A = x(40 - 2x) = 40x - 2x^2}}. Setting {{dA/dx = 40 - 4x = 0}} gives {{x = 10}} m, so maximum area is {{10(40 - 20) = 200}} m². {{100}} m² wrongly uses {{2x + 2L = 40}} as if edging were needed along the wall too.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Only THREE sides use edging: {{2x + L = 40}}, so express the length {{L}} in terms of {{x}}.",
          "Form {{A = x(40 - 2x)}}, solve {{dA/dx = 0}} for {{x}}, and substitute back into {{A}}.",
        ],
        strategy: "Use constraint to eliminate the second variable",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q13",
        question:
          "A particle moves along a straight line with displacement {{s = 5t^2 - 20t + 12}} metres at time {{t}} seconds ({{t >= 0}}). At what time is the particle at instantaneous rest?",
        options: ["{{t = 4}} s", "{{t = 2}} s", "{{t = 12}} s", "{{t = 10}} s"],
        answerIndex: 1,
        explanation:
          "Instantaneous rest means velocity {{v = ds/dt = 0}}. Differentiating gives {{10t - 20 = 0 => t = 2}} s. {{t = 4}} s comes from solving {{5t^2 - 20t = 0}} without differentiating, and {{t = 10}} s confuses the constant acceleration {{a = 10}} with the rest time.",
        difficulty: "warmup",
        guideRef: "kinematics-calculus",
        hints: [
          "Instantaneous rest always means velocity {{v = ds/dt = 0}}.",
          "Differentiate {{5t^2 - 20t + 12}} and set the result equal to {{0}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q14",
        question:
          "A particle moves along a straight line with displacement {{s = 1/3 t^3 - 4t^2 + 12t + 5}} metres for {{t >= 0}}. Find its acceleration when {{t = 5}} s.",
        options: ["{{-3}} m/s²", "{{6}} m/s²", "{{10}} m/s²", "{{2}} m/s²"],
        answerIndex: 3,
        explanation:
          "Step twice down the S–V–A ladder: {{v = ds/dt = t^2 - 8t + 12}} and {{a = dv/dt = 2t - 8}}. At {{t = 5}}, {{a = 2(5) - 8 = 2}} m/s². {{-3}} m/s² is the velocity {{v(5)}} from differentiating only once, while {{10}} drops the {{-8}} term.",
        difficulty: "core",
        guideRef: "kinematics-calculus",
        hints: [
          "Differentiate {{s}} once for velocity {{v}}, then differentiate {{v}} for acceleration {{a}}.",
          "Substitute {{t = 5}} into {{a = 2t - 8}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q15",
        question:
          "A particle starts at {{O}} and moves along a straight line with displacement {{s = t^3 - 7t^2 + 10t}} metres for {{t >= 0}}. Find the **speed** of the particle when it first returns to {{O}} (for {{t > 0}}).",
        options: ["{{6}} m/s", "{{-6}} m/s", "{{15}} m/s", "{{10}} m/s"],
        answerIndex: 0,
        explanation:
          "Returning to {{O}} means {{s = 0}}: {{t(t - 2)(t - 5) = 0}}, so the first return ({{t > 0}}) is at {{t = 2}} s. Velocity is {{v = 3t^2 - 14t + 10}}, so {{v(2) = 12 - 28 + 10 = -6}} m/s. Since **speed** is {{|v| >= 0}}, the speed is {{6}} m/s! {{-6}} m/s forgets speed is non-negative, and {{15}} m/s uses the second return {{t = 5}} s.",
        difficulty: "core",
        guideRef: "kinematics-calculus",
        hints: [
          "Factorise {{s = t(t^2 - 7t + 10) = 0}} to find the smallest {{t > 0}} when the particle returns to {{O}}.",
          "Evaluate {{v = ds/dt}} at that time, and take its magnitude {{|v|}} for speed.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q16",
        question: "Given that {{y = (4x - 3)(2x + 5)}}, find the value of {{dy/dx}} when {{x = -1}}.",
        options: ["{{8}}", "{{-30}}", "{{-2}}", "{{-21}}"],
        answerIndex: 2,
        explanation:
          "Expand the double brackets BEFORE differentiating: {{y = 8x^2 + 20x - 6x - 15 = 8x^2 + 14x - 15}}. Differentiating gives {{dy/dx = 16x + 14}}, and at {{x = -1}} this is {{-16 + 14 = -2}}. {{8}} comes from multiplying the derivatives of each bracket ({{4 * 2}}), and {{-21}} evaluates {{y(-1)}} without differentiating.",
        difficulty: "core",
        guideRef: "differentiating-powers",
        hints: [
          "Expand {{(4x - 3)(2x + 5)}} fully before differentiating.",
          "Substitute {{x = -1}} into {{dy/dx = 16x + 14}} carefully.",
        ],
        strategy: "Expand brackets before differentiating",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q17",
        question:
          "The tangent to the curve {{y = 2x^3 - 3x^2 - 12x + 5}} at a point {{P}} is **perpendicular** to the line {{x + 24y = 7}}. Find the two possible {{x}}-coordinates of {{P}}.",
        options: ["{{x = -1}} and {{x = 2}}", "{{x = -3}} and {{x = 2}}", "{{x = -2}} and {{x = -3}}", "{{x = -2}} and {{x = 3}}"],
        answerIndex: 3,
        explanation:
          "Rewriting {{x + 24y = 7}} as {{y = -1/24 x + 7/24}} shows its gradient is {{-1/24}}, so a perpendicular tangent has gradient {{m_T = 24}}. Setting {{dy/dx = 6x^2 - 6x - 12 = 24}} gives {{6x^2 - 6x - 36 = 0 => (x - 3)(x + 2) = 0}}, so {{x = -2}} and {{x = 3}}. {{x = -1}} and {{x = 2}} solves {{dy/dx = 0}} instead.",
        difficulty: "challenge",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Rearrange {{x + 24y = 7}} into {{y = mx + c}} to read off its gradient.",
          "Take the negative reciprocal to find the required tangent gradient {{m_T = 24}}.",
          "Solve {{6x^2 - 6x - 12 = 24}} by bringing everything to one side and dividing by {{6}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q18",
        question: "Find the **minimum** value of {{y = 4x^2 + 1/x}} for {{x > 0}}.",
        options: ["{{1/2}}", "{{3}}", "{{5}}", "{{2}}"],
        answerIndex: 1,
        explanation:
          "Write {{y = 4x^2 + x^(-1)}}, so {{dy/dx = 8x - 1/x^2 = 0 => 8x^3 = 1 => x^3 = 1/8 => x = 1/2}}. Since {{(d^2 y)/(dx^2) = 8 + 2/x^3 > 0}} for {{x > 0}}, this is a minimum with value {{y = 4(1/4) + 1/(1/2) = 1 + 2 = 3}}. {{1/2}} gives the optimal {{x}}-value rather than the minimum value of {{y}}.",
        difficulty: "challenge",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Rewrite as {{y = 4x^2 + x^(-1)}} and differentiate to set {{8x - 1/x^2 = 0}}.",
          "Multiply through by {{x^2}} to solve {{x^3 = 1/8}} for {{x}}.",
          "Substitute {{x = 1/2}} back into {{y = 4x^2 + 1/x}} carefully.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q19",
        question:
          "A particle moves along a straight line with velocity {{v = t^3 - 6t^2 + 9t + 2}} m/s for {{t >= 0}}. What is the **maximum** velocity of the particle in the interval {{0 <= t <= 3}}?",
        options: ["{{6}} m/s", "{{2}} m/s", "{{1}} m/s", "{{4}} m/s"],
        answerIndex: 0,
        explanation:
          "Stationary values of velocity occur when {{a = dv/dt = 3t^2 - 12t + 9 = 3(t - 1)(t - 3) = 0}}, giving {{t = 1}} s and {{t = 3}} s. Checking {{da/dt = 6t - 12}}: at {{t = 1}} this is {{-6 < 0}} (local maximum), giving {{v(1) = 1 - 6 + 9 + 2 = 6}} m/s. {{2}} m/s evaluates the local minimum {{v(3)}} instead!",
        difficulty: "challenge",
        guideRef: "kinematics-calculus",
        hints: [
          "To maximise velocity {{v}}, differentiate {{v}} and solve {{dv/dt = 0}}.",
          "Use {{(d^2 v)/(dt^2) = 6t - 12}} (or compare values at {{t = 0, 1, 3}}) to distinguish max from min.",
          "Substitute the maximising time {{t = 1}} back into {{v = t^3 - 6t^2 + 9t + 2}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m4-q20",
        question:
          "A particle moves along a straight line so that {{s = 2t^3 - 15t^2 + 36t}} metres for {{t >= 0}}. Find the **total distance** travelled by the particle between {{t = 0}} and {{t = 4}} s.",
        options: ["{{32}} m", "{{33}} m", "{{34}} m", "{{28}} m"],
        answerIndex: 2,
        explanation:
          "Check reversals: {{v = 6t^2 - 30t + 36 = 6(t - 2)(t - 3) = 0}}, so the particle reverses direction TWICE inside {{(0, 4)}}, at {{t = 2}} s and {{t = 3}} s. Positions are {{s(0) = 0}}, {{s(2) = 28}}, {{s(3) = 27}}, and {{s(4) = 32}}. Total distance {{= |28 - 0| + |27 - 28| + |32 - 27| = 28 + 1 + 5 = 34}} m! {{32}} m is only net displacement {{s(4) - s(0)}}.",
        difficulty: "challenge",
        guideRef: "kinematics-calculus",
        hints: [
          "Solve {{v = 6t^2 - 30t + 36 = 0}} to find ALL turnaround times inside {{(0, 4)}}.",
          "Evaluate {{s(0)}}, {{s(2)}}, {{s(3)}}, and {{s(4)}}.",
          "Add the absolute lengths of all three legs: {{|s(2) - s(0)| + |s(3) - s(2)| + |s(4) - s(3)|}}.",
        ],
        strategy: "Split journey at v = 0 times for total distance",
      },
    ],
  },
  {
    id: "calculus-kinematics-m5",
    title: "MCQ Paper 5 — Turning Points, Optimisation & Motion",
    questions: [
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q01",
        question: "Given that {{y = 1/4 x^4 - 2/3 x^3 + 7}}, find {{dy/dx}}.",
        options: ["{{x^3 - 2x^2 + 7}}", "{{x^3 - 2x^2}}", "{{4x^3 - 6x^2}}", "{{1/4 x^3 - 2/3 x^2}}"],
        answerIndex: 1,
        explanation:
          "Multiplying each coefficient by its exponent cancels the fractions cleanly: {{4(1/4)x^3 - 3(2/3)x^2 + 0 = x^3 - 2x^2}}. {{x^3 - 2x^2 + 7}} forgets that the constant {{7}} differentiates to {{0}}, and {{1/4 x^3 - 2/3 x^2}} forgets to multiply by the old powers.",
        difficulty: "warmup",
        guideRef: "differentiating-powers",
        hints: [
          "Multiply {{1/4}} by {{4}} and {{-2/3}} by {{3}}, reducing each power of {{x}} by {{1}}.",
          "Remember that any standalone constant differentiates to {{0}}.",
        ],
        strategy: "Differentiate term-by-term",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q02",
        question: "**Extension (not on the 4MA1 specification).** Given that {{y = 6x^2 sqrt(x) - 8/x^2}} for {{x > 0}}, find {{dy/dx}}.",
        options: ["{{15x^(3/2) - 16/x^3}}", "{{12x^(1/2) + 16/x^3}}", "{{15x^(3/2) + 16/x}}", "{{15x^(3/2) + 16/x^3}}"],
        answerIndex: 3,
        explanation:
          "Combine indices BEFORE differentiating: {{x^2 * x^(1/2) = x^(5/2)}}, so {{y = 6x^(5/2) - 8x^(-2)}}. Differentiating gives {{(5/2)(6)x^(3/2) - (-2)(8)x^(-3) = 15x^(3/2) + 16/x^3}}. {{15x^(3/2) - 16/x^3}} misses the double negative on {{-8 * (-2)}}, and {{15x^(3/2) + 16/x}} adds {{1}} to {{-2}}.",
        difficulty: "core",
        guideRef: "differentiating-powers",
        hints: [
          "Use index laws to rewrite {{x^2 sqrt(x) = x^(2 + 1/2) = x^(5/2)}} and {{-8/x^2 = -8x^(-2)}}.",
          "Differentiate each term carefully, watching {{-8 * (-2) = +16}} and {{-2 - 1 = -3}}.",
        ],
        strategy: "Rewrite in index form a·xⁿ first",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q03",
        question: "Given that {{y = (x - 4)^2 / x}} for {{x != 0}}, find {{dy/dx}}.",
        options: ["{{1 - 16/x^2}}", "{{1 + 16/x^2}}", "{{2x - 8}}", "{{1 - 8 - 16/x^2}}"],
        answerIndex: 0,
        explanation:
          "Expand the squared bracket and divide each term by {{x}}: {{y = (x^2 - 8x + 16)/x = x - 8 + 16x^(-1)}}. Differentiating gives {{1 + 0 - 16x^(-2) = 1 - 16/x^2}}. {{2x - 8}} differentiates top and bottom separately, and {{1 + 16/x^2}} drops the minus sign from differentiating {{x^(-1)}}.",
        difficulty: "core",
        guideRef: "differentiating-powers",
        hints: [
          "Expand {{(x - 4)^2 = x^2 - 8x + 16}} and divide each term by {{x}}.",
          "Notice the middle term {{-8}} becomes a constant, so its derivative is {{0}}.",
        ],
        strategy: "Expand, split and rewrite in index form",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q04",
        question: "Find the equation of the **normal** to the curve {{y = 16/x}} at the point {{(4, 4)}}, giving your answer in the form {{y = mx + c}}.",
        options: ["{{y = -x + 8}}", "{{y = x + 4}}", "{{y = x}}", "{{y = -x}}"],
        answerIndex: 2,
        explanation:
          "Rewrite {{y = 16x^(-1)}}, so {{dy/dx = -16/x^2}}. At {{x = 4}}, the tangent gradient is {{m_T = -16/16 = -1}}, hence the perpendicular normal gradient is {{m_N = -1/(-1) = 1}}. Using {{y - 4 = 1(x - 4)}} simplifies to {{y = x}}. {{y = -x + 8}} is the tangent, and {{y = x + 4}} wrongly keeps {{4}} as the {{y}}-intercept.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Differentiate {{16x^(-1)}} and substitute {{x = 4}} to get {{m_T = -1}}.",
          "Take the negative reciprocal {{m_N = -1/m_T}}, then simplify {{y - 4 = m_N(x - 4)}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q05",
        question:
          "The curve {{y = x^3 + 3x^2 - 18x + 5}} has two points where its tangent is parallel to the line {{y = 6x + 11}}. What is the **negative** {{x}}-coordinate?",
        options: ["{{x = -2}}", "{{x = -3}}", "{{x = 2}}", "{{x = -4}}"],
        answerIndex: 3,
        explanation:
          "Parallel tangents have gradient {{6}}, so set {{dy/dx = 3x^2 + 6x - 18 = 6}}. Rearranging gives {{3x^2 + 6x - 24 = 0 => x^2 + 2x - 8 = (x + 4)(x - 2) = 0}}, so {{x = -4}} or {{x = 2}}. The negative {{x}}-coordinate is {{x = -4}}. {{x = -2}} comes from reversing the signs in the factorisation.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Set {{dy/dx = 3x^2 + 6x - 18}} equal to the line's gradient {{6}}.",
          "Divide the resulting quadratic equation by {{3}}, factorise, and select the negative root.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q06",
        question: "**Extension (not on the 4MA1 specification).** Find the gradient of the curve {{y = 12 sqrt(x) - 2x^2}} at the point where {{x = 9}}.",
        options: ["{{-30}}", "{{-34}}", "{{-126}}", "{{38}}"],
        answerIndex: 1,
        explanation:
          "Write {{y = 12x^(1/2) - 2x^2}}, so {{dy/dx = 6/sqrt(x) - 4x}}. At {{x = 9}}, {{dy/dx = 6/3 - 4(9) = 2 - 36 = -34}}. {{-126}} evaluates {{y(9)}} without differentiating, while {{-30}} forgets to divide {{6}} by {{sqrt(9) = 3}}.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Rewrite {{12 sqrt(x)}} as {{12x^(1/2)}} and differentiate to get {{dy/dx = 6/sqrt(x) - 4x}}.",
          "Substitute {{x = 9}} using {{sqrt(9) = 3}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q07",
        question: "Find the coordinates of the **local minimum** on the curve {{y = x^3 - 6x^2 + 15}}.",
        options: ["{{(4, -17)}}", "{{(0, 15)}}", "{{(4, 0)}}", "{{(2, -1)}}"],
        answerIndex: 0,
        explanation:
          "{{dy/dx = 3x^2 - 12x = 3x(x - 4) = 0}}, giving {{x = 0}} and {{x = 4}}. On a positive cubic the right-hand turning point is the local minimum, so {{x = 4}} (extension check: {{(d^2 y)/(dx^2) = 6x - 12 = 12 > 0}} there), and {{y(4) = 64 - 96 + 15 = -17}}, giving {{(4, -17)}}. {{(0, 15)}} is the local maximum, and {{(4, 0)}} plugs {{x = 4}} into {{dy/dx}}.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Factorise {{dy/dx = 3x^2 - 12x = 0}} to find both stationary {{x}}-values.",
          "On a positive cubic, is the minimum the left-hand or the right-hand turning point? Substitute that {{x}} into {{y = x^3 - 6x^2 + 15}}. (Extension check: {{(d^2 y)/(dx^2) = 6x - 12 > 0}} at a minimum.)",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q08",
        question: "The curve {{y = 2x^3 + k x^2 - 36x + 4}} has a stationary point at {{x = 2}}. Find the value of the constant {{k}}.",
        options: ["{{6}}", "{{-3}}", "{{3}}", "{{13}}"],
        answerIndex: 2,
        explanation:
          "Differentiating gives {{dy/dx = 6x^2 + 2kx - 36}}. Setting {{dy/dx = 0}} at {{x = 2}} gives {{24 + 4k - 36 = 0 => 4k = 12 => k = 3}}. {{6}} forgets to multiply {{k}} by {{2}} when differentiating {{k x^2}}, while {{13}} wrongly sets {{y(2) = 0}}.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Differentiate with respect to {{x}}, treating {{k}} as a constant: {{d/dx(k x^2) = 2kx}}.",
          "Substitute {{x = 2}} into {{dy/dx = 0}} and solve for {{k}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q09",
        question:
          "An open-topped rectangular water trough has a square base of side {{x}} cm, height {{h}} cm, and fixed volume {{256}} cm³. Which expression gives its outer surface area {{A}} cm² in terms of {{x}}?",
        options: ["{{x^2 + 1024/x}}", "{{2x^2 + 1024/x}}", "{{x^2 + 256/x}}", "{{x^2 + 1024/x^2}}"],
        answerIndex: 0,
        explanation:
          "From {{x^2 h = 256}}, we get {{h = 256/x^2}}. An open-topped box has one square base and four rectangular walls: {{A = x^2 + 4xh = x^2 + 4x(256/x^2) = x^2 + 1024/x}}. {{2x^2 + 1024/x}} mistakenly includes a top lid, and {{x^2 + 1024/x^2}} forgets to cancel {{x}} with {{x^2}}.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Rearrange {{x^2 h = 256}} to write {{h}} in terms of {{x}}.",
          "Substitute {{h}} into the open-topped area {{A = x^2 + 4xh}} and cancel a factor of {{x}}.",
        ],
        strategy: "Use constraint to eliminate the second variable",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q10",
        question: "Two positive real numbers {{x}} and {{y}} satisfy {{x + 2y = 24}}. What is the **maximum** possible value of their product {{P = xy}}?",
        options: ["{{144}}", "{{64}}", "{{6}}", "{{72}}"],
        answerIndex: 3,
        explanation:
          "Eliminate {{x}} using {{x = 24 - 2y}}: {{P = (24 - 2y)y = 24y - 2y^2}}. Setting {{dP/dy = 24 - 4y = 0}} gives {{y = 6}} (and {{x = 12}}, with {{(d^2 P)/(dy^2) = -4 < 0}}). The maximum product is {{12 * 6 = 72}}. {{6}} gives only the value of {{y}}, while {{64}} mistakenly assumes {{x = y = 8}}.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Write {{x = 24 - 2y}} and substitute into {{P = xy}} to get a quadratic in {{y}}.",
          "Solve {{dP/dy = 0}} for {{y}}, then evaluate {{P}}.",
        ],
        strategy: "Use constraint to eliminate the second variable",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q11",
        question:
          "A particle moves along a straight line with velocity {{v = 6t^2 - 10t + 3}} m/s for {{t >= 0}}. Find its acceleration when {{t = 4}} s.",
        options: ["{{59}} m/s²", "{{48}} m/s²", "{{38}} m/s²", "{{12}} m/s²"],
        answerIndex: 2,
        explanation:
          "Acceleration is {{a = dv/dt = 12t - 10}}. Substituting {{t = 4}} gives {{a = 12(4) - 10 = 38}} m/s². {{59}} m/s² evaluates {{v(4)}} without differentiating, while {{12}} m/s² differentiates twice instead of once.",
        difficulty: "warmup",
        guideRef: "kinematics-calculus",
        hints: [
          "Differentiate velocity {{v}} once with respect to {{t}} to find acceleration {{a = dv/dt}}.",
          "Substitute {{t = 4}} into {{a = 12t - 10}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q12",
        question:
          "A particle moves along a straight line so that {{s = 24t - 3t^2}} metres for {{t >= 0}}. What is the **maximum displacement** of the particle from {{O}}?",
        options: ["{{4}} m", "{{48}} m", "{{96}} m", "{{24}} m"],
        answerIndex: 1,
        explanation:
          "Maximum displacement occurs when {{v = ds/dt = 24 - 6t = 0 => t = 4}} s (since {{(d^2 s)/(dt^2) = -6 < 0}}). Substituting {{t = 4}} into {{s}} gives {{24(4) - 3(16) = 96 - 48 = 48}} m. {{4}} m gives the time {{t}} instead of the displacement, and {{24}} m is the initial velocity.",
        difficulty: "core",
        guideRef: "kinematics-calculus",
        hints: [
          "Set {{v = ds/dt = 0}} to find the time of maximum displacement.",
          "Substitute that time back into {{s = 24t - 3t^2}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q13",
        question:
          "A particle moves along a straight line with velocity {{v = 3t^2 - 24t + 35}} m/s for {{t >= 0}}. At what time {{t}} is its velocity a **minimum**, and what is that minimum velocity?",
        options: [
          "{{t = 4}} s, {{v = 13}} m/s",
          "{{t = 8}} s, {{v = 35}} m/s",
          "{{t = 4}} s, {{v = 0}} m/s",
          "{{t = 4}} s, {{v = -13}} m/s",
        ],
        answerIndex: 3,
        explanation:
          "Minimum velocity occurs when {{a = dv/dt = 6t - 24 = 0 => t = 4}} s (with {{(d^2 v)/(dt^2) = 6 > 0}}). Substituting {{t = 4}} gives {{v(4) = 3(16) - 24(4) + 35 = 48 - 96 + 35 = -13}} m/s. Giving {{v = 13}} m/s drops the minus sign (velocity is signed, unlike speed!), while {{v = 0}} wrongly assumes minimum velocity means rest.",
        difficulty: "core",
        guideRef: "kinematics-calculus",
        hints: [
          "Solve {{dv/dt = 6t - 24 = 0}} to find the time of minimum velocity.",
          "Evaluate {{v(4)}} carefully keeping its negative sign.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q14",
        question:
          "A particle moves along a line with displacement {{s = t^3 - 3t^2 - 24t + 5}} metres for {{t >= 0}}. Find the acceleration of the particle at the instant ({{t > 0}}) when it is at instantaneous rest.",
        options: ["{{18}} m/s²", "{{0}} m/s²", "{{-18}} m/s²", "{{4}} m/s²"],
        answerIndex: 0,
        explanation:
          "Instantaneous rest means {{v = 3t^2 - 6t - 24 = 3(t - 4)(t + 2) = 0}}, so for {{t > 0}}, {{t = 4}} s. Acceleration is {{a = dv/dt = 6t - 6}}, giving {{a(4) = 24 - 6 = 18}} m/s². {{0}} m/s² falls into the trap of assuming {{v = 0}} implies {{a = 0}}, and {{-18}} m/s² uses the invalid negative root {{t = -2}}.",
        difficulty: "core",
        guideRef: "kinematics-calculus",
        hints: [
          "Solve {{v = ds/dt = 3t^2 - 6t - 24 = 0}} and select the root with {{t > 0}}.",
          "Differentiate {{v}} to get {{a = 6t - 6}}, then substitute your positive time.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q15",
        question: "Given that {{y = (3x + 2)^2 / x^2}} for {{x != 0}}, find {{dy/dx}}.",
        options: ["{{-12/x^2 + 8/x^3}}", "{{-12/x^2 - 8/x^3}}", "{{-8/x^3}}", "{{9 - 12/x^2 - 8/x^3}}"],
        answerIndex: 1,
        explanation:
          "Expand the numerator and split over {{x^2}}: {{y = (9x^2 + 12x + 4)/x^2 = 9 + 12x^(-1) + 4x^(-2)}}. Differentiating gives {{0 - 12x^(-2) - 8x^(-3) = -12/x^2 - 8/x^3}}. {{-8/x^3}} expands {{(3x + 2)^2}} as {{9x^2 + 4}} (missing {{12x}}), and {{9 - 12/x^2 - 8/x^3}} forgets that {{9}} differentiates to {{0}}.",
        difficulty: "core",
        guideRef: "differentiating-powers",
        hints: [
          "Expand {{(3x + 2)^2 = 9x^2 + 12x + 4}} without dropping the middle term.",
          "Divide each term by {{x^2}} to obtain {{9 + 12x^(-1) + 4x^(-2)}}, then differentiate.",
        ],
        strategy: "Expand, split and rewrite in index form",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q16",
        question:
          "The tangent to the curve {{y = 1/2 x^2 - 2x + 5}} at {{P(4, 5)}} and the **normal** to the same curve at {{P(4, 5)}} cross the {{y}}-axis at {{A}} and {{B}} respectively. Find the exact length {{AB}}.",
        options: ["{{4}}", "{{6}}", "{{10}}", "{{16}}"],
        answerIndex: 2,
        explanation:
          "{{dy/dx = x - 2}}, so at {{x = 4}}, {{m_T = 2}} and {{m_N = -1/2}}. The tangent is {{y - 5 = 2(x - 4) => y = 2x - 3}}, meeting the {{y}}-axis at {{A(0, -3)}}. The normal is {{y - 5 = (-1/2)(x - 4) => y = -1/2 x + 7}}, meeting the {{y}}-axis at {{B(0, 7)}}. Thus {{AB = 7 - (-3) = 10}}. {{4}} comes from computing {{7 - 3}} instead of {{7 - (-3)}}.",
        difficulty: "challenge",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Find {{m_T}} at {{x = 4}} using {{dy/dx = x - 2}}, then compute {{m_N = -1/m_T}}.",
          "Find both straight-line equations through {{P(4, 5)}} and read off their {{y}}-intercepts {{A}} and {{B}}.",
          "Take the vertical distance {{|y_B - y_A|}} carefully with signs.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q17",
        question: "**Extension (not on the 4MA1 specification).** Given that {{y = (x sqrt(x) - 4)^2 / x}} for {{x > 0}}, find the value of {{dy/dx}} when {{x = 4}}.",
        options: ["{{5}}", "{{7}}", "{{9}}", "{{4}}"],
        answerIndex: 0,
        explanation:
          "Write {{x sqrt(x) = x^(3/2)}} and expand: {{(x^(3/2) - 4)^2 = x^3 - 8x^(3/2) + 16}}. Dividing by {{x}} gives {{y = x^2 - 8x^(1/2) + 16x^(-1)}}. Differentiating yields {{dy/dx = 2x - 4/sqrt(x) - 16/x^2}}, so at {{x = 4}}, {{dy/dx = 8 - 4/2 - 16/16 = 8 - 2 - 1 = 5}}. {{7}} comes from missing the middle term {{-8x^(3/2)}} or a sign error on {{-16/x^2}}.",
        difficulty: "challenge",
        guideRef: "differentiating-powers",
        hints: [
          "Rewrite {{x sqrt(x) = x^(3/2)}} and expand {{(x^(3/2) - 4)^2 = x^3 - 8x^(3/2) + 16}}.",
          "Divide every term by {{x}} to obtain {{y = x^2 - 8x^(1/2) + 16x^(-1)}}.",
          "Differentiate term-by-term, then substitute {{x = 4}} using {{sqrt(4) = 2}}.",
        ],
        strategy: "Expand, split and rewrite in index form",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q18",
        question:
          "A solid right circular cylinder of radius {{r}} cm and height {{h}} cm has a fixed volume of {{16 pi}} cm³. Find the **minimum** total surface area of the closed cylinder in terms of {{pi}}.",
        options: ["{{16 pi}} cm²", "{{20 pi}} cm²", "{{12 pi}} cm²", "{{24 pi}} cm²"],
        answerIndex: 3,
        explanation:
          "From {{pi r^2 h = 16 pi}}, we get {{h = 16/r^2}}. A closed cylinder has two circular ends plus the curved wall: {{A = 2 pi r^2 + 2 pi r h = 2 pi r^2 + (32 pi)/r}}. Setting {{dA/dr = 4 pi r - (32 pi)/r^2 = 0}} gives {{r^3 = 8 => r = 2}} cm (with {{(d^2 A)/(dr^2) = 4 pi + (64 pi)/r^3 > 0}}). Minimum area is {{2 pi(4) + (32 pi)/2 = 24 pi}} cm². {{20 pi}} cm² omits one circular lid.",
        difficulty: "challenge",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Rearrange {{pi r^2 h = 16 pi}} to express {{h}} in terms of {{r}}.",
          "Substitute into the closed-cylinder surface area {{A = 2 pi r^2 + 2 pi r h}}.",
          "Solve {{dA/dr = 0}} for {{r > 0}}, then substitute back into {{A}}.",
        ],
        strategy: "Use constraint to eliminate the second variable",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q19",
        question:
          "Two particles {{P}} and {{Q}} move along the same straight line with displacements {{s_P = t^3 - 6t^2 + 15t}} and {{s_Q = 3t^2 - 9t + 4}} metres for {{t >= 0}}. At what time {{t > 0}} do {{P}} and {{Q}} have the **same acceleration**?",
        options: ["{{t = 2}} s", "{{t = 4}} s", "{{t = 3}} s", "{{t = 1}} s"],
        answerIndex: 2,
        explanation:
          "Differentiate twice for each particle: {{v_P = 3t^2 - 12t + 15 => a_P = 6t - 12}}, and {{v_Q = 6t - 9 => a_Q = 6}}. Equating accelerations gives {{6t - 12 = 6 => 6t = 18 => t = 3}} s. {{t = 2}} s and {{t = 4}} s solve {{v_P = v_Q}} (equal velocity instead of equal acceleration!).",
        difficulty: "challenge",
        guideRef: "kinematics-calculus",
        hints: [
          "Differentiate {{s_P}} twice to find {{a_P = (d^2 s_P)/(dt^2)}}.",
          "Differentiate {{s_Q}} twice to find {{a_Q}} (notice {{a_Q}} is a constant!).",
          "Set {{a_P = a_Q}} and solve for {{t}} — do not stop at {{v_P = v_Q}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m5-q20",
        question: "The curve {{y = a x^2 + b x + 5}} passes through {{(1, 4)}} and has gradient {{3}} at {{x = 1}}. Find the values of {{a}} and {{b}}.",
        options: ["{{a = -4, b = 3}}", "{{a = 4, b = -5}}", "{{a = -1, b = 5}}", "{{a = 4, b = 5}}"],
        answerIndex: 1,
        explanation:
          "Substituting {{(1, 4)}} into the curve gives {{a + b + 5 = 4 => a + b = -1}}. Differentiating gives {{dy/dx = 2ax + b}}, so at {{x = 1}}: {{2a + b = 3}}. Subtracting the first equation from the second yields {{a = 4}}, and {{b = -1 - 4 = -5}}. {{a = -1, b = 5}} forgets to subtract {{5}} when forming {{a + b = -1}}.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Substitute {{(1, 4)}} into {{y = a x^2 + b x + 5}} to form your first equation.",
          "Substitute {{x = 1}} into {{dy/dx = 2ax + b = 3}} for your second equation, then subtract to eliminate {{b}}.",
        ],
      },
    ],
  },
  {
    id: "calculus-kinematics-m6",
    title: "MCQ Paper 6 — Higher Tier Challenge & Synthesis",
    questions: [
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q01",
        question: "Given that {{y = (2x^5 - 3x^3 + 8)/x^4}} for {{x != 0}}, find {{dy/dx}}.",
        options: ["{{2 - 3/x^2 - 32/x^5}}", "{{2 + 3/x^2 - 32/x^3}}", "{{(10x^4 - 9x^2)/(4x^3)}}", "{{2 + 3/x^2 - 32/x^5}}"],
        answerIndex: 3,
        explanation:
          "Split over {{x^4}} first: {{y = 2x - 3x^(-1) + 8x^(-4)}}. Differentiating gives {{2 - 3(-1)x^(-2) + 8(-4)x^(-5) = 2 + 3/x^2 - 32/x^5}}. {{2 + 3/x^2 - 32/x^3}} adds {{1}} to {{-4}} instead of subtracting {{1}}, while {{(10x^4 - 9x^2)/(4x^3)}} differentiates top and bottom separately.",
        difficulty: "core",
        guideRef: "differentiating-powers",
        hints: [
          "Divide each term of the numerator by {{x^4}} to write {{y = 2x - 3x^(-1) + 8x^(-4)}}.",
          "Subtract {{1}} carefully from negative indices: {{-1 - 1 = -2}} and {{-4 - 1 = -5}}.",
        ],
        strategy: "Split fractions over a monomial denominator",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q02",
        question: "**Extension (not on the 4MA1 specification).** Given that {{y = sqrt(x)(4x - 6/x)}} for {{x > 0}}, find {{dy/dx}}.",
        options: ["{{6x^(1/2) - 3x^(-3/2)}}", "{{6x^(1/2) + 3x^(-3/2)}}", "{{6x^(1/2) + 3x^(1/2)}}", "{{2x^(-1/2) + 3/x^2}}"],
        answerIndex: 1,
        explanation:
          "Expand using index laws first: {{y = x^(1/2)(4x - 6x^(-1)) = 4x^(3/2) - 6x^(-1/2)}}. Differentiating gives {{(3/2)(4)x^(1/2) - (-1/2)(6)x^(-3/2) = 6x^(1/2) + 3x^(-3/2)}}. {{6x^(1/2) - 3x^(-3/2)}} misses the double negative {{-6 * (-1/2) = +3}}.",
        difficulty: "core",
        guideRef: "differentiating-powers",
        hints: [
          "Write {{sqrt(x) = x^(1/2)}} and {{6/x = 6x^(-1)}}, then multiply out the bracket using index laws.",
          "Differentiate {{4x^(3/2) - 6x^(-1/2)}}, watching the sign on {{-6 * (-1/2)}}.",
        ],
        strategy: "Expand, split and rewrite in index form",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q03",
        question:
          "The straight line {{y = 9x + k}} is a tangent to the curve {{y = x^3 - 3x + 2}} at a point with a **negative** {{x}}-coordinate. Find the value of {{k}}.",
        options: ["{{-14}}", "{{-18}}", "{{18}}", "{{2}}"],
        answerIndex: 2,
        explanation:
          "At the point of tangency, {{dy/dx = 3x^2 - 3 = 9 => 3x^2 = 12 => x^2 = 4}}, so the negative root is {{x = -2}}. On the curve at {{x = -2}}, {{y = -8 + 6 + 2 = 0}}. Substituting {{(-2, 0)}} into {{y = 9x + k}} gives {{0 = -18 + k => k = 18}}. {{-14}} comes from using the positive root {{x = 2}} instead.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Equate {{dy/dx = 3x^2 - 3}} to the tangent gradient {{9}} and choose the negative {{x}}-value.",
          "Find {{y}} on the curve at {{x = -2}}, then substitute {{(x, y)}} into {{y = 9x + k}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q04",
        question: "Find the equation of the **normal** to the curve {{y = x^2 - 3x + 5}} at the point where the curve crosses the {{y}}-axis.",
        options: ["{{y = 1/3 x + 5}}", "{{y = -3x + 5}}", "{{y = -1/3 x + 5}}", "{{y = 1/3 x - 5}}"],
        answerIndex: 0,
        explanation:
          "The curve crosses the {{y}}-axis at {{x = 0}}, giving the point {{(0, 5)}}. Since {{dy/dx = 2x - 3}}, at {{x = 0}} the tangent gradient is {{m_T = -3}}, so the normal gradient is {{m_N = -1/(-3) = 1/3}}. With {{y}}-intercept {{5}}, the normal is {{y = 1/3 x + 5}}. {{y = -3x + 5}} is the tangent, and {{y = -1/3 x + 5}} keeps the minus sign.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "On the {{y}}-axis, {{x = 0}} — find the point {{(0, y)}} and evaluate {{dy/dx}} at {{x = 0}}.",
          "Take the negative reciprocal of {{-3}} to get the normal gradient {{m_N}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q05",
        question: "A curve has equation {{y = x^3 - 3x^2 + 6x + 4}}. How many stationary points does this curve have, and why?",
        options: [
          "2 stationary points, because every cubic curve has two turning points",
          "0 stationary points, because {{3x^2 - 6x + 6 = 0}} has no real roots",
          "1 stationary point at {{x = 1}}, because {{(d^2 y)/(dx^2) = 0}} there",
          "2 stationary points, because {{3x^2 - 6x + 6}} is a quadratic expression",
        ],
        answerIndex: 1,
        explanation:
          "Setting {{dy/dx = 3x^2 - 6x + 6 = 0}} gives {{x^2 - 2x + 2 = 0}}, whose discriminant is {{(-2)^2 - 4(1)(2) = -4 < 0}} (or {{3(x - 1)^2 + 3 >= 3 > 0}}). Because {{dy/dx}} is never zero, the curve has **0 stationary points**. Assuming every cubic has two turning points or mistaking {{(d^2 y)/(dx^2) = 0}} for a stationary point are classic traps.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Differentiate {{y}} to get {{dy/dx = 3x^2 - 6x + 6}} and test whether {{dy/dx = 0}} has real solutions.",
          "Check the discriminant {{b^2 - 4ac}} (or complete the square) on {{x^2 - 2x + 2 = 0}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q06",
        question: "Find the **difference** between the {{y}}-coordinates of the local maximum and local minimum on the curve {{y = x^3 - 3x + 5}}.",
        options: ["{{2}}", "{{10}}", "{{6}}", "{{4}}"],
        answerIndex: 3,
        explanation:
          "{{dy/dx = 3x^2 - 3 = 0 => x = -1}} or {{x = 1}}. Substituting into the curve gives {{y(-1) = -1 + 3 + 5 = 7}} (max, {{(d^2 y)/(dx^2) = -6 < 0}}) and {{y(1) = 1 - 3 + 5 = 3}} (min, {{(d^2 y)/(dx^2) = 6 > 0}}). Their difference is {{7 - 3 = 4}}. {{2}} is the difference between the {{x}}-coordinates, and {{10}} is the sum of the {{y}}-coordinates.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Solve {{dy/dx = 3x^2 - 3 = 0}} for both stationary {{x}}-values.",
          "Find {{y(-1)}} and {{y(1)}}, then subtract the smaller from the larger.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q07",
        question:
          "A particle moves along a straight line with displacement {{s = t^3 - 6t^2 + 12t - 5}} metres for {{t >= 0}}. Which statement correctly describes its motion at {{t = 2}} s?",
        options: [
          "It is at instantaneous rest and reverses into the negative direction",
          "It passes through the origin {{O}} moving in the positive direction",
          "It is at instantaneous rest, then continues in the positive direction",
          "It reaches its maximum positive velocity before slowing to a stop",
        ],
        answerIndex: 2,
        explanation:
          "Velocity is {{v = 3t^2 - 12t + 12 = 3(t - 2)^2}}. At {{t = 2}}, {{v(2) = 0}} (instantaneous rest), while for BOTH {{t < 2}} and {{t > 2}}, {{3(t - 2)^2 > 0}}! Thus the particle momentarily pauses and continues in the positive direction without reversing. Assuming {{v = 0}} always forces a direction reversal is a common misconception.",
        difficulty: "core",
        guideRef: "kinematics-calculus",
        hints: [
          "Find {{v = ds/dt = 3t^2 - 12t + 12}} and factorise it completely.",
          "Check the sign of {{v}} just before {{t = 2}} (say {{t = 1}}) and just after {{t = 2}} (say {{t = 3}}).",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q08",
        question:
          "A particle moves along a straight line with velocity {{v = 24t - 2t^3}} m/s for {{t >= 0}}. Find the **maximum** velocity of the particle.",
        options: ["{{32}} m/s", "{{2}} m/s", "{{48}} m/s", "{{0}} m/s"],
        answerIndex: 0,
        explanation:
          "Maximum velocity occurs when {{a = dv/dt = 24 - 6t^2 = 0 => t^2 = 4 => t = 2}} s (since {{t >= 0}}, and {{(d^2 v)/(dt^2) = -12(2) = -24 < 0}}). Evaluating at {{t = 2}} gives {{v(2) = 24(2) - 2(8) = 48 - 16 = 32}} m/s. {{2}} m/s gives the time {{t}} instead of {{v(2)}}, and {{0}} m/s wrongly solves {{v = 0}}.",
        difficulty: "core",
        guideRef: "kinematics-calculus",
        hints: [
          "To maximise velocity {{v}}, differentiate {{v}} and set {{dv/dt = 0}}.",
          "Pick {{t >= 0}}, then substitute back into {{v = 24t - 2t^3}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q09",
        question: "**Extension (not on the 4MA1 specification).** Given that {{y = 3/x + 4/x^2 - 1/x^3}} for {{x != 0}}, find the exact value of {{(d^2 y)/(dx^2)}} when {{x = 1}}.",
        options: ["{{-8}}", "{{18}}", "{{42}}", "{{6}}"],
        answerIndex: 1,
        explanation:
          "Rewrite {{y = 3x^(-1) + 4x^(-2) - x^(-3)}}. Differentiating once gives {{dy/dx = -3x^(-2) - 8x^(-3) + 3x^(-4)}}, and differentiating again gives {{(d^2 y)/(dx^2) = 6x^(-3) + 24x^(-4) - 12x^(-5)}}. At {{x = 1}}, this equals {{6 + 24 - 12 = 18}}. {{-8}} stops at the first derivative {{dy/dx}}, while {{42}} misses the negative sign on {{-12}}.",
        difficulty: "core",
        guideRef: "differentiating-powers",
        hints: [
          "Rewrite in index form {{3x^(-1) + 4x^(-2) - x^(-3)}} and differentiate twice.",
          "Watch every sign carefully, especially {{-(-3)(-4) = -12}}, before substituting {{x = 1}}.",
        ],
        strategy: "Rewrite in index form a·xⁿ first",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q10",
        question:
          "At the point {{P(5, 4)}} on the curve {{y = x^2 - 8x + 19}}, the tangent crosses the {{x}}-axis at {{A}} and the **normal** crosses the {{x}}-axis at {{B}}. Find the exact area of triangle {{PAB}}.",
        options: ["{{40}}", "{{25}}", "{{20}}", "{{10}}"],
        answerIndex: 2,
        explanation:
          "{{dy/dx = 2x - 8}}, so at {{x = 5}}, {{m_T = 2}} and {{m_N = -1/2}}. Tangent {{y - 4 = 2(x - 5) => y = 2x - 6}} crosses the {{x}}-axis at {{A(3, 0)}}. Normal {{y - 4 = (-1/2)(x - 5) => y = -1/2 x + 13/2}} crosses the {{x}}-axis at {{B(13, 0)}}. Triangle {{PAB}} has base {{AB = 13 - 3 = 10}} and height {{y_P = 4}}, so area {{= 1/2 * 10 * 4 = 20}}. {{40}} forgets the {{1/2}} factor.",
        difficulty: "challenge",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Find {{m_T = 2}} and {{m_N = -1/2}} at {{x = 5}} to write both line equations.",
          "Set {{y = 0}} in each line equation to find the {{x}}-intercepts {{A(3, 0)}} and {{B(13, 0)}}.",
          "Use {{Area = 1/2 * base * height}} with base {{AB}} along the {{x}}-axis and vertical height {{y_P = 4}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q11",
        question:
          "A solid cylinder has base radius {{r}} cm and height {{h}} cm such that {{r + h = 9}}. Find the **maximum** possible volume of the cylinder in terms of {{pi}}.",
        options: ["{{108 pi}} cm³", "{{100 pi}} cm³", "{{54 pi}} cm³", "{{216 pi}} cm³"],
        answerIndex: 0,
        explanation:
          "Substitute {{h = 9 - r}} into {{V = pi r^2 h}}: {{V = 9 pi r^2 - pi r^3}}. Setting {{dV/dr = 18 pi r - 3 pi r^2 = 3 pi r(6 - r) = 0}} gives {{r = 6}} cm (for {{r > 0}}, with {{(d^2 V)/(dr^2) = 18 pi - 36 pi = -18 pi < 0}}). Thus {{h = 3}} cm and maximum volume is {{pi(36)(3) = 108 pi}} cm³. {{54 pi}} cm³ swaps {{r}} and {{h}}.",
        difficulty: "challenge",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Replace {{h}} with {{9 - r}} in {{V = pi r^2 h}} and expand.",
          "Differentiate with respect to {{r}} (treating {{pi}} as a constant) and solve {{dV/dr = 0}} for {{r > 0}}.",
          "Substitute {{r = 6}} back into {{V}}.",
        ],
        strategy: "Use constraint to eliminate the second variable",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q12",
        question:
          "A curve has equation {{y = x^2 + k/x}} for {{x > 0}}, where {{k}} is a positive constant. Given that the stationary point of the curve occurs at {{x = 3}}, find the **minimum** value of {{y}}.",
        options: ["{{54}}", "{{18}}", "{{9}}", "{{27}}"],
        answerIndex: 3,
        explanation:
          "Rewrite {{y = x^2 + k x^(-1)}}, so {{dy/dx = 2x - k/x^2}}. Since {{dy/dx = 0}} at {{x = 3}}, {{6 - k/9 = 0 => k = 54}}. Because {{(d^2 y)/(dx^2) = 2 + 108/x^3 > 0}} for {{x > 0}}, the minimum value is {{y(3) = 3^2 + 54/3 = 9 + 18 = 27}}. {{54}} stops at the constant {{k}} instead of finding {{y(3)}}.",
        difficulty: "challenge",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Differentiate {{y = x^2 + k x^(-1)}} treating {{k}} as a constant.",
          "Substitute {{x = 3}} into {{dy/dx = 0}} to determine the value of {{k}}.",
          "Substitute both {{k = 54}} and {{x = 3}} into {{y = x^2 + k/x}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q13",
        question:
          "A particle moves along a straight line so that {{s = t^3 - 15t^2 + 48t}} metres for {{t >= 0}}. For what range of values of {{t}} is the particle moving in the **negative direction** while **speeding up**?",
        options: ["{{5 < t < 8}}", "{{0 <= t < 5}}", "{{2 < t < 5}}", "{{2 < t < 8}}"],
        answerIndex: 2,
        explanation:
          "Moving in the negative direction means {{v = 3t^2 - 30t + 48 = 3(t - 2)(t - 8) < 0}}, so {{2 < t < 8}}. While {{v < 0}}, **speeding up** requires velocity to become MORE negative, i.e. {{a = dv/dt = 6t - 30 < 0 => t < 5}}. Combining both gives {{2 < t < 5}}. {{5 < t < 8}} wrongly assumes speeding up always requires {{a > 0}}.",
        difficulty: "challenge",
        guideRef: "kinematics-calculus",
        hints: [
          "Find where the particle moves in the negative direction by solving {{v = 3t^2 - 30t + 48 < 0}}.",
          "When {{v < 0}}, does speeding up require {{a < 0}} (pushing it more negative) or {{a > 0}} (pulling it back towards zero)?",
          "Intersect {{2 < t < 8}} with {{a = 6t - 30 < 0}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q14",
        question:
          "A particle moves along a straight line with displacement {{s = 4t^3 - 3t^4}} metres for {{t >= 0}}. Find the **total distance** travelled by the particle from {{t = 0}} to {{t = 2}} s.",
        options: ["{{16}} m", "{{18}} m", "{{17}} m", "{{-16}} m"],
        answerIndex: 1,
        explanation:
          "Solve {{v = 12t^2 - 12t^3 = 12t^2(1 - t) = 0}} to find the reversal at {{t = 1}} s inside {{(0, 2)}}. Evaluating positions gives {{s(0) = 0}}, {{s(1) = 4 - 3 = 1}} m, and {{s(2) = 32 - 48 = -16}} m. Total distance {{= |1 - 0| + |-16 - 1| = 1 + 17 = 18}} m! {{16}} m is only the net displacement magnitude, and {{17}} m omits the initial forward metre.",
        difficulty: "challenge",
        guideRef: "kinematics-calculus",
        hints: [
          "Differentiate {{s}} and solve {{v = 12t^2(1 - t) = 0}} to find any reversal time inside {{(0, 2)}}.",
          "Evaluate {{s(0)}}, {{s(1)}}, and {{s(2)}} carefully.",
          "Add {{|s(1) - s(0)| + |s(2) - s(1)|}} to include both legs of the motion.",
        ],
        strategy: "Split journey at v = 0 times for total distance",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q15",
        question: "Given that {{y = (5x^2 + 3)/(2x)}} for {{x != 0}}, find {{dy/dx}}.",
        options: ["{{5/2 + 3/(2x^2)}}", "{{5x}}", "{{5/2 - 3/x^2}}", "{{5/2 - 3/(2x^2)}}"],
        answerIndex: 3,
        explanation:
          "Split over the monomial denominator {{2x}} first: {{y = (5/2)x + (3/2)x^(-1)}}. Differentiating gives {{5/2 - (3/2)x^(-2) = 5/2 - 3/(2x^2)}}. {{5x}} comes from differentiating top ({{10x}}) and bottom ({{2}}) separately, and {{5/2 - 3/x^2}} drops the factor of {{2}} in the denominator of the second term.",
        difficulty: "core",
        guideRef: "differentiating-powers",
        hints: [
          "Divide BOTH numerator terms by {{2x}}: {{5x^2/(2x) + 3/(2x)}}.",
          "Rewrite as {{(5/2)x + (3/2)x^(-1)}} and differentiate carefully.",
        ],
        strategy: "Split fractions over a monomial denominator",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q16",
        question:
          "The curve {{y = x^3 + a x^2 + b x + 1}} passes through {{(1, 0)}} and has gradient {{-2}} at {{x = 1}}. Find the gradient of the curve at {{x = -1}}.",
        options: ["{{10}}", "{{-2}}", "{{-4}}", "{{4}}"],
        answerIndex: 0,
        explanation:
          "From {{y(1) = 0}}, {{1 + a + b + 1 = 0 => a + b = -2}}. From {{dy/dx = 3x^2 + 2ax + b}} at {{x = 1}}, {{3 + 2a + b = -2 => 2a + b = -5}}. Subtracting gives {{a = -3}} and {{b = 1}}, so {{dy/dx = 3x^2 - 6x + 1}}. At {{x = -1}}, {{dy/dx = 3(1) - 6(-1) + 1 = 10}}. {{-4}} evaluates {{y(-1)}} instead of {{dy/dx}}.",
        difficulty: "challenge",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Use {{y = 0}} and {{dy/dx = -2}} at {{x = 1}} to write two simultaneous equations for {{a}} and {{b}}.",
          "Solve to find {{a = -3}} and {{b = 1}}, giving {{dy/dx = 3x^2 - 6x + 1}}.",
          "Substitute {{x = -1}} into {{dy/dx}} carefully watching {{-6(-1) = +6}}.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q17",
        question:
          "A right-angled triangle has base {{x}} cm and height {{(27 - x^2)}} cm for {{0 < x < sqrt(27)}}. Find the **maximum** possible area of the triangle.",
        options: ["{{54}} cm²", "{{27}} cm²", "{{18}} cm²", "{{3}} cm²"],
        answerIndex: 1,
        explanation:
          "Triangle area is {{A = 1/2 x(27 - x^2) = 27/2 x - 1/2 x^3}}. Setting {{dA/dx = 27/2 - 3/2 x^2 = 0}} gives {{x^2 = 9 => x = 3}} cm (with {{(d^2 A)/(dx^2) = -3(3) = -9 < 0}}). Thus maximum area is {{1/2 * 3 * (27 - 9) = 27}} cm². {{54}} cm² forgets the {{1/2}} in the area of a triangle.",
        difficulty: "challenge",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Write the triangle area including the {{1/2}} factor: {{A = 1/2 x(27 - x^2)}}.",
          "Expand to {{27/2 x - 1/2 x^3}} and solve {{dA/dx = 0}} for {{x > 0}}.",
          "Substitute {{x = 3}} back into {{A}} to get the maximum area.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q18",
        question:
          "A particle moves along a straight line so that {{s = t^3 - k t^2 + 21t}} metres for {{t >= 0}}, where {{k > 0}}. Given that the particle is at instantaneous rest at {{t = 1}} s, find the **other** time when it is at instantaneous rest.",
        options: ["{{t = 7}} s", "{{t = 12}} s", "{{t = 4}} s", "{{t = 21}} s"],
        answerIndex: 0,
        explanation:
          "Velocity is {{v = 3t^2 - 2kt + 21}}. Since {{v(1) = 0}}, {{3 - 2k + 21 = 0 => 2k = 24 => k = 12}}. Substituting back gives {{v = 3t^2 - 24t + 21 = 3(t - 1)(t - 7) = 0}}, so the other rest time is {{t = 7}} s. {{t = 12}} s reports {{k}} instead of the second root, while {{t = 4}} s solves {{a = 0}}.",
        difficulty: "challenge",
        guideRef: "kinematics-calculus",
        hints: [
          "Differentiate {{s}} to express velocity {{v = 3t^2 - 2kt + 21}}.",
          "Substitute {{t = 1}} into {{v = 0}} to find the constant {{k = 12}}.",
          "Factorise {{3t^2 - 24t + 21 = 0}} to read off the second time of rest.",
        ],
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q19",
        question: "A curve has equation {{y = (x + 3)(x^2 - 2x + 5)}}. Find the coefficient of {{x}} in {{dy/dx}}.",
        options: ["{{1}}", "{{-1}}", "{{3}}", "{{2}}"],
        answerIndex: 3,
        explanation:
          "Expand the product BEFORE differentiating: {{y = x^3 - 2x^2 + 5x + 3x^2 - 6x + 15 = x^3 + x^2 - x + 15}}. Differentiating gives {{dy/dx = 3x^2 + 2x - 1}}, so the coefficient of {{x}} is {{2}}. {{1}} gives the coefficient of {{x^2}} in {{y}} without multiplying by {{2}}, and {{-1}} is the constant term of {{dy/dx}}.",
        difficulty: "core",
        guideRef: "differentiating-powers",
        hints: [
          "Expand {{(x + 3)(x^2 - 2x + 5)}} completely and collect like terms.",
          "Differentiate your cubic polynomial and read off the number multiplying {{x}}.",
        ],
        strategy: "Expand brackets before differentiating",
      },
      {
        kind: "mcq",
        id: "calculus-kinematics-m6-q20",
        question:
          "**Extension (not on the 4MA1 specification).** The curve {{y = 2x^3 - 9x^2 + 12x + 4}} has a point {{M}} where {{(d^2 y)/(dx^2) = 0}}. Find the gradient of the **normal** to the curve at {{M}}.",
        options: ["{{-3/2}}", "{{-2/3}}", "{{2/3}}", "{{3/2}}"],
        answerIndex: 2,
        explanation:
          "{{dy/dx = 6x^2 - 18x + 12}} and {{(d^2 y)/(dx^2) = 12x - 18 = 0 => x = 3/2}}. At {{x = 3/2}}, the tangent gradient is {{m_T = 6(9/4) - 18(3/2) + 12 = 27/2 - 27 + 12 = -3/2}}. Taking the negative reciprocal gives normal gradient {{m_N = -1/(-3/2) = 2/3}}. {{-3/2}} is the tangent gradient, and {{-2/3}} forgets the sign change.",
        difficulty: "challenge",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Differentiate twice and solve {{(d^2 y)/(dx^2) = 12x - 18 = 0}} to find the {{x}}-coordinate of {{M}}.",
          "Substitute {{x = 3/2}} into {{dy/dx = 6x^2 - 18x + 12}} to get the tangent gradient {{m_T}}.",
          "Take the negative reciprocal {{-1/m_T}} for the perpendicular normal gradient.",
        ],
      },
    ],
  },
];
