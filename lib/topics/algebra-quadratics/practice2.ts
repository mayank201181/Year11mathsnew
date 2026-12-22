import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "algebra-quadratics-p3",
    title: "Quadratics, Fractions & Proof — Written Paper 3 (Method & Proof)",
    questions: [
      {
        kind: "written",
        id: "algebra-quadratics-p3-q01",
        question: "Expand and simplify {{(2x + 1)(x - 3)(x + 5)}} completely, showing both stages of your working.",
        marks: 3,
        modelAnswer:
          "Stage 1: expand the first pair to get {{(2x + 1)(x - 3) = 2x^2 - 5x - 3}}. Stage 2: multiply every term by {{(x + 5)}} to obtain {{2x^3 + 10x^2 - 5x^2 - 25x - 3x - 15}}. Collecting like powers gives {{2x^3 + 5x^2 - 28x - 15}}.",
        markScheme: [
          {
            point: "M1: Correctly expands one pair of brackets to a simplified quadratic, e.g. 2x² − 5x − 3",
            keywords: ["2x^2 - 5x - 3", "2x^2-5x-3", "x^2 + 2x - 15", "2x^2 + 11x + 5"],
          },
          {
            point: "M1: Multiplies the quadratic by the third bracket to obtain all six uncollected terms",
            keywords: ["2x^3 + 10x^2 - 5x^2 - 25x - 3x - 15", "- 25x - 3x", "10x^2 - 5x^2"],
          },
          {
            point: "A1: Collects like powers accurately to obtain 2x³ + 5x² − 28x − 15",
            keywords: ["2x^3 + 5x^2 - 28x - 15", "2x^3+5x^2-28x-15"],
          },
        ],
        commonError: "Attempting to expand all three brackets in one step and dropping middle terms, or combining −25x − 3x as −22x.",
        difficulty: "warmup",
        guideRef: "expanding-three-brackets",
        hints: [
          "Expand {{(2x + 1)(x - 3)}} into a simplified quadratic before touching {{(x + 5)}}.",
          "Check your final cubic by substituting {{x = 1}}: {{(3)(-2)(6) = -36}}.",
        ],
        strategy: "Two-stage expansion",
      },
      {
        kind: "written",
        id: "algebra-quadratics-p3-q02",
        question: "Show that {{(3x + 4)^2 - (x - 2)^2 - 8(x^2 + 3x)}} simplifies to {{4x + 12}}, and explain why this value is always a multiple of {{4}} for any integer {{x}}.",
        marks: 4,
        modelAnswer:
          "Expanding each part inside brackets gives {{(9x^2 + 24x + 16) - (x^2 - 4x + 4) - (8x^2 + 24x)}}. Distributing the minus signs produces {{9x^2 + 24x + 16 - x^2 + 4x - 4 - 8x^2 - 24x}}, where the {{x^2}} terms cancel and the remaining terms simplify to {{4x + 12}}. Factorising gives {{4(x + 3)}}; since {{x + 3}} is an integer, four times it is always divisible by four.",
        markScheme: [
          {
            point: "M1: Expands (3x + 4)² accurately as 9x² + 24x + 16 (or writes (3x + 4)² − (x − 2)² as (2x + 6)(4x + 2) by the difference of two squares)",
            keywords: ["9x^2 + 24x + 16", "9x^2+24x+16"],
          },
          {
            point: "M1: Expands (x − 2)² = x² − 4x + 4 and 8(x² + 3x) = 8x² + 24x (or (2x + 6)(4x + 2) = 8x² + 28x + 12 and 8(x² + 3x) = 8x² + 24x)",
            keywords: ["x^2 - 4x + 4", "x^2-4x+4", "8x^2 + 24x"],
          },
          {
            point: "A1: Subtracts with every sign correct to reach 4x + 12, e.g. 9x² + 24x + 16 − x² + 4x − 4 − 8x² − 24x (or 8x² + 28x + 12 − 8x² − 24x)",
            keywords: ["- x^2 + 4x - 4", "-x^2 + 4x - 4", "9x^2 + 24x + 16 - x^2 + 4x - 4"],
          },
          {
            point: "R1: Factorises to 4(x + 3) and concludes it is 4 times an integer",
            keywords: ["4(x + 3)", "4(x+3)", "divisible by four"],
          },
        ],
        commonError: "Forgetting protective brackets around −(x² − 4x + 4), leading to −x² − 4x + 4 instead of −x² + 4x − 4.",
        difficulty: "core",
        guideRef: "expanding-three-brackets",
        hints: [
          "Keep {{(x - 2)^2 = x^2 - 4x + 4}} inside protective brackets so every sign inside flips when you subtract.",
          "After reaching {{4x + 12}}, factor out {{4}} explicitly and add a concluding sentence.",
        ],
        strategy: "Protective brackets on subtraction",
      },
      {
        kind: "written",
        id: "algebra-quadratics-p3-q03",
        question: "Factorise {{10x^2 - 19x + 6}} using the {{ac}}-method, showing how you split the middle term and group in pairs.",
        marks: 3,
        modelAnswer:
          "Compute {{ac = 10 * 6 = 60}}; two negative integers multiplying to {{60}} and summing to {{-19}} are {{-15}} and {{-4}}. Splitting the middle term gives {{10x^2 - 15x - 4x + 6}}. Factorising in pairs produces {{5x(2x - 3) - 2(2x - 3)}}, which gives {{(5x - 2)(2x - 3)}}.",
        markScheme: [
          {
            point: "M1: Finds ac = 60 and splits −19x into −15x − 4x",
            keywords: ["- 15x - 4x", "-15x - 4x", "-15x-4x", "- 4x - 15x", "ac = 60", "10 * 6 = 60"],
          },
          {
            point: "M1: Groups in pairs with a shared linear bracket, e.g. 5x(2x − 3) − 2(2x − 3)",
            keywords: ["5x(2x - 3) - 2(2x - 3)", "2x(5x - 2) - 3(5x - 2)", "5x(2x-3)"],
          },
          {
            point: "A1: Obtains the final factorised form (5x − 2)(2x − 3)",
            keywords: ["(5x - 2)(2x - 3)", "(2x - 3)(5x - 2)", "(5x-2)(2x-3)"],
          },
        ],
        commonError: "Factoring −2 out of −4x + 6 as −2(2x + 3) instead of flipping the inner sign to −2(2x − 3).",
        difficulty: "core",
        guideRef: "factorising-quadratics",
        hints: [
          "Since {{c = +6 > 0}} and {{b = -19 < 0}}, both integers in your split pair must be negative.",
          "When factoring {{-2}} out of {{-4x + 6}}, remember {{-2 * (-3) = +6}}.",
        ],
        strategy: "ac-method middle-term split",
      },
      {
        kind: "written",
        id: "algebra-quadratics-p3-q04",
        question: "Factorise **fully** {{12(x + 2)^2 - 27(x - 1)^2}}, showing every step clearly.",
        marks: 4,
        modelAnswer:
          "First pull out the highest common factor {{3}} to obtain {{3(4(x + 2)^2 - 9(x - 1)^2)}}. Rewrite the inner expression as a difference of two squares: {{3((2x + 4)^2 - (3x - 3)^2)}}. Applying {{A^2 - B^2 = (A - B)(A + B)}} gives {{3((2x + 4) - (3x - 3))((2x + 4) + (3x - 3)) = 3(7 - x)(5x + 1)}} (equivalently {{-3(x - 7)(5x + 1)}}).",
        markScheme: [
          {
            point: "M1: Pulls out the common factor 3 first (or expands to −15x² + 102x + 21 and extracts 3)",
            keywords: ["3(4(x + 2)^2 - 9(x - 1)^2)", "-15x^2 + 102x + 21", "common factor 3"],
          },
          {
            point: "M1: Rewrites as compound difference of two squares with (2x + 4)² − (3x − 3)² (or, after expanding, splits the middle term of −5x² + 34x + 7, e.g. 35x − x)",
            keywords: ["(2x + 4)^2 - (3x - 3)^2", "2x + 4", "-5x^2 + 34x + 7"],
          },
          {
            point: "M1: Simplifies both linear brackets accurately to (7 − x) and (5x + 1)",
            keywords: ["(7 - x)", "(5x + 1)", "(x - 7)"],
          },
          {
            point: "A1: States complete factorisation 3(7 − x)(5x + 1) or −3(x − 7)(5x + 1)",
            keywords: ["3(7 - x)(5x + 1)", "-3(x - 7)(5x + 1)", "3(5x + 1)(7 - x)"],
          },
        ],
        commonError: "Forgetting to flip −(−3) to +3 inside (2x + 4) − (3x − 3), or omitting the outer common factor of 3.",
        difficulty: "core",
        guideRef: "factorising-quadratics",
        hints: [
          "Always pull out the highest common factor {{3}} first so {{12}} and {{27}} become the perfect squares {{4}} and {{9}}!",
          "Write {{4(x + 2)^2}} as {{(2x + 4)^2}} and {{9(x - 1)^2}} as {{(3x - 3)^2}}, then use {{A^2 - B^2}}.",
        ],
        strategy: "Common factor first",
      },
      {
        kind: "written",
        id: "algebra-quadratics-p3-q05",
        question: "Express {{2x^2 - 12x + 23}} in the form {{a(x + p)^2 + q}}. Hence state the coordinates of the turning point of {{y = 2x^2 - 12x + 23}} and explain why the curve never crosses the {{x}}-axis.",
        marks: 4,
        modelAnswer:
          "Factor {{2}} from the first two terms to write {{2(x^2 - 6x) + 23}}, then complete the square inside brackets: {{2((x - 3)^2 - 9) + 23}}. Multiplying through by {{2}} gives {{2(x - 3)^2 - 18 + 23 = 2(x - 3)^2 + 5}}. The minimum turning point sits at {{(3, 5)}}. Because {{2(x - 3)^2 >= 0}} for every real {{x}}, we always have {{y >= 5 > 0}}, so {{y}} can never equal zero and the curve stays strictly above the horizontal axis.",
        markScheme: [
          {
            point: "M1: Factors 2 from the x-terms and completes the square inside brackets: 2((x − 3)² − 9) + 23",
            keywords: ["2(x^2 - 6x)", "(x - 3)^2 - 9", "(x-3)^2-9"],
          },
          {
            point: "A1: Distributes 2 accurately (−18 + 23) to obtain 2(x − 3)² + 5",
            keywords: ["2(x - 3)^2 + 5", "2(x-3)^2+5", "- 18 + 23"],
          },
          {
            point: "A1: States turning point coordinates as (3, 5)",
            keywords: ["(3, 5)", "(3,5)"],
          },
          {
            point: "R1: Explains 2(x − 3)² ≥ 0 so minimum y is 5 > 0, hence y is never zero (or: the lowest point (3, 5) is above the x-axis and the curve opens upwards)",
            keywords: [">= 0", "≥ 0", ">= 5", "≥ 5", "never equal zero", "strictly above"],
          },
        ],
        commonError: "Forgetting to multiply −9 by 2 (giving 2(x − 3)² + 14) or misreading the vertex as (−3, 5).",
        difficulty: "core",
        guideRef: "completing-the-square",
        hints: [
          "Factor {{2}} out of {{2x^2 - 12x}} first and keep outer brackets around {{(x - 3)^2 - 9}}.",
          "Remember {{2(x - 3)^2 >= 0}} for all real {{x}} — what does that tell you about the smallest possible value of {{y}}?",
        ],
        strategy: "Outer-bracket shield",
      },
      {
        kind: "written",
        id: "algebra-quadratics-p3-q06",
        question: "Write {{11 + 12x - 3x^2}} in the form {{q - a(x + p)^2}}. Hence find the maximum value of the expression and the value of {{x}} at which it occurs.",
        marks: 4,
        modelAnswer:
          "Reorder and factor {{-3}} from the quadratic and linear terms: {{-3(x^2 - 4x) + 11}}. Complete the square inside protective brackets: {{-3((x - 2)^2 - 4) + 11}}. Distributing {{-3}} yields {{-3(x - 2)^2 + 12 + 11 = 23 - 3(x - 2)^2}}. Since {{3(x - 2)^2 >= 0}}, the greatest possible value is {{23}}, occurring when {{x = 2}}.",
        markScheme: [
          {
            point: "M1: Factors −3 from −3x² + 12x with sign flip to get −3(x² − 4x) + 11",
            keywords: ["-3(x^2 - 4x)", "-3(x^2-4x)"],
          },
          {
            point: "M1: Completes the square inside brackets: −3((x − 2)² − 4) + 11",
            keywords: ["(x - 2)^2 - 4", "(x-2)^2-4"],
          },
          {
            point: "A1: Multiplies −3 × (−4) = +12 to obtain 23 − 3(x − 2)²",
            keywords: ["23 - 3(x - 2)^2", "23-3(x-2)^2", "+ 12 + 11"],
          },
          {
            point: "A1: States maximum value 23 occurs at x = 2",
            keywords: ["x = 2", "x=2", "at 2"],
          },
        ],
        commonError: "Writing −3(x² + 4x) when factoring out −3, or computing −3 × (−4) as −12 to get −1 − 3(x − 2)².",
        difficulty: "core",
        guideRef: "completing-the-square",
        hints: [
          "Pull {{-3}} out of {{-3x^2 + 12x}}, remembering that {{+12x / (-3) = -4x}}.",
          "Watch the double negative {{-3 * (-4) = +12}} when opening the outer brackets.",
        ],
        strategy: "Outer-bracket shield",
      },
      {
        kind: "written",
        id: "algebra-quadratics-p3-q07",
        question: "Express {{(3x^2 + 5x - 2)/(x^2 - 4) ÷ (3x - 1)/(2x^2 - 4x)}} as a single fraction in its simplest form, showing all factorisations.",
        marks: 4,
        modelAnswer:
          "Invert the second fraction to rewrite division as multiplication: {{(3x^2 + 5x - 2)/(x^2 - 4) * (2x^2 - 4x)/(3x - 1)}}. Factorise each expression: {{3x^2 + 5x - 2 = (3x - 1)(x + 2)}}, {{x^2 - 4 = (x - 2)(x + 2)}}, and {{2x^2 - 4x = 2x(x - 2)}}. Substituting gives {{((3x - 1)(x + 2))/((x - 2)(x + 2)) * (2x(x - 2))/(3x - 1)}}. Cancelling {{(3x - 1)}}, {{(x + 2)}} and {{(x - 2)}} leaves simply {{2x}}.",
        markScheme: [
          {
            point: "M1: Inverts the second fraction and changes division to multiplication",
            keywords: ["(2x^2 - 4x)/(3x - 1)", "invert", "multiply by"],
          },
          {
            point: "M1: Factorises 3x² + 5x − 2 accurately as (3x − 1)(x + 2)",
            keywords: ["(3x - 1)(x + 2)", "(x + 2)(3x - 1)", "(3x-1)(x+2)"],
          },
          {
            point: "M1: Factorises x² − 4 = (x − 2)(x + 2) and 2x² − 4x = 2x(x − 2)",
            keywords: ["2x(x - 2)", "2x(x-2)", "(x - 2)(x + 2)"],
          },
          {
            point: "A1: Cancels all three shared factors cleanly to obtain 2x",
            keywords: ["leaves simply 2x", "= 2x", "simplifies to 2x"],
          },
        ],
        commonError: "Multiplying the numerators and denominators out before factorising, or forgetting to extract the factor x from 2x² − 4x.",
        difficulty: "core",
        guideRef: "algebraic-fractions",
        hints: [
          "Flip ONLY the second fraction first so {{÷}} turns into {{*}}.",
          "Factorise {{3x^2 + 5x - 2}}, {{x^2 - 4}}, and {{2x^2 - 4x}} completely before cancelling.",
        ],
        strategy: "Factorise before touching anything",
      },
      {
        kind: "written",
        id: "algebra-quadratics-p3-q08",
        question: "Express {{6/(x + 3) - (2x - 24)/(x^2 + x - 6)}} as a single fraction in its simplest form.",
        marks: 4,
        modelAnswer:
          "Factorise the quadratic denominator first: {{x^2 + x - 6 = (x + 3)(x - 2)}}, which is the lowest common denominator. Combining over {{(x + 3)(x - 2)}} gives the numerator {{6(x - 2) - (2x - 24)}}. Expanding with protective brackets yields {{6x - 12 - 2x + 24 = 4x + 12 = 4(x + 3)}}. Finally, cancel the shared factor {{(x + 3)}} top and bottom to obtain {{4/(x - 2)}}.",
        markScheme: [
          {
            point: "M1: Factorises x² + x − 6 = (x + 3)(x − 2) to establish the lowest common denominator",
            keywords: ["(x + 3)(x - 2)", "(x - 2)(x + 3)", "(x+3)(x-2)"],
          },
          {
            point: "M1: Forms the combined numerator 6(x − 2) − (2x − 24) over the LCD",
            keywords: ["6(x - 2) - (2x - 24)", "6(x-2)-(2x-24)", "6x - 12 - 2x + 24"],
          },
          {
            point: "M1: Simplifies and factorises the numerator accurately to 4x + 12 = 4(x + 3)",
            keywords: ["4(x + 3)", "4(x+3)", "4x + 12"],
          },
          {
            point: "A1: Cancels (x + 3) to leave 4/(x − 2)",
            keywords: ["4/(x - 2)", "4/(x-2)"],
          },
        ],
        commonError: "Forgetting that −(2x − 24) turns −24 into +24, or stopping at (4x + 12)/((x + 3)(x − 2)) without cancelling (x + 3).",
        difficulty: "challenge",
        guideRef: "algebraic-fractions",
        hints: [
          "Factorise {{x^2 + x - 6}} first — it already contains {{(x + 3)}}!",
          "Keep {{(2x - 24)}} inside brackets when subtracting so {{-(-24) = +24}}.",
          "Check whether your simplified numerator {{4x + 12}} factorises and cancels one more time!",
        ],
        strategy: "Check for final-step cancellation",
      },
      {
        kind: "written",
        id: "algebra-quadratics-p3-q09",
        question: "Make {{x}} the subject of the formula {{y = (5x + 3)/(2x - 7)}}. Show every step of the rearrangement clearly.",
        marks: 4,
        modelAnswer:
          "Clear the denominator by multiplying both sides by {{(2x - 7)}}: {{2xy - 7y = 5x + 3}}. Collect all {{x}}-terms on the left and non-{{x}} terms on the right: {{2xy - 5x = 7y + 3}}. Factorise {{x}} out as a common factor: {{x(2y - 5) = 7y + 3}}. Dividing both sides by {{(2y - 5)}} gives {{x = (7y + 3)/(2y - 5)}}.",
        markScheme: [
          {
            point: "M1: Multiplies both sides by (2x − 7) and expands to 2xy − 7y = 5x + 3",
            keywords: ["2xy - 7y = 5x + 3", "2xy-7y=5x+3", "2xy - 7y"],
          },
          {
            point: "M1: Collects x-terms on one side and remaining terms on the other: 2xy − 5x = 7y + 3",
            keywords: ["2xy - 5x = 7y + 3", "5x - 2xy = -7y - 3", "2xy - 5x"],
          },
          {
            point: "M1: Factorises x out cleanly: x(2y − 5) = 7y + 3",
            keywords: ["x(2y - 5)", "x(5 - 2y)", "x(2y-5)"],
          },
          {
            point: "A1: Divides to give x = (7y + 3)/(2y − 5) (or equivalent (−7y − 3)/(5 − 2y))",
            keywords: ["(7y + 3)/(2y - 5)", "(-7y - 3)/(5 - 2y)", "(7y+3)/(2y-5)"],
          },
        ],
        commonError: "Leaving x on both sides of the final answer, or flipping the sign when moving −7y across the equals sign.",
        difficulty: "core",
        guideRef: "rearranging-and-proof",
        hints: [
          "Follow CFFD: multiply by {{(2x - 7)}} first to get {{2xy - 7y = 5x + 3}}.",
          "Collect {{2xy}} and {{5x}} on the same side, factorise {{x}} out, and divide.",
        ],
        strategy: "Clear–Collect–Factorise–Divide (CFFD)",
      },
      {
        kind: "written",
        id: "algebra-quadratics-p3-q10",
        question: "Prove algebraically that the difference between the squares of any two consecutive **even** integers is always {{4}} more than a multiple of {{8}}.",
        marks: 4,
        modelAnswer:
          "Let the two consecutive even numbers be {{2n}} and {{2n + 2}}, where {{n}} is any whole number. Forming the difference of their squares gives {{(2n + 2)^2 - (2n)^2 = (4n^2 + 8n + 4) - 4n^2}}. The {{4n^2}} terms cancel, simplifying cleanly to {{8n + 4}}. Because {{8n}} is always divisible by eight for every integer {{n}}, adding four guarantees the result is always four greater than a multiple of eight.",
        markScheme: [
          {
            point: "M1: Defines two consecutive even integers algebraically, e.g. 2n and 2n + 2 (or 2n − 2 and 2n)",
            keywords: ["2n + 2", "2n+2", "2n - 2", "2n-2"],
          },
          {
            point: "M1: Expands (2n + 2)² accurately as 4n² + 8n + 4 (or (2n − 2)² as 4n² − 8n + 4), or uses the difference of two squares, e.g. 2(4n + 2)",
            keywords: ["4n^2 + 8n + 4", "4n^2+8n+4", "4n^2 - 8n + 4"],
          },
          {
            point: "A1: Subtracts to reach 8n + 4 (or 8(n − 1) + 4)",
            keywords: ["8n + 4", "8n+4", "8(n - 1) + 4"],
          },
          {
            point: "R1: Explains 8n is a multiple of 8 for integer n, so adding 4 always gives 4 more than a multiple of 8",
            keywords: ["divisible by eight", "multiple of eight", "8n is a multiple", "four greater"],
          },
        ],
        commonError: "Testing numerical examples like 4² − 2² = 12 and 6² − 4² = 20 instead of proving generally, or using n and n + 2 without ensuring n is even.",
        difficulty: "challenge",
        guideRef: "rearranging-and-proof",
        hints: [
          "Write any even integer as {{2n}} — what is the **next** even integer after {{2n}}?",
          "Expand {{(2n + 2)^2 - (2n)^2}} carefully without dropping the middle {{8n}} term.",
          "Show explicitly that {{8n + 4}} is a multiple of {{8}} plus {{4}}, and write a concluding sentence.",
        ],
        strategy: "Parity representations (2n, 2n + 1)",
      },
    ],
  },
  {
    id: "algebra-quadratics-p4",
    title: "Quadratics, Fractions & Proof — Written Paper 4 (Extended Problem Solving)",
    questions: [
      {
        kind: "written",
        id: "algebra-quadratics-p4-q01",
        question: "Given the identity {{(2x + a)(x - 4)(x + 3) = 2x^3 + bx^2 - 19x + 60}} holds for all values of {{x}}, find the constants {{a}} and {{b}} and verify the {{x}}-coefficient.",
        marks: 4,
        modelAnswer:
          "Comparing constant terms on both sides gives {{a * (-4) * 3 = -12a = 60}}, so {{a = -5}}. Expanding the known pair gives {{(x - 4)(x + 3) = x^2 - x - 12}}. Multiplying {{(2x - 5)(x^2 - x - 12)}} gives {{2x^3 - 2x^2 - 24x - 5x^2 + 5x + 60 = 2x^3 - 7x^2 - 19x + 60}}. Thus {{b = -7}}, and the linear terms {{-24x + 5x = -19x}} verify the identity.",
        markScheme: [
          {
            point: "M1: Equates constant terms (−12a = 60) to find a = −5",
            keywords: ["a = -5", "a=-5", "-12a = 60"],
          },
          {
            point: "M1: Expands (x − 4)(x + 3) = x² − x − 12 (or (2x − 5)(x − 4) = 2x² − 13x + 20)",
            keywords: ["x^2 - x - 12", "x^2-x-12", "2x^2 - 13x + 20"],
          },
          {
            point: "A1: Collects x² terms (−2x² − 5x²) to find b = −7",
            keywords: ["b = -7", "b=-7", "-7x^2"],
          },
          {
            point: "A1: Shows −24x + 5x = −19x to confirm the linear coefficient matches",
            keywords: ["-24x + 5x", "-24 + 5", "verify the identity"],
          },
        ],
        commonError: "Dropping the negative sign in a × (−4) × 3 = −12a and wrongly concluding a = +5.",
        difficulty: "challenge",
        guideRef: "expanding-three-brackets",
        hints: [
          "Equate the constant term {{a * (-4) * 3}} directly to {{+60}} to solve for {{a}} immediately.",
          "Expand {{(x - 4)(x + 3) = x^2 - x - 12}} next.",
          "Multiply {{(2x - 5)(x^2 - x - 12)}} and read off both {{b}} and the {{x}}-term.",
        ],
        strategy: "Compare coefficients",
      },
      {
        kind: "written",
        id: "algebra-quadratics-p4-q02",
        question: "An open-top rectangular tank has length {{(2x + 3)}} m, width {{(x + 1)}} m and height {{(x - 1)}} m. Find simplified expanded expressions for both its volume {{V}} (in {{m^3}}) and its total external surface area {{S}} (base plus four vertical walls, in {{m^2}}).",
        marks: 4,
        modelAnswer:
          "For the volume, pair the difference of two squares first: {{(x + 1)(x - 1) = x^2 - 1}}, so {{V = (2x + 3)(x^2 - 1) = 2x^3 + 3x^2 - 2x - 3}}. For the open-top surface area, add the base {{(2x + 3)(x + 1) = 2x^2 + 5x + 3}}, two long walls {{2(2x + 3)(x - 1) = 4x^2 + 2x - 6}}, and two short walls {{2(x + 1)(x - 1) = 2x^2 - 2}}. Collecting like terms gives {{S = 8x^2 + 7x - 5}}.",
        markScheme: [
          {
            point: "M1: Simplifies a pair of dimensions first, e.g. (x + 1)(x − 1) = x² − 1 or base = 2x² + 5x + 3",
            keywords: ["x^2 - 1", "x^2-1", "2x^2 + 5x + 3"],
          },
          {
            point: "A1: Obtains expanded volume V = 2x³ + 3x² − 2x − 3",
            keywords: ["2x^3 + 3x^2 - 2x - 3", "2x^3+3x^2-2x-3"],
          },
          {
            point: "M1: Expands wall areas accurately (4x² + 2x − 6 and 2x² − 2) for all five faces of an open-top tank",
            keywords: ["4x^2 + 2x - 6", "2x^2 - 2", "4x^2+2x-6"],
          },
          {
            point: "A1: Collects like terms accurately to give S = 8x² + 7x − 5",
            keywords: ["8x^2 + 7x - 5", "8x^2+7x-5"],
          },
        ],
        commonError: "Including a top lid by doubling the base area (giving 10x² + 12x − 2 instead of 8x² + 7x − 5).",
        difficulty: "core",
        guideRef: "expanding-three-brackets",
        hints: [
          "For volume, multiply {{(x + 1)(x - 1) = x^2 - 1}} first, then multiply by {{(2x + 3)}}.",
          "For an **open-top** tank, include ONE base plus TWO length-by-height walls and TWO width-by-height walls.",
        ],
        strategy: "Two-stage expansion",
      },
      {
        kind: "written",
        id: "algebra-quadratics-p4-q03",
        question: "Factorise **fully** {{18x^2 - 21xy - 15y^2}}, showing the common factor step and your {{ac}}-method grouping clearly.",
        marks: 4,
        modelAnswer:
          "First extract the highest common numerical factor {{3}} to get {{3(6x^2 - 7xy - 5y^2)}}. Inside the bracket, {{ac = 6 * (-5) = -30}}; the pair adding to {{-7}} is {{-10}} and {{+3}}, so split {{-7xy}} into {{-10xy + 3xy}}. Grouping in pairs gives {{2x(3x - 5y) + y(3x - 5y) = (2x + y)(3x - 5y)}}. Including the outer factor gives {{3(2x + y)(3x - 5y)}}.",
        markScheme: [
          {
            point: "M1: Pulls out the common factor 3 first to give 3(6x² − 7xy − 5y²)",
            keywords: ["3(6x^2 - 7xy - 5y^2)", "6x^2 - 7xy - 5y^2"],
          },
          {
            point: "M1: Uses ac = −30 to split −7xy into −10xy + 3xy",
            keywords: ["-10xy + 3xy", "+ 3xy - 10xy", "-30"],
          },
          {
            point: "M1: Groups in pairs cleanly: 2x(3x − 5y) + y(3x − 5y) (or 3x(2x + y) − 5y(2x + y))",
            keywords: ["2x(3x - 5y) + y(3x - 5y)", "3x(2x + y) - 5y(2x + y)"],
          },
          {
            point: "A1: States complete factorisation 3(2x + y)(3x − 5y)",
            keywords: ["3(2x + y)(3x - 5y)", "3(3x - 5y)(2x + y)", "3(2x+y)(3x-5y)"],
          },
        ],
        commonError: "Forgetting to pull out the factor of 3 (leaving (6x + 3y)(3x − 5y)), or omitting the variable y in the brackets.",
        difficulty: "core",
        guideRef: "factorising-quadratics",
        hints: [
          "Check every coefficient {{18, -21, -15}} for a common divisor before starting the {{ac}}-method.",
          "Inside {{6x^2 - 7xy - 5y^2}}, find two integers with product {{-30}} and sum {{-7}}.",
        ],
        strategy: "Common factor first",
      },
      {
        kind: "written",
        id: "algebra-quadratics-p4-q04",
        question: "Factorise {{(3n + 7)^2 - (n + 1)^2}} completely using difference of two squares, and hence prove that its value is always a multiple of {{16}} for every integer {{n}}.",
        marks: 4,
        modelAnswer:
          "Using {{A^2 - B^2 = (A - B)(A + B)}} gives {{((3n + 7) - (n + 1))((3n + 7) + (n + 1)) = (2n + 6)(4n + 8)}}. Pull {{2}} out of the first bracket and {{4}} out of the second: {{2(n + 3) * 4(n + 2) = 8(n + 2)(n + 3)}}. Because {{n + 2}} and {{n + 3}} are two consecutive whole numbers, one of them must be even, so their product equals {{2k}} for some integer {{k}}. Therefore {{8(n + 2)(n + 3) = 8(2k) = 16k}}, which is always divisible by sixteen.",
        markScheme: [
          {
            point: "M1: Applies difference of two squares to obtain (2n + 6)(4n + 8)",
            keywords: ["(2n + 6)(4n + 8)", "(4n + 8)(2n + 6)", "(2n+6)(4n+8)"],
          },
          {
            point: "M1: Extracts common numerical factors 2(n + 3) and 4(n + 2) from both brackets",
            keywords: ["2(n + 3)", "4(n + 2)", "2(n+3)"],
          },
          {
            point: "A1: Combines factors cleanly to obtain 8(n + 2)(n + 3)",
            keywords: ["8(n + 2)(n + 3)", "8(n + 3)(n + 2)", "8(n+2)(n+3)"],
          },
          {
            point: "R1: Reasons that consecutive integers (n + 2) and (n + 3) have an even product 2k, so 8 × 2k = 16k is divisible by 16",
            keywords: ["consecutive", "one of them must be even", "16k", "divisible by sixteen"],
          },
        ],
        commonError: "Stopping at 8(n + 2)(n + 3) without explaining where the extra factor of 2 comes from to prove divisibility by 16.",
        difficulty: "challenge",
        guideRef: "factorising-quadratics",
        hints: [
          "Apply {{A^2 - B^2 = (A - B)(A + B)}} with {{A = 3n + 7}} and {{B = n + 1}}.",
          "Extract the numerical common factor from BOTH brackets to reach {{8(n + 2)(n + 3)}}.",
          "Look at {{(n + 2)}} and {{(n + 3)}} — why must their product ALWAYS be even?",
        ],
        strategy: "Difference of two squares A² − B²",
      },
      {
        kind: "written",
        id: "algebra-quadratics-p4-q05",
        question: "Express {{4x^2 - 12x + 15}} in the form {{a(x + p)^2 + q}} using exact fractions. Hence determine the **maximum** possible value of {{30/(4x^2 - 12x + 15)}} and the value of {{x}} at which it occurs.",
        marks: 4,
        modelAnswer:
          "Factor {{4}} from the {{x}}-terms: {{4(x^2 - 3x) + 15}}. Complete the square inside outer brackets: {{4((x - 3/2)^2 - 9/4) + 15}}. Expanding {{4}} gives {{4(x - 3/2)^2 - 9 + 15 = 4(x - 3/2)^2 + 6}}. Because {{4(x - 3/2)^2 >= 0}}, the denominator is always positive with minimum value {{6}} when {{x = 3/2}}. A fraction with fixed positive numerator {{30}} is largest when its denominator is smallest, giving a maximum value of {{30/6 = 5}} at {{x = 3/2}}.",
        markScheme: [
          {
            point: "M1: Factors 4 out of 4x² − 12x and writes (x − 3/2)² − 9/4 inside brackets",
            keywords: ["(x - 3/2)^2 - 9/4", "4(x^2 - 3x)", "(x-3/2)^2"],
          },
          {
            point: "A1: Distributes 4 accurately (4 × (−9/4) = −9) to obtain 4(x − 3/2)² + 6",
            keywords: ["4(x - 3/2)^2 + 6", "4(x-3/2)^2+6", "- 9 + 15"],
          },
          {
            point: "M1: Identifies minimum denominator is 6 (positive for all x) and forms 30/6",
            keywords: ["minimum value 6", "30/6", "30 / 6"],
          },
          {
            point: "A1: States maximum value is 5 occurring at x = 3/2 (or 1.5)",
            keywords: ["= 5", "maximum is 5", "value of 5", "x = 3/2", "x = 1.5"],
          },
        ],
        commonError: "Giving 6 (the minimum of the denominator) as the answer instead of dividing 30 by 6, or forgetting to multiply −9/4 by 4.",
        difficulty: "challenge",
        guideRef: "completing-the-square",
        hints: [
          "Factor {{4}} out of {{4x^2 - 12x}} first: {{4(x^2 - 3x) + 15}}, then halve {{-3}} to {{-3/2}}.",
          "Multiply {{-9/4}} by {{4}} before combining with {{+15}}.",
          "To **maximise** {{30 / D}} (where {{D > 0}}), **minimise** the denominator {{D}}!",
        ],
        strategy: "Minimise the denominator to maximise the fraction",
      },
      {
        kind: "written",
        id: "algebra-quadratics-p4-q06",
        question: "The quadratic curve {{y = 2x^2 + bx + c}} has its minimum turning point at {{(-3, -7)}}. Find the values of {{b}} and {{c}}, and state the coordinates of the {{y}}-intercept.",
        marks: 4,
        modelAnswer:
          "With leading coefficient {{2}} and vertex {{(-3, -7)}}, write the curve directly in completed-square form: {{y = 2(x + 3)^2 - 7}}. Expand the square first: {{y = 2(x^2 + 6x + 9) - 7 = 2x^2 + 12x + 18 - 7 = 2x^2 + 12x + 11}}. Comparing coefficients gives {{b = 12}} and {{c = 11}}. Setting {{x = 0}} shows the {{y}}-intercept is {{(0, 11)}}.",
        markScheme: [
          {
            point: "M1: Writes vertex form with a = 2 and flipped inner sign: y = 2(x + 3)² − 7 (or uses x = −3 to find b, from dy/dx = 4x + b = 0 or from x = −b/(2a))",
            keywords: ["2(x + 3)^2 - 7", "2(x+3)^2-7"],
          },
          {
            point: "M1: Expands 2(x² + 6x + 9) − 7 accurately to 2x² + 12x + 11 (or substitutes x = −3, y = −7 and b = 12 to find c)",
            keywords: ["2(x^2 + 6x + 9) - 7", "2x^2 + 12x + 18 - 7", "2x^2 + 12x + 11"],
          },
          {
            point: "A1: Identifies b = 12 and c = 11",
            keywords: ["b = 12", "b=12", "c = 11", "c=11"],
          },
          {
            point: "A1: States the y-intercept coordinates as (0, 11)",
            keywords: ["(0, 11)", "(0,11)"],
          },
        ],
        commonError: "Writing 2(x − 3)² − 7 instead of 2(x + 3)² − 7, or giving the y-intercept as (0, −7) instead of (0, 11).",
        difficulty: "challenge",
        guideRef: "completing-the-square",
        hints: [
          "Work backwards from the vertex {{(-3, -7)}} with leading coefficient {{a = 2}}: {{y = 2(x + 3)^2 - 7}}.",
          "Expand {{(x + 3)^2}} first, then multiply every term by {{2}} before subtracting {{7}}.",
          "Substitute {{x = 0}} into your expanded quadratic to write the {{y}}-intercept as coordinates.",
        ],
        strategy: "Work backwards from vertex form",
      },
      {
        kind: "written",
        id: "algebra-quadratics-p4-q07",
        question: "Express {{4/(x - 2) + 3/(x + 3) - 2}} as a single fraction in the form {{(ax^2 + bx + c)/((x - 2)(x + 3))}}, stating the values of {{a}}, {{b}} and {{c}}.",
        marks: 4,
        modelAnswer:
          "Write all three parts over the common denominator {{(x - 2)(x + 3)}}: the numerator is {{4(x + 3) + 3(x - 2) - 2(x - 2)(x + 3)}}. Expanding the linear parts gives {{4x + 12 + 3x - 6 = 7x + 6}}, and {{(x - 2)(x + 3) = x^2 + x - 6}}. Multiplying by {{-2}} gives {{-2x^2 - 2x + 12}}, so the combined numerator is {{7x + 6 - 2x^2 - 2x + 12 = -2x^2 + 5x + 18}}. Hence the fraction is {{(-2x^2 + 5x + 18)/((x - 2)(x + 3))}}, with {{a = -2}}, {{b = 5}} and {{c = 18}}.",
        markScheme: [
          {
            point: "M1: Puts all three terms over (x − 2)(x + 3), including −2(x − 2)(x + 3)",
            keywords: ["- 2(x - 2)(x + 3)", "-2(x - 2)(x + 3)", "4(x + 3) + 3(x - 2)"],
          },
          {
            point: "M1: Expands (x − 2)(x + 3) = x² + x − 6 and linear part 7x + 6 accurately",
            keywords: ["x^2 + x - 6", "x^2+x-6", "7x + 6"],
          },
          {
            point: "M1: Distributes −2 across (x² + x − 6) to obtain −2x² − 2x + 12",
            keywords: ["-2x^2 - 2x + 12", "- 2x^2 - 2x + 12"],
          },
          {
            point: "A1: Collects like terms to give (−2x² + 5x + 18)/((x − 2)(x + 3)) and states a = −2, b = 5, c = 18",
            keywords: ["-2x^2 + 5x + 18", "a = -2", "c = 18"],
          },
        ],
        commonError: "Forgetting to multiply −2 by (x − 2)(x + 3), or writing −2 × (−6) as −12 instead of +12.",
        difficulty: "challenge",
        guideRef: "algebraic-fractions",
        hints: [
          "Rewrite {{-2}} as {{(-2(x - 2)(x + 3))/((x - 2)(x + 3))}} so all three parts share the LCD.",
          "Expand {{(x - 2)(x + 3) = x^2 + x - 6}} inside brackets before multiplying by {{-2}}.",
          "Watch {{-2 * (-6) = +12}} when collecting the constant terms.",
        ],
        strategy: "Protective brackets on subtraction",
      },
      {
        kind: "written",
        id: "algebra-quadratics-p4-q08",
        question: "Express {{(12 - 4x)/(2x^2 - 5x - 3) * (4x^2 - 1)/(2x^2 + 5x - 3)}} as a single fraction in its simplest form, showing every factorisation and sign reversal clearly.",
        marks: 5,
        modelAnswer:
          "Factorise all four parts before cancelling. First rewrite the linear numerator with a minus sign so the bracket order matches: {{12 - 4x = 4(3 - x) = -4(x - 3)}}. Next factorise the three quadratics: {{2x^2 - 5x - 3 = (2x + 1)(x - 3)}}, {{4x^2 - 1 = (2x - 1)(2x + 1)}}, and {{2x^2 + 5x - 3 = (2x - 1)(x + 3)}}. Substituting gives {{(-4(x - 3))/((2x + 1)(x - 3)) * ((2x - 1)(2x + 1))/((2x - 1)(x + 3))}}. Cancelling {{(x - 3)}}, {{(2x + 1)}} and {{(2x - 1)}} leaves {{-4/(x + 3)}}.",
        markScheme: [
          {
            point: "M1: Rewrites 12 − 4x as −4(x − 3) (or 4(3 − x) and accounts for (3 − x)/(x − 3) = −1)",
            keywords: ["-4(x - 3)", "-4(x-3)", "4(3 - x)"],
          },
          {
            point: "M1: Factorises 2x² − 5x − 3 accurately as (2x + 1)(x − 3)",
            keywords: ["(2x + 1)(x - 3)", "(x - 3)(2x + 1)", "(2x+1)(x-3)"],
          },
          {
            point: "M1: Factorises 4x² − 1 using difference of two squares as (2x − 1)(2x + 1)",
            keywords: ["(2x - 1)(2x + 1)", "(2x + 1)(2x - 1)", "(2x-1)(2x+1)"],
          },
          {
            point: "M1: Factorises 2x² + 5x − 3 accurately as (2x − 1)(x + 3)",
            keywords: ["(2x - 1)(x + 3)", "(x + 3)(2x - 1)", "(2x-1)(x+3)"],
          },
          {
            point: "A1: Cancels (x − 3), (2x + 1) and (2x − 1) to leave −4/(x + 3)",
            keywords: ["-4/(x + 3)", "-4/(x+3)"],
          },
        ],
        commonError: "Cancelling (3 − x) against (x − 3) as +1 instead of −1, losing the negative sign in the final answer.",
        difficulty: "challenge",
        guideRef: "algebraic-fractions",
        hints: [
          "Rewrite {{12 - 4x}} as {{-4(x - 3)}} so the factor matches {{(x - 3)}}.",
          "Factorise {{4x^2 - 1}} using difference of two squares, and use the {{ac}}-method on both quadratic denominators.",
          "Cancel matching linear brackets across both numerators and denominators.",
        ],
        strategy: "Factorise before touching anything",
      },
      {
        kind: "written",
        id: "algebra-quadratics-p4-q09",
        question: "Make {{x}} the subject of {{r = sqrt((5x - 2y)/(3x + y))}}, where {{r > 0}}. Show every step clearly.",
        marks: 4,
        modelAnswer:
          "Square both sides first to remove the square root: {{r^2 = (5x - 2y)/(3x + y)}}. Multiply through by {{(3x + y)}} and expand: {{3r^2x + r^2y = 5x - 2y}}. Collect all {{x}}-terms on the right and {{y}}-terms on the left: {{r^2y + 2y = 5x - 3r^2x}}, then factorise out {{x}} to get {{y(r^2 + 2) = x(5 - 3r^2)}}. Dividing by {{(5 - 3r^2)}} yields {{x = (y(r^2 + 2))/(5 - 3r^2)}}.",
        markScheme: [
          {
            point: "M1: Squares both sides first to clear the root: r² = (5x − 2y)/(3x + y)",
            keywords: ["r^2 = (5x - 2y)/(3x + y)", "r^2=(5x-2y)/(3x+y)", "3r^2x + r^2y"],
          },
          {
            point: "M1: Clears denominator and collects x-terms on one side: r²y + 2y = 5x − 3r²x",
            keywords: ["5x - 3r^2x", "3r^2x - 5x", "r^2y + 2y"],
          },
          {
            point: "M1: Factorises x out cleanly: x(5 − 3r²) = y(r² + 2)",
            keywords: ["x(5 - 3r^2)", "x(3r^2 - 5)", "x(5-3r^2)"],
          },
          {
            point: "A1: Divides to obtain x = (y(r² + 2))/(5 − 3r²) (or equivalent)",
            keywords: ["(y(r^2 + 2))/(5 - 3r^2)", "(r^2y + 2y)/(5 - 3r^2)", "(-r^2y - 2y)/(3r^2 - 5)"],
          },
        ],
        commonError: "Forgetting to square r when removing the square root, or forgetting to multiply y by r² when expanding r²(3x + y).",
        difficulty: "challenge",
        guideRef: "rearranging-and-proof",
        hints: [
          "Square both sides first so {{r^2 = (5x - 2y)/(3x + y)}}.",
          "Multiply both sides by {{(3x + y)}}, expanding {{r^2(3x + y) = 3r^2x + r^2y}}.",
          "Collect all {{x}}-terms on one side, factorise {{x}} out, and divide.",
        ],
        strategy: "Clear–Collect–Factorise–Divide (CFFD)",
      },
      {
        kind: "written",
        id: "algebra-quadratics-p4-q10",
        question: "Prove algebraically that the difference between the cubes of any two integers that differ by {{2}} always leaves a remainder of {{2}} when divided by {{6}}.",
        marks: 5,
        modelAnswer:
          "Represent any two whole numbers differing by two as {{n - 1}} and {{n + 1}}, where {{n}} is an integer (using {{n}} and {{n + 2}} is equally valid). Expanding the larger cube gives {{(n + 1)^3 = (n^2 + 2n + 1)(n + 1) = n^3 + 3n^2 + 3n + 1}}, and expanding the smaller cube gives {{(n - 1)^3 = n^3 - 3n^2 + 3n - 1}}. Subtracting inside protective brackets produces {{(n^3 + 3n^2 + 3n + 1) - (n^3 - 3n^2 + 3n - 1) = 6n^2 + 2}}. Because {{n^2}} is an integer, {{6n^2}} is an exact multiple of six, so {{6n^2 + 2}} always leaves a remainder of two upon division by six.",
        markScheme: [
          {
            point: "M1: Represents two integers differing by 2 algebraically, e.g. n − 1 and n + 1 (or n and n + 2)",
            keywords: ["n - 1", "n + 1", "n + 2", "n-1"],
          },
          {
            point: "M1: Expands the larger cube accurately: (n + 1)³ = n³ + 3n² + 3n + 1 (or (n + 2)³ = n³ + 6n² + 12n + 8)",
            keywords: ["n^3 + 3n^2 + 3n + 1", "n^3+3n^2+3n+1", "n^3 + 6n^2 + 12n + 8"],
          },
          {
            point: "M1: Expands and subtracts the smaller cube accurately with protective brackets",
            keywords: ["n^3 - 3n^2 + 3n - 1", "n^3-3n^2+3n-1", "- n^3"],
          },
          {
            point: "A1: Simplifies explicitly to 6n² + 2 (or 6(n² + 2n + 1) + 2)",
            keywords: ["6n^2 + 2", "6n^2+2", "6(n^2 + 2n + 1) + 2"],
          },
          {
            point: "R1: Concludes 6n² (or 6(n² + 2n + 1)) is a multiple of 6, so adding 2 leaves remainder 2",
            keywords: ["multiple of six", "divisible by six", "remainder of two", "6n^2 is"],
          },
        ],
        commonError: "Expanding (n + 1)³ as n³ + 1 (dropping cross-terms), or forgetting to flip −(−1) to +1 when subtracting (n − 1)³.",
        difficulty: "challenge",
        guideRef: "rearranging-and-proof",
        hints: [
          "Choosing symmetric expressions {{n - 1}} and {{n + 1}} makes the {{n^3}} and {{3n}} terms cancel cleanly!",
          "Expand {{(n + 1)^3 = (n^2 + 2n + 1)(n + 1)}} and {{(n - 1)^3 = (n^2 - 2n + 1)(n - 1)}} in two stages.",
          "Subtract inside protective brackets to obtain {{6n^2 + 2}}, then write a clear divisibility conclusion.",
        ],
        strategy: "Protective brackets on subtraction",
      },
    ],
  },
];
