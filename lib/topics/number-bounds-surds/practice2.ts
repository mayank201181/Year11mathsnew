import type { Paper } from "../../types.ts";

export const morePapers: Paper[] = [
  {
    id: "number-bounds-surds-p3",
    title: "Written Paper 3 — Structured Methods & Proofs",
    questions: [
      {
        kind: "written",
        id: "number-bounds-surds-p3-q01",
        question:
          "A digital scale displays a parcel's mass {{m}} as {{4.60}} kg, **rounded** to 2 decimal places. A second scale **truncates** a parcel's mass {{n}} to 1 decimal place and displays {{4.6}} kg. Write down the error interval for {{m}} and the error interval for {{n}}, and explain why their upper boundaries are different.",
        marks: 2,
        modelAnswer:
          "For {{m}} rounded to 2 d.p. (unit {{0.01}} kg, half-unit {{0.005}} kg), the error interval is {{4.595 <= m < 4.605}}. For {{n}} truncated to 1 d.p., every digit after the tenths place is chopped off rather than rounded, so any value from {{4.6}} up to (but not including) {{4.7}} truncates to {{4.6}}, giving {{4.6 <= n < 4.7}}. The upper boundaries differ because rounding only allows values up to half a unit ({{0.005}} kg) above the displayed value, whereas truncation allows values up to a whole unit of the last kept place ({{0.1}} kg) above it.",
        markScheme: [
          {
            point: "States correct rounding error interval 4.595 <= m < 4.605 with strict < at upper boundary",
            keywords: ["4.595", "4.605"],
          },
          {
            point: "States correct truncation error interval 4.6 <= n < 4.7 and gives a correct reason for the difference, e.g. truncation just deletes later digits, so n can be almost a whole 0.1 above 4.6, while rounding allows only half a unit above",
            keywords: ["4.7", "chop", "delete"],
          },
        ],
        commonError:
          "Writing 4.55 <= n < 4.65 for truncation instead of 4.6 <= n < 4.7, or using <= at the upper boundary.",
        difficulty: "warmup",
        guideRef: "upper-lower-bounds",
        hints: [
          "For rounding to 2 d.p., halve the unit {{0.01}} kg to add and subtract {{0.005}} kg.",
          "For truncation to 1 d.p., digits after `.6` are deleted — so values start at {{4.6}} and go strictly up to {{4.7}}.",
        ],
      },
      {
        kind: "written",
        id: "number-bounds-surds-p3-q02",
        question:
          "Electrical resistance is calculated using {{R = V / I}}. Given that {{V = 62.4}} volts (correct to 1 decimal place) and {{I = 14.5}} amps (correct to 1 decimal place), by considering bounds, work out the value of {{R}} to a suitable degree of accuracy. Show all your working and give a clear reason for your answer.",
        marks: 4,
        modelAnswer:
          "Individual bounds: {{62.35 <= V < 62.45}} and {{14.45 <= I < 14.55}}. Upper bound: {{UB(R) = UB(V) / LB(I) = 62.45 / 14.45 = 4.32179...}} ohms. Lower bound: {{LB(R) = LB(V) / UB(I) = 62.35 / 14.55 = 4.28522...}} ohms. Therefore {{R = 4.3}} ohms (to 2 significant figures) because both upper and lower bounds round to {{4.3}} to 2 s.f., whereas at 3 s.f. they disagree ({{4.32}} vs {{4.29}}).",
        markScheme: [
          {
            point: "Writes correct individual bounds 62.35, 62.45 and 14.45, 14.55",
            keywords: ["62.35", "62.45", "14.45", "14.55"],
          },
          {
            point: "Calculates upper bound UB(R) = 62.45 / 14.45 = 4.3217...",
            keywords: ["4.321", "4.322", "62.45 / 14.45", "62.45/14.45"],
          },
          {
            point: "Calculates lower bound LB(R) = 62.35 / 14.55 = 4.2852...",
            keywords: ["4.285", "4.29", "62.35 / 14.55", "62.35/14.55"],
          },
          {
            point: "Concludes R = 4.3 (2 s.f.) with reason that both bounds round to 4.3",
            keywords: ["4.3", "both", "agree", "same"],
          },
        ],
        commonError:
          "Dividing UB(V) by UB(I) instead of LB(I), or writing 4.3 without explicitly proving both UB and LB round to 4.3.",
        difficulty: "core",
        guideRef: "upper-lower-bounds",
        hints: [
          "List all four bounds first: {{V}} is {{62.35}} to {{62.45}}, and {{I}} is {{14.45}} to {{14.55}}.",
          "Compute {{UB(R) = 62.45 / 14.45}} and {{LB(R) = 62.35 / 14.55}}, then compare them at 3 s.f. and 2 s.f.",
        ],
      },
      {
        kind: "written",
        id: "number-bounds-surds-p3-q03",
        question:
          "Prove algebraically that the recurring decimal {{0.346666...}} (where only the `6` recurs) can be written as a fraction, and find this fraction in its simplest form.",
        marks: 3,
        modelAnswer:
          "Let {{x = 0.346666...}}. Multiply by 100 so the recurring tail starts straight after the decimal point: {{100x = 34.6666...}}, and multiply by 1000: {{1000x = 346.6666...}}. Subtracting gives {{1000x - 100x = 900x = 312}}, so {{x = 312 / 900}}. Dividing numerator and denominator by 12 gives {{x = 26 / 75}}.",
        markScheme: [
          {
            point: "Forms two multiples of x with matching recurring tails, e.g. 100x = 34.6666... and 1000x = 346.6666... (x = 0.34666... with 10x = 3.4666... is equally correct)",
            keywords: ["100x", "1000x", "34.66"],
          },
          {
            point: "Subtracts to eliminate the infinite recurring tail (900x = 312 or 312/900, or 9x = 3.12)",
            keywords: ["900x", "312"],
          },
          {
            point: "Simplifies 312/900 completely by dividing by 12 to obtain 26/75",
            keywords: ["26/75", "26 / 75"],
          },
        ],
        commonError:
          "Writing 346/999 as if all three digits recur, or giving 26/75 from a calculator with no algebraic subtraction lines (0 marks).",
        difficulty: "core",
        guideRef: "standard-form-recurring",
        hints: [
          "Shift the two non-recurring digits `34` past the decimal point using {{100x}}, then shift one more digit using {{1000x}}.",
          "Subtract {{1000x - 100x = 900x}} and cancel the resulting fraction by dividing top and bottom by {{12}}.",
        ],
      },
      {
        kind: "written",
        id: "number-bounds-surds-p3-q04",
        question:
          "The mass of Earth is {{5.97 * 10^(24)}} kg and the mass of Mars is {{6.42 * 10^(23)}} kg. Show clear working to calculate: (a) how much heavier Earth is than Mars, giving your answer in standard form, and (b) how many times heavier Earth is than Mars, correct to 3 significant figures.",
        marks: 3,
        modelAnswer:
          "(a) Match powers of 10 by rewriting Mars's mass as {{0.642 * 10^(24)}} kg. Subtracting gives {{(5.97 - 0.642) * 10^(24) = 5.328 * 10^(24)}} kg. (b) Divide the masses: {{(5.97 * 10^(24)) / (6.42 * 10^(23)) = (5.97 / 6.42) * 10^1 = 59.7 / 6.42 = 9.29906...}}, which rounds to {{9.30}} times heavier (to 3 s.f.).",
        markScheme: [
          {
            point: "Uses a correct method for the subtraction, e.g. the same power of 10 (0.642 * 10^(24) or 59.7 * 10^(23)), ordinary numbers, or 5.97 * 10^(24) − 6.42 * 10^(23) written out and evaluated on a calculator",
            keywords: ["0.642", "59.7"],
          },
          {
            point: "Subtracts accurately and leaves difference in standard form 5.328 * 10^(24) kg",
            keywords: ["5.328"],
          },
          {
            point: "Divides masses to obtain 9.299... and rounds to 9.30 (3 s.f.)",
            keywords: ["9.30", "9.299"],
          },
        ],
        commonError:
          "Subtracting 5.97 − 6.42 without matching powers of 10 first, or rounding 9.299... to 9.29 instead of 9.30.",
        difficulty: "core",
        guideRef: "standard-form-recurring",
        hints: [
          "For (a), rewrite {{6.42 * 10^(23)}} as {{0.642 * 10^(24)}} before subtracting from {{5.97 * 10^(24)}}.",
          "For (b), divide {{5.97 / 6.42}} and multiply by {{10^(24 - 23) = 10}}, keeping the trailing zero for 3 s.f.",
        ],
      },
      {
        kind: "written",
        id: "number-bounds-surds-p3-q05",
        question:
          "Without using a calculator, show clear steps to evaluate {{27^(-1/3) - (81 / 16)^(-3/4)}}, giving your final answer as a fraction in its simplest form.",
        marks: 3,
        modelAnswer:
          "First term: {{27^(-1/3) = 1 / cbrt(27) = 1 / 3}}. Second term: flip for the negative index to get {{(16 / 81)^(3/4)}}, take the 4th root of numerator and denominator to get {{(2 / 3)^3}}, and cube to obtain {{8 / 27}}. Subtract over common denominator 27: {{9 / 27 - 8 / 27 = 1 / 27}}.",
        markScheme: [
          {
            point: "Evaluates 27^(-1/3) = 1/3 correctly using reciprocal and cube root",
            keywords: ["1/3", "1 / 3"],
          },
          {
            point: "Evaluates (81/16)^(-3/4) = 8/27 with working shown, e.g. Flip -> 4th Root -> Cube to get (2/3)^3 = 8/27",
            keywords: ["8/27", "8 / 27", "16 / 81", "16/81"],
          },
          {
            point: "Subtracts 9/27 − 8/27 to obtain final simplified fraction 1/27",
            keywords: ["1/27", "1 / 27"],
          },
        ],
        commonError:
          "Treating a negative index as a negative number (writing −1/3 or +8/27) or forgetting to flip 81/16 to 16/81.",
        difficulty: "warmup",
        guideRef: "fractional-negative-indices",
        hints: [
          "Evaluate each term separately: {{27^(-1/3) = 1 / cbrt(27)}} and {{(81 / 16)^(-3/4) = (16 / 81)^(3/4)}}.",
          "Take the 4th root of {{16}} and {{81}} before cubing, then subtract over denominator {{27}}.",
        ],
      },
      {
        kind: "written",
        id: "number-bounds-surds-p3-q06",
        question:
          "Show clear algebraic working to solve the index equation {{8^(x + 2) = 16^(2x - 1) / sqrt(2)}}.",
        marks: 4,
        modelAnswer:
          "Express every term in base 2: {{8^(x + 2) = (2^3)^(x + 2) = 2^(3x + 6)}}, {{16^(2x - 1) = (2^4)^(2x - 1) = 2^(8x - 4)}}, and {{sqrt(2) = 2^(1/2)}}. Combine the right-hand side by subtracting powers: {{2^(8x - 4 - 1/2) = 2^(8x - 4.5)}}. Equating exponents gives {{3x + 6 = 8x - 4.5}}, so {{5x = 10.5}} (or {{10x = 21}}), giving {{x = 21 / 10}} (or {{2.1}}).",
        markScheme: [
          {
            point: "Rewrites terms in base 2 with distributed exponents: 2^(3x + 6), 2^(8x - 4), and 2^(1/2)",
            keywords: ["3x + 6", "8x - 4"],
          },
          {
            point: "Combines the √2 correctly: subtracts 1/2 on the right to get 8x − 4.5 (or 8x − 9/2), or multiplies both sides by √2 to get 3x + 6.5 = 8x − 4",
            keywords: ["4.5", "9/2", "9 / 2"],
          },
          {
            point: "Equates powers and rearranges to 5x = 10.5 (or 10x = 21)",
            keywords: ["10.5", "21/2", "10x = 21", "5x ="],
          },
          {
            point: "Solves accurately to get x = 21/10 (or 2.1)",
            keywords: ["2.1", "21/10", "21 / 10"],
          },
        ],
        commonError:
          "Forgetting brackets in (2^3)^(x + 2) = 2^(3x + 2) instead of 2^(3x + 6), or adding 1/2 instead of subtracting when dividing by sqrt(2).",
        difficulty: "core",
        guideRef: "fractional-negative-indices",
        hints: [
          "Write {{8 = 2^3}}, {{16 = 2^4}}, and {{sqrt(2) = 2^(1/2)}}.",
          "Combine the right-hand side by subtracting {{1/2}} from {{8x - 4}}, then equate exponents and solve for {{x}}.",
        ],
      },
      {
        kind: "written",
        id: "number-bounds-surds-p3-q07",
        question:
          "Show clear algebraic working to express {{(5 + sqrt(18))(3 - sqrt(8))}} in the form {{a + b*sqrt(2)}}, clearly stating the integer values of {{a}} and {{b}}.",
        marks: 3,
        modelAnswer:
          "First simplify the surds: {{sqrt(18) = sqrt(9 * 2) = 3*sqrt(2)}} and {{sqrt(8) = sqrt(4 * 2) = 2*sqrt(2)}}. Expanding {{(5 + 3*sqrt(2))(3 - 2*sqrt(2))}} gives {{15 - 10*sqrt(2) + 9*sqrt(2) - 6(2) = 15 - 12 - sqrt(2) = 3 - sqrt(2)}}. Therefore {{a = 3}} and {{b = -1}}.",
        markScheme: [
          {
            point: "Simplifies sqrt(18) = 3*sqrt(2) and sqrt(8) = 2*sqrt(2) (or multiplies sqrt(18)*sqrt(8) = sqrt(144) = 12)",
            keywords: ["3*sqrt(2)", "3 sqrt(2)", "2*sqrt(2)", "sqrt(144)"],
          },
          {
            point: "Expands all four products cleanly including −12 from (+3*sqrt(2))(−2*sqrt(2))",
            keywords: ["15 - 10", "15 - 12", "- 12"],
          },
          {
            point: "Simplifies to 3 − sqrt(2) and states a = 3, b = −1",
            keywords: ["a = 3", "b = -1", "3 - sqrt(2)"],
          },
        ],
        commonError:
          "Sign error on (+3√2)(−2√2) = −12 (writing +12 to get 27 − √2) or stating b = 1 instead of b = −1.",
        difficulty: "core",
        guideRef: "surds-simplifying-expanding",
        hints: [
          "Simplify {{sqrt(18) = 3*sqrt(2)}} and {{sqrt(8) = 2*sqrt(2)}} before expanding the double brackets.",
          "Remember {{(+3*sqrt(2))(-2*sqrt(2)) = -6 * 2 = -12}}, and read off the sign of {{b}} carefully.",
        ],
      },
      {
        kind: "written",
        id: "number-bounds-surds-p3-q08",
        question:
          "A right-angled triangle has base {{(6 + 2*sqrt(3))}} cm and perpendicular height {{(2*sqrt(3) - 1)}} cm. Show clear algebraic working to find: (a) its exact area in the form {{p + q*sqrt(3)}}, and (b) the square of its hypotenuse {{c^2}} in the form {{r + s*sqrt(3)}}.",
        marks: 4,
        modelAnswer:
          "(a) Half the base is {{(6 + 2*sqrt(3)) / 2 = 3 + sqrt(3)}} cm. Multiplying by the height gives {{Area = (3 + sqrt(3))(2*sqrt(3) - 1) = 6*sqrt(3) - 3 + 6 - sqrt(3) = 3 + 5*sqrt(3)}} cm². (b) By Pythagoras, {{c^2 = (6 + 2*sqrt(3))^2 + (2*sqrt(3) - 1)^2}}. Expanding each square gives {{(36 + 24*sqrt(3) + 12) + (12 - 4*sqrt(3) + 1) = (48 + 24*sqrt(3)) + (13 - 4*sqrt(3)) = 61 + 20*sqrt(3)}} cm².",
        markScheme: [
          {
            point: "Uses Area = 1/2 * base * height and simplifies half-base to 3 + sqrt(3) (or expands full product to 6 + 10*sqrt(3))",
            keywords: ["3 + sqrt(3)", "6 + 10"],
          },
          {
            point: "Obtains exact area 3 + 5*sqrt(3) cm²",
            keywords: ["3 + 5*sqrt(3)", "3 + 5 sqrt(3)", "3 + 5√3"],
          },
          {
            point: "Applies Pythagoras and expands both squares correctly: 48 + 24*sqrt(3) and 13 − 4*sqrt(3)",
            keywords: ["48 + 24", "13 - 4"],
          },
          {
            point: "Collects terms accurately to obtain c^2 = 61 + 20*sqrt(3)",
            keywords: ["61 + 20"],
          },
        ],
        commonError:
          "Forgetting the factor of 1/2 in triangle area, or writing (2√3)² = 6 instead of 12 when squaring the sides for Pythagoras.",
        difficulty: "challenge",
        guideRef: "surds-simplifying-expanding",
        hints: [
          "For (a), halve the base {{6 + 2*sqrt(3)}} to {{3 + sqrt(3)}} first, then multiply by {{(2*sqrt(3) - 1)}}.",
          "For (b), write out {{(6 + 2*sqrt(3))(6 + 2*sqrt(3))}} and {{(2*sqrt(3) - 1)(2*sqrt(3) - 1)}} so you include every cross term.",
          "Remember {{(2*sqrt(3))^2 = 4 * 3 = 12}}, then add the two expanded expressions.",
        ],
      },
      {
        kind: "written",
        id: "number-bounds-surds-p3-q09",
        question:
          "Show clear algebraic working to express {{(14 - 2*sqrt(5)) / (3 - sqrt(5))}} in the form {{a + b*sqrt(5)}}, where {{a}} and {{b}} are integers.",
        marks: 3,
        modelAnswer:
          "Multiply numerator and denominator by the conjugate {{(3 + sqrt(5))}}. The denominator becomes {{3^2 - (sqrt(5))^2 = 9 - 5 = 4}}. The numerator expands to {{(14 - 2*sqrt(5))(3 + sqrt(5)) = 42 + 14*sqrt(5) - 6*sqrt(5) - 2(5) = 32 + 8*sqrt(5)}}. Dividing both terms in the numerator by {{4}} gives {{8 + 2*sqrt(5)}}.",
        markScheme: [
          {
            point: "Multiplies top and bottom by conjugate (3 + sqrt(5)) and evaluates denominator 9 − 5 = 4 (or writes 14 − 2√5 = (a + b√5)(3 − √5) and expands)",
            keywords: ["3 + sqrt(5)", "9 - 5", "conjugate"],
          },
          {
            point: "Expands numerator accurately to 32 + 8*sqrt(5) (or compares parts to get 3a − 5b = 14 and 3b − a = −2)",
            keywords: ["32 + 8", "42 + 14"],
          },
          {
            point: "Divides BOTH numerator terms by 4 to obtain 8 + 2*sqrt(5) (or solves to get a = 8, b = 2)",
            keywords: ["8 + 2*sqrt(5)", "8 + 2 sqrt(5)", "8 + 2√5"],
          },
        ],
        commonError:
          "Cancelling only 32/4 = 8 while leaving 8√5 uncancelled (8 + 8√5), or writing a calculator answer without conjugate working.",
        difficulty: "core",
        guideRef: "rationalising-denominators",
        hints: [
          "Multiply top and bottom by the conjugate {{(3 + sqrt(5))}}.",
          "Expand the top to {{32 + 8*sqrt(5)}} and divide BOTH terms by {{9 - 5 = 4}}.",
        ],
      },
      {
        kind: "written",
        id: "number-bounds-surds-p3-q10",
        question:
          "Without using a calculator, show clear algebraic working to prove that {{(3 + sqrt(3)) / (2*sqrt(3) - 3) - sqrt(27)}} simplifies to an exact integer, and state its value.",
        marks: 4,
        modelAnswer:
          "Rationalise the fraction by multiplying top and bottom by the conjugate {{(2*sqrt(3) + 3)}}. The denominator is {{(2*sqrt(3))^2 - 3^2 = 12 - 9 = 3}}. The numerator is {{(3 + sqrt(3))(2*sqrt(3) + 3) = 6*sqrt(3) + 9 + 6 + 3*sqrt(3) = 15 + 9*sqrt(3)}}. Dividing by {{3}} gives {{5 + 3*sqrt(3)}}. Next simplify {{sqrt(27) = sqrt(9 * 3) = 3*sqrt(3)}}. Subtracting gives {{(5 + 3*sqrt(3)) - 3*sqrt(3) = 5}}, so the exact integer value is 5.",
        markScheme: [
          {
            point: "Multiplies top and bottom by conjugate (2*sqrt(3) + 3) with denominator (2*sqrt(3))^2 − 9 = 12 − 9 = 3 (or puts everything over the common denominator 2√3 − 3)",
            keywords: ["2*sqrt(3) + 3", "2 sqrt(3) + 3", "12 - 9"],
          },
          {
            point: "Expands numerator to 15 + 9*sqrt(3) and simplifies fraction to 5 + 3*sqrt(3) (or reaches (10√3 − 15)/(2√3 − 3))",
            keywords: ["15 + 9", "5 + 3"],
          },
          {
            point: "Simplifies sqrt(27) = 3*sqrt(3)",
            keywords: ["3*sqrt(3)", "3 sqrt(3)", "3√3", "9 * 3"],
          },
          {
            point: "Cancels +3*sqrt(3) − 3*sqrt(3) (or the common factor 2√3 − 3) to conclude the integer value is 5",
            keywords: ["= 5", "is 5", "value 5", "equals 5"],
          },
        ],
        commonError:
          "Evaluating (2√3)² as 6 instead of 12 (getting denominator 6 − 9 = −3), or stating 5 from a calculator with zero method lines.",
        difficulty: "challenge",
        guideRef: "rationalising-denominators",
        hints: [
          "Multiply the fraction top and bottom by the conjugate {{(2*sqrt(3) + 3)}}.",
          "Carefully square {{(2*sqrt(3))^2 = 4 * 3 = 12}} so the denominator is {{12 - 9 = 3}}.",
          "Simplify {{sqrt(27) = 3*sqrt(3)}} and subtract it from your rationalised fraction.",
        ],
      },
    ],
  },
  {
    id: "number-bounds-surds-p4",
    title: "Written Paper 4 — Higher Proofs & Problem Solving",
    questions: [
      {
        kind: "written",
        id: "number-bounds-surds-p4-q01",
        question:
          "A sprinter's acceleration is modelled by {{a = (v - u) / t}}. Given {{v = 11.2}} m/s, {{u = 2.8}} m/s, and {{t = 3.5}} s, each correct to 1 decimal place, calculate the upper and lower bounds of {{a}} (to 3 decimal places) and hence give {{a}} to a suitable degree of accuracy with a clear reason.",
        marks: 4,
        modelAnswer:
          "Individual bounds: {{11.15 <= v < 11.25}}, {{2.75 <= u < 2.85}}, and {{3.45 <= t < 3.55}}. Upper bound: {{UB(a) = (UB(v) - LB(u)) / LB(t) = (11.25 - 2.75) / 3.45 = 8.5 / 3.45 = 2.46376... = 2.464}} m/s² (3 d.p.). Lower bound: {{LB(a) = (LB(v) - UB(u)) / UB(t) = (11.15 - 2.85) / 3.55 = 8.3 / 3.55 = 2.33802... = 2.338}} m/s² (3 d.p.). At 2 s.f. they disagree ({{2.5}} vs {{2.3}}), so to a suitable degree of accuracy {{a = 2}} m/s² (to 1 s.f.) because both bounds round to {{2}}.",
        markScheme: [
          {
            point: "States all six individual bounds (11.15, 11.25, 2.75, 2.85, 3.45, 3.55)",
            keywords: ["11.25", "2.75", "3.45", "3.55"],
          },
          {
            point: "Computes UB(a) = (11.25 − 2.75) / 3.45 = 2.464 (3 d.p.)",
            keywords: ["2.464", "2.463", "8.5 / 3.45", "8.5/3.45"],
          },
          {
            point: "Computes LB(a) = (11.15 − 2.85) / 3.55 = 2.338 (3 d.p.)",
            keywords: ["2.338", "8.3 / 3.55", "8.3/3.55"],
          },
          {
            point: "Concludes a = 2 (1 s.f.) because both bounds round to 2 (disagreeing at 2 s.f.: 2.5 vs 2.3)",
            keywords: ["a = 2", "both", "1 s.f.", "2.5"],
          },
        ],
        commonError:
          "Using (11.25 − 2.85) for the upper bound numerator instead of (11.25 − 2.75), or assuming 2.4 (2 s.f.) without noticing 2.464 rounds to 2.5 while 2.338 rounds to 2.3.",
        difficulty: "core",
        guideRef: "upper-lower-bounds",
        hints: [
          "To maximise {{(v - u) / t}}, maximise the numerator via {{UB(v) - LB(u)}} and divide by {{LB(t)}}.",
          "Compare {{UB(a) = 2.464}} and {{LB(a) = 2.338}} at 2 s.f. first — do they round to the same number?",
        ],
      },
      {
        kind: "written",
        id: "number-bounds-surds-p4-q02",
        question:
          "A cylindrical tank contains {{180}} litres of water (correct to **2 significant figures**). The water is poured into identical bottles, each holding {{750}} ml (correct to the nearest {{10}} ml). Show clear bounds working to find the **maximum** number of completely full bottles that could be filled from the tank.",
        marks: 4,
        modelAnswer:
          "For {{180}} litres rounded to 2 s.f. (nearest 10 litres), the upper bound of the tank volume is {{UB(V) = 185}} litres {{= 185000}} ml. For each bottle ({{750}} ml to nearest 10 ml, ±5 ml), the lower bound is {{LB(b) = 745}} ml. Dividing gives {{UB(bottles) = 185000 / 745 = 248.322...}}. Since only completely full bottles count (and 249 bottles require at least {{185505}} ml), the maximum possible answer is {{248}} bottles.",
        markScheme: [
          {
            point: "Finds UB(V) = 185 litres and converts consistently to 185000 ml (or 0.745 litres)",
            keywords: ["185", "185000", "185,000"],
          },
          {
            point: "Finds LB(bottle) = 745 ml (or 0.745 litres)",
            keywords: ["745", "0.745"],
          },
          {
            point: "Divides UB(V) by LB(bottle) to obtain 248.32...",
            keywords: ["248.3", "185000 / 745", "185000/745"],
          },
          {
            point: "Rounds down to conclude a maximum of 248 completely full bottles",
            keywords: ["248", "248 bottles"],
          },
        ],
        commonError:
          "Using UB(V) = 180.5 litres instead of 185 litres (forgetting 2 s.f. means nearest 10), or dividing by UB(bottle) = 755 ml instead of LB(bottle) = 745 ml.",
        difficulty: "challenge",
        guideRef: "upper-lower-bounds",
        hints: [
          "Identify the 2nd significant figure in {{180}} (the `8` is in the tens column) to get {{UB(V) = 185}} litres, then convert to ml.",
          "To fill the **maximum** number of bottles, assume the **largest** tank volume and the **smallest** bottle capacity ({{745}} ml).",
          "Evaluate {{185000 / 745}} and round **down** because the remaining {{0.32}} of a bottle is not full.",
        ],
      },
      {
        kind: "written",
        id: "number-bounds-surds-p4-q03",
        question:
          "Prove algebraically that {{0.4181818... + 0.255555...}} (where `18` recurs in the first decimal and only `5` recurs in the second) equals {{667/990}}.",
        marks: 4,
        modelAnswer:
          "First let {{x = 0.4181818...}}: then {{10x = 4.181818...}} and {{1000x = 418.181818...}}. Subtracting gives {{990x = 414}}, so {{x = 414 / 990}} (which cancels to {{23 / 55}}). Next let {{y = 0.255555...}}: then {{10y = 2.555555...}} and {{100y = 25.555555...}}. Subtracting gives {{90y = 23}}, so {{y = 23 / 90}}. Adding over common denominator 990 gives {{414 / 990 + 253 / 990 = 667 / 990}}.",
        markScheme: [
          {
            point: "Uses 1000x − 10x = 990x = 414 (or 100x − x = 99x = 41.4) to prove 0.41818... = 414/990 or 23/55 [or adds the decimals first and lets z = 0.6737373...]",
            keywords: ["990x", "414", "23/55", "23 / 55"],
          },
          {
            point: "Uses 100y − 10y = 90y = 23 (or 10y − y = 9y = 2.3) to prove 0.2555... = 23/90 [or writes 10z = 6.7373... and 1000z = 673.7373...]",
            keywords: ["90y", "23/90", "23 / 90"],
          },
          {
            point: "Converts both fractions to common denominator 990 (414/990 + 253/990) [or subtracts to get 990z = 667]",
            keywords: ["253"],
          },
          {
            point: "Adds numerators 414 + 253 cleanly to reach 667/990 [or concludes z = 667/990]",
            keywords: ["414 + 253", "= 667"],
          },
        ],
        commonError:
          "Adding the decimals (0.67373...) with no algebra to turn the result into a fraction, or writing 99x = 414 instead of 990x = 414 for 0.4181818...",
        difficulty: "core",
        guideRef: "standard-form-recurring",
        hints: [
          "Convert {{x = 0.4181818...}} using {{1000x - 10x = 990x}} and {{y = 0.255555...}} using {{100y - 10y = 90y}}.",
          "Keep denominator {{990}} (since {{990 = 11 * 90}}) so you can scale {{23 / 90}} up to {{253 / 990}} and add straight away!",
        ],
      },
      {
        kind: "written",
        id: "number-bounds-surds-p4-q04",
        question:
          "For any integer {{n}}, let {{A = 3.6 * 10^(2n - 1)}} and {{B = 4 * 10^(n - 3)}}. Show clear algebraic working to express {{sqrt(A) / B}} in standard form, proving that the final value does not depend on {{n}}.",
        marks: 4,
        modelAnswer:
          "Rewrite {{A}} so the power of 10 is even: {{A = 3.6 * 10 * 10^(2n - 2) = 36 * 10^(2n - 2)}}. Take the square root: {{sqrt(A) = sqrt(36) * 10^((2n - 2) / 2) = 6 * 10^(n - 1)}}. Divide by {{B}}: {{(6 * 10^(n - 1)) / (4 * 10^(n - 3)) = (6 / 4) * 10^((n - 1) - (n - 3)) = 1.5 * 10^2}}. Since {{(n - 1) - (n - 3) = 2}}, the variable {{n}} cancels completely, giving the constant standard-form value {{1.5 * 10^2}}.",
        markScheme: [
          {
            point: "Rewrites A with an even power of 10: A = 36 * 10^(2n - 2)",
            keywords: ["36", "2n - 2"],
          },
          {
            point: "Evaluates sqrt(A) = 6 * 10^(n - 1)",
            keywords: ["6 * 10^(n - 1)", "6*10^(n-1)", "n - 1"],
          },
          {
            point: "Divides coefficients (6/4 = 1.5) and subtracts indices (n − 1) − (n − 3) = 2",
            keywords: ["6 / 4", "6/4", "1.5"],
          },
          {
            point: "Concludes 1.5 * 10^2 in standard form and explains that n cancels completely",
            keywords: ["1.5 * 10^2", "1.5*10^2", "cancel"],
          },
        ],
        commonError:
          "Rewriting 3.6 × 10^(2n − 1) as 36 × 10^(2n) instead of 36 × 10^(2n − 2), or dropping brackets in (n − 1) − (n − 3) to get −4 instead of +2.",
        difficulty: "challenge",
        guideRef: "standard-form-recurring",
        hints: [
          "Borrow a factor of {{10}} from {{10^(2n - 1)}} so {{3.6}} becomes {{36}} and the exponent becomes even: {{36 * 10^(2n - 2)}}.",
          "Take the square root of {{36}} and halve the exponent {{2n - 2}}.",
          "Divide {{6 * 10^(n - 1)}} by {{4 * 10^(n - 3)}} using brackets around {{(n - 3)}} when subtracting powers.",
        ],
      },
      {
        kind: "written",
        id: "number-bounds-surds-p4-q05",
        question:
          "Show clear algebraic steps to simplify fully {{((81x^(-8)) / (16y^(12)))^(-3/4)}}, writing your final answer with positive indices only.",
        marks: 3,
        modelAnswer:
          "Flip the fraction inside the bracket to clear the negative exponent: {{((16y^(12)) / (81x^(-8)))^(3/4)}}. Rewrite {{1 / x^(-8) = x^8}} so the inside becomes {{((16x^8 y^(12)) / 81)^(3/4)}}. Take the 4th root of every factor: {{(2x^2 y^3) / 3}}. Finally cube every factor to obtain {{(8x^6 y^9) / 27}}.",
        markScheme: [
          {
            point: "Handles the negative powers correctly: flips the fraction and moves x^(−8) to the numerator as x^8 (or multiplies indices directly: −8 × −3/4 = 6 and 12 × −3/4 = −9)",
            keywords: ["16x^8", "x^8", "16y^(12)"],
          },
          {
            point: "Applies 4th root (power 1/4) to every factor including coefficients to get (2x^2 y^3) / 3 (or evaluates 81^(−3/4) = 1/27 and 16^(−3/4) = 1/8)",
            keywords: ["2x^2", "y^3", "/ 3"],
          },
          {
            point: "Cubes every factor accurately to obtain (8x^6 y^9) / 27 with positive indices only",
            keywords: ["8x^6", "y^9", "27"],
          },
        ],
        commonError:
          "Leaving x^6 in the denominator due to a double-negative sign error on (x^(−8))^(−3/4) = x^(+6), or multiplying 81 and 16 by 3/4.",
        difficulty: "core",
        guideRef: "fractional-negative-indices",
        hints: [
          "Flip the fraction to change {{-3/4}} into {{+3/4}}, and remember {{1 / x^(-8) = x^(+8)}}.",
          "Apply the 4th root to {{16}}, {{81}}, {{x^8}}, and {{y^(12)}} first, then cube every factor.",
        ],
      },
      {
        kind: "written",
        id: "number-bounds-surds-p4-q06",
        question:
          "Show clear algebraic working to solve the simultaneous index equations {{8^x / 4^y = 32}} and {{27^x * 9^y = 1 / 3}}.",
        marks: 5,
        modelAnswer:
          "Convert the first equation to base 2: {{2^(3x) / 2^(2y) = 2^5}}, giving {{3x - 2y = 5}}. Convert the second equation to base 3: {{3^(3x) * 3^(2y) = 3^(-1)}}, giving {{3x + 2y = -1}}. Add the two linear equations to eliminate {{y}}: {{6x = 4}}, so {{x = 2/3}}. Substitute {{x = 2/3}} into {{3x + 2y = -1}}: {{2 + 2y = -1 -> 2y = -3 -> y = -3/2}}.",
        markScheme: [
          {
            point: "Converts first equation to base 2 to form linear equation 3x − 2y = 5",
            keywords: ["3x - 2y = 5", "3x - 2y"],
          },
          {
            point: "Converts second equation to base 3 to form linear equation 3x + 2y = −1",
            keywords: ["3x + 2y = -1", "3^(-1)"],
          },
          {
            point: "Eliminates y (or x) cleanly to form 6x = 4 (or 4y = −6)",
            keywords: ["6x = 4", "4y = -6"],
          },
          {
            point: "Obtains exact solution x = 2/3",
            keywords: ["2/3", "2 / 3"],
          },
          {
            point: "Substitutes back to obtain exact solution y = −3/2 (or −1.5)",
            keywords: ["-3/2", "-3 / 2", "-1.5"],
          },
        ],
        commonError:
          "Writing 1/3 = 3^1 instead of 3^(−1), or adding exponents in 8^x / 4^y instead of subtracting 3x − 2y.",
        difficulty: "challenge",
        guideRef: "fractional-negative-indices",
        hints: [
          "Rewrite the first equation in base {{2}} ({{8 = 2^3}}, {{4 = 2^2}}, {{32 = 2^5}}) and subtract powers for division.",
          "Rewrite the second equation in base {{3}} ({{27 = 3^3}}, {{9 = 3^2}}, {{1/3 = 3^(-1)}}) and add powers for multiplication.",
          "Add the two linear equations {{3x - 2y = 5}} and {{3x + 2y = -1}} to eliminate {{y}} in one step.",
        ],
      },
      {
        kind: "written",
        id: "number-bounds-surds-p4-q07",
        question:
          "Show clear algebraic working to find the integers {{p}} and {{q}} such that {{(p + 3*sqrt(5))(2 - sqrt(5)) = -1 + q*sqrt(5)}}.",
        marks: 4,
        modelAnswer:
          "Expand the left-hand side: {{(p + 3*sqrt(5))(2 - sqrt(5)) = 2p - p*sqrt(5) + 6*sqrt(5) - 3(5) = (2p - 15) + (6 - p)*sqrt(5)}}. Equating the rational (integer) parts on both sides gives {{2p - 15 = -1}}, so {{2p = 14}} and {{p = 7}}. Equating the coefficients of {{sqrt(5)}} gives {{q = 6 - p = 6 - 7 = -1}}.",
        markScheme: [
          {
            point: "Expands all four products cleanly including −15 from (+3*sqrt(5))(−sqrt(5))",
            keywords: ["2p - 15", "- 15", "6 - p"],
          },
          {
            point: "Equates rational parts to form 2p − 15 = −1 (so 2p = 14)",
            keywords: ["2p - 15 = -1", "2p = 14"],
          },
          {
            point: "Solves accurately to find p = 7",
            keywords: ["p = 7"],
          },
          {
            point: "Equates surd coefficients (q = 6 − p) and substitutes p = 7 to obtain q = −1",
            keywords: ["q = -1", "6 - 7"],
          },
        ],
        commonError:
          "Evaluating (3√5)(−√5) as +15 or −3 instead of −15, or writing q = 6 + p instead of q = 6 − p.",
        difficulty: "core",
        guideRef: "surds-simplifying-expanding",
        hints: [
          "Expand {{(p + 3*sqrt(5))(2 - sqrt(5))}} and group into an integer part and a {{sqrt(5)}} part.",
          "Equate the integer part to {{-1}} to find {{p}}, then substitute {{p}} into the {{sqrt(5)}} coefficient to find {{q}}.",
        ],
      },
      {
        kind: "written",
        id: "number-bounds-surds-p4-q08",
        question:
          "A trapezium has parallel sides of length {{(sqrt(20) + 3)}} cm and {{(sqrt(80) - 3)}} cm, and perpendicular height {{(sqrt(45) - sqrt(5))}} cm. Show clear algebraic working to prove that its exact area is an integer, and find that area.",
        marks: 4,
        modelAnswer:
          "Simplify each surd into multiples of {{sqrt(5)}}: {{sqrt(20) = 2*sqrt(5)}}, {{sqrt(80) = 4*sqrt(5)}}, and {{sqrt(45) = 3*sqrt(5)}}. Sum of parallel sides: {{(2*sqrt(5) + 3) + (4*sqrt(5) - 3) = 6*sqrt(5)}} cm. Perpendicular height: {{3*sqrt(5) - sqrt(5) = 2*sqrt(5)}} cm. Substitute into trapezium area {{(1/2)(a + b)h}}: {{Area = (1/2)(6*sqrt(5))(2*sqrt(5)) = 3*sqrt(5) * 2*sqrt(5) = 6 * 5 = 30}} cm², which is an exact integer.",
        markScheme: [
          {
            point: "Simplifies sqrt(20) = 2*sqrt(5), sqrt(80) = 4*sqrt(5), and sqrt(45) = 3*sqrt(5)",
            keywords: ["2*sqrt(5)", "4*sqrt(5)", "3*sqrt(5)"],
          },
          {
            point: "Finds sum of parallel sides 6*sqrt(5) and height 2*sqrt(5)",
            keywords: ["6*sqrt(5)", "6 sqrt(5)", "6√5"],
          },
          {
            point: "Substitutes into trapezium area formula 1/2 * (6*sqrt(5)) * (2*sqrt(5)) = 6 * 5",
            keywords: ["6 * 5", "1/2", "3*sqrt(5) * 2*sqrt(5)"],
          },
          {
            point: "Evaluates accurately to conclude exact integer area is 30 cm²",
            keywords: ["30"],
          },
        ],
        commonError:
          "Forgetting the factor of 1/2 in the trapezium area formula (giving 60 cm²), or attempting to add inside square roots (√20 + √80 = √100).",
        difficulty: "challenge",
        guideRef: "surds-simplifying-expanding",
        hints: [
          "Rewrite {{sqrt(20)}}, {{sqrt(80)}}, and {{sqrt(45)}} as multiples of {{sqrt(5)}} first.",
          "Add the parallel sides (notice {{+3}} and {{-3}} cancel!) and simplify the height into a single multiple of {{sqrt(5)}}.",
          "Substitute both into {{Area = (1/2)(a + b)h}} and use {{sqrt(5) * sqrt(5) = 5}}.",
        ],
      },
      {
        kind: "written",
        id: "number-bounds-surds-p4-q09",
        question:
          "Show clear algebraic working to solve the equation {{(4 - sqrt(6))x = 18 - 2*sqrt(6)}}, giving {{x}} in the form {{a + b*sqrt(6)}}, where {{a}} and {{b}} are integers.",
        marks: 4,
        modelAnswer:
          "Rearrange for {{x}}: {{x = (18 - 2*sqrt(6)) / (4 - sqrt(6))}}. Multiply numerator and denominator by the conjugate {{(4 + sqrt(6))}}. The denominator is {{4^2 - (sqrt(6))^2 = 16 - 6 = 10}}. The numerator expands to {{(18 - 2*sqrt(6))(4 + sqrt(6)) = 72 + 18*sqrt(6) - 8*sqrt(6) - 2(6) = 60 + 10*sqrt(6)}}. Dividing both terms by {{10}} gives {{x = 6 + sqrt(6)}}.",
        markScheme: [
          {
            point: "Isolates x as a fraction and multiplies numerator and denominator by conjugate (4 + sqrt(6)) (or substitutes x = a + b√6 and expands (4 − √6)(a + b√6))",
            keywords: ["4 + sqrt(6)", "4 + √6", "conjugate"],
          },
          {
            point: "Evaluates rationalised denominator via difference of two squares: 16 − 6 = 10 (or compares integer parts: 4a − 6b = 18)",
            keywords: ["16 - 6", "= 10", "/ 10"],
          },
          {
            point: "Expands numerator accurately to 60 + 10*sqrt(6) (or compares surd parts: 4b − a = −2)",
            keywords: ["60 + 10", "72 + 18"],
          },
          {
            point: "Divides both numerator terms by 10 to obtain x = 6 + sqrt(6) (or solves to get a = 6, b = 1)",
            keywords: ["6 + sqrt(6)", "6 + √6"],
          },
        ],
        commonError:
          "Writing (−2√6)(+√6) = +12 instead of −12 (getting 84 + 10√6 on top), or dividing only 60 by 10 to leave 6 + 10√6.",
        difficulty: "core",
        guideRef: "rationalising-denominators",
        hints: [
          "Isolate {{x}} as a fraction, then multiply numerator and denominator by the conjugate {{(4 + sqrt(6))}}.",
          "Expand the top to {{60 + 10*sqrt(6)}} and divide BOTH terms by {{16 - 6 = 10}}.",
        ],
      },
      {
        kind: "written",
        id: "number-bounds-surds-p4-q10",
        question:
          "Given that {{u = 4 + sqrt(15)}}, show clear algebraic working to: (a) express {{1 / u}} in the form {{a + b*sqrt(15)}}, and (b) find the exact value of {{u^2 - 1 / u^2}} in the form {{k*sqrt(15)}}, where {{a}}, {{b}}, and {{k}} are integers.",
        marks: 5,
        modelAnswer:
          "(a) Rationalise {{1 / u = 1 / (4 + sqrt(15))}} by multiplying top and bottom by the conjugate {{(4 - sqrt(15))}}: the denominator is {{4^2 - (sqrt(15))^2 = 16 - 15 = 1}}, so {{1 / u = 4 - sqrt(15)}}. (b) Using difference of two squares, {{u + 1 / u = (4 + sqrt(15)) + (4 - sqrt(15)) = 8}} and {{u - 1 / u = (4 + sqrt(15)) - (4 - sqrt(15)) = 2*sqrt(15)}}. Therefore {{u^2 - 1 / u^2 = (u + 1 / u)(u - 1 / u) = 8 * 2*sqrt(15) = 16*sqrt(15)}}.",
        markScheme: [
          {
            point: "Multiplies 1 / (4 + sqrt(15)) top and bottom by conjugate (4 − sqrt(15)) with denominator 16 − 15 = 1",
            keywords: ["16 - 15", "conjugate"],
          },
          {
            point: "States exact simplified reciprocal 1 / u = 4 − sqrt(15)",
            keywords: ["4 - sqrt(15)", "4 - √15"],
          },
          {
            point: "Finds u + 1/u = 8 and u − 1/u = 2*sqrt(15) (or expands u^2 = 31 + 8*sqrt(15))",
            keywords: ["= 8", "31 + 8"],
          },
          {
            point: "Applies (u + 1/u)(u − 1/u) = 8 * 2*sqrt(15) (or subtracts (31 + 8*sqrt(15)) − (31 − 8*sqrt(15)))",
            keywords: ["2*sqrt(15)", "2 sqrt(15)", "31 - 8"],
          },
          {
            point: "Concludes exact simplified value 16*sqrt(15)",
            keywords: ["16*sqrt(15)", "16 sqrt(15)", "16√15"],
          },
        ],
        commonError:
          "Dropping brackets in (4 + √15) − (4 − √15) to get 0 instead of 2√15, or forgetting to include middle terms when squaring (4 ± √15)².",
        difficulty: "challenge",
        guideRef: "rationalising-denominators",
        hints: [
          "For (a), multiply {{1 / (4 + sqrt(15))}} top and bottom by {{(4 - sqrt(15))}} — notice {{4^2 - 15 = 1}}!",
          "For (b), factorise {{u^2 - 1 / u^2 = (u + 1 / u)(u - 1 / u)}} (or expand {{u^2}} and {{(1 / u)^2}} separately).",
          "Keep brackets around {{(4 - sqrt(15))}} when subtracting so {{-(-sqrt(15)) = +sqrt(15)}}.",
        ],
      },
    ],
  },
];
