"use client";

import Link from "next/link";
import { ArrowRight, Clock, FileCheck2 } from "lucide-react";
import { useEffect, useState } from "react";
import { SAMPLE_EXAMS } from "@/data/sampleData";
import { getAttempts } from "@/lib/storage";
import type { ExamAttempt } from "@/types";

export default function DeThucChienPage() {
  const [attempts, setAttempts] = useState<ExamAttempt[]>([]);

  useEffect(() => {
    setAttempts(getAttempts());
  }, []);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
        <span className="inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
          Phòng thi bấm giờ 60 phút
        </span>
        <h1 className="mt-2 text-2xl font-black sm:text-3xl">Đề thực chiến tuyển sinh vào 10</h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Mỗi đề có đồng hồ đếm ngược <strong>60 phút</strong>, lưới chọn câu hỏi, tự động nộp bài khi hết giờ và lưu điểm vào tab Tiến độ.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SAMPLE_EXAMS.map((exam) => {
          const hist = attempts.filter((a) => a.examId === exam.id);
          const best = hist.length ? Math.max(...hist.map((a) => a.score)).toFixed(2) : null;

          return (
            <div
              key={exam.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                      exam.subject === "toan"
                        ? "bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-red-300"
                        : "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"
                    }`}
                  >
                    {exam.subject === "toan" ? "Toán" : "Tiếng Anh"}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 dark:text-amber-300">
                    <Clock className="h-3.5 w-3.5" /> {exam.durationMinutes} phút
                  </span>
                </div>

                <h2 className="text-lg font-extrabold leading-snug">{exam.title}</h2>
                <p className="mt-1.5 text-sm text-[var(--muted)]">{exam.description}</p>

                <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-[var(--muted)]">
                  <span className="inline-flex items-center gap-1">
                    <FileCheck2 className="h-3.5 w-3.5" /> {exam.questionIds.length} câu
                  </span>
                  {best !== null && (
                    <span className="text-emerald-700 dark:text-emerald-400">
                      Cao nhất: {best}/10
                    </span>
                  )}
                </div>
              </div>

              <Link
                href={`/de-thuc-chien/${exam.id}`}
                className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl bg-red-800 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-900"
              >
                Vào làm bài <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
