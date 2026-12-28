"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Bookmark,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  Search,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";
import { MATH_SETS, SAMPLE_QUESTIONS } from "@/data/sampleData";
import { MATH_REFERENCE_QUESTIONS, MATH_REFERENCE_SETS } from "@/data/mathExams";
import { MATH_STRUCTURE } from "@/types";
import { MathText } from "@/components/MathText";
import { getBookmarks, toggleBookmark } from "@/lib/storage";

export default function ToanSetPage() {
  const { setId } = useParams<{ setId: string }>();
  const allSets = [...MATH_REFERENCE_SETS, ...MATH_SETS];
  const currentSet = allSets.find((s) => s.id === setId) || allSets[0];

  const [search, setSearch] = useState("");
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const [zoomImg, setZoomImg] = useState<string | null>(null);

  useEffect(() => {
    setBookmarks(getBookmarks());
  }, []);

  const mathQuestions = [
    ...MATH_REFERENCE_QUESTIONS,
    ...SAMPLE_QUESTIONS.filter((q) => q.subject === "toan"),
  ];
  const baseList = currentSet
    ? currentSet.questionIds
        .map((id) => mathQuestions.find((q) => q.id === id))
        .filter((q): q is NonNullable<typeof q> => Boolean(q))
    : [];

  const filtered = baseList.filter((q) => {
    if (!search.trim()) return true;
    const s = search.trim().toLowerCase();
    return (
      q.prompt.toLowerCase().includes(s) ||
      (q.sourceLabel || "").toLowerCase().includes(s)
    );
  });

  const diffBadge = (d: string) =>
    d === "easy"
      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
      : d === "hard"
      ? "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
      : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300";

  const diffLabel = (d: string) =>
    d === "easy" ? "Cơ bản" : d === "hard" ? "Vận dụng cao" : "Vận dụng";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/toan"
          className="inline-flex items-center gap-1 text-sm font-bold text-[var(--muted)] hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-4 w-4" /> Danh sách đề
        </Link>
        <span className="rounded-full bg-[var(--pill-bg)] px-3 py-1 text-xs font-bold">
          {baseList.length} bài tập
        </span>
      </div>

      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
        <span className="inline-block rounded-full bg-red-800 px-3 py-0.5 text-xs font-extrabold text-white">
          {currentSet.label}
        </span>
        <h1 className="mt-2 text-2xl font-black sm:text-3xl">
          {currentSet.title}
        </h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          {currentSet.description}
        </p>
      </div>

      <div className="relative max-w-md">
        <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[var(--muted)]" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm theo từ khóa trong đề..."
          className="h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] pl-10 pr-4 text-sm outline-none focus:border-red-500"
        />
      </div>

      <div className="space-y-4">
        {filtered.map((q) => {
          const struct = MATH_STRUCTURE.find((s) => s.id === q.category);
          const isSaved = bookmarks.includes(q.id);
          const showSol = Boolean(openSolutions[q.id]);
          const showHint = Boolean(openHints[q.id]);

          return (
            <article
              key={q.id}
              className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-red-800 px-3 py-0.5 text-xs font-bold text-white">
                    {struct?.label || "Toán"} {struct ? `(${struct.points})` : ""}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${diffBadge(q.difficulty)}`}
                  >
                    {diffLabel(q.difficulty)}
                  </span>
                  <span className="text-xs text-[var(--muted)]">
                    {q.qtype === "mcq" ? "Trắc nghiệm" : "Tự luận"}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setBookmarks(toggleBookmark(q.id))}
                  className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition ${
                    isSaved
                      ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                      : "bg-[var(--pill-bg)] text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" fill={isSaved ? "currentColor" : "none"} />
                  {isSaved ? "Đã lưu" : "Lưu ôn lại"}
                </button>
              </div>

              <div className="rounded-xl bg-[var(--bg)] p-4">
                <MathText content={q.prompt} className="text-[15px]" />
                {q.promptImages && q.promptImages.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-3">
                    {q.promptImages.map((src, idx) => (
                      <button
                        key={src + idx}
                        type="button"
                        onClick={() => setZoomImg(src)}
                        className="group relative cursor-zoom-in overflow-hidden rounded-xl border border-[var(--line)] bg-white p-1.5 shadow-sm transition hover:border-red-400"
                        title="Bấm để phóng to hình gốc"
                      >
                        <img
                          src={src}
                          alt={`Hình minh họa ${q.id} (${idx + 1})`}
                          className="max-h-72 w-auto max-w-full rounded-lg object-contain"
                          loading="lazy"
                        />
                        <span className="mt-1 block text-center text-[11px] font-semibold text-slate-500 group-hover:text-red-700">
                          Bấm để phóng to
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                {q.hint && (
                  <button
                    type="button"
                    onClick={() => setOpenHints((p) => ({ ...p, [q.id]: !p[q.id] }))}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-800 transition hover:bg-amber-100 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-300"
                  >
                    <Lightbulb className="h-3.5 w-3.5" />
                    {showHint ? "Ẩn gợi ý" : "Gợi ý"}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setOpenSolutions((p) => ({ ...p, [q.id]: !p[q.id] }))}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-red-800 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-red-900"
                >
                  {showSol ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                  {showSol ? "Ẩn lời giải" : "Xem lời giải chi tiết"}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent("ask-ai", {
                        detail: {
                          prompt: `Hãy giải thích từng bước bài Toán này thật dễ hiểu:\n${q.prompt}`,
                        },
                      })
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--pill-bg)] px-3.5 py-2 text-xs font-bold text-[var(--ink)] transition hover:border-red-400"
                >
                  <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                  Hỏi AI câu này
                </button>
              </div>

              {showHint && q.hint && (
                <div className="mt-3 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-sm dark:border-amber-800/50 dark:bg-amber-950/30">
                  <strong className="text-amber-800 dark:text-amber-300">Gợi ý: </strong>
                  <MathText content={q.hint} className="inline" />
                </div>
              )}

              {showSol && (
                <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm dark:border-emerald-800/50 dark:bg-emerald-950/30">
                  <p className="mb-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                    Lời giải chi tiết
                  </p>
                  {q.solutionImage && (
                    <button
                      type="button"
                      onClick={() => setZoomImg(q.solutionImage!)}
                      className="mb-3 block cursor-zoom-in rounded-lg border border-[var(--line)] bg-white p-1"
                    >
                      <img
                        src={q.solutionImage}
                        alt="Ảnh lời giải cắt từ đề"
                        className="max-h-80 max-w-full rounded object-contain"
                      />
                    </button>
                  )}
                  {q.solution && <MathText content={q.solution} />}
                </div>
              )}
            </article>
          );
        })}

        {!filtered.length && (
          <div className="rounded-2xl border border-dashed border-[var(--line)] p-10 text-center text-sm text-[var(--muted)]">
            Không tìm thấy bài tập phù hợp.
          </div>
        )}
      </div>

      {zoomImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setZoomImg(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-auto rounded-2xl bg-white p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={zoomImg}
              alt="Phóng to hình đề thi"
              className="max-h-[82vh] w-auto max-w-full object-contain"
            />
            <button
              type="button"
              onClick={() => setZoomImg(null)}
              className="mt-2 w-full cursor-pointer rounded-xl bg-slate-900 py-2 text-xs font-bold text-white hover:bg-slate-700"
            >
              Đóng ảnh
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
