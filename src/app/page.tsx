"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  Calculator,
  Layers,
  MessageSquare,
  School,
  Search,
  Sparkles,
  Timer,
  TrendingUp,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { MATH_SETS, SAMPLE_DECKS, SAMPLE_QUESTIONS } from "@/data/sampleData";
import { MCQ_TESTS } from "@/data/engMcq";
import { PRONUNCIATION_TESTS } from "@/data/engPronunciation";
import { STRESS_TESTS } from "@/data/engStress";
import { SIGN_TESTS } from "@/data/engSigns";
import { READING_TESTS } from "@/data/engReading";
import { CLOZE_TESTS } from "@/data/engCloze";
import { WORDFORM_TESTS } from "@/data/engWordform";
import { DICTIONARY_TESTS } from "@/data/engDictionary";
import { REWRITE_TESTS } from "@/data/engRewrite";
import { REAL_ENGLISH_EXAMS } from "@/data/engRealExams";
import { ENGLISH_SKILLS } from "@/types";
import { PROGRESS_SYNC_EVENT, getAttempts, getMasteredCards } from "@/lib/storage";
import { SITE_CONFIG } from "@/lib/siteConfig";
import type { ExamAttempt } from "@/types";

export default function HomePage() {
  const { user } = useAuth();
  const [masteredCount, setMasteredCount] = useState(0);
  const [attempts, setAttempts] = useState<ExamAttempt[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const load = () => {
      setMasteredCount(getMasteredCards().length);
      setAttempts(getAttempts());
    };
    load();
    window.addEventListener(PROGRESS_SYNC_EVENT, load);
    return () => window.removeEventListener(PROGRESS_SYNC_EVENT, load);
  }, []);

  const totalCards = SAMPLE_DECKS.reduce((sum, d) => sum + d.cards.length, 0);
  const totalEngTests =
    MCQ_TESTS.length +
    PRONUNCIATION_TESTS.length +
    STRESS_TESTS.length +
    SIGN_TESTS.length +
    READING_TESTS.length +
    CLOZE_TESTS.length +
    WORDFORM_TESTS.length +
    DICTIONARY_TESTS.length +
    REWRITE_TESTS.length;
  const engSkillCount = ENGLISH_SKILLS.length;
  const toanCount = SAMPLE_QUESTIONS.filter((q) => q.subject === "toan").length;
  const progressPct = totalCards > 0 ? Math.min(100, Math.round((masteredCount / totalCards) * 100)) : 0;
  const avgScore = attempts.length
    ? (attempts.reduce((s, a) => s + a.score, 0) / attempts.length).toFixed(1)
    : "—";

  const displayName = useMemo(() => {
    if (!user?.fullName) return "Khách tham quan";
    const parts = user.fullName.trim().split(/\s+/);
    return parts.slice(-2).join(" ");
  }, [user]);

  const searchItems = useMemo(
    () => [
      { title: "Toán tuyển sinh (Đề 1, Đề 2…)", meta: "Cấu trúc Bài 1 → Bài 7", href: "/toan" },
      ...MATH_SETS.map((s) => ({
        title: s.title,
        meta: "Toán tuyển sinh TP.HCM",
        href: `/toan/${s.id}`,
      })),
      { title: "Tiếng Anh toàn diện", meta: "Flashcard & chuyên đề", href: "/tieng-anh" },
      { title: "Trắc nghiệm Tiếng Anh", meta: "Kiểm tra & thực chiến 45p", href: "/kiem-tra-anh/multiple_choice" },
      { title: "Phát âm Tiếng Anh", meta: "Chuyên đề luyện thi", href: "/kiem-tra-anh/pronunciation" },
      { title: "Trọng âm Tiếng Anh", meta: "Chuyên đề luyện thi", href: "/kiem-tra-anh/stress" },
      { title: "Biển báo & Thông báo", meta: "60 câu kèm hình thật", href: "/kiem-tra-anh/signs" },
      { title: "Reading (Đọc hiểu)", meta: "10 bài đọc · 60 câu", href: "/kiem-tra-anh/reading" },
      { title: "Đục lỗ (Cloze Test)", meta: "5 đề · 10 bài điền từ", href: "/kiem-tra-anh/cloze" },
      { title: "Word Form (Từ loại)", meta: "7 đề · 179 câu · 45p", href: "/kiem-tra-anh/wordform" },
      { title: "Từ điển (Dictionary)", meta: "6 đề · 30 từ điển · 60 câu", href: "/kiem-tra-anh/dictionary" },
      ...SAMPLE_DECKS.map((d) => ({
        title: `Flashcard: ${d.title}`,
        meta: `${d.cards.length} từ vựng`,
        href: `/flashcards/${d.id}`,
      })),
      { title: "Đề thực chiến 60 phút", meta: "Phòng thi bấm giờ", href: "/de-thuc-chien" },
      { title: "Thông tin Tuyển sinh", meta: "Điểm chuẩn & lịch thi", href: "/tuyen-sinh" },
      { title: "Cộng đồng hỏi bài", meta: `Hỏi đáp cùng ${SITE_CONFIG.cohort}`, href: "/cong-dong" },
      { title: "Tiến độ & Điểm số", meta: "Lịch sử làm bài", href: "/tien-do" },
    ],
    []
  );

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return searchItems
      .filter((item) => item.title.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q))
      .slice(0, 6);
  }, [searchItems, searchQuery]);

  const mobileCards = [
    {
      href: "/tieng-anh",
      title: "Tiếng Anh",
      meta: `${SAMPLE_DECKS.length} bộ từ · ${engSkillCount} chuyên đề`,
      desc: `${totalEngTests} đề luyện tập đa dạng`,
      icon: BookOpenCheck,
      surface: "bg-emerald-50/70 border-emerald-100 dark:bg-emerald-950/30 dark:border-emerald-900/50",
      iconBg: "bg-emerald-100/90 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-200",
    },
    {
      href: "/flashcards",
      title: "Flashcards",
      meta: `${totalCards} từ vựng`,
      desc: "Học từ nhanh, lật thẻ 3D",
      icon: Layers,
      surface: "bg-amber-50/80 border-amber-100 dark:bg-amber-950/30 dark:border-amber-900/50",
      iconBg: "bg-amber-100 text-amber-700 dark:bg-amber-900/60 dark:text-amber-200",
    },
    {
      href: "/tuyen-sinh",
      title: "Tuyển sinh",
      meta: "TP.HCM · Tham khảo",
      desc: "Lịch thi, điểm chuẩn, tỉ lệ chọi",
      icon: School,
      surface: "bg-sky-50/70 border-sky-100 dark:bg-sky-950/30 dark:border-sky-900/50",
      iconBg: "bg-sky-100 text-sky-700 dark:bg-sky-900/60 dark:text-sky-200",
    },
    {
      href: "/cong-dong",
      title: "Cộng đồng",
      meta: `Hỏi đáp ${SITE_CONFIG.cohort}`,
      desc: "Trao đổi bài khó & mẹo ôn",
      icon: MessageSquare,
      surface: "bg-violet-50/70 border-violet-100 dark:bg-violet-950/30 dark:border-violet-900/50",
      iconBg: "bg-violet-100 text-violet-700 dark:bg-violet-900/60 dark:text-violet-200",
    },
    {
      href: "/toan",
      title: "Toán",
      meta: "Đang biên soạn",
      desc: "Sẽ sớm ra mắt bộ đề chuẩn TP.HCM",
      icon: Calculator,
      surface: "bg-red-50/70 border-red-100 dark:bg-red-950/30 dark:border-red-900/50",
      iconBg: "bg-red-100/90 text-red-800 dark:bg-red-900/60 dark:text-red-200",
    },
    {
      href: "/de-thuc-chien",
      title: "Đề thực chiến",
      meta: `${REAL_ENGLISH_EXAMS.length} đề Anh · 90 phút`,
      desc: "Đề thi chính thức các năm",
      icon: Timer,
      surface: "bg-indigo-50/70 border-indigo-100 dark:bg-indigo-950/30 dark:border-indigo-900/50",
      iconBg: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-200",
    },
  ];

  const quickCards = [
    {
      href: "/tieng-anh",
      title: "Tiếng Anh toàn diện",
      desc: "Gộp Flashcard từ vựng theo chủ đề và chuyên đề Trắc nghiệm, Phát âm, Trọng âm, Biển báo, Reading, Đục lỗ, Word Form, Từ điển.",
      meta: `${SAMPLE_DECKS.length} bộ từ · ${engSkillCount} chuyên đề · ${totalEngTests} đề`,
      icon: BookOpenCheck,
      accent: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
    },
    {
      href: "/tuyen-sinh",
      title: "Thông tin Tuyển sinh",
      desc: "Lịch thi dự kiến, bảng điểm chuẩn & tỉ lệ chọi 2026 (tham khảo) kèm công cụ so sánh 3 nguyện vọng.",
      meta: "TP.HCM · Tham khảo",
      icon: School,
      accent: "bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300",
    },
    {
      href: "/cong-dong",
      title: "Cộng đồng hỏi bài",
      desc: `Không gian trao đổi bài khó, đăng câu hỏi ẩn danh và chia sẻ mẹo ôn thi cùng ${SITE_CONFIG.cohort}.`,
      meta: `Nhóm công khai · ${SITE_CONFIG.cohort}`,
      icon: MessageSquare,
      accent: "bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300",
    },
    {
      href: "/toan",
      title: "Toán (Đề 1, Đề 2…)",
      desc: "Các bộ đề Toán theo cấu trúc tuyển sinh TP.HCM đang được biên soạn và sẽ sớm ra mắt.",
      meta: "Đang biên soạn",
      icon: Calculator,
      accent: "bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-red-300",
    },
    {
      href: "/de-thuc-chien",
      title: "Đề thực chiến (90 phút)",
      desc: "Đề thi chính thức các năm TP.HCM chia theo môn. Tiếng Anh bấm giờ chuẩn 90 phút, không có chế độ luyện tập.",
      meta: `${REAL_ENGLISH_EXAMS.length} đề Tiếng Anh · 90p`,
      icon: Timer,
      accent: "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
    },
    {
      href: "/tien-do",
      title: "Tiến độ & Điểm số",
      desc: "Theo dõi số từ vựng đã thuộc, lịch sử làm bài và điểm trung bình của bạn.",
      meta: `${masteredCount}/${totalCards} từ đã thuộc`,
      icon: TrendingUp,
      accent: "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300",
    },
  ];

  return (
    <div className="space-y-8">
      {/* ==================== MOBILE APP HOME (< 768px) ==================== */}
      <div className="space-y-4 md:hidden">
        {/* Compact Brand Thumbnail Banner on Mobile */}
        <section className="animate-card-rise relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#6b0f1a] via-[#991b1b] to-[#4c0519] px-5 py-6 text-center text-white shadow-lg">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-amber-300/20 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-14 -left-10 h-36 w-36 rounded-full bg-rose-400/20 blur-2xl"
          />
          <div className="relative space-y-2.5">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-black/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-200">
              <Sparkles className="h-3 w-3" />
              Cổng ôn tập Toán &amp; Tiếng Anh
            </div>
            <h1 className="text-[22px] font-black leading-tight tracking-tight text-amber-300 drop-shadow">
              {SITE_CONFIG.title.toUpperCase()}
            </h1>
            <div className="mx-auto inline-block rounded-lg bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wide text-red-950 shadow-sm">
              {SITE_CONFIG.tagline}
            </div>
          </div>
        </section>

        {/* Welcome & Progress Card */}
        <section
          className="mobile-hero-surface animate-card-rise rounded-[26px] border border-red-100/80 bg-[var(--surface)] p-5 shadow-sm dark:border-red-900/40"
          style={{ animationDelay: "40ms" }}
        >
          <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-red-800 dark:text-amber-300">
            ÔN THI VÀO 10 · {SITE_CONFIG.cohort} TP.HCM
          </p>

          <h2 className="mt-1.5 text-[24px] font-black leading-[1.2] tracking-tight text-[var(--ink)]">
            Xin chào,{" "}
            <span className="text-red-800 dark:text-amber-300">{displayName}</span>{" "}
            <span aria-hidden="true">👋</span>
          </h2>

          <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--muted)]">
            Chọn một mục bên dưới để bắt đầu ôn tập. Hiện có Toán, Tiếng Anh và {totalCards} từ vựng.
          </p>

          {/* Inner Progress Card */}
          <div className="mt-5 rounded-2xl border border-[var(--line)] bg-[var(--surface)]/95 p-4 shadow-xs">
            <div className="flex items-baseline justify-between gap-2">
              <p className="text-sm font-medium text-[var(--muted)]">
                <span className="text-xl font-black text-red-800 dark:text-amber-300">
                  {masteredCount}
                </span>{" "}
                / {totalCards} từ vựng đã thuộc
              </p>
              {user && (
                <span className="text-xs font-bold text-red-800 dark:text-amber-300">
                  {progressPct}%
                </span>
              )}
            </div>

            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[var(--pill-bg)]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-red-800 to-amber-400 transition-all duration-700 ease-out"
                style={{ width: `${user ? Math.max(progressPct, masteredCount > 0 ? 4 : 0) : 0}%` }}
              />
            </div>

            <div className="mt-3 flex items-center justify-between gap-2">
              <Link
                href={masteredCount > 0 ? "/flashcards" : "/kiem-tra-anh/multiple_choice"}
                className="text-[13px] font-bold text-red-800 underline underline-offset-4 hover:text-red-900 dark:text-amber-300"
              >
                {masteredCount > 0
                  ? "Học tiếp: Flashcard từ vựng"
                  : "Làm thử: Đề trắc nghiệm Anh"}
              </Link>
              {!user && (
                <Link
                  href="/login"
                  className="shrink-0 rounded-full bg-red-800 px-3 py-1 text-[11px] font-bold text-white transition active:scale-95"
                >
                  Đăng nhập
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* Search Input */}
        <div
          className="animate-card-rise relative"
          style={{ animationDelay: "60ms" }}
        >
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-red-800 dark:text-amber-300" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm bài học, chuyên đề, đề thi..."
            aria-label="Tìm bài học, chuyên đề, đề thi"
            className="h-12 w-full rounded-2xl border border-[var(--line)] bg-[var(--surface)] pl-11 pr-10 text-sm shadow-xs outline-none transition focus:border-red-400 focus:ring-2 focus:ring-red-100 dark:focus:ring-red-950/60"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-[var(--muted)] hover:bg-[var(--pill-bg)]"
              aria-label="Xóa từ khóa tìm kiếm"
            >
              <X className="h-4 w-4" />
            </button>
          )}

          {searchQuery.trim() && (
            <div className="animate-sheet-up absolute inset-x-0 top-14 z-30 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-xl">
              {searchResults.length > 0 ? (
                <ul className="divide-y divide-[var(--line)]">
                  {searchResults.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setSearchQuery("")}
                        className="flex items-center justify-between gap-3 px-4 py-3 text-sm transition hover:bg-[var(--pill-bg)] active:bg-[var(--pill-bg)]"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-bold text-[var(--ink)]">{item.title}</p>
                          <p className="truncate text-xs text-[var(--muted)]">{item.meta}</p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-red-800 dark:text-amber-300" />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-4 py-4 text-center text-xs text-[var(--muted)]">
                  Không tìm thấy nội dung phù hợp với “{searchQuery}”.
                </p>
              )}
            </div>
          )}
        </div>

        {/* 2-Column Pastel Feature Cards */}
        <section className="grid grid-cols-2 gap-3">
          {mobileCards.map(({ href, title, meta, desc, icon: Icon, surface, iconBg }, idx) => (
            <Link
              key={href}
              href={href}
              style={{ animationDelay: `${110 + idx * 45}ms` }}
              className={`animate-card-rise flex flex-col justify-between rounded-[24px] border p-4 shadow-xs transition duration-200 active:scale-[0.97] ${surface}`}
            >
              <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${iconBg}`}>
                <Icon className="h-5 w-5" />
              </span>
              <div className="mt-3.5">
                <h2 className="text-[16px] font-extrabold leading-tight text-[var(--ink)]">
                  {title}
                </h2>
                <p className="mt-1 text-xs font-semibold text-[var(--ink)]/75">{meta}</p>
                <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[var(--muted)]">
                  {desc}
                </p>
              </div>
            </Link>
          ))}
        </section>

        {/* Compact Progress Shortcut on Mobile */}
        <Link
          href="/tien-do"
          style={{ animationDelay: "380ms" }}
          className="animate-card-rise flex items-center justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3.5 shadow-xs transition active:scale-[0.98]"
        >
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-amber-300">
              <TrendingUp className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm font-extrabold">Tiến độ &amp; Điểm số</p>
              <p className="text-xs text-[var(--muted)]">
                {attempts.length > 0
                  ? `${attempts.length} bài đã nộp · TB ${avgScore}`
                  : "Xem lịch sử làm bài & từ đã thuộc"}
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-red-800 dark:text-amber-300" />
        </Link>
      </div>

      {/* ==================== DESKTOP HOME (>= 768px) ==================== */}
      <div className="hidden space-y-8 md:block">
        {/* Hero Banner */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#6b0f1a] via-[#991b1b] to-[#4c0519] px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-amber-300/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-rose-400/20 blur-3xl"
          />

          <div className="relative mx-auto max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-black/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-amber-200">
              <Sparkles className="h-3.5 w-3.5" />
              Cổng ôn tập Toán &amp; Tiếng Anh
            </div>

            <h1 className="text-3xl font-black leading-tight tracking-tight text-amber-300 drop-shadow sm:text-5xl">
              {SITE_CONFIG.title.toUpperCase()}
            </h1>

            <div className="mx-auto inline-block rounded-xl bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 px-5 py-2 text-sm font-extrabold uppercase tracking-wide text-red-950 shadow-md sm:text-base">
              {SITE_CONFIG.tagline}
            </div>

            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-red-50/90 sm:text-base">
              Tổng hợp bài tập Toán theo cấu trúc Bài 1 → Bài 7 kèm lời giải chi tiết,
              Flashcard từ vựng Tiếng Anh, chuyên đề Trắc nghiệm, Phát âm, Trọng âm, Biển báo và Gia sư AI.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link
                href="/kiem-tra-anh/multiple_choice"
                className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3 text-sm font-extrabold text-red-950 shadow-lg transition hover:bg-amber-200"
              >
                <Timer className="h-4 w-4" />
                Làm thử một đề
              </Link>
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(
                    new CustomEvent("ask-ai", {
                      detail: {
                        prompt: `Hãy gợi ý cho mình lộ trình ôn thi Toán và Tiếng Anh vào 10 TP.HCM hiệu quả nhất cho học sinh ${SITE_CONFIG.cohort}.`,
                      },
                    })
                  )
                }
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                <Sparkles className="h-4 w-4 text-amber-300" />
                Hỏi Gia sư AI
              </button>
            </div>
          </div>
        </section>

        {/* Logged-in stats OR clean intro banner for guests */}
        {user ? (
          <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: "Chủ đề Flashcard", value: `${SAMPLE_DECKS.length} chủ đề` },
              { label: "Từ vựng đã thuộc", value: `${masteredCount}/${totalCards}` },
              { label: "Số bài đã nộp", value: `${attempts.length}` },
              { label: "Điểm trung bình", value: `${avgScore}` },
            ].map((st) => (
              <div
                key={st.label}
                className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 text-center shadow-sm"
              >
                <p className="text-2xl font-black text-red-800 dark:text-amber-300">{st.value}</p>
                <p className="mt-0.5 text-xs font-medium text-[var(--muted)]">{st.label}</p>
              </div>
            ))}
          </section>
        ) : (
          <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                <Layers className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-extrabold">
                  Học miễn phí, chia đề ngắn gọn nhẹ cho {SITE_CONFIG.cohort}
                </h2>
                <p className="mt-0.5 text-sm text-[var(--muted)]">
                  Luyện từng đề ngắn 20–30 câu theo chế độ <strong>Luyện tập có AI</strong> hoặc{" "}
                  <strong>Thực chiến 30p</strong>. Đăng nhập để lưu đồng bộ tiến độ và điểm số giữa các thiết bị.
                </p>
              </div>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Link
                href="/kiem-tra-anh/pronunciation"
                className="rounded-full bg-red-800 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-red-900"
              >
                Làm thử một đề
              </Link>
              <Link
                href="/login"
                className="rounded-full border border-[var(--line)] bg-[var(--pill-bg)] px-5 py-2.5 text-xs font-bold transition hover:border-red-400"
              >
                Đăng nhập
              </Link>
            </div>
          </section>
        )}

        {/* 4 Core Study Cards */}
        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-extrabold">Bắt đầu ôn tập ngay</h2>
              <p className="text-sm text-[var(--muted)]">
                Chọn môn hoặc chuyên đề bạn muốn luyện hôm nay
              </p>
            </div>
            <Link
              href="/tien-do"
              className="hidden items-center gap-1 text-sm font-bold text-red-800 hover:underline dark:text-amber-300 sm:flex"
            >
              <TrendingUp className="h-4 w-4" /> Xem tiến độ
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {quickCards.map(({ href, title, desc, meta, icon: Icon, accent }) => (
              <Link
                key={href}
                href={href}
                className="group flex flex-col justify-between rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-red-300 hover:shadow-md dark:hover:border-red-700"
              >
                <div>
                  <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${accent}`}>
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-base font-bold group-hover:text-red-800 dark:group-hover:text-amber-300">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">{desc}</p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[var(--line)] pt-3 text-xs font-semibold">
                  <span className="text-[var(--muted)]">{meta}</span>
                  <span className="inline-flex items-center gap-1 text-red-800 dark:text-amber-300">
                    Mở <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
