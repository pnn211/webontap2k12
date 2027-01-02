"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { DURATION, EASE, gsap, useGSAP } from "@/lib/gsap";
import {
  ArrowLeft,
  BookOpen,
  Calculator,
  CheckCircle2,
  Clock,
  FileText,
  Search,
  Sparkles,
} from "lucide-react";
import { MATH_REFERENCE_SETS } from "@/data/mathExams";

const ALL_CUMS = Array.from({ length: 16 }, (_, i) => i + 1);

export default function ToanPage() {
  const [selectedCum, setSelectedCum] = useState<number | "all">("all");
  const [search, setSearch] = useState("");
  const toanRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!toanRef.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".math-cum-card",
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: DURATION.base,
            ease: EASE.enter,
            stagger: 0.07,
            clearProps: "transform",
          }
        );
      });
      return () => mm.revert();
    },
    { dependencies: [selectedCum, search], scope: toanRef }
  );

  const filteredSets = useMemo(() => {
    const q = search.trim().toLowerCase();
    return MATH_REFERENCE_SETS.filter((s) => {
      if (selectedCum !== "all" && s.cum !== selectedCum) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.label.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      );
    });
  }, [selectedCum, search]);

  const groupedByCum = useMemo(() => {
    const map = new Map<number, typeof filteredSets>();
    for (const s of filteredSets) {
      const c = s.cum || 0;
      const arr = map.get(c) || [];
      arr.push(s);
      map.set(c, arr);
    }
    return Array.from(map.entries()).sort((a, b) => a[0] - b[0]);
  }, [filteredSets]);

  const readyCums = useMemo(
    () => new Set(MATH_REFERENCE_SETS.map((s) => s.cum).filter(Boolean)),
    []
  );

  return (
    <div ref={toanRef} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--muted)] hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-4 w-4" /> Trang chủ
        </Link>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-extrabold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
          <Sparkles className="h-3.5 w-3.5" />
          Đã mở {MATH_REFERENCE_SETS.length}/48 đề tham khảo
        </span>
      </div>

      {/* Hero header */}
      <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-red-800 px-3 py-1 text-xs font-extrabold text-white">
              <Calculator className="h-3.5 w-3.5" />
              MÔN TOÁN · TUYỂN SINH 10 TP.HCM
            </div>
            <h1 className="mt-3 text-2xl font-black tracking-tight sm:text-3xl">
              Tuyển tập Đề tham khảo Toán 2026–2027
            </h1>
            <p className="mt-1.5 max-w-2xl text-sm text-[var(--muted)]">
              Tổng hợp đề tham khảo theo cấu trúc mới (7 bài tự luận · 120 phút · 10 điểm), giữ nguyên hình vẽ gốc và kèm gợi ý + lời giải chi tiết từng câu.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-2.5 text-center">
              <div className="text-lg font-black text-red-700 dark:text-red-400">
                {MATH_REFERENCE_SETS.length}
              </div>
              <div className="text-[11px] font-semibold text-[var(--muted)]">
                Đề đã mở
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-4 py-2.5 text-center">
              <div className="text-lg font-black text-emerald-700 dark:text-emerald-400">
                100%
              </div>
              <div className="text-[11px] font-semibold text-[var(--muted)]">
                Có lời giải
              </div>
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50/70 px-4 py-2.5 text-xs font-semibold text-rose-800 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-200">
          Lưu ý: Bộ đề tham khảo năm học 2026–2027 chỉ mang tính chất tham khảo ôn tập theo định hướng Sở GD&ĐT TP.HCM. Các Cụm 5–16 đang được tiếp tục cập nhật theo đợt.
        </div>
      </div>

      {/* Filter & Search */}
      <div className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[var(--muted)]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm nhanh theo Cụm hoặc Đề (vd: Cụm 2, Đề 1)..."
            className="h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] pl-10 pr-4 text-sm outline-none focus:border-red-500"
          />
        </div>

        <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
          <button
            type="button"
            onClick={() => setSelectedCum("all")}
            className={`shrink-0 cursor-pointer rounded-xl px-3 py-1.5 text-xs font-bold transition ${
              selectedCum === "all"
                ? "bg-red-800 text-white shadow-sm"
                : "bg-[var(--pill-bg)] text-[var(--muted)] hover:text-[var(--ink)]"
            }`}
          >
            Tất cả Cụm
          </button>
          {ALL_CUMS.map((c) => {
            const isReady = readyCums.has(c);
            const active = selectedCum === c;
            return (
              <button
                key={c}
                type="button"
                onClick={() => setSelectedCum(c)}
                className={`shrink-0 cursor-pointer rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  active
                    ? "bg-red-800 text-white shadow-sm"
                    : isReady
                    ? "bg-[var(--pill-bg)] text-[var(--ink)] hover:bg-red-100 dark:hover:bg-red-950/50"
                    : "bg-[var(--bg)] text-[var(--muted)] opacity-60 hover:opacity-100"
                }`}
              >
                Cụm {c}
              </button>
            );
          })}
        </div>
      </div>

      {/* Exam list grouped by Cum */}
      {groupedByCum.length > 0 ? (
        <div className="space-y-5">
          {groupedByCum.map(([cum, sets]) => (
            <section
              key={cum}
              className="math-cum-card rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-red-800 text-xs font-black text-white">
                    C{cum}
                  </span>
                  <div>
                    <h2 className="text-base font-black sm:text-lg">
                      Cụm {cum} — Sở GD&ĐT TP.HCM
                    </h2>
                    <p className="text-xs text-[var(--muted)]">
                      {sets.length} đề tham khảo · Đầy đủ 7 bài tự luận & lời giải
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Đã cập nhật
                </span>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {sets.map((s) => (
                  <Link
                    key={s.id}
                    href={`/toan/${s.id}`}
                    className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4 transition hover:-translate-y-0.5 hover:border-red-400 hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-red-800/10 px-2.5 py-0.5 text-[11px] font-extrabold text-red-800 dark:bg-red-900/40 dark:text-red-300">
                          {s.label}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--muted)]">
                          <Clock className="h-3 w-3" /> 120p
                        </span>
                      </div>
                      <h3 className="mt-2.5 text-sm font-black group-hover:text-red-700 dark:group-hover:text-red-400">
                        Đề tham khảo số {s.deSo || ""}
                      </h3>
                    </div>

                    <div className="mt-4 flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-red-800 px-3 text-xs font-extrabold text-white transition group-hover:bg-red-900">
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>Luyện tập &amp; xem giải</span>
                      <span>→</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface)] p-10 text-center">
          <FileText className="mx-auto h-9 w-9 text-[var(--muted)]" />
          <h2 className="mt-3 text-base font-extrabold">
            {selectedCum !== "all" && !readyCums.has(selectedCum)
              ? `Cụm ${selectedCum} đang được biên soạn`
              : "Không tìm thấy đề phù hợp"}
          </h2>
          <p className="mt-1 text-xs text-[var(--muted)]">
            {selectedCum !== "all" && !readyCums.has(selectedCum)
              ? "Đợt 1 đã mở Cụm 1 → Cụm 4 (12 đề). Cụm 5 → Cụm 16 đang được cập nhật tiếp theo."
              : "Thử chọn Tất cả Cụm hoặc nhập từ khóa khác."}
          </p>
        </div>
      )}
    </div>
  );
}
