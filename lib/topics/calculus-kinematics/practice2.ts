import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "calculus-kinematics-p3",
    title: "Written Paper 3 — Differentiation, Tangents & Optimisation",
    questions: [
      {
        kind: "written",
        id: "calculus-kinematics-p3-q01",
        question:
          "Given that {{y = (3x^4 - 7x^2 + 2)/x^2}} for {{x != 0}}, rewrite {{y}} in index form and hence find {{dy/dx}}.",
        marks: 3,
        modelAnswer:
          "Divide each term of the numerator by {{x^2}} BEFORE differentiating: {{y = 3x^4/x^2 - 7x^2/x^2 + 2/x^2 = 3x^2 - 7 + 2x^(-2)}}. Applying the power rule term-by-term gives {{dy/dx = 6x + 0 + (-2)(2)x^(-3) = 6x - 4x^(-3) = 6x - 4/x^3}}.",
        markScheme: [
          {
            point: "Splits fraction over x² cleanly to obtain y = 3x² − 7 + 2x^(−2)",
            keywords: ["3x^2 - 7 + 2x^(-2)", "3x^2 - 7 + 2/x^2", "2x^(-2)"],
          },
          {
            point: "Differentiates 3x² to 6x and drops the constant −7 (derivative 0)",
            keywords: ["6x"],
          },
          {
            point: "Differentiates +2x^(−2) accurately to −4x^(−3) or −4/x³",
            keywords: ["-4x^(-3)", "-4/x^3", "- 4x^(-3)", "- 4/x^3"],
          },
        ],
        commonError:
          "Differentiating numerator and denominator separately, keeping the constant −7, or adding 1 to −2 to get −4x^(−1).",
        difficulty: "warmup",
        guideRef: "differentiating-powers",
        hints: [
          "Split the fraction into three separate terms by dividing each numerator term by {{x^2}}.",
          "Remember that {{-7}} is a constant (derivative {{0}}) and {{-2 - 1 = -3}}.",
        ],
        strategy: "Split fractions over a monomial denominator",
      },
      {
        kind: "written",
        id: "calculus-kinematics-p3-q02",
        question:
          "**Extension (not on the 4MA1 specification).** A curve has equation {{y = (2x - 5)(x + 3) + 16/sqrt(x)}} for {{x > 0}}. Show clear algebraic working to find {{dy/dx}} and evaluate {{dy/dx}} when {{x = 4}}.",
        marks: 3,
        modelAnswer:
          "Expand the product and write the root in index form first: {{y = 2x^2 + 6x - 5x - 15 + 16x^(-1/2) = 2x^2 + x - 15 + 16x^(-1/2)}}. Differentiating term-by-term gives {{dy/dx = 4x + 1 - 8x^(-3/2) = 4x + 1 - 8/(x sqrt(x))}}. At {{x = 4}}, {{4^(3/2) = (sqrt(4))^3 = 8}}, so {{dy/dx = 4(4) + 1 - 8/8 = 17 - 1 = 16}}.",
        markScheme: [
          {
            point: "Expands brackets to 2x² + x − 15 and writes 16/√x as 16x^(−1/2)",
            keywords: ["2x^2 + x - 15", "16x^(-1/2)"],
          },
          {
            point: "Differentiates accurately to dy/dx = 4x + 1 − 8x^(−3/2)",
            keywords: ["4x + 1 - 8x^(-3/2)", "- 8x^(-3/2)", "-8x^(-3/2)"],
          },
          {
            point: "Evaluates 4^(3/2) = 8 and substitutes x = 4 to obtain 16",
            keywords: ["= 16", "17 - 1"],
          },
        ],
        commonError:
          "Forgetting to subtract 1 from −1/2 (writing −1/2 instead of −3/2), or miscalculating 4^(3/2) as 6 instead of 8.",
        difficulty: "core",
        guideRef: "differentiating-powers",
        hints: [
          "Expand {{(2x - 5)(x + 3)}} and rewrite {{16/sqrt(x)}} as {{16x^(-1/2)}} BEFORE differentiating.",
          "Evaluate {{4^(-3/2) = 1 / (sqrt(4))^3 = 1/8}} carefully.",
        ],
        strategy: "Expand, split and rewrite in index form",
      },
      {
        kind: "written",
        id: "calculus-kinematics-p3-q03",
        question:
          "A curve has equation {{y = x^3 - 4x^2 + 5x + 1}}. Find the equation of the **tangent** to the curve at the point where {{x = 2}}, and determine the coordinates of the point where this tangent crosses the {{x}}-axis.",
        marks: 4,
        modelAnswer:
          "At {{x = 2}}, {{y = 8 - 16 + 10 + 1 = 3}}, so the point of tangency is {{(2, 3)}}. Differentiating gives {{dy/dx = 3x^2 - 8x + 5}}. Evaluating at {{x = 2}} gives tangent gradient {{m_T = 3(4) - 8(2) + 5 = 12 - 16 + 5 = 1}}. Using {{y - 3 = 1(x - 2)}} yields the tangent equation {{y = x + 1}}. Setting {{y = 0}} gives {{x = -1}}, so the tangent crosses the {{x}}-axis at {{(-1, 0)}}.",
        markScheme: [
          {
            point: "Substitutes x = 2 into y to obtain the point (2, 3)",
            keywords: ["(2, 3)", "y = 3"],
          },
          {
            point: "Differentiates to 3x² − 8x + 5 and evaluates gradient m_T = 1 at x = 2",
            keywords: ["3x^2 - 8x + 5", "m_t = 1", "gradient is 1"],
          },
          {
            point: "Forms tangent equation y = x + 1",
            keywords: ["y = x + 1", "y - 3 = 1(x - 2)"],
          },
          {
            point: "Sets y = 0 to find x-intercept (−1, 0)",
            keywords: ["(-1, 0)", "x = -1"],
          },
        ],
        commonError:
          "Leaving the formula 3x² − 8x + 5 inside the line equation instead of substituting x = 2 first, or giving the y-intercept (0, 1) instead of the x-intercept.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Find both {{y}} and {{dy/dx}} when {{x = 2}} before writing the straight-line equation.",
          "Once you have {{y = mx + c}}, set {{y = 0}} to find where the tangent crosses the {{x}}-axis.",
        ],
      },
      {
        kind: "written",
        id: "calculus-kinematics-p3-q04",
        question:
          "Find the equation of the **normal** to the curve {{y = 2x^2 - 9x + 12}} at the point where {{x = 3}}, giving your answer in the form {{ax + by + c = 0}} where {{a}}, {{b}}, and {{c}} are integers.",
        marks: 4,
        modelAnswer:
          "At {{x = 3}}, {{y = 2(9) - 27 + 12 = 3}}, giving the point {{(3, 3)}}. Differentiating gives {{dy/dx = 4x - 9}}, so at {{x = 3}} the tangent gradient is {{m_T = 12 - 9 = 3}}. Because the normal is perpendicular to the tangent, its gradient is {{m_N = -1/3}}. Using {{y - 3 = (-1/3)(x - 3)}} and multiplying through by {{3}} gives {{3y - 9 = -x + 3}}, which rearranges to {{x + 3y - 12 = 0}}.",
        markScheme: [
          {
            point: "Differentiates to dy/dx = 4x − 9 and finds the tangent gradient 3 at x = 3",
            keywords: ["4x - 9"],
          },
          {
            point: "Takes the negative reciprocal to get the normal gradient m_N = −1/3",
            keywords: ["-1/3"],
          },
          {
            point: "Finds the point (3, 3) and forms the normal equation y − 3 = (−1/3)(x − 3) (or y = −1/3 x + 4)",
            keywords: ["y - 3 = (-1/3)(x - 3)", "3y - 9 = -x + 3", "y = -1/3 x + 4"],
          },
          {
            point: "Rearranges into integer form x + 3y − 12 = 0 (or any integer multiple of it, e.g. −x − 3y + 12 = 0)",
            keywords: ["x + 3y - 12 = 0", "-x - 3y + 12 = 0"],
          },
        ],
        commonError:
          "Finding the tangent instead of the normal, omitting the negative sign in −1/3, or failing to clear the fraction into integer coefficients.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Find {{(3, y_1)}} on the curve and evaluate {{m_T = 4(3) - 9}}, then flip and negate for {{m_N}}.",
          "Multiply both sides of {{y - 3 = (-1/3)(x - 3)}} by {{3}} to obtain integer coefficients.",
        ],
      },
      {
        kind: "written",
        id: "calculus-kinematics-p3-q05",
        question:
          "A curve has equation {{y = 2x^3 - 3x^2 - 12x + 8}}. Find the coordinates of both stationary points on the curve, and determine the nature of each one, giving a reason.",
        marks: 5,
        modelAnswer:
          "Differentiating gives {{dy/dx = 6x^2 - 6x - 12}}. At a stationary point, {{dy/dx = 0}}, so {{6(x^2 - x - 2) = 6(x - 2)(x + 1) = 0}}, yielding {{x = -1}} and {{x = 2}}. Substituting into the original curve: at {{x = -1}}, {{y = -2 - 3 + 12 + 8 = 15}} giving {{(-1, 15)}}; at {{x = 2}}, {{y = 16 - 12 - 24 + 8 = -12}} giving {{(2, -12)}}. This is a positive cubic (its {{x^3}} term is positive), so its left-hand turning point {{(-1, 15)}} is the local maximum and its right-hand one {{(2, -12)}} is the local minimum. (Extension check: {{(d^2 y)/(dx^2) = 12x - 6}} is {{-18 < 0}} at {{x = -1}} and {{18 > 0}} at {{x = 2}}.)",
        markScheme: [
          {
            point: "Differentiates to 6x² − 6x − 12, equates to 0, and factorises to (x − 2)(x + 1) = 0",
            keywords: ["6x^2 - 6x - 12", "(x - 2)(x + 1)"],
          },
          {
            point: "Finds coordinates (−1, 15)",
            keywords: ["(-1, 15)", "y = 15"],
          },
          {
            point: "Finds coordinates (2, −12)",
            keywords: ["(2, -12)", "y = -12"],
          },
          {
            point: "Uses a valid test for the nature: second derivative d²y/dx² = 12x − 6, or the sign of dy/dx either side, or the shape of a positive cubic",
            keywords: ["12x - 6","positive cubic","either side"],
          },
          {
            point: "Concludes that (−1, 15) is the local maximum and (2, −12) is the local minimum (−18 < 0 and 18 > 0 if the second derivative is used)",
            keywords: ["-18 < 0","18 > 0","-18","(-1, 15) is the local max","(-1, 15) is a local max","(-1, 15) is the max","(-1, 15) is a max"],
          },
        ],
        commonError:
          "Swapping the two natures (on a positive cubic the left-hand turning point is the maximum), or forgetting to substitute stationary x-values back into y.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "State {{dy/dx = 0}}, divide {{6x^2 - 6x - 12 = 0}} by {{6}}, and factorise.",
          "Substitute each {{x}}-value into {{y}} for coordinates, then use the shape of a positive cubic to tell the maximum from the minimum (extension check: the sign of {{(d^2 y)/(dx^2) = 12x - 6}}).",
        ],
      },
      {
        kind: "written",
        id: "calculus-kinematics-p3-q06",
        question:
          "A closed rectangular storage box has base width {{x}} cm, base length {{3x}} cm, and height {{h}} cm. Its total surface area (all {{6}} faces) is {{648}} cm².\n\n(a) Show clearly that the volume {{V}} cm³ of the box is given by {{V = 243x - 9/4 x^3}}.\n(b) Use calculus to find the value of {{x}} that maximises {{V}}, calculate this maximum volume, and explain why it is a maximum.",
        diagram:
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 180" role="img" aria-label="Closed rectangular storage box of base width x cm, base length 3x cm, and height h cm"><rect x="0" y="0" width="380" height="180" rx="12" fill="#f8fafc"/><polygon points="75,65 245,65 295,35 125,35" fill="#dbeafe" stroke="#1e40af" stroke-width="2"/><rect x="75" y="65" width="170" height="80" fill="#eff6ff" stroke="#1e40af" stroke-width="2"/><polygon points="245,65 295,35 295,115 245,145" fill="#bfdbfe" stroke="#1e40af" stroke-width="2"/><text x="160" y="164" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">3x cm</text><text x="285" y="142" font-size="13" font-weight="bold" fill="#1e3a8a">x cm</text><text x="312" y="80" font-size="13" font-weight="bold" fill="#b91c1c">h cm</text></svg>',
        marks: 6,
        modelAnswer:
          "(a) Summing all six faces gives {{2(3x^2) + 2(xh) + 2(3xh) = 6x^2 + 8xh = 648}}. Rearranging gives {{8xh = 648 - 6x^2}}, so {{h = (648 - 6x^2)/(8x) = (324 - 3x^2)/(4x)}}. Substituting into {{V = 3x^2 h}} gives {{V = 3x^2((324 - 3x^2)/(4x)) = (3x/4)(324 - 3x^2) = 243x - 9/4 x^3}}.\n(b) Differentiating gives {{dV/dx = 243 - 27/4 x^2}}. At a stationary point {{dV/dx = 0}}, so {{27/4 x^2 = 243 => x^2 = 36 => x = 6}} cm (rejecting {{-6}} since {{x > 0}}). Evaluating the peak capacity gives {{V = 243(6) - 9/4(216) = 1458 - 486 = 972}} cm³. {{V = 243x - 9/4 x^3}} is a negative cubic (its {{x^3}} term is negative), so its right-hand turning point, {{x = 6}}, is the maximum (extension check: {{(d^2 V)/(dx^2) = -27/2 x = -81 < 0}}).",
        markScheme: [{"point":"Forms surface area equation 6x² + 8xh = 648 and makes h the subject","keywords":["6x^2 + 8xh","324 - 3x^2","(648 - 6x^2)/(8x)"]},{"point":"Substitutes h into V = 3x²h with visible algebraic simplification","keywords":["3x^2 h","(3x/4)(324 - 3x^2)","3x^2("]},{"point":"Differentiates to dV/dx = 243 − (27/4)x² and equates to 0","keywords":["243 - 27/4 x^2","243 - (27/4)x^2","27/4 x^2 = 243"]},{"point":"Solves x² = 36 to find x = 6 cm","keywords":["x = 6"]},{"point":"Calculates maximum volume 972 cm³","keywords":["972"]},{"point":"Justifies the maximum: d²V/dx² = −(27/2)x = −81 < 0, or dV/dx changes from + to − at x = 6, or V is a negative cubic so its right-hand turning point is the maximum","keywords":["-81","-27/2","negative","+ to -"]}],
        commonError:
          "Counting only 3 faces instead of 6 in the surface area constraint, stopping at x = 6 without finding V = 972, or giving no reason why it is a maximum.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Count all 6 faces carefully: top and bottom ({{2 * 3x^2}}), two ends ({{2xh}}), and two long sides ({{6xh}}).",
          "Solve {{dV/dx = 243 - (27/4)x^2 = 0}} for {{x > 0}}, compute {{V(6)}}, and use the shape of a negative cubic to say why it is a maximum (extension check: the sign of {{(d^2 V)/(dx^2)}} at {{x = 6}}).",
        ],
        strategy: "Use constraint to eliminate the second variable",
      },
      {
        kind: "written",
        id: "calculus-kinematics-p3-q07",
        question:
          "A particle moves along a straight line through a fixed origin {{O}} so that its displacement {{s}} metres at time {{t}} seconds ({{t >= 0}}) is given by {{s = t^3 - 12t^2 + 45t - 10}}.\n\n(a) Find the two times when the particle is at instantaneous rest.\n(b) Find the acceleration at each of those times, and explain briefly what the sign of each acceleration tells you about the velocity around each instant.",
        marks: 4,
        modelAnswer:
          "(a) Differentiating displacement gives velocity {{v = ds/dt = 3t^2 - 24t + 45}}. At rest {{v = 0}}, so {{3(t^2 - 8t + 15) = 3(t - 3)(t - 5) = 0}}, giving {{t = 3}} s and {{t = 5}} s.\n(b) Differentiating velocity gives {{a = dv/dt = 6t - 24}}. At {{t = 3}}, {{a = 18 - 24 = -6}} m/s²; at {{t = 5}}, {{a = 30 - 24 = 6}} m/s². Because {{a < 0}} at {{t = 3}}, velocity is decreasing through {{0}} (changing from positive to negative); because {{a > 0}} at {{t = 5}}, velocity is increasing through {{0}} (changing from negative to positive).",
        markScheme: [
          {
            point: "Differentiates to v = 3t² − 24t + 45 and equates to 0",
            keywords: ["3t^2 - 24t + 45", "(t - 3)(t - 5)"],
          },
          {
            point: "Finds both rest times t = 3 s and t = 5 s",
            keywords: ["t = 3", "t = 5"],
          },
          {
            point: "Differentiates to a = 6t − 24 and evaluates −6 m/s² (at t = 3) and +6 m/s² (at t = 5)",
            keywords: ["6t - 24", "-6"],
          },
          {
            point: "Explains that a < 0 means velocity is decreasing (+ to −) while a > 0 means velocity is increasing (− to +)",
            keywords: ["decreasing", "increasing", "positive to negative", "negative to positive"],
          },
        ],
        commonError:
          "Setting s = 0 instead of v = ds/dt = 0 for instantaneous rest, or claiming acceleration must be 0 when velocity is 0.",
        difficulty: "core",
        guideRef: "kinematics-calculus",
        hints: [
          "Instantaneous rest means {{v = ds/dt = 0}}: solve {{3t^2 - 24t + 45 = 0}}.",
          "Find {{a = dv/dt = 6t - 24}} at both times; remember {{a}} is the rate of change of velocity {{v}}.",
        ],
      },
      {
        kind: "written",
        id: "calculus-kinematics-p3-q08",
        question:
          "A particle moves along a straight line so that its displacement {{s}} metres from {{O}} at time {{t}} seconds ({{t >= 0}}) is {{s = 12t + 3t^2 - 2t^3}}. Calculate the **total distance** travelled by the particle during the first {{4}} seconds ({{0 <= t <= 4}}), showing clearly why you cannot simply calculate {{s(4) - s(0)}}.",
        marks: 4,
        modelAnswer:
          "Check for direction reversals by solving {{v = ds/dt = 12 + 6t - 6t^2 = 0}}. Dividing by {{-6}} gives {{t^2 - t - 2 = (t - 2)(t + 1) = 0}}, so for {{t >= 0}} the particle turns around at {{t = 2}} s (strictly inside {{(0, 4)}}), meaning {{s(4) - s(0)}} would cancel forward and backward travel. Evaluating positions gives {{s(0) = 0}} m, {{s(2) = 24 + 12 - 16 = 20}} m, and {{s(4) = 48 + 48 - 128 = -32}} m. Summing the absolute lengths of both legs gives {{|20 - 0| + |-32 - 20| = 20 + 52 = 72}} m.",
        markScheme: [
          {
            point: "Differentiates to v = 12 + 6t − 6t² and equates to 0",
            keywords: ["12 + 6t - 6t^2", "(t - 2)(t + 1)"],
          },
          {
            point: "Identifies reversal inside (0, 4) at t = 2 s (rejecting t = −1) explaining why net displacement fails",
            keywords: ["t = 2", "turns around", "reverses"],
          },
          {
            point: "Evaluates s(0) = 0, s(2) = 20, and s(4) = −32",
            keywords: ["20", "-32"],
          },
          {
            point: "Sums both leg lengths 20 + 52 = 72 m",
            keywords: ["52", "72"],
          },
        ],
        commonError:
          "Computing net displacement s(4) − s(0) = −32 (or |−32| = 32 m) and ignoring the 20 m forward leg before the turnaround at t = 2 s.",
        difficulty: "core",
        guideRef: "kinematics-calculus",
        hints: [
          "Solve {{v = ds/dt = 0}} to check whether the particle changes direction between {{t = 0}} and {{t = 4}}.",
          "Evaluate {{s(0)}}, {{s(2)}}, and {{s(4)}}, then add {{|s(2) - s(0)| + |s(4) - s(2)|}}.",
        ],
        strategy: "Split journey at v = 0 times for total distance",
      },
      {
        kind: "written",
        id: "calculus-kinematics-p3-q09",
        question:
          "A curve has equation {{y = x^2 - 5x + 10}}. The **normal** to the curve at the point {{P(3, 4)}} intersects the curve again at the point {{Q}}.\n\n(a) Find the equation of the normal at {{P}}.\n(b) Find the exact coordinates of {{Q}}.",
        marks: 5,
        modelAnswer:
          "(a) Differentiating gives {{dy/dx = 2x - 5}}, so at {{x = 3}} the tangent gradient is {{m_T = 6 - 5 = 1}}. Since the normal is perpendicular to the tangent, its gradient is {{m_N = -1}}. Using {{y - 4 = -1(x - 3)}} gives the normal equation {{y = -x + 7}}.\n(b) Setting the normal equal to the curve gives {{x^2 - 5x + 10 = -x + 7}}, which simplifies to {{x^2 - 4x + 3 = 0}}. Factorising yields {{(x - 1)(x - 3) = 0}}, so {{x = 3}} (point {{P}}) or {{x = 1}} (point {{Q}}). Substituting {{x = 1}} into {{y = -x + 7}} gives {{y = 6}}, so {{Q}} has coordinates {{(1, 6)}}.",
        markScheme: [
          {
            point: "Differentiates to dy/dx = 2x − 5 and finds tangent gradient m_T = 1 at x = 3",
            keywords: ["2x - 5", "m_t = 1", "gradient is 1"],
          },
          {
            point: "Uses perpendicular condition to obtain normal gradient m_N = −1",
            keywords: ["-1"],
          },
          {
            point: "Forms normal equation y = −x + 7 (or x + y = 7)",
            keywords: ["y = -x + 7", "y = 7 - x", "x + y = 7"],
          },
          {
            point: "Equates line and curve to form x² − 4x + 3 = 0 and solves for x = 1",
            keywords: ["x^2 - 4x + 3", "(x - 1)(x - 3)", "x = 1"],
          },
          {
            point: "Substitutes x = 1 to obtain coordinates Q(1, 6)",
            keywords: ["(1, 6)", "y = 6"],
          },
        ],
        commonError:
          "Intersecting the tangent instead of the normal (which only touches at x = 3 repeatedly), or stopping at x = 1 without finding y = 6.",
        difficulty: "challenge",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Differentiate {{y = x^2 - 5x + 10}} and evaluate {{m_T}} at {{x = 3}}, then take {{m_N = -1/m_T}}.",
          "Set your normal equation {{y = -x + 7}} equal to {{x^2 - 5x + 10}} and collect all terms on one side.",
          "Because {{x = 3}} is guaranteed to be a root ({{P}}), factor out {{(x - 3)}} to find {{x_Q}}, then compute {{y_Q}}.",
        ],
      },
      {
        kind: "written",
        id: "calculus-kinematics-p3-q10",
        question:
          "A curve has equation {{y = 4x + 16/x - 5}} for {{x != 0}}.\n\n(a) Find the coordinates of both stationary points on the curve.\n(b) Determine the nature of each stationary point, giving a reason, and explain why the local minimum has a **larger** {{y}}-coordinate than the local maximum.",
        marks: 5,
        modelAnswer:
          "(a) Rewriting {{y = 4x + 16x^(-1) - 5}} and differentiating gives {{dy/dx = 4 - 16x^(-2) = 4 - 16/x^2}}. Setting {{dy/dx = 0}} gives {{4x^2 = 16 => x^2 = 4}}, so {{x = 2}} or {{x = -2}}. Substituting into {{y}}: at {{x = 2}}, {{y = 8 + 8 - 5 = 11}} giving {{(2, 11)}}; at {{x = -2}}, {{y = -8 - 8 - 5 = -21}} giving {{(-2, -21)}}.\n(b) For {{x > 0}}, {{y}} is very large both close to {{x = 0}} and when {{x}} is large, so that branch is ∪-shaped and {{(2, 11)}} is a local minimum. For {{x < 0}}, {{y}} is very negative at both ends, so that branch is ∩-shaped and {{(-2, -21)}} is a local maximum. (Extension check: {{(d^2 y)/(dx^2) = 32/x^3}} is {{4 > 0}} at {{x = 2}} and {{-4 < 0}} at {{x = -2}}.) The minimum lies above the maximum because the curve has a vertical asymptote at {{x = 0}} splitting the graph into two separate branches, and local extrema only compare nearby points on the same branch.",
        markScheme: [
          {
            point: "Rewrites 16x^(−1) and differentiates accurately to 4 − 16/x² (or 4 − 16x^(−2))",
            keywords: ["4 - 16/x^2", "4 - 16x^(-2)"],
          },
          {
            point: "Sets dy/dx = 0 and finds BOTH roots x = 2 and x = −2",
            keywords: ["x = 2", "x = -2"],
          },
          {
            point: "Evaluates both stationary points (2, 11) and (−2, −21)",
            keywords: ["(2, 11)", "(-2, -21)"],
          },
          {
            point: "Shows that (2, 11) is a local minimum and (−2, −21) is a local maximum with a valid reason: d²y/dx² = 32/x³ (+4 > 0 and −4 < 0), or the sign of dy/dx either side, or the shape of each branch",
            keywords: ["32/x^3","32x^(-3)","either side","∪"],
          },
          {
            point: "Explains that x = 0 is a vertical asymptote / discontinuity separating two branches",
            keywords: ["asymptote", "discontinuous", "branches", "separate"],
          },
        ],
        commonError:
          "Dropping the negative root x = −2 when solving x² = 4, or guessing that (2, 11) must be the maximum simply because 11 > −21.",
        difficulty: "challenge",
        guideRef: "stationary-points-optimisation",
        hints: [
          "Rewrite {{16/x = 16x^(-1)}} before differentiating, and remember {{x^2 = 4}} has BOTH positive and negative solutions.",
          "Work out the shape of each branch separately ({{x > 0}}, then {{x < 0}}): what happens to {{y}} close to {{x = 0}}, and far away from it? (Extension check: the sign of {{(d^2 y)/(dx^2) = 32/x^3}} at {{x = 2}} and {{x = -2}}.)",
          "Think about what happens to {{16/x}} near {{x = 0}}: is the curve connected across the {{y}}-axis?",
        ],
      },
    ],
  },
  {
    id: "calculus-kinematics-p4",
    title: "Written Paper 4 — Higher Tier Calculus & Kinematics",
    questions: [
      {
        kind: "written",
        id: "calculus-kinematics-p4-q01",
        question:
          "**Extension (not on the 4MA1 specification).** Given that {{y = (4x - 1)(x^2 + 3)}} for all real {{x}}, expand the brackets first and find {{dy/dx}} and {{(d^2 y)/(dx^2)}}.",
        marks: 3,
        modelAnswer:
          "Expanding the product BEFORE differentiating gives {{y = 4x^3 + 12x - x^2 - 3 = 4x^3 - x^2 + 12x - 3}}. Differentiating term-by-term gives {{dy/dx = 12x^2 - 2x + 12}}. Differentiating a second time gives {{(d^2 y)/(dx^2) = 24x - 2}}.",
        markScheme: [
          {
            point: "Expands brackets cleanly to 4x³ − x² + 12x − 3",
            keywords: ["4x^3 - x^2 + 12x - 3", "4x^3 + 12x - x^2 - 3"],
          },
          {
            point: "Differentiates accurately to dy/dx = 12x² − 2x + 12",
            keywords: ["12x^2 - 2x + 12"],
          },
          {
            point: "Differentiates again to obtain d²y/dx² = 24x − 2",
            keywords: ["24x - 2"],
          },
        ],
        commonError:
          "Attempting to differentiate (4x − 1) to 4 and (x² + 3) to 2x and multiplying them to get 8x instead of expanding first.",
        difficulty: "warmup",
        guideRef: "differentiating-powers",
        hints: [
          "Multiply every term in {{(4x - 1)}} by every term in {{(x^2 + 3)}} before differentiating.",
          "Apply the power rule once for {{dy/dx}}, then apply it a second time for {{(d^2 y)/(dx^2)}}.",
        ],
        strategy: "Expand brackets before differentiating",
      },
      {
        kind: "written",
        id: "calculus-kinematics-p4-q02",
        question:
          "**Extension (not on the 4MA1 specification).** Given that {{y = (3x + 2)^2 / (x sqrt(x))}} for {{x > 0}}, express {{y}} as a sum of powers of {{x}} and hence find {{dy/dx}} in index form.",
        marks: 4,
        modelAnswer:
          "Expand the numerator to {{9x^2 + 12x + 4}} and write the denominator as {{x * x^(1/2) = x^(3/2)}}. Dividing each term by {{x^(3/2)}} (subtracting {{3/2}} from each power) yields {{y = 9x^(1/2) + 12x^(-1/2) + 4x^(-3/2)}}. Differentiating term-by-term gives {{dy/dx = (9/2)x^(-1/2) - 6x^(-3/2) - 6x^(-5/2)}}.",
        markScheme: [
          {
            point: "Expands numerator to 9x² + 12x + 4 and writes denominator as x^(3/2)",
            keywords: ["9x^2 + 12x + 4", "x^(3/2)"],
          },
          {
            point: "Splits into index form 9x^(1/2) + 12x^(−1/2) + 4x^(−3/2)",
            keywords: ["9x^(1/2)", "12x^(-1/2)", "4x^(-3/2)"],
          },
          {
            point: "Differentiates first two terms accurately to (9/2)x^(−1/2) − 6x^(−3/2)",
            keywords: ["(9/2)x^(-1/2)", "9/2 x^(-1/2)", "4.5x^(-1/2)"],
          },
          {
            point: "Differentiates final term to −6x^(−5/2) to complete dy/dx",
            keywords: ["-6x^(-5/2)", "- 6x^(-5/2)"],
          },
        ],
        commonError:
          "Omitting the middle term 12x when squaring (3x + 2)², or writing x·√x as x^(1/2) instead of x^(3/2).",
        difficulty: "core",
        guideRef: "differentiating-powers",
        hints: [
          "Expand {{(3x + 2)^2 = 9x^2 + 12x + 4}} and rewrite {{x sqrt(x) = x^(3/2)}}.",
          "Subtract {{3/2}} from each numerator exponent ({{2, 1, 0}}), then differentiate each fractional power carefully.",
        ],
        strategy: "Expand, split and rewrite in index form",
      },
      {
        kind: "written",
        id: "calculus-kinematics-p4-q03",
        question:
          "Find the coordinates of the two points on the curve {{y = x^3 - 6x^2 + 10x - 3}} where the tangent is **parallel** to the line {{y = x + 9}}.",
        marks: 4,
        modelAnswer:
          "A tangent parallel to {{y = x + 9}} has gradient {{1}}. Differentiating gives {{dy/dx = 3x^2 - 12x + 10}}. Setting {{3x^2 - 12x + 10 = 1}} yields {{3x^2 - 12x + 9 = 0}}, and dividing by {{3}} gives {{x^2 - 4x + 3 = (x - 1)(x - 3) = 0}}, so {{x = 1}} or {{x = 3}}. Substituting back into the original curve: at {{x = 1}}, {{y = 1 - 6 + 10 - 3 = 2}} giving {{(1, 2)}}; at {{x = 3}}, {{y = 27 - 54 + 30 - 3 = 0}} giving {{(3, 0)}}.",
        markScheme: [
          {
            point: "Differentiates to 3x² − 12x + 10 and equates to gradient 1",
            keywords: ["3x^2 - 12x + 10", "= 1"],
          },
          {
            point: "Simplifies to x² − 4x + 3 = 0 and factorises to (x − 1)(x − 3) = 0",
            keywords: ["x^2 - 4x + 3", "(x - 1)(x - 3)"],
          },
          {
            point: "Substitutes x = 1 into the curve equation to obtain (1, 2)",
            keywords: ["(1, 2)", "y = 2"],
          },
          {
            point: "Substitutes x = 3 into the curve equation to obtain (3, 0)",
            keywords: ["(3, 0)", "y = 0"],
          },
        ],
        commonError:
          "Setting dy/dx = 0 instead of dy/dx = 1, or substituting x = 1 and x = 3 into the line y = x + 9 instead of the cubic curve.",
        difficulty: "core",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Parallel lines share the same gradient: read the gradient of {{y = x + 9}} and set {{dy/dx}} equal to it.",
          "Substitute both {{x}}-solutions back into the **curve** {{y = x^3 - 6x^2 + 10x - 3}} (not the line!).",
        ],
      },
      {
        kind: "written",
        id: "calculus-kinematics-p4-q04",
        question:
          "Find the exact set of values of {{x}} for which the function {{f(x) = x^3 - 6x^2 - 15x + 11}} is **decreasing**, and state the coordinates of the local minimum of {{y = f(x)}}.",
        marks: 4,
        modelAnswer:
          "Differentiating gives {{f'(x) = 3x^2 - 12x - 15 = 3(x^2 - 4x - 5) = 3(x - 5)(x + 1)}}. The function is decreasing where {{f'(x) < 0}}; because {{3(x - 5)(x + 1)}} is a positive ∪-shaped quadratic with roots {{-1}} and {{5}}, it is negative strictly between the roots, giving {{-1 < x < 5}}. The graph is a positive cubic, so its right-hand turning point, {{x = 5}}, is the local minimum: the gradient changes from {{-}} to {{+}} there (extension check: {{f''(5) = 6(5) - 12 = 18 > 0}}). Evaluating {{f(5) = 125 - 150 - 75 + 11 = -89}} gives coordinates {{(5, -89)}}.",
        markScheme: [
          {
            point: "Differentiates to 3x² − 12x − 15 and factorises to 3(x − 5)(x + 1)",
            keywords: ["3x^2 - 12x - 15", "(x - 5)(x + 1)"],
          },
          {
            point: "Solves quadratic inequality f'(x) < 0 to state −1 < x < 5 (accept −1 ≤ x ≤ 5)",
            keywords: ["-1 < x < 5"],
          },
          {
            point: "Identifies x = 5, not x = −1, as the local minimum (no reason is needed, but a correct one is fine, e.g. it is the right-hand turning point of a positive cubic, the gradient changes from − to +, or f''(5) = 18 > 0)",
            keywords: ["6x - 12", "18 > 0", "- to +", "x = 5"],
          },
          {
            point: "Evaluates f(5) = −89 to state local minimum coordinates (5, −89)",
            keywords: ["(5, -89)", "-89"],
          },
        ],
        commonError:
          "Writing x < −1 or x > 5 (the increasing region) instead of −1 < x < 5, or writing f(−1) instead of f(5) for the minimum.",
        difficulty: "core",
        guideRef: "stationary-points-optimisation",
        hints: [
          "A function is decreasing where {{f'(x) < 0}}: factorise {{3x^2 - 12x - 15}} and sketch the quadratic.",
          "Use the shape of a positive cubic to decide which stationary point is the minimum (extension check: {{f''(x) = 6x - 12}}), then substitute that {{x}} into {{f(x)}}.",
        ],
      },
      {
        kind: "written",
        id: "calculus-kinematics-p4-q05",
        question:
          "A particle {{P}} moves along a straight line so that its velocity {{v}} m/s at time {{t}} seconds ({{t >= 0}}) is given by {{v = 24t - 3t^2 - 21}}.\n\n(a) Find the range of values of {{t}} for which {{P}} is moving in the positive direction.\n(b) Use calculus to find the **maximum velocity** reached by {{P}}, justifying why it is a maximum.",
        marks: 5,
        modelAnswer:
          "(a) Moving in the positive direction requires {{v > 0}}, so {{-3t^2 + 24t - 21 > 0}}. Dividing by {{-3}} reverses the inequality to {{t^2 - 8t + 7 < 0}}, which factorises to {{(t - 1)(t - 7) < 0}}, giving {{1 < t < 7}}.\n(b) Stationary velocity occurs when {{a = dv/dt = 24 - 6t = 0}}, giving {{t = 4}} s. Substituting {{t = 4}} gives maximum velocity {{v(4) = 24(4) - 3(16) - 21 = 96 - 48 - 21 = 27}} m/s. {{v = 24t - 3t^2 - 21}} is a quadratic with a negative {{t^2}} term, so its graph is ∩-shaped and this turning point is the maximum (extension check: {{(d^2 v)/(dt^2) = -6 < 0}}).",
        markScheme: [{"point":"Rearranges v > 0 to t² − 8t + 7 < 0 and factorises to (t − 1)(t − 7) < 0","keywords":["(t - 1)(t - 7)","t^2 - 8t + 7"]},{"point":"States correct positive-direction interval 1 < t < 7","keywords":["1 < t < 7"]},{"point":"Differentiates velocity to a = 24 − 6t and sets a = 0 to find t = 4 s","keywords":["24 - 6t","t = 4"]},{"point":"Evaluates the maximum velocity as 27 m/s","keywords":["27"]},{"point":"Gives a valid reason why it is a maximum: d²v/dt² = −6 < 0, or dv/dt changes from + to −, or v is a quadratic with a negative t² term (∩-shaped graph)","keywords":["-6 < 0","+ to -","negative quadratic","∩"]}],
        commonError:
          "Forgetting to flip the inequality sign when dividing by −3, or stopping at t = 4 without computing v(4) = 27 m/s.",
        difficulty: "core",
        guideRef: "kinematics-calculus",
        hints: [
          "Positive direction means {{v > 0}} — watch the inequality direction when dividing by {{-3}}!",
          "Maximum velocity occurs when {{dv/dt = 0}}; evaluate {{v(4)}}, then use the sign of the {{t^2}} term in {{v}} to say why it is a maximum (extension check: {{(d^2 v)/(dt^2)}}).",
        ],
      },
      {
        kind: "written",
        id: "calculus-kinematics-p4-q06",
        question:
          "A window is built in the shape of a rectangle of width {{2x}} m and height {{h}} m surmounted by a semicircle of radius {{x}} m. The outer perimeter of the window is {{12}} m.\n\n(a) Show clearly that the area {{A}} m² of the window is given by {{A = 12x - 2x^2 - 1/2 pi x^2}}.\n(b) Use differentiation to find the exact value of {{x}} (in terms of {{pi}}) that maximises {{A}}, and justify why your value gives a maximum.",
        diagram:
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 205" role="img" aria-label="Norman window formed by a rectangle of width 2x m and height h m topped by a semicircle of radius x m"><rect x="0" y="0" width="340" height="205" rx="12" fill="#f8fafc"/><path d="M 105 90 A 65 65 0 0 1 235 90 Z" fill="#dbeafe" stroke="#1e40af" stroke-width="2"/><rect x="105" y="90" width="130" height="82" fill="#eff6ff" stroke="#1e40af" stroke-width="2"/><line x1="170" y1="90" x2="216" y2="44" stroke="#b91c1c" stroke-width="1.8" stroke-dasharray="4 3"/><text x="200" y="75" font-size="12" font-weight="bold" fill="#b91c1c">x m</text><text x="170" y="190" font-size="13" font-weight="bold" fill="#0f172a" text-anchor="middle">2x m</text><text x="248" y="135" font-size="13" font-weight="bold" fill="#0f172a">h m</text></svg>',
        marks: 5,
        modelAnswer:
          "(a) The outer boundary consists of the base {{2x}}, two vertical edges {{2h}}, and the semicircular arc {{pi x}}, giving {{2x + 2h + pi x = 12}}. Solving for {{h}} gives {{2h = 12 - 2x - pi x => h = 6 - x - 1/2 pi x}}. The rectangular area is {{2xh = 2x(6 - x - 1/2 pi x) = 12x - 2x^2 - pi x^2}}, and adding the semicircular top {{0.5 pi x^2}} gives {{A = 12x - 2x^2 - 1/2 pi x^2}}.\n(b) Differentiating with respect to {{x}} (treating {{pi}} as a constant) gives {{dA/dx = 12 - 4x - pi x}}. Setting {{dA/dx = 0}} gives {{x(4 + pi) = 12}}, so {{x = 12/(4 + pi)}} m. {{A}} is a quadratic in {{x}} and both of its {{x^2}} terms are negative, so its graph is ∩-shaped and this stationary point is the maximum (extension check: {{(d^2 A)/(dx^2) = -4 - pi = -(4 + pi) < 0}}).",
        markScheme: [
          {
            point: "Forms outer perimeter constraint 2x + 2h + πx = 12 and isolates h = 6 − x − (1/2)πx",
            keywords: ["2x + 2h + pi x", "12 - 2x - pi x", "6 - x - 1/2 pi x"],
          },
          {
            point: "Substitutes h into rectangle area 2xh and adds semicircle (1/2)πx² with clear simplification",
            keywords: ["2xh", "2x(6 - x", "- pi x^2"],
          },
          {
            point: "Differentiates accurately with respect to x to obtain dA/dx = 12 − 4x − πx",
            keywords: ["12 - 4x - pi x", "12 - (4 + pi)x"],
          },
          {
            point: "Sets dA/dx = 0, factorises x(4 + π) = 12, and obtains x = 12/(4 + π)",
            keywords: ["12/(4 + pi)", "x(4 + pi)"],
          },
          {
            point: "Justifies the maximum: d²A/dx² = −4 − π < 0, or dA/dx changes from + to −, or A is a quadratic with a negative x² term (∩-shaped graph)",
            keywords: ["-4 - pi","-(4 + pi)","negative quadratic","+ to -","∩"],
          },
        ],
        commonError:
          "Including the internal diameter 2x inside the outer perimeter, or using 2πx instead of πx for the semicircular arc length.",
        difficulty: "challenge",
        guideRef: "stationary-points-optimisation",
        hints: [
          "The outer perimeter does NOT include the horizontal join between the rectangle and semicircle: it is {{2x + 2h + pi x = 12}}.",
          "Rearrange for {{h}}, substitute into {{A = 2xh + 1/2 pi x^2}}, and combine the two {{pi x^2}} terms.",
          "Differentiate treating {{pi}} as a constant, factor out {{x}} from {{4x + pi x = 12}}, and use the sign of the {{x^2}} terms in {{A}} to say why it is a maximum (extension check: the sign of {{(d^2 A)/(dx^2)}}).",
        ],
        strategy: "Use constraint to eliminate the second variable",
      },
      {
        kind: "written",
        id: "calculus-kinematics-p4-q07",
        question:
          "A curve has equation {{y = x^3 + a x^2 + b x + 5}}. The curve passes through the point {{(1, 4)}} and has a stationary point at {{x = 3}}.\n\n(a) Show clear simultaneous working to find the values of the constants {{a}} and {{b}}.\n(b) Find the equation of the **tangent** to the curve at {{x = 1}}.",
        marks: 5,
        modelAnswer:
          "(a) Substituting {{(1, 4)}} into the curve gives {{1 + a + b + 5 = 4}}, so {{a + b = -2}}. Differentiating yields {{dy/dx = 3x^2 + 2ax + b}}. Since there is a stationary point at {{x = 3}}, {{dy/dx = 0}} there: {{27 + 6a + b = 0}}, so {{6a + b = -27}}. Subtracting {{a + b = -2}} from {{6a + b = -27}} gives {{5a = -25 => a = -5}}, and then {{b = -2 - (-5) = 3}}.\n(b) With {{a = -5}} and {{b = 3}}, {{dy/dx = 3x^2 - 10x + 3}}. At {{x = 1}}, the tangent gradient is {{3 - 10 + 3 = -4}}. Through {{(1, 4)}}, the tangent is {{y - 4 = -4(x - 1)}}, giving {{y = -4x + 8}}.",
        markScheme: [
          {
            point: "Substitutes (1, 4) into the curve to obtain a + b = −2",
            keywords: ["a + b = -2", "1 + a + b + 5 = 4"],
          },
          {
            point: "Differentiates to 3x² + 2ax + b and uses dy/dx = 0 at x = 3 to form 6a + b = −27",
            keywords: ["6a + b = -27", "27 + 6a + b = 0"],
          },
          {
            point: "Solves simultaneous equations accurately to obtain a = −5 and b = 3",
            keywords: ["a = -5", "b = 3"],
          },
          {
            point: "Evaluates dy/dx = 3x² − 10x + 3 at x = 1 to obtain gradient −4",
            keywords: ["-4", "3 - 10 + 3"],
          },
          {
            point: "Forms tangent equation y = −4x + 8 (or 4x + y = 8)",
            keywords: ["y = -4x + 8", "4x + y = 8"],
          },
        ],
        commonError:
          "Forgetting to include the +5 constant when substituting (1, 4), or setting y(3) = 0 instead of dy/dx = 0 at x = 3.",
        difficulty: "challenge",
        guideRef: "gradients-tangents-normals",
        hints: [
          "Substitute {{(1, 4)}} into {{y}} to get your first equation in {{a}} and {{b}}.",
          "Differentiate {{y}} and substitute {{x = 3}} into {{dy/dx = 0}} to get your second equation, then eliminate {{b}}.",
          "Once you know {{a}} and {{b}}, evaluate {{dy/dx}} at {{x = 1}} to build the tangent through {{(1, 4)}}.",
        ],
      },
      {
        kind: "written",
        id: "calculus-kinematics-p4-q08",
        question:
          "Two particles {{A}} and {{B}} move along the same straight line starting at {{t = 0}}. Their displacements from a fixed origin {{O}} at time {{t}} seconds ({{t >= 0}}) are {{s_A = t^3 - 5t^2 + 8t}} metres and {{s_B = t^2 + 8t - 11}} metres.\n\n(a) Find the non-zero time when {{A}} and {{B}} have the same velocity, and find this common velocity.\n(b) Calculate the distance between {{A}} and {{B}} at that instant, and state which particle is accelerating faster.",
        marks: 5,
        modelAnswer:
          "(a) Differentiating both displacements gives {{v_A = 3t^2 - 10t + 8}} and {{v_B = 2t + 8}}. Equating {{v_A = v_B}} gives {{3t^2 - 10t + 8 = 2t + 8 => 3t^2 - 12t = 3t(t - 4) = 0}}. For {{t > 0}}, {{t = 4}} s. At {{t = 4}}, the common velocity is {{v_B(4) = 2(4) + 8 = 16}} m/s.\n(b) At {{t = 4}}, {{s_A(4) = 64 - 80 + 32 = 16}} m and {{s_B(4) = 16 + 32 - 11 = 37}} m, so the distance between them is {{|37 - 16| = 21}} m. Differentiating again gives {{a_A = 6t - 10}} and {{a_B = 2}}; at {{t = 4}}, {{a_A(4) = 24 - 10 = 14}} m/s², which exceeds {{a_B = 2}} m/s², so particle {{A}} is accelerating faster.",
        markScheme: [
          {
            point: "Differentiates both displacements to get v_A = 3t² − 10t + 8 and v_B = 2t + 8",
            keywords: ["3t^2 - 10t + 8", "2t + 8"],
          },
          {
            point: "Equates velocities and solves 3t(t − 4) = 0 to find non-zero time t = 4 s",
            keywords: ["t = 4", "3t(t - 4)"],
          },
          {
            point: "Evaluates the common velocity as 16 m/s",
            keywords: ["16 m/s", "= 16"],
          },
          {
            point: "Computes s_A(4) = 16 and s_B(4) = 37 to find separation distance 21 m",
            keywords: ["37", "21"],
          },
          {
            point: "Differentiates to compare a_A(4) = 14 m/s² against a_B = 2 m/s² and concludes A accelerates faster",
            keywords: ["6t - 10", "14"],
          },
        ],
        commonError:
          "Equating displacements s_A = s_B instead of velocities v_A = v_B, or cancelling t from 3t² = 12t without noting that t = 0 is also a solution.",
        difficulty: "challenge",
        guideRef: "kinematics-calculus",
        hints: [
          "Find {{v_A = ds_A/dt}} and {{v_B = ds_B/dt}}, then solve {{v_A = v_B}} for {{t > 0}}.",
          "Substitute {{t = 4}} into {{s_A}} and {{s_B}} to find their positions and take {{|s_B(4) - s_A(4)|}}.",
          "Differentiate {{v_A}} and {{v_B}} to compare {{a_A(4)}} with {{a_B(4)}}.",
        ],
      },
      {
        kind: "written",
        id: "calculus-kinematics-p4-q09",
        question:
          "An open-topped cylindrical drinking cup of base radius {{r}} cm and height {{h}} cm is made from thin metal of total area {{48 pi}} cm².\n\n(a) Show that the capacity {{V}} cm³ of the cup is given by {{V = 24 pi r - 1/2 pi r^3}}.\n(b) Use calculus to find the **maximum** capacity of the cup in terms of {{pi}}, justifying that your answer is a maximum.",
        marks: 5,
        modelAnswer:
          "(a) Because the cup has no lid, its outer surface area is one circular base plus the curved wall: {{pi r^2 + 2 pi r h = 48 pi}}. Dividing through by {{pi}} gives {{r^2 + 2rh = 48}}, so {{2rh = 48 - r^2 => h = (48 - r^2)/(2r)}}. Substituting into cylinder volume {{V = pi r^2 h}} gives {{V = pi r^2((48 - r^2)/(2r)) = 1/2 pi r(48 - r^2) = 24 pi r - 1/2 pi r^3}}.\n(b) Differentiating with respect to {{r}} gives {{dV/dr = 24 pi - 3/2 pi r^2}}. At a stationary point {{dV/dr = 0}}, so {{3/2 r^2 = 24 => r^2 = 16 => r = 4}} cm (since {{r > 0}}). Evaluating capacity gives {{V = 24 pi(4) - 1/2 pi(64) = 96 pi - 32 pi = 64 pi}} cm³. {{V = 24 pi r - 1/2 pi r^3}} is a negative cubic (its {{r^3}} term is negative), so its right-hand turning point, {{r = 4}}, is the maximum (extension check: {{(d^2 V)/(dr^2) = -3 pi r = -12 pi < 0}}).",
        markScheme: [
          {
            point: "Uses open-topped area πr² + 2πrh = 48π and rearranges to h = (48 − r²)/(2r)",
            keywords: ["pi r^2 + 2 pi r h", "(48 - r^2)/(2r)", "2rh = 48 - r^2"],
          },
          {
            point: "Substitutes h into V = πr²h with clear simplification to 24πr − (1/2)πr³",
            keywords: ["pi r^2 h", "pi r^2("],
          },
          {
            point: "Differentiates to dV/dr = 24π − (3/2)πr² and equates to 0",
            keywords: ["24 pi - 3/2 pi r^2", "24 pi - (3/2) pi r^2", "3/2 r^2 = 24"],
          },
          {
            point: "Solves r² = 16 to get r = 4 cm and calculates maximum volume 64π cm³",
            keywords: ["r = 4", "64 pi"],
          },
          {
            point: "Justifies the maximum: d²V/dr² = −3πr = −12π < 0 at r = 4, or dV/dr changes from + to −, or V is a negative cubic so its right-hand turning point is the maximum",
            keywords: ["-3 pi r","-12 pi","negative cubic","+ to -"],
          },
        ],
        commonError:
          "Using 2πr² + 2πrh (a closed cylinder) instead of πr² + 2πrh (open-topped), or stopping at r = 4 without finding V = 64π.",
        difficulty: "challenge",
        guideRef: "stationary-points-optimisation",
        hints: [
          "An open-topped cylinder has only ONE circular base, so {{pi r^2 + 2 pi r h = 48 pi}}.",
          "Divide by {{pi}}, isolate {{h}}, and substitute into {{V = pi r^2 h}}.",
          "Solve {{dV/dr = 0}} for {{r > 0}}, compute {{V(4)}} in terms of {{pi}}, and use the shape of a negative cubic to say why it is a maximum (extension check: the sign of {{(d^2 V)/(dr^2)}} at {{r = 4}}).",
        ],
        strategy: "Use constraint to eliminate the second variable",
      },
      {
        kind: "written",
        id: "calculus-kinematics-p4-q10",
        question:
          "A particle moves along a straight line through {{O}} so that its displacement {{s}} metres at time {{t}} seconds ({{t >= 0}}) is {{s = t^3 - 13t^2 + 40t}}.\n\n(a) Find the two non-zero times when the particle passes through {{O}}, and calculate its **speed** at each of those times.\n(b) Find the **total distance** travelled by the particle during the first {{6}} seconds ({{0 <= t <= 6}}).",
        marks: 6,
        modelAnswer:
          "(a) Passing through {{O}} means {{s = 0}}: {{t(t^2 - 13t + 40) = t(t - 5)(t - 8) = 0}}, so the non-zero times are {{t = 5}} s and {{t = 8}} s. Differentiating gives {{v = ds/dt = 3t^2 - 26t + 40}}. At {{t = 5}}, {{v(5) = 75 - 130 + 40 = -15}} m/s, so speed is {{15}} m/s; at {{t = 8}}, {{v(8) = 192 - 208 + 40 = 24}} m/s, so speed is {{24}} m/s.\n(b) Check reversals by solving {{v = 3t^2 - 26t + 40 = (3t - 20)(t - 2) = 0}}, which gives {{t = 2}} s and {{t = 20/3}} s. Only {{t = 2}} s lies inside {{(0, 6)}} (since {{20/3 > 6}}). Evaluating positions gives {{s(0) = 0}} m, {{s(2) = 8 - 52 + 80 = 36}} m, and {{s(6) = 216 - 468 + 240 = -12}} m. Summing both legs gives {{|36 - 0| + |-12 - 36| = 36 + 48 = 84}} m.",
        markScheme: [
          {
            point: "Factorises s = t(t − 5)(t − 8) = 0 to find non-zero times t = 5 s and t = 8 s",
            keywords: ["(t - 5)(t - 8)", "t = 5", "t = 8"],
          },
          {
            point: "Differentiates accurately to velocity v = 3t² − 26t + 40",
            keywords: ["3t^2 - 26t + 40"],
          },
          {
            point: "Evaluates v(5) = −15 and v(8) = 24, stating positive speeds 15 m/s and 24 m/s",
            keywords: ["15 m/s", "24 m/s", "-15"],
          },
          {
            point: "Solves (3t − 20)(t − 2) = 0 and notes only t = 2 lies inside (0, 6) since 20/3 > 6",
            keywords: ["(3t - 20)(t - 2)", "t = 2", "20/3"],
          },
          {
            point: "Evaluates s(0) = 0, s(2) = 36, and s(6) = −12",
            keywords: ["36", "-12"],
          },
          {
            point: "Sums absolute leg lengths 36 + 48 = 84 m",
            keywords: ["48", "84"],
          },
        ],
        commonError:
          "Giving speed as −15 m/s (forgetting speed = |v| ≥ 0), or computing total distance as |s(6) − s(0)| = 12 m without accounting for the reversal at t = 2 s.",
        difficulty: "challenge",
        guideRef: "kinematics-calculus",
        hints: [
          "Factorise {{s = t(t^2 - 13t + 40) = 0}} for part (a), evaluate {{v = ds/dt}} at each time, and take {{|v|}} for speed.",
          "For part (b), factorise {{3t^2 - 26t + 40 = 0}} and check which turning time actually lies inside {{(0, 6)}}.",
          "Evaluate {{s(0)}}, {{s(2)}}, and {{s(6)}}, then add {{|s(2) - s(0)| + |s(6) - s(2)|}}.",
        ],
        strategy: "Split journey at v = 0 times for total distance",
      },
    ],
  },
];
