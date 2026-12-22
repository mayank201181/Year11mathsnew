import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "sequences-functions-graphs-p3",
    title: "Written Paper 3 — Extended Proof & Problem Solving",
    questions: [
      {
        kind: "written",
        id: "sequences-functions-graphs-p3-q01",
        question:
          "A cyclist trains for a race over several days. On Day {{1}} she rides {{18 km}}, and each subsequent day she increases her distance by {{3 km}}. Show that after {{n}} days her total distance ridden is {{(3/2)n^2 + (33/2)n}} km, and find the number of days needed to reach a total distance of {{585 km}}.",
        marks: 4,
        modelAnswer:
          "This is an arithmetic series with {{a = 18}} and {{d = 3}}. Using {{S_n = (n/2)(2a + (n - 1)d)}} gives {{S_n = (n/2)(36 + 3n - 3) = (n/2)(3n + 33) = (3/2)n^2 + (33/2)n}}. Setting {{(3/2)n^2 + (33/2)n = 585}}, multiply by {{2}} and divide by {{3}} to obtain {{n^2 + 11n - 390 = 0}}. Factorising yields {{(n - 15)(n + 26) = 0}}, so {{n = 15}} or {{n = -26}}. Because {{n}} must be a positive integer, reject {{-26}}, giving {{15}} days.",
        markScheme: [
          {
            point: "Substitutes a = 18 and d = 3 into S_n = (n/2)(2a + (n − 1)d), or a = 18 and last term l = 3n + 15 into (n/2)(a + l), to obtain (n/2)(3n + 33)",
            keywords: ["3n + 33", "36 + 3n - 3", "2(18) + (n - 1)(3)"],
          },
          {
            point: "Equates to 585 and simplifies to the quadratic n² + 11n − 390 = 0 (or 3n² + 33n − 1170 = 0)",
            keywords: ["n^2 + 11n - 390", "3n^2 + 33n - 1170", "n^2 + 11n = 390"],
          },
          {
            point: "Factorises to (n − 15)(n + 26) = 0 or applies the quadratic formula accurately",
            keywords: ["(n - 15)(n + 26)", "-26", "quadratic formula"],
          },
          {
            point: "Rejects negative root and concludes n = 15 days",
            keywords: ["n = 15", "15 days"],
          },
        ],
        commonError: "Writing a + (n − 1)d instead of 2a + (n − 1)d inside S_n, or failing to reject n = −26.",
        difficulty: "core",
        guideRef: "arithmetic-sequences-series",
        hints: [
          "Substitute {{a = 18}} and {{d = 3}} into {{S_n = (n/2)(2a + (n - 1)d)}} and expand cleanly.",
          "Set {{(3/2)n^2 + (33/2)n = 585}}, clear the fraction, divide by {{3}}, and factorise {{n^2 + 11n - 390 = 0}}.",
        ],
        strategy: "Form a quadratic in n from S_n",
      },
      {
        kind: "written",
        id: "sequences-functions-graphs-p3-q02",
        question:
          "A quadratic sequence begins {{6, 13, 26, 45, 70, ...}}. Find a simplified expression for its {{n}}th term {{u_n}}, and determine with algebraic justification whether {{300}} is a term in this sequence.",
        marks: 4,
        modelAnswer:
          "The first differences are {{7, 13, 19, 25}} and the constant second difference is {{6}}, so {{2a = 6 => a = 3}}. Subtracting {{3n^2}} ({{3, 12, 27, 48, 75}}) from {{6, 13, 26, 45, 70}} leaves the linear sequence {{3, 1, -1, -3, -5}}, which has rule {{-2n + 5}}. Hence {{u_n = 3n^2 - 2n + 5}}. Testing terms around {{300}}: {{u_{10} = 3(100) - 20 + 5 = 285}} and {{u_{11} = 3(121) - 22 + 5 = 346}} (equivalently solving {{3n^2 - 2n - 295 = 0}} gives non-integer {{n ~= 10.26}}). Since the sequence strictly increases and {{285 < 300 < 346}}, {{300}} is not a term in the sequence.",
        markScheme: [
          {
            point: "Finds constant second difference 6 and halves to obtain a = 3",
            keywords: ["a = 3", "2a = 6", "second difference is 6"],
          },
          {
            point: "Subtracts 3n² to identify the linear remainder −2n + 5 (or uses 3a + b = 7 and a + b + c = 6 to get b = −2, c = 5)",
            keywords: ["-2n + 5", "5 - 2n", "3, 1, -1"],
          },
          {
            point: "States full nth term u_n = 3n² − 2n + 5",
            keywords: ["3n^2 - 2n + 5"],
          },
          {
            point: "Justifies 300 is not a term via u_10 = 285 < 300 < 346 = u_11 or non-integer root n ≈ 10.26 (accept 10.3 or 10.25…)",
            keywords: ["285", "346", "10.2", "not a term"],
          },
        ],
        commonError: "Using the second difference 6 directly as a instead of halving to a = 3, or stating 'no' without algebraic proof.",
        difficulty: "core",
        guideRef: "arithmetic-sequences-series",
        hints: [
          "Find the first differences, then halve the constant second difference to find {{a}}.",
          "Subtract {{3n^2}} from each term to read off {{bn + c}}, then check {{u_{10}}} and {{u_{11}}} (or solve {{u_n = 300}}).",
        ],
        strategy: "Subtract an² to linearise",
      },
      {
        kind: "written",
        id: "sequences-functions-graphs-p3-q03",
        question:
          "For {{x != -3}}, the function {{f}} is defined by {{f(x) = (5x - 1)/(x + 3)}}. Show clear algebraic working to find {{f^(-1)(x)}}, state the value of {{x}} excluded from the domain of {{f^(-1)}}, and solve {{f^(-1)(x) = 4}}.",
        marks: 4,
        modelAnswer:
          "Let {{y = (5x - 1)/(x + 3)}} and swap {{x}} and {{y}}: {{x = (5y - 1)/(y + 3)}}. Clearing the denominator gives {{xy + 3x = 5y - 1}}. Grouping all {{y}}-terms together gives {{3x + 1 = 5y - xy = y(5 - x)}}, so {{f^(-1)(x) = (3x + 1)/(5 - x)}} (equivalently {{(-3x - 1)/(x - 5)}}). Division by zero occurs when {{5 - x = 0}}, so {{x = 5}} must be excluded from the domain of {{f^(-1)}}. Finally, {{f^(-1)(x) = 4}} is equivalent to {{x = f(4) = (5(4) - 1)/(4 + 3) = 19/7}}.",
        markScheme: [
          {
            point: "Swaps x and y and clears denominator to get xy + 3x = 5y − 1 (or, if swapping at the end, xy + 3y = 5x − 1)",
            keywords: ["xy + 3x", "x(y + 3)"],
          },
          {
            point: "Collects the terms in the new subject, factorises y(5 − x) or y(x − 5) (or x(5 − y) before swapping), and states f⁻¹(x) = (3x + 1)/(5 − x) or (−3x − 1)/(x − 5)",
            keywords: ["(3x + 1)/(5 - x)", "(-3x - 1)/(x - 5)", "y(5 - x)", "y(x - 5)"],
          },
          {
            point: "States excluded domain value x = 5",
            keywords: ["x = 5", "exclude 5"],
          },
          {
            point: "Solves f⁻¹(x) = 4 accurately to obtain x = 19/7",
            keywords: ["19/7", "2 5/7"],
          },
        ],
        commonError: "Taking the reciprocal (x + 3)/(5x − 1) instead of swapping x and y, or evaluating f⁻¹(4) instead of solving f⁻¹(x) = 4.",
        difficulty: "core",
        guideRef: "composite-inverse-functions",
        hints: [
          "Write {{x = (5y - 1)/(y + 3)}}, multiply by {{(y + 3)}}, collect all {{y}}-terms on one side and factorise {{y}} out.",
          "For {{f^(-1)(x) = 4}}, use the shortcut {{x = f(4)}} to avoid extra algebra!",
        ],
        strategy: "Collect and factorise when rearranging",
      },
      {
        kind: "written",
        id: "sequences-functions-graphs-p3-q04",
        question:
          "Functions {{f}} and {{g}} are defined by {{f(x) = x^2 - 6x + 11}} (for {{x >= 3}}) and {{g(x) = 2x + 1}} (for all real {{x}}). Complete the square to state the range of {{f}}, find an expression for {{f^(-1)(x)}}, and solve {{gf(x) = 23}} for {{x >= 3}}.",
        marks: 5,
        modelAnswer:
          "Completing the square gives {{f(x) = (x - 3)^2 - 9 + 11 = (x - 3)^2 + 2}}. Since {{(x - 3)^2 >= 0}} with equality at {{x = 3}}, the range is {{f(x) >= 2}}. To invert {{f}}, swap {{x}} and {{y}}: {{x = (y - 3)^2 + 2 => (y - 3)^2 = x - 2 => y = 3 +- sqrt(x - 2)}}. Because the range of {{f^(-1)}} equals the domain of {{f}} ({{y >= 3}}), choose the positive root: {{f^(-1)(x) = 3 + sqrt(x - 2)}} (for {{x >= 2}}). Now {{gf(x) = 23 => 2f(x) + 1 = 23 => f(x) = 11}}, so {{(x - 3)^2 + 2 = 11 => (x - 3)^2 = 9 => x - 3 = +-3}}, giving {{x = 6}} or {{x = 0}}. Rejecting {{x = 0}} outside {{x >= 3}} leaves {{x = 6}}.",
        markScheme: [
          {
            point: "Completes the square accurately to f(x) = (x − 3)² + 2",
            keywords: ["(x - 3)^2 + 2"],
          },
          {
            point: "States range using f(x) or y: f(x) ≥ 2",
            keywords: ["f(x) >= 2", "y >= 2"],
          },
          {
            point: "Finds inverse with correct positive root: f⁻¹(x) = 3 + √(x − 2)",
            keywords: ["3 + sqrt(x - 2)", "sqrt(x - 2) + 3"],
          },
          {
            point: "Sets up gf(x) = 23 and reduces to f(x) = 11 or (x − 3)² = 9 (or 2x² − 12x = 0)",
            keywords: ["f(x) = 11", "(x - 3)^2 = 9", "2x^2 - 12x"],
          },
          {
            point: "Finds x = 6 and rejects x = 0 due to the domain restriction x ≥ 3",
            keywords: ["x = 6"],
          },
        ],
        commonError: "Writing the range as x ≥ 2 instead of f(x) ≥ 2, or keeping x = 0 despite the restricted domain x ≥ 3.",
        difficulty: "challenge",
        guideRef: "composite-inverse-functions",
        hints: [
          "Rewrite {{x^2 - 6x + 11}} as {{(x - 3)^2 + 2}} to find the range and simplify both the inverse and the equation.",
          "When taking the square root for {{f^(-1)(x)}}, remember the range of {{f^(-1)}} must match {{x >= 3}}.",
          "Solve {{2f(x) + 1 = 23}} for {{f(x)}} first, then solve {{(x - 3)^2 + 2 = 11}} and check the domain {{x >= 3}}.",
        ],
      },
      {
        kind: "written",
        id: "sequences-functions-graphs-p3-q05",
        question:
          "For the quadratic curve {{y = -2x^2 + 12x - 10}}, find algebraically its {{y}}-intercept, both {{x}}-intercepts, and the coordinates and nature of its turning point.",
        marks: 4,
        modelAnswer:
          "Setting {{x = 0}} gives the {{y}}-intercept {{(0, -10)}}. Setting {{y = 0}} gives {{-2(x^2 - 6x + 5) = 0 => -2(x - 1)(x - 5) = 0}}, so the {{x}}-intercepts are {{(1, 0)}} and {{(5, 0)}}. Completing the square: {{y = -2(x^2 - 6x) - 10 = -2[(x - 3)^2 - 9] - 10 = -2(x - 3)^2 + 18 - 10 = 8 - 2(x - 3)^2}}. Because the coefficient of {{x^2}} is negative ({{-2 < 0}}), the parabola is inverted and has a maximum turning point at {{(3, 8)}}.",
        markScheme: [
          {
            point: "Identifies y-intercept (0, −10)",
            keywords: ["(0, -10)", "y-intercept is -10"],
          },
          {
            point: "Factorises −2(x − 1)(x − 5) = 0, or uses the quadratic formula or completed square, to find x-intercepts (1, 0) and (5, 0)",
            keywords: ["(1, 0)", "(5, 0)", "(x - 1)(x - 5)"],
          },
          {
            point: "Completes the square to 8 − 2(x − 3)² (or uses symmetry, x = −b/(2a) or dy/dx = 0 to get x = 3, then finds y = 8)",
            keywords: ["8 - 2(x - 3)^2", "-2(x - 3)^2 + 8", "(x - 3)^2"],
          },
          {
            point: "States maximum turning point at (3, 8)",
            keywords: ["maximum turning point at (3, 8)", "maximum at (3, 8)"],
          },
        ],
        commonError: "Forgetting to multiply −9 by −2 (getting −9 − 10 = −19 instead of +18 − 10 = 8) or calling the vertex a minimum.",
        difficulty: "core",
        guideRef: "turning-points-sketching",
        hints: [
          "Substitute {{x = 0}} for the {{y}}-intercept, and factor {{-2}} out first to solve {{y = 0}} for the roots.",
          "Complete the square on {{-2(x^2 - 6x) - 10}} carefully, watching {{-2 * (-9) = +18}}.",
        ],
      },
      {
        kind: "written",
        id: "sequences-functions-graphs-p3-q06",
        question:
          "Points {{P(-4, 2)}} and {{Q(2, 10)}} lie on a coordinate grid. Find an equation of the perpendicular bisector {{L}} of {{PQ}} in the form {{ax + by + c = 0}} with integer coefficients, and find the coordinates of the point where {{L}} intersects the line {{y = 2x - 3}}.",
        marks: 5,
        modelAnswer:
          "The midpoint of {{PQ}} is {{M = ((-4 + 2)/2, (2 + 10)/2) = (-1, 6)}}. The gradient of {{PQ}} is {{m_{PQ} = (10 - 2)/(2 - (-4)) = 8/6 = 4/3}}, so the perpendicular gradient is {{m_L = -3/4}}. Using point-slope form through {{(-1, 6)}}: {{y - 6 = -(3/4)(x + 1) => 4y - 24 = -3x - 3 => 3x + 4y - 21 = 0}}. Substituting {{y = 2x - 3}} into {{3x + 4y - 21 = 0}} gives {{3x + 4(2x - 3) - 21 = 0 => 11x - 33 = 0 => x = 3}}, and {{y = 2(3) - 3 = 3}}, so the intersection point is {{(3, 3)}}.",
        markScheme: [
          {
            point: "Calculates midpoint M(−1, 6)",
            keywords: ["(-1, 6)"],
          },
          {
            point: "Finds gradient m_PQ = 4/3 and negative reciprocal m_L = −3/4",
            keywords: ["-3/4"],
          },
          {
            point: "Writes integer equation of L as 3x + 4y − 21 = 0",
            keywords: ["3x + 4y - 21 = 0", "3x + 4y = 21"],
          },
          {
            point: "Substitutes y = 2x − 3 into L to reach 11x − 33 = 0 (or 11x = 33)",
            keywords: ["11x - 33 = 0", "11x = 33"],
          },
          {
            point: "States intersection coordinates (3, 3)",
            keywords: ["(3, 3)"],
          },
        ],
        commonError: "Using point P or Q instead of midpoint M(−1, 6), or forgetting to negate when taking the reciprocal gradient.",
        difficulty: "challenge",
        guideRef: "turning-points-sketching",
        hints: [
          "Find the midpoint {{M}} of {{P(-4, 2)}} and {{Q(2, 10)}} and the gradient {{m_{PQ}}}.",
          "Take the negative reciprocal {{-1/m_{PQ}}} and apply {{y - y_1 = m(x - x_1)}} through {{M}}, then multiply out fractions.",
          "Substitute {{y = 2x - 3}} into your equation for {{L}} to solve simultaneously.",
        ],
        strategy: "Point-slope form y − y₁ = m(x − x₁)",
      },
      {
        kind: "written",
        id: "sequences-functions-graphs-p3-q07",
        question:
          "An exponential curve has equation {{y = a * b^x}}, where {{a > 0}} and {{b > 0}}, and passes through {{(2, 45)}} and {{(5, 1215)}}. Show clear working to find the values of {{a}} and {{b}}, write down the {{y}}-intercept and horizontal asymptote of the curve, and evaluate {{y}} when {{x = -1}}.",
        marks: 4,
        modelAnswer:
          "Substituting the two points gives {{ab^2 = 45}} and {{ab^5 = 1215}}. Dividing the second equation by the first eliminates {{a}}: {{b^3 = 1215/45 = 27}}, so {{b = 3}}. Substituting {{b = 3}} into {{ab^2 = 45}} gives {{9a = 45 => a = 5}}, so the equation is {{y = 5 * 3^x}}. At {{x = 0}}, {{y = 5}}, giving {{y}}-intercept {{(0, 5)}}, and the horizontal asymptote is {{y = 0}}. When {{x = -1}}, {{y = 5 * 3^(-1) = 5/3}} (or {{1 2/3}}).",
        markScheme: [
          {
            point: "Divides ab⁵ = 1215 by ab² = 45 to get b³ = 27 and b = 3",
            keywords: ["b^3 = 27", "b = 3"],
          },
          {
            point: "Substitutes b = 3 back to obtain a = 5",
            keywords: ["a = 5"],
          },
          {
            point: "States y-intercept (0, 5) and horizontal asymptote y = 0",
            keywords: ["(0, 5)", "y = 0"],
          },
          {
            point: "Evaluates y = 5 × 3⁻¹ = 5/3 accurately",
            keywords: ["= 5/3", "1 2/3"],
          },
        ],
        commonError: "Subtracting the two equations instead of dividing them, or evaluating 5 × 3⁻¹ as −15 instead of 5/3.",
        difficulty: "core",
        guideRef: "cubic-reciprocal-exponential",
        hints: [
          "Write {{ab^5 = 1215}} and {{ab^2 = 45}}, then divide one equation by the other to eliminate {{a}}.",
          "Once you know {{a}} and {{b}}, remember {{b^0 = 1}} for the {{y}}-intercept and {{3^(-1) = 1/3}}.",
        ],
      },
      {
        kind: "written",
        id: "sequences-functions-graphs-p3-q08",
        question:
          "A student has plotted the graph of {{y = 2x^3 - 3x^2 - 5x + 4}}. Show algebraically which straight line {{y = mx + c}} must be drawn on the same axes to solve {{x^3 - (3/2)x^2 - 4x + 5 = 0}}, and explain precisely what values from the graph give the solutions to the equation.",
        marks: 4,
        modelAnswer:
          "First double {{x^3 - (3/2)x^2 - 4x + 5 = 0}} so the leading terms match the plotted curve: {{2x^3 - 3x^2 - 8x + 10 = 0}}. Rearrange so the left-hand side becomes {{2x^3 - 3x^2 - 5x + 4}} by adding {{3x - 6}} to both sides: {{2x^3 - 3x^2 - 5x + 4 = 3x - 6}}. Therefore draw the straight line {{y = 3x - 6}}. The solutions to the equation are given by reading off only the {{x}}-coordinates of the intersection points between the cubic curve and the straight line.",
        markScheme: [
          {
            point: "Multiplies the equation by 2 to match 2x³ − 3x²: 2x³ − 3x² − 8x + 10 = 0",
            keywords: ["- 8x + 10", "-8x + 10"],
          },
          {
            point: "Rearranges cleanly so the plotted cubic equals 3x − 6",
            keywords: ["3x - 6"],
          },
          {
            point: "States the straight line equation y = 3x − 6",
            keywords: ["y = 3x - 6"],
          },
          {
            point: "Explains that only the x-coordinates of the intersection points give the solutions",
            keywords: ["x-coordinates", "x coordinates"],
          },
        ],
        commonError: "Forgetting to multiply the equation by 2 first, sign errors when matching +10 to +4, or writing full (x, y) coordinates as the solutions.",
        difficulty: "core",
        guideRef: "cubic-reciprocal-exponential",
        hints: [
          "Compare the {{x^3}} terms: multiply {{x^3 - (3/2)x^2 - 4x + 5 = 0}} by {{2}} first.",
          "Add or subtract terms on both sides until the left side is identically {{2x^3 - 3x^2 - 5x + 4}}, and recall that the equation only involves {{x}}.",
        ],
        strategy: "Match the plotted curve by scaling then subtracting",
      },
      {
        kind: "written",
        id: "sequences-functions-graphs-p3-q09",
        question:
          "The curve {{y = g(x)}} has a minimum turning point at {{(6, -4)}} and a vertical asymptote {{x = 2}}. Find the coordinates and nature of the corresponding turning point, and the new vertical asymptote, for each of: (a) {{y = g(2x) + 7}} and (b) {{y = -g(x - 3)}}.",
        marks: 4,
        modelAnswer:
          "For (a) {{y = g(2x) + 7}}, inside {{2x}} compresses {{x}} by scale factor {{1/2}} while outside {{+ 7}} shifts {{y}} up by {{7}}. Solving {{2x = 6}} gives {{x = 3}} and {{y = -4 + 7 = 3}}, so the curve has a minimum turning point at {{(3, 3)}}; its vertical asymptote moves to {{2x = 2 => x = 1}}. For (b) {{y = -g(x - 3)}}, inside {{(x - 3)}} shifts right by {{3}} while outside {{-g}} reflects in the {{x}}-axis (negating {{y}} and flipping a minimum into a maximum). Thus {{x - 3 = 6 => x = 9}} and {{y = -(-4) = 4}}, giving a maximum turning point at {{(9, 4)}}, with vertical asymptote {{x - 3 = 2 => x = 5}}.",
        markScheme: [
          {
            point: "Part (a): finds minimum turning point at (3, 3)",
            keywords: ["(3, 3)"],
          },
          {
            point: "Part (a): finds vertical asymptote x = 1",
            keywords: ["x = 1"],
          },
          {
            point: "Part (b): finds turning point at (9, 4) and identifies it as a maximum",
            keywords: ["maximum turning point at (9, 4)", "maximum at (9, 4)"],
          },
          {
            point: "Part (b): finds vertical asymptote x = 5",
            keywords: ["x = 5"],
          },
        ],
        commonError: "Multiplying x by 2 instead of dividing by 2 in g(2x), or forgetting that −g(...) converts a minimum into a maximum.",
        difficulty: "core",
        guideRef: "graph-transformations",
        hints: [
          "Equate the inside of {{g(...)}} to the original {{x}}-values ({{6}} for the vertex and {{2}} for the asymptote).",
          "In part (b), remember that negating {{y}} reflects the curve upside-down, changing a minimum into a maximum!",
        ],
        strategy: "Equate inside of bracket to original x₀",
      },
      {
        kind: "written",
        id: "sequences-functions-graphs-p3-q10",
        question:
          "The graph of {{y = cos x}} is transformed to give the curve {{y = 4 cos(2x) - 1}} for {{0° <= x <= 360°}}. Describe fully the three single transformations in a valid order, state the maximum and minimum values of {{y}}, and find the coordinates of all maximum points of {{y = 4 cos(2x) - 1}} in the interval {{0° <= x <= 360°}}.",
        marks: 5,
        modelAnswer:
          "A valid sequence of single transformations is: first, a stretch parallel to the {{x}}-axis with scale factor {{1/2}} (giving {{y = cos(2x)}}); second, a stretch parallel to the {{y}}-axis with scale factor {{4}} (giving {{y = 4 cos(2x)}}); third, a translation by column vector {{col(0, -1)}} ({{1}} unit down). Since {{-1 <= cos(2x) <= 1}}, the maximum value is {{4(1) - 1 = 3}} and the minimum value is {{4(-1) - 1 = -5}}. Maxima occur when {{cos(2x) = 1}}, i.e. {{2x = 0°, 360°, 720°}}, giving {{x = 0°, 180°, 360°}}, so all three maximum points are {{(0°, 3)}}, {{(180°, 3)}} and {{(360°, 3)}}.",
        markScheme: [
          {
            point: "States stretch parallel to the x-axis with scale factor 1/2",
            keywords: ["scale factor 1/2"],
          },
          {
            point: "States stretch parallel to the y-axis with scale factor 4 (before the shift of 1 down, or after a shift of 1/4 down)",
            keywords: ["scale factor 4"],
          },
          {
            point: "States translation by column vector (0, −1) / 1 unit down (or (0, −1/4) if it is done before the vertical stretch)",
            keywords: ["(0, -1)", "1 unit down"],
          },
          {
            point: "Finds maximum value 3 and minimum value −5",
            keywords: ["= -5", "minimum is -5", "minimum value is -5"],
          },
          {
            point: "Lists all three maximum points (0°, 3), (180°, 3) and (360°, 3)",
            keywords: ["(180°, 3)"],
          },
        ],
        commonError: "Describing cos(2x) as scale factor 2 instead of 1/2, translating down 1 before stretching vertically by 4, or missing the endpoint maximum (360°, 3).",
        difficulty: "challenge",
        guideRef: "graph-transformations",
        hints: [
          "Use exact Edexcel vocabulary: 'stretch parallel to the ...-axis with scale factor ...' and 'translation by column vector ...'.",
          "Make sure the vertical stretch by {{4}} happens BEFORE the vertical translation down {{1}}.",
          "Solve {{2x = 0°, 360°, 720°}} so you catch every maximum inside {{0° <= x <= 360°}}.",
        ],
      },
    ],
  },
  {
    id: "sequences-functions-graphs-p4",
    title: "Written Paper 4 — Higher Tier Structured Examination",
    questions: [
      {
        kind: "written",
        id: "sequences-functions-graphs-p4-q01",
        question:
          "The sum of the first {{n}} terms of a series is given by {{S_n = 4n^2 - 3n}}. Using {{u_n = S_n - S_{n-1}}}, find a simplified expression for the {{n}}th term {{u_n}}, and hence state the first term {{a}} and common difference {{d}}.",
        marks: 4,
        modelAnswer:
          "Replace {{n}} by {{(n - 1)}}: {{S_{n-1} = 4(n - 1)^2 - 3(n - 1) = 4(n^2 - 2n + 1) - 3n + 3 = 4n^2 - 11n + 7}}. Subtracting with brackets gives {{u_n = (4n^2 - 3n) - (4n^2 - 11n + 7) = 4n^2 - 3n - 4n^2 + 11n - 7 = 8n - 7}}. Checking {{n = 1}} confirms {{u_1 = S_1 = 1}}. Since {{u_n = 8n - 7}} increases by {{8}} each step, the first term is {{a = 1}} and the common difference is {{d = 8}}.",
        markScheme: [
          {
            point: "Substitutes (n − 1) and expands S_(n−1) accurately to 4n² − 11n + 7",
            keywords: ["4n^2 - 11n + 7"],
          },
          {
            point: "Subtracts the whole of S_(n−1) from S_n with every sign changed correctly: 4n² − 3n − 4n² + 11n − 7",
            keywords: ["(4n^2 - 3n) - (4n^2 - 11n + 7)", "+ 11n - 7"],
          },
          {
            point: "Simplifies to u_n = 8n − 7",
            keywords: ["8n - 7"],
          },
          {
            point: "States first term a = 1 and common difference d = 8",
            keywords: ["d = 8"],
          },
        ],
        commonError: "Dropping brackets when subtracting S_(n−1) (writing −11n + 7 instead of +11n − 7), or stating a = −7 instead of evaluating u₁ = 1.",
        difficulty: "core",
        guideRef: "arithmetic-sequences-series",
        hints: [
          "Expand {{4(n - 1)^2 - 3(n - 1)}} carefully before subtracting it from {{4n^2 - 3n}}.",
          "Wrap {{S_{n-1}}} in brackets so every sign flips when subtracting, then substitute {{n = 1}} for {{a}}.",
        ],
      },
      {
        kind: "written",
        id: "sequences-functions-graphs-p4-q02",
        question:
          "The first three terms of an arithmetic series are {{k + 5}}, {{3k - 2}} and {{4k + 1}}. Find the value of {{k}}, write down the first term {{a}} and common difference {{d}}, and calculate the sum of the first {{24}} terms of the series.",
        marks: 5,
        modelAnswer:
          "In an arithmetic sequence, consecutive differences are equal: {{(3k - 2) - (k + 5) = (4k + 1) - (3k - 2)}}. Simplifying both sides gives {{2k - 7 = k + 3}}, so {{k = 10}}. Substituting {{k = 10}} gives the first three terms {{15, 28, 41}}, hence {{a = 15}} and {{d = 13}}. Finally, {{S_{24} = (24/2)(2(15) + 23(13)) = 12 * (30 + 299) = 12 * 329 = 3948}}.",
        markScheme: [
          {
            point: "Equates consecutive differences (3k − 2) − (k + 5) = (4k + 1) − (3k − 2) to form 2k − 7 = k + 3, or uses 2(3k − 2) = (k + 5) + (4k + 1)",
            keywords: ["2k - 7 = k + 3", "(3k - 2) - (k + 5)"],
          },
          {
            point: "Solves accurately for k = 10",
            keywords: ["k = 10"],
          },
          {
            point: "Identifies a = 15 and d = 13",
            keywords: ["a = 15", "d = 13"],
          },
          {
            point: "Substitutes into S_24 = 12(30 + 299) or 12 × 329",
            keywords: ["30 + 299", "12 * 329", "23(13)"],
          },
          {
            point: "Calculates exact sum S_24 = 3948",
            keywords: ["3948"],
          },
        ],
        commonError: "Sign errors when expanding −(k + 5) or −(3k − 2), or using 24(13) instead of 23(13) inside S₂₄.",
        difficulty: "challenge",
        guideRef: "arithmetic-sequences-series",
        hints: [
          "Set {{u_2 - u_1 = u_3 - u_2}} with brackets around each term.",
          "Solve {{2k - 7 = k + 3}} for {{k}}, then substitute {{k}} into the three expressions to find {{a}} and {{d}}.",
          "Use {{S_{24} = (24/2)(2a + 23d)}}.",
        ],
      },
      {
        kind: "written",
        id: "sequences-functions-graphs-p4-q03",
        question:
          "Functions {{f}} and {{g}} are defined for all real {{x}} by {{f(x) = 3x + 2}} and {{g(x) = x^2 - 2x}}. Find simplified expanded expressions for {{fg(x)}} and {{gf(x)}}, and solve the equation {{gf(x) = fg(x) + 16}}.",
        marks: 4,
        modelAnswer:
          "Working inside-out, {{fg(x) = f(x^2 - 2x) = 3(x^2 - 2x) + 2 = 3x^2 - 6x + 2}}, and {{gf(x) = g(3x + 2) = (3x + 2)^2 - 2(3x + 2) = (9x^2 + 12x + 4) - (6x + 4) = 9x^2 + 6x}}. Substituting into {{gf(x) = fg(x) + 16}} gives {{9x^2 + 6x = 3x^2 - 6x + 18}}, which rearranges to {{6x^2 + 12x - 18 = 0}}, or {{x^2 + 2x - 3 = 0}}. Factorising gives {{(x + 3)(x - 1) = 0}}, so {{x = 1}} or {{x = -3}}.",
        markScheme: [
          {
            point: "Finds expanded fg(x) = 3x² − 6x + 2",
            keywords: ["3x^2 - 6x + 2"],
          },
          {
            point: "Substitutes (3x + 2) into both x's of g and simplifies gf(x) = 9x² + 6x",
            keywords: ["9x^2 + 6x"],
          },
          {
            point: "Forms and simplifies the quadratic 6x² + 12x − 18 = 0 (or x² + 2x − 3 = 0)",
            keywords: ["6x^2 + 12x - 18", "x^2 + 2x - 3"],
          },
          {
            point: "Solves by factorising to (x + 3)(x − 1) = 0, by the formula or by completing the square, and states both solutions x = 1 and x = −3",
            keywords: ["(x + 3)(x - 1)", "x = -3"],
          },
        ],
        commonError: "Forgetting to substitute (3x + 2) into the −2x term of g(x), or dropping brackets on −2(3x + 2).",
        difficulty: "core",
        guideRef: "composite-inverse-functions",
        hints: [
          "For {{gf(x)}}, replace BOTH {{x}}'s in {{x^2 - 2x}} with bracketed {{(3x + 2)}}.",
          "Collect all terms of {{9x^2 + 6x = 3x^2 - 6x + 18}} onto one side and divide through by {{6}} before factorising.",
        ],
        strategy: "Work from the inside out",
      },
      {
        kind: "written",
        id: "sequences-functions-graphs-p4-q04",
        question:
          "Functions {{f}} and {{g}} are defined by {{f(x) = (3x + 5)/(x - 3)}} (for {{x != 3}}) and {{g(x) = sqrt(2x - 4)}}. Prove algebraically that {{f}} is self-inverse (i.e. {{f^(-1)(x) = f(x)}}), and find the largest possible real domain of the composite function {{fg(x)}}.",
        marks: 5,
        modelAnswer:
          "Let {{y = (3x + 5)/(x - 3)}} and swap {{x}} and {{y}}: {{x = (3y + 5)/(y - 3)}}. Multiplying up gives {{xy - 3x = 3y + 5}}. Collecting {{y}}-terms yields {{xy - 3y = 3x + 5 => y(x - 3) = 3x + 5 => f^(-1)(x) = (3x + 5)/(x - 3) = f(x)}}, proving that {{f}} is self-inverse. For {{fg(x) = f(sqrt(2x - 4))}}, first {{g(x)}} requires {{2x - 4 >= 0 => x >= 2}}. Second, {{f}} forbids input {{3}}, so {{sqrt(2x - 4) != 3 => 2x - 4 != 9 => x != 6.5}} (or {{13/2}}). Combining both restrictions gives domain {{x >= 2}} with {{x != 6.5}}.",
        markScheme: [
          {
            point: "Swaps x and y and clears denominator: xy − 3x = 3y + 5 (or forms ff(x) algebraically)",
            keywords: ["xy - 3x = 3y + 5", "14x/14"],
          },
          {
            point: "Factorises y(x − 3) = 3x + 5 and concludes f⁻¹(x) = (3x + 5)/(x − 3) = f(x) (or simplifies ff(x) = 14x/14 = x and concludes f is self-inverse)",
            keywords: ["y(x - 3)", "ff(x) = x"],
          },
          {
            point: "Applies square-root condition 2x − 4 ≥ 0 to obtain x ≥ 2",
            keywords: ["x >= 2"],
          },
          {
            point: "Solves √(2x − 4) = 3 to find excluded value 6.5 (or 13/2)",
            keywords: ["2x - 4 != 9", "2x - 4 = 9", "13/2"],
          },
          {
            point: "States full combined domain x ≥ 2 and x ≠ 6.5",
            keywords: ["x != 6.5", "x != 13/2"],
          },
        ],
        commonError: "Testing only one numerical value to 'prove' self-inverse, or excluding x = 3 instead of solving g(x) = 3 for fg(x).",
        difficulty: "challenge",
        guideRef: "composite-inverse-functions",
        hints: [
          "To prove {{f}} is self-inverse for ALL valid {{x}}, derive {{f^(-1)(x)}} algebraically by swapping {{x}} and {{y}}.",
          "For the domain of {{fg(x)}}, check BOTH what breaks {{g(x) = sqrt(2x - 4)}} and what makes {{g(x) = 3}} (which breaks {{f}}).",
          "Solve {{sqrt(2x - 4) = 3}} by squaring both sides to find the excluded point.",
        ],
        strategy: "Collect and factorise when rearranging",
      },
      {
        kind: "written",
        id: "sequences-functions-graphs-p4-q05",
        question:
          "The curve {{C}} has equation {{y = -3x^2 + 12x - 17}}. By completing the square, find the coordinates of its turning point and prove that {{C}} lies entirely below the {{x}}-axis.",
        marks: 4,
        modelAnswer:
          "Factor {{-3}} from the first two terms: {{y = -3(x^2 - 4x) - 17}}. Completing the square inside the bracket gives {{y = -3[(x - 2)^2 - 4] - 17 = -3(x - 2)^2 + 12 - 17 = -3(x - 2)^2 - 5}}. Its maximum turning point is {{(2, -5)}}. Because {{(x - 2)^2 >= 0}} for every real value of {{x}}, multiplying by {{-3}} gives {{-3(x - 2)^2 <= 0}}, and therefore {{y <= -5 < 0}} for all real {{x}}. Since {{y}} is strictly negative everywhere, {{C}} lies entirely below the {{x}}-axis.",
        markScheme: [
          {
            point: "Factors −3 cleanly out of −3x² + 12x as −3(x² − 4x) − 17",
            keywords: ["-3(x^2 - 4x)"],
          },
          {
            point: "Completes the square accurately to −3(x − 2)² − 5 (multiplying −4 by −3 to get +12)",
            keywords: ["-3(x - 2)^2 - 5", "-5 - 3(x - 2)^2"],
          },
          {
            point: "States turning point coordinates (2, −5)",
            keywords: ["(2, -5)"],
          },
          {
            point: "Proves y ≤ −5 < 0 for all real x using (x − 2)² ≥ 0",
            keywords: ["y <= -5", "strictly negative", "always negative"],
          },
        ],
        commonError: "Writing −3(x² + 4x) with a sign slip when factoring out −3, or forgetting to multiply −4 by −3.",
        difficulty: "core",
        guideRef: "turning-points-sketching",
        hints: [
          "Factor {{-3}} out of {{-3x^2 + 12x}} carefully: check that {{-3 * (-4x) = +12x}}.",
          "Once in the form {{-3(x - 2)^2 - 5}}, explain why {{y <= -5}} for EVERY real {{x}}.",
        ],
      },
      {
        kind: "written",
        id: "sequences-functions-graphs-p4-q06",
        question:
          "A circle with centre {{C(2, -1)}} passes through the point {{A(6, 2)}}. Find an equation of the tangent {{T}} to the circle at {{A}} in the form {{ax + by + c = 0}} with integer coefficients. Given that {{T}} crosses the {{x}}-axis at {{B}}, find the exact area of triangle {{CAB}}.",
        marks: 5,
        modelAnswer:
          "The radius {{CA}} has gradient {{m_{CA} = (2 - (-1))/(6 - 2) = 3/4}}. Because the tangent {{T}} is perpendicular to radius {{CA}} at {{A}}, its gradient is {{m_T = -4/3}}. Through {{A(6, 2)}}, {{y - 2 = -(4/3)(x - 6) => 3y - 6 = -4x + 24 => 4x + 3y - 30 = 0}}. Setting {{y = 0}} gives {{4x = 30 => x = 7.5}}, so {{B = (7.5, 0)}}. The perpendicular sides of right-angled triangle {{CAB}} have lengths {{CA = sqrt((6 - 2)^2 + (2 - (-1))^2) = sqrt(16 + 9) = 5}} and {{AB = sqrt((7.5 - 6)^2 + (0 - 2)^2) = sqrt(2.25 + 4) = 2.5}}, so the exact area is {{(1/2) * 5 * 2.5 = 6.25}} (or {{25/4}}).",
        markScheme: [
          {
            point: "Finds radius gradient 3/4 and negative reciprocal tangent gradient −4/3",
            keywords: ["-4/3"],
          },
          {
            point: "Forms integer tangent equation 4x + 3y − 30 = 0",
            keywords: ["4x + 3y - 30 = 0", "4x + 3y = 30"],
          },
          {
            point: "Finds x-intercept B(7.5, 0) or (15/2, 0)",
            keywords: ["(7.5, 0)", "(15/2, 0)", "x = 7.5", "x = 15/2"],
          },
          {
            point: "Calculates right-triangle lengths CA = 5 and AB = 2.5 (or valid coordinate-area method)",
            keywords: ["2.5", "5/2"],
          },
          {
            point: "Evaluates exact area 6.25 or 25/4",
            keywords: ["6.25", "25/4"],
          },
        ],
        commonError: "Using centre C(2, −1) instead of tangent point A(6, 2) in the tangent equation, or forgetting that ∠CAB = 90°.",
        difficulty: "challenge",
        guideRef: "turning-points-sketching",
        hints: [
          "Find the gradient of radius {{CA}}, then take the negative reciprocal for tangent {{T}} through {{A(6, 2)}}.",
          "Set {{y = 0}} in the tangent equation to locate {{B}}.",
          "Since radius {{CA}} is perpendicular to tangent {{AB}}, use Pythagoras to find {{CA}} and {{AB}}, then compute {{(1/2) * CA * AB}}.",
        ],
        strategy: "Point-slope form y − y₁ = m(x − x₁)",
      },
      {
        kind: "written",
        id: "sequences-functions-graphs-p4-q07",
        question:
          "A shifted reciprocal curve {{y = k/(x - p) + q}} has vertical asymptote {{x = -2}}, horizontal asymptote {{y = 3}}, and passes through the point {{(1, 5)}}. Determine the values of {{p}}, {{q}} and {{k}}, and find the coordinates where the curve crosses both the {{x}}-axis and the {{y}}-axis.",
        marks: 4,
        modelAnswer:
          "The vertical asymptote {{x = -2}} occurs where {{x - p = 0}}, so {{p = -2}} (denominator {{x + 2}}), and the horizontal asymptote {{y = 3}} gives {{q = 3}}. Substituting {{(1, 5)}} into {{y = k/(x + 2) + 3}} gives {{5 = k/3 + 3 => k/3 = 2 => k = 6}}, so {{y = 6/(x + 2) + 3}}. At {{x = 0}}, {{y = 6/2 + 3 = 6}}, giving {{y}}-intercept {{(0, 6)}}. Setting {{y = 0}} gives {{6/(x + 2) = -3 => x + 2 = -2 => x = -4}}, giving {{x}}-intercept {{(-4, 0)}}.",
        markScheme: [
          {
            point: "Identifies p = −2 (denominator x + 2) and q = 3 from the asymptotes",
            keywords: ["p = -2", "x + 2"],
          },
          {
            point: "Substitutes (1, 5) accurately to find k = 6",
            keywords: ["k = 6"],
          },
          {
            point: "Finds y-intercept (0, 6)",
            keywords: ["(0, 6)"],
          },
          {
            point: "Solves 6/(x + 2) + 3 = 0 to find x-intercept (−4, 0)",
            keywords: ["(-4, 0)"],
          },
        ],
        commonError: "Writing p = +2 (making denominator x − 2 instead of x + 2) or mistaking the horizontal asymptote y = 3 for the y-intercept.",
        difficulty: "core",
        guideRef: "cubic-reciprocal-exponential",
        hints: [
          "Match vertical asymptote {{x = -2}} to {{x - p = 0}} to find {{p = -2}}, and horizontal asymptote to {{q}}.",
          "Substitute {{(1, 5)}} to find {{k}}, then set {{x = 0}} and {{y = 0}} separately for the intercepts.",
        ],
      },
      {
        kind: "written",
        id: "sequences-functions-graphs-p4-q08",
        question:
          "A cubic curve {{C}} has equation {{y = a(x + 1)(x - 2)^2}} and crosses the {{y}}-axis at {{(0, 12)}}. Find the constant {{a}} and expand the equation of {{C}} fully into the form {{ax^3 + bx^2 + cx + d}}. State how {{C}} meets the {{x}}-axis at each root, and find the straight line {{y = mx + c}} needed to solve {{6x^3 - 18x^2 + 8x + 10 = 0}} using the graph of {{C}}.",
        marks: 5,
        modelAnswer:
          "Substituting {{(0, 12)}} gives {{12 = a(1)(-2)^2 = 4a => a = 3}}. Expanding: {{y = 3(x + 1)(x^2 - 4x + 4) = 3(x^3 - 3x^2 + 4) = 3x^3 - 9x^2 + 12}}. The curve crosses the {{x}}-axis at {{(-1, 0)}} (simple factor {{x + 1}}) and touches tangentially (bounces off) the {{x}}-axis at {{(2, 0)}} due to the repeated factor {{(x - 2)^2}}. Dividing {{6x^3 - 18x^2 + 8x + 10 = 0}} by {{2}} gives {{3x^3 - 9x^2 + 4x + 5 = 0}}; adding {{-4x + 7}} to both sides gives {{3x^3 - 9x^2 + 12 = -4x + 7}}, so draw the line {{y = -4x + 7}}.",
        markScheme: [
          {
            point: "Substitutes (0, 12) into 4a = 12 to find a = 3",
            keywords: ["a = 3"],
          },
          {
            point: "Expands accurately to y = 3x³ − 9x² + 12",
            keywords: ["3x^3 - 9x^2 + 12"],
          },
          {
            point: "States curve crosses the x-axis at (−1, 0)",
            keywords: ["(-1, 0)"],
          },
          {
            point: "States curve touches (bounces off / is tangent to) the x-axis at (2, 0)",
            keywords: ["touches", "bounces", "tangent"],
          },
          {
            point: "Halves the target equation and rearranges to identify the straight line y = −4x + 7",
            keywords: ["-4x + 7"],
          },
        ],
        commonError: "Evaluating (−2)² as −4 (giving a = −3), forgetting to divide 6x³ − 18x² + 8x + 10 = 0 by 2 before matching C, or flipping the signs on y = −4x + 7.",
        difficulty: "challenge",
        guideRef: "cubic-reciprocal-exponential",
        hints: [
          "Substitute {{x = 0, y = 12}} first to determine {{a}} before expanding.",
          "Expand {{(x - 2)^2 = x^2 - 4x + 4}} first, multiply by {{(x + 1)}}, then multiply through by {{a}}.",
          "Divide {{6x^3 - 18x^2 + 8x + 10 = 0}} by {{2}} so the {{x^3}} term matches {{3x^3}}, then rearrange to isolate {{3x^3 - 9x^2 + 12}}.",
        ],
        strategy: "Match the plotted curve by scaling then subtracting",
      },
      {
        kind: "written",
        id: "sequences-functions-graphs-p4-q09",
        question:
          "The curve {{y = x^2 - 4x + 3}} undergoes a reflection in the {{x}}-axis followed by a translation by column vector {{col(3, 5)}}. Find the expanded equation of the final curve and the coordinates of its turning point, and show that reversing the order of these two transformations produces a different curve.",
        marks: 4,
        modelAnswer:
          "First complete the square on the original curve: {{y = (x - 2)^2 - 1}}, minimum at {{(2, -1)}}. Reflecting in the {{x}}-axis gives {{y = -(x - 2)^2 + 1 = -x^2 + 4x - 3}} (maximum at {{(2, 1)}}). Translating by {{col(3, 5)}} replaces {{x}} with {{(x - 3)}} and adds {{5}}: {{y = -(x - 5)^2 + 6 = -x^2 + 10x - 19}}, with maximum turning point {{(5, 6)}}. Reversing the order translates {{(2, -1)}} first to {{(5, 4)}} ({{y = (x - 5)^2 + 4}}) and then reflects in the {{x}}-axis to {{y = -(x - 5)^2 - 4 = -x^2 + 10x - 29}}, with vertex {{(5, -4)}}. Because {{(5, -4) != (5, 6)}}, the two orders produce different curves.",
        markScheme: [
          {
            point: "Reflects original parabola in x-axis to y = −x² + 4x − 3 or y = −(x − 2)² + 1",
            keywords: ["-x^2 + 4x - 3", "-(x - 2)^2 + 1"],
          },
          {
            point: "Applies translation (3, 5) and expands accurately to y = −x² + 10x − 19",
            keywords: ["-x^2 + 10x - 19"],
          },
          {
            point: "States turning point coordinates (5, 6)",
            keywords: ["(5, 6)"],
          },
          {
            point: "Computes reversed order giving y = −x² + 10x − 29 or vertex (5, −4) and concludes they differ",
            keywords: ["-x^2 + 10x - 29", "(5, -4)"],
          },
        ],
        commonError: "Replacing x with (x + 3) instead of (x − 3) when translating right by 3, or assuming vertical reflection and vertical translation commute.",
        difficulty: "core",
        guideRef: "graph-transformations",
        hints: [
          "Complete the square on {{x^2 - 4x + 3 = (x - 2)^2 - 1}} so you can track both the vertex and the equation cleanly.",
          "Carry out the reversed order (translate by {{col(3, 5)}} first, then negate the whole expression) and compare the two vertices or constant terms.",
        ],
      },
      {
        kind: "written",
        id: "sequences-functions-graphs-p4-q10",
        question:
          "The curve {{y = f(x)}} has a minimum turning point at {{(-6, -2)}}, crosses the {{y}}-axis at {{(0, 4)}}, and has a horizontal asymptote {{y = 6}}. After applying the transformation {{y = a f(bx) + c}} (with {{a > 0, b > 0}}), the minimum moves to {{(-2, -1)}}, the {{y}}-intercept moves to {{(0, 17)}}, and the horizontal asymptote moves to {{y = k}}. Find the constants {{a}}, {{b}}, {{c}} and {{k}}, and describe the three transformations that map {{y = f(x)}} onto {{y = a f(bx) + c}}.",
        marks: 5,
        modelAnswer:
          "Tracking the horizontal change from {{x = -6}} to {{x = -2}} via {{bx_{new} = x_{orig}}} gives {{b(-2) = -6 => b = 3}}. Applying {{y_{new} = a y_{orig} + c}} to both known points gives {{-2a + c = -1}} and {{4a + c = 17}}. Subtracting the first from the second gives {{6a = 18 => a = 3}}, and substituting back gives {{-6 + c = -1}}, so {{c = 5}}. The horizontal asymptote {{y = 6}} therefore transforms to {{k = 3(6) + 5 = 23}} ({{y = 23}}). The three single transformations are: a stretch parallel to the {{x}}-axis with scale factor {{1/3}}, a stretch parallel to the {{y}}-axis with scale factor {{3}}, and a translation by column vector {{col(0, 5)}} (applied after the vertical stretch).",
        markScheme: [
          {
            point: "Uses bx = −6 with x = −2 to determine b = 3",
            keywords: ["b = 3"],
          },
          {
            point: "Forms and solves simultaneous equations −2a + c = −1 and 4a + c = 17 to find a = 3",
            keywords: ["a = 3", "6a = 18"],
          },
          {
            point: "Substitutes back to find c = 5",
            keywords: ["c = 5"],
          },
          {
            point: "Transforms horizontal asymptote y = 6 to k = 23 (y = 23)",
            keywords: ["k = 23", "y = 23"],
          },
          {
            point: "Describes stretch parallel to x-axis scale factor 1/3, stretch parallel to y-axis scale factor 3, and translation by vector (0, 5)",
            keywords: ["scale factor 1/3"],
          },
        ],
        commonError: "Writing b = 1/3 instead of b = 3 because x is divided by 3, or forgetting to apply both a and c to the horizontal asymptote y = 6.",
        difficulty: "challenge",
        guideRef: "graph-transformations",
        hints: [
          "Equate {{b(-2) = -6}} to find {{b}} — remember {{f(bx)}} divides {{x}}-coordinates by {{b}}.",
          "Write two simultaneous equations in {{a}} and {{c}} using {{(-2) -> (-1)}} and {{4 -> 17}}.",
          "Apply the exact same vertical rule {{y_{new} = a y + c}} to the horizontal asymptote {{y = 6}}.",
        ],
      },
    ],
  },
];
