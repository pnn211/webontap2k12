"use client";

import Link from "next/link";
import { ArrowRight, Eye, Layers } from "lucide-react";
import { useEffect, useState } from "react";
import { SAMPLE_DECKS } from "@/data/sampleData";
import { PROGRESS_SYNC_EVENT, getMasteredCards } from "@/lib/storage";
import { VocabListModal } from "@/components/VocabListModal";
import type { FlashcardDeck } from "@/types";

export default function FlashcardsIndexPage() {
  const [mastered, setMastered] = useState<string[]>([]);
  const [previewDeck, setPreviewDeck] = useState<FlashcardDeck | null>(null);

  useEffect(() => {
    const load = () => setMastered(getMasteredCards());
    load();
    window.addEventListener(PROGRESS_SYNC_EVENT, load);
    return () => window.removeEventListener(PROGRESS_SYNC_EVENT, load);
  }, []);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
        <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
          Từ vựng theo chủ đề
        </span>
        <h1 className="mt-2 text-2xl font-black sm:text-3xl">Flashcard Tiếng Anh</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Học nhanh từ vựng trọng tâm thi vào 10 TP.HCM bằng thẻ lật 3D, phát âm chuẩn và theo dõi tiến độ đã thuộc.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3">
        {SAMPLE_DECKS.map((deck) => {
          const done = deck.cards.filter((c) => mastered.includes(c.id)).length;
          const pct = deck.cards.length ? Math.round((done / deck.cards.length) * 100) : 0;

          return (
            <article
              key={deck.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <Link
                href={`/flashcards/${deck.id}`}
                className={`block bg-gradient-to-br ${deck.color} p-3 text-white sm:p-4`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                    {deck.topic}
                  </span>
                  <Layers className="h-4 w-4 shrink-0 opacity-85" />
                </div>
                <h2 className="mt-2 line-clamp-2 text-sm font-extrabold leading-snug sm:mt-2.5 sm:text-base">
                  {deck.title}
                </h2>
              </Link>

              <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
                <p className="hidden text-xs text-[var(--muted)] sm:line-clamp-2 sm:block">
                  {deck.description}
                </p>

                <div className="sm:mt-3">
                  <div className="mb-1 flex items-center justify-between text-[11px] font-bold">
                    <span className="truncate">{done}/{deck.cards.length} từ</span>
                    <span className="text-emerald-700 dark:text-emerald-400">{pct}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[var(--pill-bg)]">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5">
                  <button
                    type="button"
                    onClick={() => setPreviewDeck(deck)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 text-[11px] font-bold text-[var(--ink)] transition hover:border-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
                  >
                    <Eye className="h-3 w-3" /> Xem bộ từ
                  </button>

                  <Link
                    href={`/flashcards/${deck.id}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-red-800 hover:underline dark:text-amber-300"
                  >
                    Học ngay <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <VocabListModal
        deck={previewDeck}
        masteredIds={mastered}
        onMasteredChange={setMastered}
        onClose={() => setPreviewDeck(null)}
      />
    </div>
  );
}
