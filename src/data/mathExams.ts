import { MathExamSet, QuestionItem } from "@/types";
import { MATH_QUESTIONS_CUM_1_2, MATH_SETS_CUM_1_2 } from "./mathCum1to2";
import { MATH_QUESTIONS_CUM_3_4, MATH_SETS_CUM_3_4 } from "./mathCum3to4";

export const MATH_REFERENCE_SETS: MathExamSet[] = [
  ...MATH_SETS_CUM_1_2,
  ...MATH_SETS_CUM_3_4,
];

export const MATH_REFERENCE_QUESTIONS: QuestionItem[] = [
  ...MATH_QUESTIONS_CUM_1_2,
  ...MATH_QUESTIONS_CUM_3_4,
];
