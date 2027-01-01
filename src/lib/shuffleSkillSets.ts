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
  const rand = mulberry32(fnv1a(seed));
  const isDictionary = sets[0]?.skill === "dictionary";

  if (isDictionary) {
    // Group dictionary questions by word so each word's pair of questions stays intact
    const groupMap = new Map<string, typeof sets[number]["questions"]>();
    for (const s of sets) {
      for (const q of s.questions) {
        const key = q.dictEntry?.word || q.id;
        const arr = groupMap.get(key) || [];
        arr.push(q);
        groupMap.set(key, arr);
      }
    }
    const groups = Array.from(groupMap.values());
    for (let i = groups.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [groups[i], groups[j]] = [groups[j], groups[i]];
    }

    let groupOffset = 0;
    return sets.map((s) => {
      const targetQuestions = s.questions.length;
      const chunk: typeof s.questions = [];
      const words: string[] = [];
      while (groupOffset < groups.length && chunk.length < targetQuestions) {
        const grp = groups[groupOffset++];
        chunk.push(...grp);
        const w = grp[0]?.dictEntry?.word;
        if (w) words.push(w);
      }
      const cleanTitle = s.title.replace(/\s*\([^)]*Câu[^)]*\)/gi, "").trim();
      const cleanDesc = `${words.length} mục từ: ${words.join(", ")} (${chunk.length} câu điền cụm từ).`;
      return {
        ...s,
        title: cleanTitle,
        description: cleanDesc,
        questions: chunk,
      };
    });
  }

  const pool = sets.flatMap((s) => s.questions);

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

    return {
      ...s,
      title: cleanTitle,
      description: s.description,
      questions: chunk,
    };
  });
}
