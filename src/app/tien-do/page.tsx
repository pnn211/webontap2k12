"use client";

import Link from "next/link";
import { Award, Bookmark, Layers, TrendingUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DURATION, EASE, gsap, useGSAP } from "@/lib/gsap";
import { useAuth } from "@/components/AuthProvider";
import { SAMPLE_DECKS, SAMPLE_QUESTIONS } from "@/data/sampleData";
import {
  PROGRESS_SYNC_EVENT,
  getAttempts,
  getBookmarks,
  getMasteredCards,
} from "@/lib/storage";
import type { ExamAttempt } from "@/types";
import { MathText } from "@/components/MathText";

export default function TienDoPage() {
  const { user } = useAuth();
  const [attempts, setAttempts] = useState<ExamAttempt[]>([]);
  const [mastered, setMastered] = useState<string[]>([]);
  const [bookmarks, setBookmarks] = useState<string[]>([]);
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!rootRef.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".tien-do-stat",
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: DURATION.base,
            ease: EASE.enter,
            stagger: 0.06,
            clearProps: "transform",
          }
        );
      });
      return () => mm.revert();
    },
    { scope: rootRef }
  );

  useEffect(() => {
    const load = () => {
      setAttempts(getAttempts());
      setMastered(getMasteredCards());
      setBookmarks(getBookmarks());
    };
    load();
    window.addEventListener(PROGRESS_SYNC_EVENT, load);
    return () => window.removeEventListener(PROGRESS_SYNC_EVENT, load);
  }, []);

  const totalCards = SAMPLE_DECKS.reduce((s, d) => s + d.cards.length, 0);
  const mathAtt = attempts.filter((a) => a.subject === "toan");
  const engAtt = attempts.filter((a) => a.subject === "anh");
  const avg = (list: ExamAttempt[]) =>
    list.length ? (list.reduce((s, a) => s + a.score, 0) / list.length).toFixed(2) : "—";

  const savedQuestions = SAMPLE_QUESTIONS.filter((q) => bookmarks.includes(q.id));

  return (
    <div ref={rootRef} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
        <div>
          <h1 className="text-2xl font-black sm:text-3xl">Tiến độ học tập &amp; Điểm số</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            {user
              ? `Hồ sơ: ${user.fullName} (${user.email}) — đã bật đồng bộ đám mây.`
              : "Bạn chưa đăng nhập."}
          </p>
        </div>
        {!user && (
          <Link
            href="/login"
            className="rounded-full bg-red-800 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-900"
          >
            Đăng nhập ngay
          </Link>
        )}
      </div>

      {!user && (
        <div className="rounded-2xl border border-amber-300 bg-amber-50 px-5 py-3.5 text-sm leading-relaxed text-amber-950 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-200">
          <strong>Lưu ý quan trọng:</strong> Bạn đang dùng ở chế độ khách nên{" "}
          <strong>điểm số và tiến độ chỉ lưu tạm trên trình duyệt này</strong> — sẽ bị mất nếu xóa dữ liệu web hoặc đổi máy/điện thoại. Hãy{" "}
          <Link href="/login" className="font-extrabold underline">
            đăng nhập tài khoản
          </Link>{" "}
          để lưu trữ an toàn và đồng bộ mọi nơi!
        </div>
      )}

      {/* Stat Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[
          { label: "Tổng bài đã làm", value: attempts.length, icon: TrendingUp, color: "text-red-800 dark:text-amber-300" },
          { label: "Điểm TB Toán", value: avg(mathAtt), icon: Award, color: "text-red-700 dark:text-red-300" },
          { label: "Điểm TB Tiếng Anh", value: avg(engAtt), icon: Award, color: "text-blue-700 dark:text-blue-300" },
          { label: "Flashcard đã thuộc", value: `${mastered.length}/${totalCards}`, icon: Layers, color: "text-emerald-700 dark:text-emerald-300" },
        ].map((st) => (
          <div
            key={st.label}
            className="tien-do-stat rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm"
          >
            <st.icon className={`h-5 w-5 ${st.color}`} />
            <p className={`mt-3 text-3xl font-black ${st.color}`}>{st.value}</p>
            <p className="mt-0.5 text-xs font-semibold text-[var(--muted)]">{st.label}</p>
          </div>
        ))}
      </div>

      {/* Score History Table */}
      <div className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm">
        <div className="border-b border-[var(--line)] px-6 py-4">
          <h2 className="text-lg font-extrabold">Lịch sử điểm từng bài kiểm tra</h2>
        </div>

        {!attempts.length ? (
          <div className="p-8 text-center text-sm text-[var(--muted)]">
            Chưa có bài làm nào. Hãy thử làm một bài tại{" "}
            <Link href="/kiem-tra-anh" className="font-bold text-red-800 underline dark:text-amber-300">
              Kiểm tra Anh
            </Link>{" "}
            hoặc{" "}
            <Link href="/de-thuc-chien" className="font-bold text-red-800 underline dark:text-amber-300">
              Luyện thi 90 phút
            </Link>
            !
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[var(--pill-bg)] text-xs font-bold uppercase text-[var(--muted)]">
                <tr>
                  <th className="px-5 py-3">Bài kiểm tra</th>
                  <th className="px-5 py-3">Môn</th>
                  <th className="px-5 py-3">Đúng</th>
                  <th className="px-5 py-3">Điểm</th>
                  <th className="px-5 py-3">Ngày làm</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {attempts.map((a) => (
                  <tr key={a.id} className="hover:bg-[var(--bg)]">
                    <td className="px-5 py-3.5 font-semibold">{a.examTitle}</td>
                    <td className="px-5 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          a.subject === "toan"
                            ? "bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-red-300"
                            : "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"
                        }`}
                      >
                        {a.subject === "toan" ? "Toán" : "Tiếng Anh"}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 tabular-nums">
                      {a.correctCount}/{a.totalCount}
                    </td>
                    <td className="px-5 py-3.5 font-black tabular-nums text-emerald-700 dark:text-emerald-400">
                      {a.score.toFixed(2)}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[var(--muted)]">
                      {new Date(a.createdAt).toLocaleString("vi-VN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Saved Questions */}
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
        <h2 className="mb-3 flex items-center gap-2 text-lg font-extrabold">
          <Bookmark className="h-5 w-5 text-amber-500" />
          Bài tập đã lưu để ôn lại ({savedQuestions.length})
        </h2>
        {!savedQuestions.length ? (
          <p className="text-sm text-[var(--muted)]">
            Bạn chưa đánh dấu câu nào. Nhấn <strong>Lưu ôn lại</strong> ở tab Toán để gom câu khó về đây.
          </p>
        ) : (
          <div className="space-y-3">
            {savedQuestions.map((q) => (
              <div key={q.id} className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 text-sm">
                <MathText content={q.prompt} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
