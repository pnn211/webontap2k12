"use client";

import { BookOpen } from "lucide-react";
import type { DictionaryEntry } from "@/types";

function renderBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong
        key={i}
        className="font-black text-slate-950 dark:text-amber-200"
      >
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

export function DictionaryCard({ entry }: { entry: DictionaryEntry }) {
  return (
    <div className="overflow-hidden rounded-2xl border-2 border-teal-600/80 bg-white shadow-md ring-4 ring-teal-500/10 dark:border-amber-400/50 dark:bg-[#1f1e22] dark:ring-amber-400/10">
      {/* Header strip */}
      <div className="flex flex-wrap items-center gap-2.5 border-b-2 border-teal-600/25 bg-teal-50/90 px-4 py-3 dark:border-amber-400/25 dark:bg-[#2b251e] sm:px-5">
        <span className="inline-flex items-center gap-2 text-lg font-black tracking-tight text-teal-950 dark:text-amber-100 sm:text-xl">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-teal-700 text-white shadow-xs dark:bg-amber-400 dark:text-zinc-950">
            <BookOpen className="h-4 w-4" />
          </span>
          {entry.word}
        </span>
        <span className="font-mono text-xs font-bold text-teal-800 dark:text-amber-300/90 sm:text-sm">
          {entry.phonetic}
        </span>
        <span className="ml-auto rounded-full border border-teal-300 bg-white px-2.5 py-0.5 text-[11px] font-bold italic text-teal-800 shadow-2xs dark:border-amber-400/40 dark:bg-black/30 dark:text-amber-200">
          {entry.pos}
        </span>
      </div>

      {/* Definitions & examples with bold collocations */}
      <div className="space-y-3.5 px-4 py-4 text-xs leading-relaxed text-slate-700 dark:text-zinc-300 sm:px-5 sm:text-sm">
        {entry.definitions.map((def, idx) => (
          <div key={idx} className="space-y-2">
            <p className="font-bold text-slate-900 dark:text-zinc-100">
              {renderBold(def.meaning)}
            </p>
            <ul className="list-disc space-y-1.5 pl-5 marker:text-teal-600 dark:marker:text-amber-400">
              {def.examples.map((ex, ei) => (
                <li key={ei}>{renderBold(ex)}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
