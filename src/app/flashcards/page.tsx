"use client";

import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import { useEffect, useState } from "react";
import { SAMPLE_DECKS } from "@/data/sampleData";
import { PROGRESS_SYNC_EVENT, getMasteredCards } from "@/lib/storage";

export default function FlashcardsIndexPage() {
  const [mastered, setMastered] = useState<string[]>([]);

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
    </div>
  );
}
