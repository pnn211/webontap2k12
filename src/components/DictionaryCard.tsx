"use client";

import { BookOpen } from "lucide-react";
import type { DictionaryEntry } from "@/types";

export function DictionaryCard({ entry }: { entry: DictionaryEntry }) {
  return (
    <div className="rounded-2xl border-2 border-cyan-200/80 bg-cyan-50/40 p-4 shadow-xs dark:border-cyan-800/60 dark:bg-cyan-950/25 sm:p-5">
      <div className="flex flex-wrap items-baseline gap-2.5 border-b border-cyan-200/80 pb-2.5 dark:border-cyan-800/60">
        <span className="inline-flex items-center gap-1.5 text-lg font-black tracking-tight text-cyan-950 dark:text-cyan-100 sm:text-xl">
          <BookOpen className="h-4 w-4 shrink-0 text-cyan-700 dark:text-cyan-300" />
          {entry.word}
        </span>
        <span className="font-mono text-xs font-semibold text-cyan-800/90 dark:text-cyan-300/90 sm:text-sm">
          {entry.phonetic}
        </span>
        <span className="ml-auto rounded-full bg-cyan-100 px-2.5 py-0.5 text-[11px] font-bold italic text-cyan-800 dark:bg-cyan-900/60 dark:text-cyan-200">
          {entry.pos}
        </span>
      </div>

      <div className="mt-3 space-y-3 text-xs leading-relaxed text-[var(--ink)] sm:text-sm">
        {entry.definitions.map((def, idx) => (
          <div key={idx} className="space-y-1.5">
            <p className="font-semibold text-[var(--ink)]">{def.meaning}</p>
            <ul className="space-y-1 pl-4 text-[var(--ink)]/85 list-disc marker:text-cyan-600 dark:marker:text-cyan-400">
              {def.examples.map((ex, ei) => (
                <li key={ei}>{ex}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
