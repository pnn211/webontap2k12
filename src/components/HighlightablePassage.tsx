"use client";

import { Highlighter, Trash2 } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

export type HighlightColor = "yellow" | "green" | "pink";

interface HighlightRange {
  id: string;
  paragraphIdx: number;
  start: number;
  end: number;
  color: HighlightColor;
}

const COLOR_STYLES: Record<HighlightColor, { bg: string; swatch: string; label: string }> = {
  yellow: {
    bg: "bg-amber-200/85 text-slate-950 dark:bg-amber-400/45 dark:text-amber-50",
    swatch: "bg-amber-300 border-amber-500",
    label: "Vàng",
  },
  green: {
    bg: "bg-emerald-200/85 text-slate-950 dark:bg-emerald-400/40 dark:text-emerald-50",
    swatch: "bg-emerald-300 border-emerald-500",
    label: "Xanh lá",
  },
  pink: {
    bg: "bg-rose-200/85 text-slate-950 dark:bg-rose-400/40 dark:text-rose-50",
    swatch: "bg-rose-300 border-rose-500",
    label: "Hồng",
  },
};

function mergeParagraphRanges(ranges: HighlightRange[]): HighlightRange[] {
  const sorted = [...ranges].sort((a, b) => a.start - b.start || a.end - b.end);
  const result: HighlightRange[] = [];
  for (const r of sorted) {
    if (r.end <= r.start) continue;
    const prev = result[result.length - 1];
    if (prev && r.start < prev.end) {
      // Avoid overlapping marks; keep the newer one clipped cleanly
      if (r.end > prev.end) {
        result.push({ ...r, start: prev.end });
      }
    } else {
      result.push(r);
    }
  }
  return result;
}

function getTextOffsetInParagraph(container: HTMLElement, node: Node, offset: number): number | null {
  if (!container.contains(node)) return null;
  const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
  let total = 0;
  let current = walker.nextNode();
  while (current) {
    if (current === node) {
      return total + offset;
    }
    total += current.textContent?.length || 0;
    current = walker.nextNode();
  }
  return null;
}

export function HighlightablePassage({
  storageKey,
  title,
  passage,
  className = "",
}: {
  storageKey: string;
  title?: string;
  passage: string;
  className?: string;
}) {
  const paragraphs = useMemo(
    () =>
      passage
        .split(/\n{2,}/)
        .map((p) => p.trim())
        .filter(Boolean),
    [passage]
  );

  const [activeColor, setActiveColor] = useState<HighlightColor>("yellow");
  const [highlights, setHighlights] = useState<HighlightRange[]>([]);
  const [hint, setHint] = useState<string | null>(null);
  const paragraphRefs = useRef<(HTMLParagraphElement | null)[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(`v10_hl_${storageKey}`);
      if (raw) {
        const parsed = JSON.parse(raw) as HighlightRange[];
        if (Array.isArray(parsed)) setHighlights(parsed);
        else setHighlights([]);
      } else {
        setHighlights([]);
      }
    } catch {
      setHighlights([]);
    }
  }, [storageKey]);

  const persist = useCallback(
    (next: HighlightRange[]) => {
      setHighlights(next);
      try {
        window.localStorage.setItem(`v10_hl_${storageKey}`, JSON.stringify(next));
      } catch {}
    },
    [storageKey]
  );

  const applySelectionHighlight = useCallback(
    (colorOverride?: HighlightColor) => {
      const sel = window.getSelection();
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) {
        setHint("Hãy bôi đen một đoạn chữ trong bài đọc rồi bấm nút Highlight.");
        window.setTimeout(() => setHint(null), 2600);
        return;
      }

      const range = sel.getRangeAt(0);
      const color = colorOverride ?? activeColor;
      const newItems: HighlightRange[] = [];

      paragraphs.forEach((text, pIdx) => {
        const el = paragraphRefs.current[pIdx];
        if (!el || !range.intersectsNode(el)) return;

        const startOffset = el.contains(range.startContainer)
          ? getTextOffsetInParagraph(el, range.startContainer, range.startOffset)
          : 0;
        const endOffset = el.contains(range.endContainer)
          ? getTextOffsetInParagraph(el, range.endContainer, range.endOffset)
          : text.length;

        if (startOffset === null || endOffset === null) return;
        const s = Math.max(0, Math.min(startOffset, endOffset));
        const e = Math.min(text.length, Math.max(startOffset, endOffset));
        if (e > s) {
          newItems.push({
            id: `${Date.now()}-${pIdx}-${s}`,
            paragraphIdx: pIdx,
            start: s,
            end: e,
            color,
          });
        }
      });

      if (newItems.length > 0) {
        persist([...highlights, ...newItems]);
        sel.removeAllRanges();
        setHint(null);
      } else {
        setHint("Chỉ hỗ trợ bôi đen trong nội dung bài đọc.");
        window.setTimeout(() => setHint(null), 2400);
      }
    },
    [activeColor, highlights, paragraphs, persist]
  );

  const removeHighlight = (id: string) => {
    persist(highlights.filter((h) => h.id !== id));
  };

  const clearAll = () => {
    persist([]);
  };

  return (
    <section
      className={`flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm ${className}`}
    >
      {/* Passage header & Highlight toolbar */}
      <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-2 rounded-t-2xl border-b border-[var(--line)] bg-[var(--surface)]/95 px-4 py-3 backdrop-blur-sm sm:px-5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-0.5 text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
          Reading Passage
        </span>

        <div className="flex flex-wrap items-center gap-1.5">
          {(["yellow", "green", "pink"] as HighlightColor[]).map((c) => {
            const active = activeColor === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setActiveColor(c);
                  const sel = window.getSelection();
                  if (sel && !sel.isCollapsed) {
                    applySelectionHighlight(c);
                  }
                }}
                title={`Chọn màu ${COLOR_STYLES[c].label} (bôi đen chữ để tô)`}
                aria-label={`Highlight màu ${COLOR_STYLES[c].label}`}
                className={`h-6 w-6 cursor-pointer rounded-full border-2 transition active:scale-90 ${COLOR_STYLES[c].swatch} ${
                  active ? "scale-110 ring-2 ring-slate-400/50" : "opacity-80 hover:opacity-100"
                }`}
              />
            );
          })}

          <button
            type="button"
            onClick={() => applySelectionHighlight()}
            className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--pill-bg)] px-2.5 text-[11px] font-bold text-[var(--ink)] transition hover:border-amber-400 active:scale-95"
            title="Bôi đen chữ trong bài rồi bấm để tô sáng"
          >
            <Highlighter className="h-3.5 w-3.5 text-amber-500" />
            Highlight
          </button>

          {highlights.length > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="inline-flex h-7 cursor-pointer items-center gap-1 rounded-full border border-rose-200 px-2.5 text-[11px] font-bold text-rose-600 transition hover:bg-rose-50 dark:border-rose-900 dark:text-rose-300 dark:hover:bg-rose-950/40"
              title="Xóa toàn bộ highlight"
            >
              <Trash2 className="h-3 w-3" />
              Xóa ({highlights.length})
            </button>
          )}
        </div>
      </div>

      {/* Hint line */}
      {hint ? (
        <p className="border-b border-amber-200 bg-amber-50 px-5 py-1.5 text-[11px] font-semibold text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200">
          {hint}
        </p>
      ) : (
        <p className="border-b border-[var(--line)] bg-[var(--bg)]/60 px-5 py-1.5 text-[11px] text-[var(--muted)]">
          Bôi đen chữ rồi bấm <strong>Highlight</strong> (hoặc chấm màu) để đánh dấu. Bấm vào đoạn đã tô để xóa.
        </p>
      )}

      {/* Scrollable passage body */}
      <div className="space-y-4 p-5 sm:p-6">
        {title && (
          <h2 className="text-lg font-black leading-snug text-[var(--ink)] sm:text-xl">
            {title}
          </h2>
        )}

        <div className="space-y-3.5 text-[14.5px] leading-[1.85] text-[var(--ink)]/95 select-text sm:text-[15.5px]">
          {paragraphs.map((text, pIdx) => {
            const pRanges = mergeParagraphRanges(
              highlights.filter((h) => h.paragraphIdx === pIdx)
            );
            const parts: React.ReactNode[] = [];
            let cursor = 0;

            for (const r of pRanges) {
              if (r.start > cursor) {
                parts.push(
                  <span key={`t-${cursor}`}>{text.slice(cursor, r.start)}</span>
                );
              }
              parts.push(
                <mark
                  key={r.id}
                  onClick={() => removeHighlight(r.id)}
                  title="Bấm để bỏ highlight"
                  className={`cursor-pointer rounded px-0.5 transition hover:opacity-75 ${COLOR_STYLES[r.color].bg}`}
                >
                  {text.slice(r.start, r.end)}
                </mark>
              );
              cursor = r.end;
            }
            if (cursor < text.length) {
              parts.push(<span key={`t-${cursor}`}>{text.slice(cursor)}</span>);
            }

            return (
              <p
                key={pIdx}
                ref={(el) => {
                  paragraphRefs.current[pIdx] = el;
                }}
                className="whitespace-pre-line"
              >
                {parts}
              </p>
            );
          })}
        </div>
      </div>
    </section>
  );
}
