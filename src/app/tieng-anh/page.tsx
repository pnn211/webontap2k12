"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookA,
  Headphones,
  Layers,
  SpellCheck2,
  Type,
} from "lucide-react";
import { useEffect, useState } from "react";
import { SAMPLE_DECKS, SAMPLE_QUESTIONS } from "@/data/sampleData";
import { PRONUNCIATION_TESTS } from "@/data/engPronunciation";
import { STRESS_TESTS } from "@/data/engStress";
import { ENGLISH_SKILLS, type EnglishCategory } from "@/types";
import {
  PROGRESS_SYNC_EVENT,
  getAttempts,
  getEnglishProgress,
  getMasteredCards,
} from "@/lib/storage";

const SKILL_META: Record<
  EnglishCategory,
  { color: string; badge: string; icon: typeof BookA }
> = {
  vocabulary: {
    color: "from-emerald-600 to-teal-700",
    badge: "VOCABULARY",
    icon: BookA,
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
  grammar: {
    color: "from-rose-700 to-red-800",
    badge: "GRAMMAR",
    icon: SpellCheck2,
  },
};

export default function TiengAnhPage() {
  const [tab, setTab] = useState<"flashcard" | "chuyen-de">("flashcard");
  const [mastered, setMastered] = useState<string[]>([]);
  const [progress, setProgress] = useState<Record<string, number>>({});
  const [attemptIds, setAttemptIds] = useState<string[]>([]);

  useEffect(() => {
    const load = () => {
      setMastered(getMasteredCards());
      setProgress(getEnglishProgress());
      setAttemptIds(getAttempts().map((a) => a.examId));
    };
    load();
    window.addEventListener(PROGRESS_SYNC_EVENT, load);
    return () => window.removeEventListener(PROGRESS_SYNC_EVENT, load);
  }, []);

  const totalCards = SAMPLE_DECKS.reduce((s, d) => s + d.cards.length, 0);
  const allEng = SAMPLE_QUESTIONS.filter((q) => q.subject === "anh");

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              Tiếng Anh · Tuyển sinh vào 10 TP.HCM
            </span>
            <h1 className="mt-2 text-2xl font-black sm:text-3xl">
              Ôn tập Tiếng Anh toàn diện
            </h1>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Gộp gọn <strong>Flashcard từ vựng ({totalCards} từ · {SAMPLE_DECKS.length} chủ đề)</strong> và{" "}
              <strong>Ôn tập theo chuyên đề (Phát âm, Trọng âm, Từ vựng, Ngữ pháp)</strong>.
            </p>
          </div>

          <div className="flex rounded-full border border-[var(--line)] bg-[var(--pill-bg)] p-1">
            <button
              type="button"
              onClick={() => setTab("flashcard")}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                tab === "flashcard"
                  ? "bg-red-800 text-white shadow-sm"
                  : "text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              Flashcard ({totalCards} từ)
            </button>
            <button
              type="button"
              onClick={() => setTab("chuyen-de")}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                tab === "chuyen-de"
                  ? "bg-red-800 text-white shadow-sm"
                  : "text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              Ôn theo chuyên đề (4)
            </button>
          </div>
        </div>
      </div>

      {tab === "flashcard" ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SAMPLE_DECKS.map((deck) => {
            const done = deck.cards.filter((c) => mastered.includes(c.id)).length;
            const pct = deck.cards.length ? Math.round((done / deck.cards.length) * 100) : 0;

            return (
              <Link
                key={deck.id}
                href={`/flashcards/${deck.id}`}
                className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className={`bg-gradient-to-br ${deck.color} p-5 text-white`}>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider">
                      {deck.topic}
                    </span>
                    <Layers className="h-5 w-5 opacity-80" />
                  </div>
                  <h2 className="mt-4 text-lg font-extrabold leading-snug">{deck.title}</h2>
                </div>

                <div className="p-5">
                  <p className="text-sm text-[var(--muted)]">{deck.description}</p>

                  <div className="mt-4">
                    <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
                      <span>Đã thuộc {done}/{deck.cards.length} từ</span>
                      <span className="text-emerald-700 dark:text-emerald-400">{pct}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[var(--pill-bg)]">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-red-800 group-hover:underline dark:text-amber-300">
                    Bắt đầu học <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ENGLISH_SKILLS.map((sk) => {
            const isTestSkill = sk.id === "pronunciation" || sk.id === "stress";
            const tests =
              sk.id === "pronunciation"
                ? PRONUNCIATION_TESTS
                : sk.id === "stress"
                ? STRESS_TESTS
                : [];
            const qs = isTestSkill
              ? tests.flatMap((t) => t.questions)
              : allEng.filter((q) => q.category === sk.id);
            const correct = qs.filter((q) => progress[q.id] === q.correctIndex).length;
            const pct = qs.length ? Math.round((correct / qs.length) * 100) : 0;
            const mockDone = isTestSkill
              ? tests.filter((t) => attemptIds.includes(t.id)).length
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
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                      {meta.badge}
                    </span>
                    <Icon className="h-5 w-5 opacity-85" />
                  </div>
                  <h2 className="mt-4 text-lg font-extrabold leading-snug">{sk.label}</h2>
                </div>

                <div className="p-5">
                  <p className="min-h-[40px] text-xs leading-relaxed text-[var(--muted)]">
                    {isTestSkill ? "3 Test × 20 câu · Luyện tập & Thực chiến 30p." : sk.desc}
                  </p>

                  <div className="mt-4">
                    <div className="mb-1.5 flex items-center justify-between text-xs font-bold">
                      <span>
                        {isTestSkill
                          ? `Luyện tập: ${correct}/${qs.length} câu`
                          : `Đúng ${correct}/${qs.length} câu`}
                      </span>
                      <span className="text-emerald-700 dark:text-emerald-400">{pct}%</span>
                    </div>
                    <div className="h-2 overflow-hidden rounded-full bg-[var(--pill-bg)]">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    {isTestSkill && (
                      <p className="mt-1.5 text-[11px] font-semibold text-[var(--muted)]">
                        Thực chiến đã nộp: {mockDone}/{tests.length} đề
                      </p>
                    )}
                  </div>

                  <div className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-red-800 group-hover:underline dark:text-amber-300">
                    Mở chuyên đề <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
