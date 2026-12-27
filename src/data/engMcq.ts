import { MCQ_TESTS_PART1 } from "./engMcqPart1";
import { MCQ_TESTS_PART2 } from "./engMcqPart2";
import { shuffleSkillTestSets } from "@/lib/shuffleSkillSets";

export const MCQ_TESTS = shuffleSkillTestSets(
  [...MCQ_TESTS_PART1, ...MCQ_TESTS_PART2],
  "2k12-mcq-shuffled-v1"
);
