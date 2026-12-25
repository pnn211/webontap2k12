"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookA,
  BookOpenText,
  FilePenLine,
  Headphones,
  ListChecks,
  PenLine,
  Signpost,
  SpellCheck2,
  Type,
} from "lucide-react";
import { useEffect, useState } from "react";
import { SAMPLE_QUESTIONS } from "@/data/sampleData";
import { PRONUNCIATION_TESTS } from "@/data/engPronunciation";
import { STRESS_TESTS } from "@/data/engStress";
import { MCQ_TESTS } from "@/data/engMcq";
import { SIGN_TESTS } from "@/data/engSigns";
import { READING_TESTS } from "@/data/engReading";
import { CLOZE_TESTS } from "@/data/engCloze";
import { WORDFORM_TESTS } from "@/data/engWordform";
import { DICTIONARY_TESTS } from "@/data/engDictionary";
import { REWRITE_TESTS } from "@/data/engRewrite";
import { ENGLISH_SKILLS, type EnglishCategory } from "@/types";
import { PROGRESS_SYNC_EVENT, getAttempts, getEnglishProgress } from "@/lib/storage";

const SKILL_META: Record<
  EnglishCategory,
  { color: string; badge: string; icon: typeof BookA }
> = {
  multiple_choice: {
    color: "from-amber-600 to-orange-700",
    badge: "MULTIPLE CHOICE",
    icon: ListChecks,
  },
  pronunciation: {
    color: "from-blue-600 to-indigo-700",
    badge: "PRONUNCIATION",
    icon: Headphones,
  },
  stress: {
    color: "from-violet-600 to-purple-700",
    badge: "STRESS",
    icon: Type,
  },
  signs: {
    color: "from-teal-600 to-cyan-700",
    badge: "SIGNS & NOTICES",
    icon: Signpost,
  },
  reading: {
    color: "from-indigo-600 to-blue-700",
    badge: "READING",
    icon: BookOpenText,
  },
  cloze: {
    color: "from-rose-600 to-pink-700",
    badge: "CLOZE TEST",
    icon: FilePenLine,
  },
  wordform: {
    color: "from-orange-600 to-amber-700",
    badge: "WORD FORM",
    icon: PenLine,
  },
  dictionary: {
    color: "from-cyan-600 to-blue-700",
    badge: "DICTIONARY",
    icon: BookA,
  },
  rewrite: {
    color: "from-teal-600 to-emerald-700",
    badge: "REWRITE",
    icon: FilePenLine,
  },
  vocabulary: {
    color: "from-emerald-600 to-teal-700",
    badge: "VOCABULARY",
    icon: BookA,
  },
  grammar: {
    color: "from-rose-700 to-red-800",
    badge: "GRAMMAR",
    icon: SpellCheck2,
  },
};

export default function KiemTraAnhIndexPage() {
  const [progress, setProgress] = useState<Record<string, number>>({});
  const [attemptIds, setAttemptIds] = useState<string[]>([]);

  useEffect(() => {
    const load = () => {
      setProgress(getEnglishProgress());
      setAttemptIds(getAttempts().map((a) => a.examId));
    };
    load();
    window.addEventListener(PROGRESS_SYNC_EVENT, load);
    return () => window.removeEventListener(PROGRESS_SYNC_EVENT, load);
  }, []);

  const allEng = SAMPLE_QUESTIONS.filter((q) => q.subject === "anh");

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
        <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
          Tiếng Anh · {ENGLISH_SKILLS.length} chuyên đề ·{" "}
          {MCQ_TESTS.length +
            PRONUNCIATION_TESTS.length +
            STRESS_TESTS.length +
            SIGN_TESTS.length +
            READING_TESTS.length +
            CLOZE_TESTS.length +
            WORDFORM_TESTS.length +
            DICTIONARY_TESTS.length +
            REWRITE_TESTS.length}{" "}
          đề luyện
        </span>
        <h1 className="mt-2 text-2xl font-black sm:text-3xl">
          Ôn tập theo chuyên đề
        </h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Bài tập được chia nhỏ thành từng <strong>đề ngắn gọn nhẹ</strong> với 2 chế độ: <strong>Luyện tập</strong> (không tính giờ, được hỏi AI) và <strong>Thực chiến 30 phút</strong> (tự lưu điểm vào Tiến độ).
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ENGLISH_SKILLS.map((sk) => {
          const tests =
            sk.id === "multiple_choice"
              ? MCQ_TESTS
              : sk.id === "pronunciation"
              ? PRONUNCIATION_TESTS
              : sk.id === "stress"
              ? STRESS_TESTS
              : sk.id === "signs"
              ? SIGN_TESTS
              : sk.id === "reading"
              ? READING_TESTS
              : sk.id === "cloze"
              ? CLOZE_TESTS
              : sk.id === "wordform"
              ? WORDFORM_TESTS
              : sk.id === "dictionary"
              ? DICTIONARY_TESTS
              : sk.id === "rewrite"
              ? REWRITE_TESTS
              : [];
          const isTestSkill = tests.length > 0;
          const perTest = isTestSkill ? tests[0].questions.length : 0;

          const mockDone = isTestSkill
            ? tests.filter((t) => attemptIds.includes(t.id)).length
            : 0;
          const practicedDone = isTestSkill
            ? tests.filter((t) =>
                t.questions.every((q) => progress[q.id] !== undefined)
              ).length
            : 0;

          const qs = !isTestSkill ? allEng.filter((q) => q.category === sk.id) : [];
          const simpleCorrect = !isTestSkill
            ? qs.filter((q) => progress[q.id] === q.correctIndex).length
            : 0;

          const barPct = isTestSkill
            ? Math.round((Math.max(mockDone, practicedDone) / tests.length) * 100)
            : qs.length
            ? Math.round((simpleCorrect / qs.length) * 100)
            : 0;

          const meta = SKILL_META[sk.id];
          const Icon = meta.icon;

          return (
            <Link
              key={sk.id}
              href={`/kiem-tra-anh/${sk.id}`}
              className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className={`bg-gradient-to-br ${meta.color} p-5 text-white`}>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white/25 px-3 py-0.5 text-xs font-extrabold uppercase tracking-wider">
                    {isTestSkill ? `${tests.length} ĐỀ` : meta.badge}
                  </span>
                  <Icon className="h-5 w-5 opacity-85" />
                </div>
                <h2 className="mt-4 text-xl font-extrabold leading-snug">{sk.label}</h2>
                {isTestSkill && (
                  <p className="mt-1 text-xs font-semibold text-white/85">
                    {tests.length} đề ngắn · ~{perTest} câu/đề · Thực chiến {tests[0].durationMinutes}p
                  </p>
                )}
              </div>

              <div className="p-5">
                <p className="min-h-[38px] text-xs leading-relaxed text-[var(--muted)]">
                  {sk.desc}
                </p>

                <div className="mt-4">
                  <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
                    <span>
                      {isTestSkill
                        ? `Hoàn thành: ${mockDone}/${tests.length} đề`
                        : `Đúng ${simpleCorrect}/${qs.length} câu`}
                    </span>
                    <span className="text-emerald-700 dark:text-emerald-400">{barPct}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-[var(--pill-bg)]">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all"
                      style={{ width: `${barPct}%` }}
                    />
                  </div>
                  {isTestSkill && (
                    <p className="mt-1.5 text-[11px] font-semibold text-[var(--muted)]">
                      Luyện tập xong: {practicedDone}/{tests.length} đề
                    </p>
                  )}
                </div>

                <div className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-red-800 group-hover:underline dark:text-amber-300">
                  {isTestSkill ? `Xem ${tests.length} đề` : "Mở chuyên đề"}{" "}
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
