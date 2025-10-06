export type ProblemType = "derivative" | "integral"
export type Difficulty = "easy" | "medium" | "hard"

export interface Problem {
  type: ProblemType
  question: string
  answer: string
  solution: string[]
}

const easyDerivativeProblems = [
  {
    question: "d/dx(x³)",
    answer: "3x^2",
    solution: ["ใช้กฎ Power Rule: d/dx(xⁿ) = n·xⁿ⁻¹", "d/dx(x³) = 3·x³⁻¹ = 3x²"],
  },
  {
    question: "d/dx(x⁴)",
    answer: "4x^3",
    solution: ["ใช้กฎ Power Rule: d/dx(xⁿ) = n·xⁿ⁻¹", "d/dx(x⁴) = 4·x⁴⁻¹ = 4x³"],
  },
  {
    question: "d/dx(2x³)",
    answer: "6x^2",
    solution: ["ใช้กฎ Power Rule: d/dx(axⁿ) = a·n·xⁿ⁻¹", "d/dx(2x³) = 2·3·x³⁻¹ = 6x²"],
  },
  {
    question: "d/dx(5x²)",
    answer: "10x",
    solution: ["ใช้กฎ Power Rule: d/dx(axⁿ) = a·n·xⁿ⁻¹", "d/dx(5x²) = 5·2·x²⁻¹ = 10x"],
  },
  {
    question: "d/dx(x² + x)",
    answer: "2x+1",
    solution: ["ใช้กฎ Sum Rule: หาอนุพันธ์แต่ละพจน์แยกกัน", "d/dx(x²) = 2x", "d/dx(x) = 1", "ดังนั้น d/dx(x² + x) = 2x + 1"],
  },
  {
    question: "d/dx(3x² + 2x)",
    answer: "6x+2",
    solution: ["ใช้กฎ Sum Rule: หาอนุพันธ์แต่ละพจน์แยกกัน", "d/dx(3x²) = 6x", "d/dx(2x) = 2", "ดังนั้น d/dx(3x² + 2x) = 6x + 2"],
  },
  {
    question: "d/dx(x³ - 2x)",
    answer: "3x^2-2",
    solution: [
      "ใช้กฎ Sum Rule: หาอนุพันธ์แต่ละพจน์แยกกัน",
      "d/dx(x³) = 3x²",
      "d/dx(-2x) = -2",
      "ดังนั้น d/dx(x³ - 2x) = 3x² - 2",
    ],
  },
  {
    question: "d/dx(4x³ + 5)",
    answer: "12x^2",
    solution: [
      "ใช้กฎ Sum Rule และ Constant Rule",
      "d/dx(4x³) = 12x²",
      "d/dx(5) = 0 (อนุพันธ์ของค่าคงที่เป็น 0)",
      "ดังนั้น d/dx(4x³ + 5) = 12x²",
    ],
  },
]

const mediumDerivativeProblems = [
  {
    question: "d/dx(x⁵)",
    answer: "5x^4",
    solution: ["ใช้กฎ Power Rule: d/dx(xⁿ) = n·xⁿ⁻¹", "d/dx(x⁵) = 5·x⁵⁻¹ = 5x⁴"],
  },
  {
    question: "d/dx(x⁴ + 3x² - 5x)",
    answer: "4x^3+6x-5",
    solution: [
      "ใช้กฎ Sum Rule: หาอนุพันธ์แต่ละพจน์แยกกัน",
      "d/dx(x⁴) = 4x³",
      "d/dx(3x²) = 6x",
      "d/dx(-5x) = -5",
      "ดังนั้น d/dx(x⁴ + 3x² - 5x) = 4x³ + 6x - 5",
    ],
  },
  {
    question: "d/dx(2x⁴ - x³ + 4x)",
    answer: "8x^3-3x^2+4",
    solution: [
      "ใช้กฎ Sum Rule: หาอนุพันธ์แต่ละพจน์แยกกัน",
      "d/dx(2x⁴) = 8x³",
      "d/dx(-x³) = -3x²",
      "d/dx(4x) = 4",
      "ดังนั้น d/dx(2x⁴ - x³ + 4x) = 8x³ - 3x² + 4",
    ],
  },
  {
    question: "d/dx(x·x²)",
    answer: "3x^2",
    solution: [
      "ใช้กฎ Product Rule: d/dx(u·v) = u'·v + u·v'",
      "ให้ u = x, v = x²",
      "u' = 1, v' = 2x",
      "d/dx(x·x²) = 1·x² + x·2x = x² + 2x² = 3x²",
      "หรือทำให้ง่ายก่อน: x·x² = x³, ดังนั้น d/dx(x³) = 3x²",
    ],
  },
  {
    question: "d/dx(3x⁴ + 2x³ - x² + 7)",
    answer: "12x^3+6x^2-2x",
    solution: [
      "ใช้กฎ Sum Rule: หาอนุพันธ์แต่ละพจน์แยกกัน",
      "d/dx(3x⁴) = 12x³",
      "d/dx(2x³) = 6x²",
      "d/dx(-x²) = -2x",
      "d/dx(7) = 0",
      "ดังนั้น d/dx(3x⁴ + 2x³ - x² + 7) = 12x³ + 6x² - 2x",
    ],
  },
  {
    question: "d/dx(x² · 2x)",
    answer: "6x^2",
    solution: [
      "ใช้กฎ Product Rule: d/dx(u·v) = u'·v + u·v'",
      "ให้ u = x², v = 2x",
      "u' = 2x, v' = 2",
      "d/dx(x²·2x) = 2x·2x + x²·2 = 4x² + 2x² = 6x²",
    ],
  },
  {
    question: "d/dx(1/x)",
    answer: "-1/x^2",
    solution: ["เขียนใหม่เป็น x⁻¹", "ใช้กฎ Power Rule: d/dx(x⁻¹) = -1·x⁻¹⁻¹ = -1·x⁻² = -1/x²"],
  },
  {
    question: "d/dx(x⁶ - 2x⁴ + 3x²)",
    answer: "6x^5-8x^3+6x",
    solution: [
      "ใช้กฎ Sum Rule: หาอนุพันธ์แต่ละพจน์แยกกัน",
      "d/dx(x⁶) = 6x⁵",
      "d/dx(-2x⁴) = -8x³",
      "d/dx(3x²) = 6x",
      "ดังนั้น d/dx(x⁶ - 2x⁴ + 3x²) = 6x⁵ - 8x³ + 6x",
    ],
  },
]

const hardDerivativeProblems = [
  {
    question: "d/dx((x+1)²)",
    answer: "2x+2",
    solution: [
      "ใช้กฎ Chain Rule: d/dx(f(g(x))) = f'(g(x))·g'(x)",
      "ให้ u = x+1, ดังนั้น (x+1)² = u²",
      "d/dx(u²) = 2u·du/dx = 2(x+1)·1 = 2x + 2",
      "หรือกระจายก่อน: (x+1)² = x² + 2x + 1, ดังนั้น d/dx = 2x + 2",
    ],
  },
  {
    question: "d/dx((2x-3)²)",
    answer: "8x-12",
    solution: [
      "ใช้กฎ Chain Rule: d/dx(u²) = 2u·du/dx",
      "ให้ u = 2x-3, du/dx = 2",
      "d/dx((2x-3)²) = 2(2x-3)·2 = 4(2x-3) = 8x - 12",
    ],
  },
  {
    question: "d/dx(sin(x))",
    answer: "cos(x)",
    solution: ["ใช้กฎอนุพันธ์ของฟังก์ชันตรีโกณมิติ", "d/dx(sin(x)) = cos(x)"],
  },
  {
    question: "d/dx(cos(x))",
    answer: "-sin(x)",
    solution: ["ใช้กฎอนุพันธ์ของฟังก์ชันตรีโกณมิติ", "d/dx(cos(x)) = -sin(x)"],
  },
  {
    question: "d/dx(x² + sin(x))",
    answer: "2x+cos(x)",
    solution: ["ใช้กฎ Sum Rule", "d/dx(x²) = 2x", "d/dx(sin(x)) = cos(x)", "ดังนั้น d/dx(x² + sin(x)) = 2x + cos(x)"],
  },
  {
    question: "d/dx(e^x)",
    answer: "e^x",
    solution: ["ใช้กฎอนุพันธ์ของฟังก์ชันเอกซ์โพเนนเชียล", "d/dx(e^x) = e^x"],
  },
  {
    question: "d/dx(ln(x))",
    answer: "1/x",
    solution: ["ใช้กฎอนุพันธ์ของฟังก์ชันลอการิทึม", "d/dx(ln(x)) = 1/x"],
  },
  {
    question: "d/dx(x·sin(x))",
    answer: "sin(x)+xcos(x)",
    solution: [
      "ใช้กฎ Product Rule: d/dx(u·v) = u'·v + u·v'",
      "ให้ u = x, v = sin(x)",
      "u' = 1, v' = cos(x)",
      "d/dx(x·sin(x)) = 1·sin(x) + x·cos(x) = sin(x) + xcos(x)",
    ],
  },
  {
    question: "d/dx(x²·e^x)",
    answer: "2xe^x+x^2e^x",
    solution: [
      "ใช้กฎ Product Rule: d/dx(u·v) = u'·v + u·v'",
      "ให้ u = x², v = e^x",
      "u' = 2x, v' = e^x",
      "d/dx(x²·e^x) = 2x·e^x + x²·e^x",
    ],
  },
  {
    question: "d/dx(sin(2x))",
    answer: "2cos(2x)",
    solution: [
      "ใช้กฎ Chain Rule: d/dx(sin(u)) = cos(u)·du/dx",
      "ให้ u = 2x, du/dx = 2",
      "d/dx(sin(2x)) = cos(2x)·2 = 2cos(2x)",
    ],
  },
]

const easyIntegralProblems = [
  {
    question: "∫ x² dx",
    answer: "x^3/3+c",
    solution: ["ใช้กฎ Power Rule สำหรับอินทิกรัล: ∫ xⁿ dx = xⁿ⁺¹/(n+1) + C", "∫ x² dx = x²⁺¹/(2+1) + C", "= x³/3 + C"],
  },
  {
    question: "∫ x³ dx",
    answer: "x^4/4+c",
    solution: ["ใช้กฎ Power Rule สำหรับอินทิกรัล: ∫ xⁿ dx = xⁿ⁺¹/(n+1) + C", "∫ x³ dx = x³⁺¹/(3+1) + C", "= x⁴/4 + C"],
  },
  {
    question: "∫ 2x dx",
    answer: "x^2+c",
    solution: ["ใช้กฎ Constant Multiple: ∫ a·f(x) dx = a·∫ f(x) dx", "∫ 2x dx = 2·∫ x dx = 2·(x²/2) + C", "= x² + C"],
  },
  {
    question: "∫ 3x² dx",
    answer: "x^3+c",
    solution: ["ใช้กฎ Constant Multiple: ∫ a·f(x) dx = a·∫ f(x) dx", "∫ 3x² dx = 3·∫ x² dx = 3·(x³/3) + C", "= x³ + C"],
  },
  {
    question: "∫ (x + 1) dx",
    answer: "x^2/2+x+c",
    solution: ["ใช้กฎ Sum Rule: อินทิเกรตแต่ละพจน์แยกกัน", "∫ x dx = x²/2", "∫ 1 dx = x", "ดังนั้น ∫ (x + 1) dx = x²/2 + x + C"],
  },
  {
    question: "∫ (2x + 3) dx",
    answer: "x^2+3x+c",
    solution: ["ใช้กฎ Sum Rule: อินทิเกรตแต่ละพจน์แยกกัน", "∫ 2x dx = x²", "∫ 3 dx = 3x", "ดังนั้น ∫ (2x + 3) dx = x² + 3x + C"],
  },
  {
    question: "∫ (x² + x) dx",
    answer: "x^3/3+x^2/2+c",
    solution: [
      "ใช้กฎ Sum Rule: อินทิเกรตแต่ละพจน์แยกกัน",
      "∫ x² dx = x³/3",
      "∫ x dx = x²/2",
      "ดังนั้น ∫ (x² + x) dx = x³/3 + x²/2 + C",
    ],
  },
  {
    question: "∫ 4x³ dx",
    answer: "x^4+c",
    solution: ["ใช้กฎ Constant Multiple: ∫ a·f(x) dx = a·∫ f(x) dx", "∫ 4x³ dx = 4·∫ x³ dx = 4·(x⁴/4) + C", "= x⁴ + C"],
  },
]

const mediumIntegralProblems = [
  {
    question: "∫ x⁴ dx",
    answer: "x^5/5+c",
    solution: ["ใช้กฎ Power Rule สำหรับอินทิกรัล: ∫ xⁿ dx = xⁿ⁺¹/(n+1) + C", "∫ x⁴ dx = x⁴⁺¹/(4+1) + C", "= x⁵/5 + C"],
  },
  {
    question: "∫ (3x² + 2x) dx",
    answer: "x^3+x^2+c",
    solution: [
      "ใช้กฎ Sum Rule: อินทิเกรตแต่ละพจน์แยกกัน",
      "∫ 3x² dx = x³",
      "∫ 2x dx = x²",
      "ดังนั้น ∫ (3x² + 2x) dx = x³ + x² + C",
    ],
  },
  {
    question: "∫ (x³ + 2x² - x) dx",
    answer: "x^4/4+2x^3/3-x^2/2+c",
    solution: [
      "ใช้กฎ Sum Rule: อินทิเกรตแต่ละพจน์แยกกัน",
      "∫ x³ dx = x⁴/4",
      "∫ 2x² dx = 2x³/3",
      "∫ -x dx = -x²/2",
      "ดังนั้น ∫ (x³ + 2x² - x) dx = x⁴/4 + 2x³/3 - x²/2 + C",
    ],
  },
  {
    question: "∫ (4x³ - 3x² + 2x) dx",
    answer: "x^4-x^3+x^2+c",
    solution: [
      "ใช้กฎ Sum Rule: อินทิเกรตแต่ละพจน์แยกกัน",
      "∫ 4x³ dx = x⁴",
      "∫ -3x² dx = -x³",
      "∫ 2x dx = x²",
      "ดังนั้น ∫ (4x³ - 3x² + 2x) dx = x⁴ - x³ + x² + C",
    ],
  },
  {
    question: "∫ (x⁴ + x³) dx",
    answer: "x^5/5+x^4/4+c",
    solution: [
      "ใช้กฎ Sum Rule: อินทิเกรตแต่ละพจน์แยกกัน",
      "∫ x⁴ dx = x⁵/5",
      "∫ x³ dx = x⁴/4",
      "ดังนั้น ∫ (x⁴ + x³) dx = x⁵/5 + x⁴/4 + C",
    ],
  },
  {
    question: "∫ (2x³ + 3x² - 4x + 5) dx",
    answer: "x^4/2+x^3-2x^2+5x+c",
    solution: [
      "ใช้กฎ Sum Rule: อินทิเกรตแต่ละพจน์แยกกัน",
      "∫ 2x³ dx = x⁴/2",
      "∫ 3x² dx = x³",
      "∫ -4x dx = -2x²",
      "∫ 5 dx = 5x",
      "ดังนั้น ∫ (2x³ + 3x² - 4x + 5) dx = x⁴/2 + x³ - 2x² + 5x + C",
    ],
  },
  {
    question: "∫ 1/x² dx",
    answer: "-1/x+c",
    solution: ["เขียนใหม่เป็น x⁻²", "ใช้กฎ Power Rule: ∫ x⁻² dx = x⁻²⁺¹/(-2+1) + C", "= x⁻¹/(-1) + C = -1/x + C"],
  },
  {
    question: "∫ x⁵ dx",
    answer: "x^6/6+c",
    solution: ["ใช้กฎ Power Rule สำหรับอินทิกรัล", "∫ x⁵ dx = x⁵⁺¹/(5+1) + C = x⁶/6 + C"],
  },
]

const hardIntegralProblems = [
  {
    question: "∫ cos(x) dx",
    answer: "sin(x)+c",
    solution: ["ใช้กฎอินทิกรัลของฟังก์ชันตรีโกณมิติ", "∫ cos(x) dx = sin(x) + C"],
  },
  {
    question: "∫ sin(x) dx",
    answer: "-cos(x)+c",
    solution: ["ใช้กฎอินทิกรัลของฟังก์ชันตรีโกณมิติ", "∫ sin(x) dx = -cos(x) + C"],
  },
  {
    question: "∫ e^x dx",
    answer: "e^x+c",
    solution: ["ใช้กฎอินทิกรัลของฟังก์ชันเอกซ์โพเนนเชียล", "∫ e^x dx = e^x + C"],
  },
  {
    question: "∫ 1/x dx",
    answer: "ln(x)+c",
    solution: ["ใช้กฎอินทิกรัลของฟังก์ชันลอการิทึม", "∫ 1/x dx = ln|x| + C"],
  },
  {
    question: "∫ (x³ + cos(x)) dx",
    answer: "x^4/4+sin(x)+c",
    solution: [
      "ใช้กฎ Sum Rule",
      "∫ x³ dx = x⁴/4",
      "∫ cos(x) dx = sin(x)",
      "ดังนั้น ∫ (x³ + cos(x)) dx = x⁴/4 + sin(x) + C",
    ],
  },
  {
    question: "∫ (e^x + x²) dx",
    answer: "e^x+x^3/3+c",
    solution: ["ใช้กฎ Sum Rule", "∫ e^x dx = e^x", "∫ x² dx = x³/3", "ดังนั้น ∫ (e^x + x²) dx = e^x + x³/3 + C"],
  },
  {
    question: "∫ (sin(x) + e^x) dx",
    answer: "-cos(x)+e^x+c",
    solution: [
      "ใช้กฎ Sum Rule",
      "∫ sin(x) dx = -cos(x)",
      "∫ e^x dx = e^x",
      "ดังนั้น ∫ (sin(x) + e^x) dx = -cos(x) + e^x + C",
    ],
  },
  {
    question: "∫ (2x + 1/x) dx",
    answer: "x^2+ln(x)+c",
    solution: ["ใช้กฎ Sum Rule", "∫ 2x dx = x²", "∫ 1/x dx = ln|x|", "ดังนั้น ∫ (2x + 1/x) dx = x² + ln|x| + C"],
  },
  {
    question: "∫ (x² + e^x + sin(x)) dx",
    answer: "x^3/3+e^x-cos(x)+c",
    solution: [
      "ใช้กฎ Sum Rule",
      "∫ x² dx = x³/3",
      "∫ e^x dx = e^x",
      "∫ sin(x) dx = -cos(x)",
      "ดังนั้น ∫ (x² + e^x + sin(x)) dx = x³/3 + e^x - cos(x) + C",
    ],
  },
  {
    question: "∫ sec²(x) dx",
    answer: "tan(x)+c",
    solution: ["ใช้กฎอินทิกรัลของฟังก์ชันตรีโกณมิติ", "∫ sec²(x) dx = tan(x) + C"],
  },
]

export function generateProblem(difficulty: Difficulty = "medium"): Problem {
  const type: ProblemType = Math.random() < 0.5 ? "derivative" : "integral"

  let problemSet: typeof easyDerivativeProblems

  if (type === "derivative") {
    if (difficulty === "easy") {
      problemSet = easyDerivativeProblems
    } else if (difficulty === "medium") {
      problemSet = mediumDerivativeProblems
    } else {
      problemSet = hardDerivativeProblems
    }
  } else {
    if (difficulty === "easy") {
      problemSet = easyIntegralProblems
    } else if (difficulty === "medium") {
      problemSet = mediumIntegralProblems
    } else {
      problemSet = hardIntegralProblems
    }
  }

  const problem = problemSet[Math.floor(Math.random() * problemSet.length)]
  return { type, ...problem }
}
