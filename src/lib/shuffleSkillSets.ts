import type { SkillTestSet } from "@/data/engPronunciation";

function fnv1a(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Deterministically shuffles all questions across all test sets within a single
 * English skill (chuyên đề), redistributing them into the original test buckets
 * while preserving each set's question count and keeping skills isolated.
 */
export function shuffleSkillTestSets(
  sets: SkillTestSet[],
  seed: string
): SkillTestSet[] {
  const pool = sets.flatMap((s) => s.questions);
  const rand = mulberry32(fnv1a(seed));

  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }

  let offset = 0;
  return sets.map((s) => {
    const count = s.questions.length;
    const chunk = pool.slice(offset, offset + count);
    offset += count;

    const cleanTitle = s.title.replace(/\s*\([^)]*Câu[^)]*\)/gi, "").trim();
    const cleanDesc =
      s.skill === "dictionary"
        ? `${count} câu điền cụm từ từ điển được đảo trộn trong chuyên đề.`
        : s.description;

    return {
      ...s,
      title: cleanTitle,
      description: cleanDesc,
      questions: chunk,
    };
  });
}
