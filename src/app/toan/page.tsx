"use client";

import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";
import { MATH_SETS } from "@/data/sampleData";

const CARD_COLORS = [
  "from-red-700 to-rose-800",
  "from-blue-600 to-indigo-700",
  "from-emerald-600 to-teal-700",
  "from-amber-600 to-orange-700",
  "from-violet-600 to-purple-700",
];

export default function ToanIndexPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
        <span className="inline-block rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-800 dark:bg-red-950/60 dark:text-amber-300">
          Cấu trúc đề tuyển sinh lớp 10 TP.HCM
        </span>
        <h1 className="mt-2 text-2xl font-black sm:text-3xl">
          Luyện tập Toán theo Đề
        </h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Chọn từng đề bên dưới (<strong>Đề 1, Đề 2, Đề 3...</strong>) để xem bài tập kèm gợi ý, lời giải chi tiết và hỏi Gia sư AI (không đăng file PDF gốc).
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {MATH_SETS.map((set, index) => {
          const color = CARD_COLORS[index % CARD_COLORS.length];

          return (
            <Link
              key={set.id}
              href={`/toan/${set.id}`}
              className="group overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className={`bg-gradient-to-br ${color} p-5 text-white`}>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider">
                    {set.label}
                  </span>
                  <Calculator className="h-5 w-5 opacity-80" />
                </div>
                <h2 className="mt-4 text-lg font-extrabold leading-snug">
                  {set.title}
                </h2>
              </div>

              <div className="p-5">
                <p className="text-sm text-[var(--muted)]">{set.description}</p>

                <div className="mt-4 flex items-center justify-between text-xs font-bold text-[var(--muted)]">
                  <span>{set.questionIds.length} bài tập</span>
                  <span className="inline-flex items-center gap-1 text-sm text-red-800 group-hover:underline dark:text-amber-300">
                    Mở đề <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
