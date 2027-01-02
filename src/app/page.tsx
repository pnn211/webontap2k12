"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  Calculator,
  CalendarDays,
  Clock,
  FileText,
  Layers,
  MessageSquare,
  School,
  Search,
  Sparkles,
  Timer,
  TrendingUp,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { DURATION, EASE, gsap, useGSAP } from "@/lib/gsap";
import { useAuth } from "@/components/AuthProvider";
import { ExamCountdownCard } from "@/components/ExamCountdownCard";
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
  const homeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = homeRef.current;
      if (!root) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: EASE.enter } });
        tl.fromTo(
          ".hero-badge",
          { autoAlpha: 0, y: -8 },
          { autoAlpha: 1, y: 0, duration: DURATION.fast, clearProps: "transform" }
        )
          .fromTo(
            ".hero-title",
            { autoAlpha: 0, y: 20 },
            { autoAlpha: 1, y: 0, duration: DURATION.base, clearProps: "transform" },
            "-=0.12"
          )
          .fromTo(
            ".hero-meta",
            { autoAlpha: 0, y: 12 },
            {
              autoAlpha: 1,
              y: 0,
              duration: DURATION.base,
              stagger: 0.06,
              clearProps: "transform",
            },
            "-=0.25"
          )
          .fromTo(
            ".hero-book",
            { autoAlpha: 0, y: 24, scale: 0.95 },
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: DURATION.base,
              stagger: 0.06,
              ease: EASE.pop,
              clearProps: "transform",
            },
            "-=0.3"
          );

        gsap.fromTo(
          ".subject-card-gsap",
          { autoAlpha: 0, y: 22 },
          {
            autoAlpha: 1,
            y: 0,
            duration: DURATION.base,
            stagger: 0.08,
            ease: EASE.enter,
            clearProps: "transform",
            scrollTrigger: {
              trigger: ".subjects-grid-gsap",
              start: "top 88%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".schedule-card-gsap",
          { autoAlpha: 0, y: 18 },
          {
            autoAlpha: 1,
            y: 0,
            duration: DURATION.base,
            ease: EASE.enter,
            clearProps: "transform",
            scrollTrigger: {
              trigger: ".schedule-card-gsap",
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      mm.add("(hover: hover) and (pointer: fine)", () => {
        const books = root.querySelectorAll<HTMLElement>(".hero-book");
        const cleanups: Array<() => void> = [];
        books.forEach((book) => {
          const yTo = gsap.quickTo(book, "y", { duration: 0.25, ease: "power2.out" });
          const sTo = gsap.quickTo(book, "scale", { duration: 0.25, ease: "power2.out" });
          const onEnter = () => {
            yTo(-8);
            sTo(1.04);
          };
          const onLeave = () => {
            yTo(0);
            sTo(1);
          };
          book.addEventListener("mouseenter", onEnter);
          book.addEventListener("mouseleave", onLeave);
          cleanups.push(() => {
            book.removeEventListener("mouseenter", onEnter);
            book.removeEventListener("mouseleave", onLeave);
          });
        });
        return () => cleanups.forEach((fn) => fn());
      });

      return () => mm.revert();
    },
    { scope: homeRef }
  );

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
    <div ref={homeRef} className="space-y-8">
      {/* ==================== MOBILE APP HOME (< 768px) — SYNCED WITH DESKTOP ==================== */}
      <div className="space-y-4 md:hidden">
        {/* Mobile Hero Banner with Real Grade 9 Textbook Shelves */}
        <section className="animate-card-rise relative overflow-hidden rounded-3xl border border-sky-100 bg-gradient-to-br from-[#f8fbff] via-[#eef6ff] to-[#dff0ff] p-5 shadow-sm dark:border-[var(--line)] dark:from-[#1b1b20] dark:via-[#1c212a] dark:to-[#17202c]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60 dark:opacity-20"
            style={{
              backgroundImage:
                "linear-gradient(rgba(37,99,235,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.06) 1px, transparent 1px)",
              backgroundSize: "26px 26px",
            }}
          />
          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-700 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white shadow-xs">
              <Sparkles className="h-3 w-3 text-amber-300" />
              Hành trình chinh phục
            </span>

            <h1 className="mt-2.5 text-[26px] font-black uppercase leading-[1.12] tracking-tight text-blue-950 dark:text-sky-100">
              Tuyển sinh vào 10{" "}
              <span className="text-red-800 dark:text-amber-300">TP.HCM</span>
            </h1>

            <div className="mt-2.5 inline-flex max-w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border-2 border-blue-600/20 bg-white/95 px-2.5 py-1 text-[10px] font-black tracking-wide shadow-xs dark:border-sky-400/30 dark:bg-[#141316]/90">
              <span className="text-emerald-700 dark:text-emerald-300">TOÁN 9</span>
              <span className="text-[var(--muted)]">·</span>
              <span className="text-blue-700 dark:text-sky-300">NGỮ VĂN 9</span>
              <span className="text-[var(--muted)]">·</span>
              <span className="text-red-700 dark:text-rose-300">TIẾNG ANH 9</span>
            </div>

            <p className="mt-2.5 max-w-xs text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Cổng ôn thi phi lợi nhuận cho <strong>{SITE_CONFIG.cohort}</strong>: {totalCards} từ vựng,{" "}
              {totalEngTests} đề chuyên đề &amp; {REAL_ENGLISH_EXAMS.length} đề thực chiến 90p.{" "}
              <span className="font-semibold text-red-800 dark:text-amber-300">
                (Cổng ôn hiện không có môn Ngữ văn.)
              </span>
            </p>

            {/* Compact Real Grade 9 Textbook Showcase */}
            <div className="mt-4 flex w-full flex-col items-center gap-3.5 select-none">
              <div className="flex flex-col items-center">
                <div className="relative z-10 flex items-end justify-center gap-3">
                  {[
                    { src: "/books/toan-9-tap-1.jpg", alt: "Toán 9 Tập một", href: "/toan" },
                    { src: "/books/toan-9-tap-2.jpg", alt: "Toán 9 Tập hai", href: "/toan" },
                  ].map((b) => (
                    <Link
                      key={b.src}
                      href={b.href}
                      className="block w-[74px] overflow-hidden rounded-[5px] bg-white shadow-[0_8px_16px_rgba(15,23,42,0.2),3px_0_0_#e2e8f0] ring-1 ring-black/10 transition active:scale-95"
                      style={{ aspectRatio: "3 / 4.15" }}
                    >
                      <img src={b.src} alt={b.alt} className="h-full w-full object-cover" />
                    </Link>
                  ))}
                </div>
                <div className="-mt-0.5 h-2.5 w-[200px] rounded-full bg-gradient-to-b from-[#e8cfa8] via-[#d3b07c] to-[#b58c55] shadow-[0_6px_10px_rgba(15,23,42,0.16)]" />
              </div>

              <div className="flex flex-col items-center">
                <div className="relative z-10 flex items-end justify-center gap-2.5">
                  {[
                    { src: "/books/van-9-tap-1.jpg", alt: "Ngữ văn 9 Tập một", href: "/tuyen-sinh", w: 66 },
                    { src: "/books/tieng-anh-9.jpg", alt: "Tiếng Anh 9 Global Success", href: "/tieng-anh", w: 74 },
                    { src: "/books/van-9-tap-2.jpg", alt: "Ngữ văn 9 Tập hai", href: "/tuyen-sinh", w: 66 },
                  ].map((b) => (
                    <Link
                      key={b.src}
                      href={b.href}
                      className="block overflow-hidden rounded-[5px] bg-white shadow-[0_8px_16px_rgba(15,23,42,0.2),3px_0_0_#e2e8f0] ring-1 ring-black/10 transition active:scale-95"
                      style={{ width: b.w, aspectRatio: "3 / 4.15" }}
                    >
                      <img src={b.src} alt={b.alt} className="h-full w-full object-cover" />
                    </Link>
                  ))}
                </div>
                <div className="-mt-0.5 h-2.5 w-[262px] rounded-full bg-gradient-to-b from-[#e8cfa8] via-[#d3b07c] to-[#b58c55] shadow-[0_6px_10px_rgba(15,23,42,0.16)]" />
              </div>

              <span className="-mt-1 rounded-full border border-blue-200/80 bg-white/95 px-3 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.12em] text-blue-900 shadow-xs dark:border-white/10 dark:bg-black/45 dark:text-sky-200">
                Bộ sách giáo khoa lớp 9 · Ôn thi vào 10
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <Link
                href="/de-thuc-chien"
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-red-800 px-4 text-xs font-extrabold text-white shadow-sm active:scale-95"
              >
                <Timer className="h-3.5 w-3.5 text-amber-300" />
                Đề thực chiến ({REAL_ENGLISH_EXAMS.length})
              </Link>
              <Link
                href="/tieng-anh"
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-blue-200 bg-white/95 px-3.5 text-xs font-bold text-blue-900 shadow-xs active:scale-95 dark:border-sky-800 dark:bg-[#232227] dark:text-sky-200"
              >
                <BookOpenCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-300" />
                Ôn Tiếng Anh
              </Link>
            </div>
          </div>
        </section>

        {/* Compact Live Exam Countdown on Mobile (01/06/2027) */}
        <div className="animate-card-rise" style={{ animationDelay: "50ms" }}>
          <ExamCountdownCard compact />
        </div>

        {/* Disclaimer */}
        <div className="flex items-start gap-2 rounded-2xl border border-amber-300 bg-amber-50/90 px-3.5 py-2.5 text-[11px] leading-relaxed text-amber-950 dark:border-amber-700/70 dark:bg-amber-950/40 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-300" />
          <p>
            <strong>Lưu ý:</strong> Theo Công văn 14084/SGDĐT-QLCL (28/12/2026), môn thi thứ 3 là{" "}
            <strong>Tiếng Anh</strong>; lịch thi 01–02/06/2027 là lịch dự kiến để tham khảo.
          </p>
        </div>

        {/* 3 Official Exam Subjects */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-black text-[var(--ink)]">
              Thông tin kỳ thi vào 10 năm 2027
            </h2>
            <Link
              href="/tuyen-sinh"
              className="shrink-0 text-[11px] font-bold text-red-800 hover:underline dark:text-amber-300"
            >
              Điểm chuẩn →
            </Link>
          </div>

          <div className="space-y-2.5">
            {[
              {
                subject: "Ngữ văn",
                time: "120 phút",
                format: "Tự luận · Đọc hiểu & Làm văn (Nghị luận xã hội, Nghị luận văn học)",
                accent: "border-blue-200 bg-blue-50/50 dark:border-blue-900/60 dark:bg-blue-950/25",
                badge: "bg-blue-700 text-white",
                icon: FileText,
                iconCls: "text-blue-700 dark:text-sky-300",
              },
              {
                subject: "Toán",
                time: "120 phút",
                format: "Tự luận · 7 bài (Parabol, Vi-ét, Xác suất, Thực tế & Hình học phẳng)",
                accent: "border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/60 dark:bg-emerald-950/25",
                badge: "bg-emerald-700 text-white",
                icon: Calculator,
                iconCls: "text-emerald-700 dark:text-emerald-300",
              },
              {
                subject: "Ngoại ngữ (Tiếng Anh)",
                time: "90 phút",
                format: "40 câu · Trắc nghiệm, Biển báo, Đọc hiểu, Đục lỗ, Word Form, Từ điển & Viết câu",
                accent: "border-red-200 bg-red-50/50 dark:border-red-900/60 dark:bg-red-950/25",
                badge: "bg-red-800 text-white",
                icon: BookOpenCheck,
                iconCls: "text-red-800 dark:text-rose-300",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.subject}
                  className={`rounded-2xl border p-4 shadow-xs ${item.accent}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm font-black text-[var(--ink)]">
                      <Icon className={`h-4 w-4 ${item.iconCls}`} />
                      {item.subject}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${item.badge}`}
                    >
                      <Clock className="h-3 w-3" /> {item.time}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                    {item.format}
                  </p>
                  {item.subject === "Ngữ văn" && (
                    <span className="mt-2 inline-block rounded-full bg-slate-200/80 px-2.5 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      Cổng ôn không hỗ trợ môn Ngữ văn
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Expected Schedule Card */}
        <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-xs">
          <h3 className="flex items-center gap-1.5 text-sm font-black text-[var(--ink)]">
            <CalendarDays className="h-4 w-4 text-red-800 dark:text-amber-300" />
            Lịch thi dự kiến (năm 2027)
          </h3>
          <div className="mt-2.5 space-y-2">
            {[
              { date: "31/05/2027 (Sáng 9h30)", desc: "Sinh hoạt quy chế thi tại điểm thi" },
              { date: "01/06/2027", desc: "Sáng: Ngữ văn (120p) · Chiều: Ngoại ngữ (90p)" },
              { date: "02/06/2027", desc: "Sáng: Toán (120p) · Chiều: Môn chuyên (150p)" },
            ].map((row) => (
              <div
                key={row.date}
                className="rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2.5"
              >
                <p className="text-xs font-black text-blue-800 dark:text-sky-300">{row.date}</p>
                <p className="mt-0.5 text-[11px] text-[var(--muted)]">{row.desc}</p>
              </div>
            ))}
          </div>
          <p className="mt-2.5 text-[10px] text-[var(--muted)]">
            Nguồn:{" "}
            <a
              href="https://thanhnien.vn/tuyen-sinh-lop-10-nam-2027-tai-tphcm-du-kien-ngay-thi-va-mon-thi-thu-3-185261223201730083.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-blue-700 underline underline-offset-2 dark:text-sky-300"
            >
              Báo Thanh Niên — Tuyển sinh lớp 10 năm 2027 tại TP.HCM
            </a>
          </p>
        </section>
      </div>

      {/* ==================== DESKTOP HOME (>= 768px) ==================== */}
      <div className="hidden space-y-7 md:block">
        {/* IPclass-inspired Hero Banner + Live Exam Countdown (01/06/2027) */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[minmax(0,1fr)_310px]">
          <section className="relative flex min-h-[460px] overflow-hidden rounded-3xl border border-sky-100 bg-gradient-to-br from-[#f8fbff] via-[#eef6ff] to-[#dff0ff] shadow-sm dark:border-[var(--line)] dark:from-[#1b1b20] dark:via-[#1c212a] dark:to-[#17202c] xl:min-h-[520px]">
            {/* Subtle academic blueprint grid + soft sunlit glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-60 dark:opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(37,99,235,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.06) 1px, transparent 1px)",
                backgroundSize: "34px 34px",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/70 blur-3xl dark:bg-sky-400/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 left-12 h-56 w-56 rounded-full bg-amber-200/25 blur-3xl dark:bg-amber-400/10"
            />

            <div className="relative z-10 grid w-full grid-cols-1 items-center gap-6 px-8 py-9 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.18fr)] lg:gap-6 xl:px-12 xl:py-11">
              {/* Left Typography & CTAs */}
              <div className="flex flex-col justify-center">
                <span className="hero-badge inline-flex w-fit items-center gap-1.5 rounded-full bg-blue-700 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-white shadow-xs">
                  <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                  Hành trình chinh phục
                </span>

                <h1 className="hero-title mt-3 text-3xl font-black uppercase leading-[1.1] tracking-tight text-blue-950 dark:text-sky-100 xl:text-[44px]">
                  Tuyển sinh vào 10{" "}
                  <span className="text-red-800 dark:text-amber-300">TP.HCM</span>
                </h1>

                <div className="hero-meta mt-3.5 inline-flex w-fit items-center gap-2 whitespace-nowrap rounded-xl border-2 border-blue-600/20 bg-white/95 px-3.5 py-1.5 text-[11px] font-black tracking-wide shadow-xs dark:border-sky-400/30 dark:bg-[#141316]/90 lg:text-xs">
                  <span className="text-emerald-700 dark:text-emerald-300">TOÁN 9</span>
                  <span className="text-[var(--muted)]">·</span>
                  <span className="text-blue-700 dark:text-sky-300">NGỮ VĂN 9</span>
                  <span className="text-[var(--muted)]">·</span>
                  <span className="text-red-700 dark:text-rose-300">TIẾNG ANH 9</span>
                </div>

                <p className="hero-meta mt-3.5 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-300 xl:text-[15px]">
                  Cổng ôn thi phi lợi nhuận dành cho <strong>{SITE_CONFIG.cohort}</strong>: Flashcard{" "}
                  {totalCards} từ vựng, {totalEngTests} đề chuyên đề và{" "}
                  {REAL_ENGLISH_EXAMS.length} đề thực chiến bấm giờ 90 phút.{" "}
                  <span className="font-semibold text-red-800 dark:text-amber-300">
                    (Cổng ôn hiện không có môn Ngữ văn.)
                  </span>
                </p>

                <div className="hero-meta mt-6 flex flex-wrap items-center gap-2 lg:flex-nowrap">
                  <Link
                    href="/de-thuc-chien"
                    className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-red-800 px-4 text-xs font-extrabold text-white shadow-sm transition hover:bg-red-900 active:scale-95 xl:px-5 xl:text-sm"
                  >
                    <Timer className="h-4 w-4 text-amber-300" />
                    Đề thực chiến ({REAL_ENGLISH_EXAMS.length})
                  </Link>
                  <Link
                    href="/tieng-anh"
                    className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-blue-200 bg-white/95 px-3.5 text-xs font-bold text-blue-900 shadow-xs transition hover:border-blue-400 hover:bg-blue-50 active:scale-95 dark:border-sky-800 dark:bg-[#232227] dark:text-sky-200 xl:px-4 xl:text-sm"
                  >
                    <BookOpenCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />
                    Ôn Tiếng Anh
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      window.dispatchEvent(
                        new CustomEvent("ask-ai", {
                          detail: {
                            prompt: `Hãy gợi ý cho mình lộ trình ôn thi Toán, Ngữ văn và Tiếng Anh vào 10 TP.HCM hiệu quả nhất cho học sinh ${SITE_CONFIG.cohort}.`,
                          },
                        })
                      )
                    }
                    className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--line)] bg-white/90 px-3.5 text-xs font-bold text-[var(--ink)] transition hover:border-amber-400 hover:bg-amber-50 active:scale-95 dark:bg-[#232227] xl:px-4 xl:text-sm"
                  >
                    <Sparkles className="h-4 w-4 text-amber-500" />
                    Hỏi AI
                  </button>
                </div>
              </div>

              {/* Right Real Grade 9 Textbook Showcase on 2 Oak Floating Shelves */}
              <div className="flex flex-col items-center justify-center gap-6 select-none">
                {/* Top Shelf: Toán 9 Tập 1 & Tập 2 */}
                <div className="relative flex flex-col items-center">
                  <div className="relative z-10 flex items-end justify-center gap-5 px-6">
                    {[
                      { src: "/books/toan-9-tap-1.jpg", alt: "Toán 9 Tập một", href: "/toan" },
                      { src: "/books/toan-9-tap-2.jpg", alt: "Toán 9 Tập hai", href: "/toan" },
                    ].map((b) => (
                      <Link
                        key={b.src}
                        href={b.href}
                        className="hero-book group relative block w-[116px] overflow-hidden rounded-[7px] bg-white shadow-[0_12px_24px_rgba(15,23,42,0.22),5px_0_0_#e2e8f0,6px_0_0_#cbd5e1] ring-1 ring-black/10 xl:w-[132px]"
                        style={{ aspectRatio: "3 / 4.15" }}
                      >
                        <img
                          src={b.src}
                          alt={b.alt}
                          className="h-full w-full object-cover"
                        />
                        <div className="pointer-events-none absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/20 to-transparent" />
                      </Link>
                    ))}
                  </div>
                  {/* Oak Shelf Plank */}
                  <div className="-mt-0.5 h-3.5 w-[310px] rounded-full bg-gradient-to-b from-[#e8cfa8] via-[#d3b07c] to-[#b58c55] shadow-[0_10px_18px_rgba(15,23,42,0.18)] xl:w-[356px]" />
                </div>

                {/* Bottom Shelf: Ngữ văn 9 Tập 1 · Tiếng Anh 9 Global Success · Ngữ văn 9 Tập 2 */}
                <div className="relative flex flex-col items-center">
                  <div className="relative z-10 flex items-end justify-center gap-4 px-5">
                    {[
                      { src: "/books/van-9-tap-1.jpg", alt: "Ngữ văn 9 Tập một", href: "/tuyen-sinh", cls: "w-[104px] xl:w-[118px]" },
                      { src: "/books/tieng-anh-9.jpg", alt: "Tiếng Anh 9 Global Success", href: "/tieng-anh", cls: "w-[116px] xl:w-[132px]" },
                      { src: "/books/van-9-tap-2.jpg", alt: "Ngữ văn 9 Tập hai", href: "/tuyen-sinh", cls: "w-[104px] xl:w-[118px]" },
                    ].map((b) => (
                      <Link
                        key={b.src}
                        href={b.href}
                        className={`hero-book group relative block overflow-hidden rounded-[7px] bg-white shadow-[0_12px_24px_rgba(15,23,42,0.22),5px_0_0_#e2e8f0,6px_0_0_#cbd5e1] ring-1 ring-black/10 ${b.cls}`}
                        style={{ aspectRatio: "3 / 4.15" }}
                      >
                        <img
                          src={b.src}
                          alt={b.alt}
                          className="h-full w-full object-cover"
                        />
                        <div className="pointer-events-none absolute inset-y-0 left-0 w-2 bg-gradient-to-r from-black/20 to-transparent" />
                      </Link>
                    ))}
                  </div>
                  {/* Oak Shelf Plank */}
                  <div className="-mt-0.5 h-3.5 w-[395px] rounded-full bg-gradient-to-b from-[#e8cfa8] via-[#d3b07c] to-[#b58c55] shadow-[0_10px_18px_rgba(15,23,42,0.18)] xl:w-[450px]" />
                </div>

                <span className="-mt-2 rounded-full border border-blue-200/80 bg-white/95 px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-blue-900 shadow-xs backdrop-blur-xs dark:border-white/10 dark:bg-black/45 dark:text-sky-200">
                  Bộ sách giáo khoa lớp 9 · Ôn thi vào 10
                </span>
              </div>
            </div>
          </section>

          <ExamCountdownCard />
        </div>

        {/* Exam Information Only (Desktop Home) */}
        <section className="space-y-4">
          {/* Disclaimer */}
          <div className="flex items-center gap-2.5 rounded-2xl border border-amber-300 bg-amber-50/90 px-4 py-3 text-xs text-amber-950 dark:border-amber-700/70 dark:bg-amber-950/40 dark:text-amber-200">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 dark:text-amber-300" />
            <p>
              <strong>Lưu ý:</strong> Theo Công văn 14084/SGDĐT-QLCL (28/12/2026), môn thi thứ 3 năm 2027–2028 là{" "}
              <strong>Tiếng Anh</strong>; lịch thi 01–02/06/2027 hiện là lịch dự kiến để học sinh tham khảo.
            </p>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-3 pt-1">
            <div>
              <h2 className="text-xl font-black text-[var(--ink)]">
                Thông tin kỳ thi tuyển sinh vào 10 năm 2027
              </h2>
              <p className="text-sm text-[var(--muted)]">
                Cấu trúc 3 môn thi thường và lịch thi dự kiến tại TP.HCM
              </p>
            </div>
            <Link
              href="/tuyen-sinh"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-xs font-bold text-red-800 shadow-xs transition hover:border-red-300 hover:bg-red-50 dark:text-amber-300 dark:hover:bg-red-950/40"
            >
              Xem điểm chuẩn &amp; tỉ lệ chọi <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* 3 Official Exam Subjects */}
          <div className="subjects-grid-gsap grid gap-4 md:grid-cols-3">
            {[
              {
                subject: "Ngữ văn",
                time: "120 phút",
                format: "Tự luận · Đọc hiểu & Làm văn (Nghị luận xã hội, Nghị luận văn học)",
                accent: "border-blue-200 bg-blue-50/50 dark:border-blue-900/60 dark:bg-blue-950/25",
                badge: "bg-blue-700 text-white",
                icon: FileText,
                iconCls: "text-blue-700 dark:text-sky-300",
              },
              {
                subject: "Toán",
                time: "120 phút",
                format: "Tự luận · 7 bài (Parabol, Vi-ét, Xác suất, Thực tế & Hình học phẳng)",
                accent: "border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/60 dark:bg-emerald-950/25",
                badge: "bg-emerald-700 text-white",
                icon: Calculator,
                iconCls: "text-emerald-700 dark:text-emerald-300",
              },
              {
                subject: "Ngoại ngữ (Tiếng Anh)",
                time: "90 phút",
                format: "40 câu · Trắc nghiệm, Biển báo, Đọc hiểu, Đục lỗ, Word Form, Từ điển & Viết câu",
                accent: "border-red-200 bg-red-50/50 dark:border-red-900/60 dark:bg-red-950/25",
                badge: "bg-red-800 text-white",
                icon: BookOpenCheck,
                iconCls: "text-red-800 dark:text-rose-300",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.subject}
                  className={`subject-card-gsap rounded-2xl border p-5 shadow-xs ${item.accent}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-base font-black text-[var(--ink)]">
                      <Icon className={`h-5 w-5 ${item.iconCls}`} />
                      {item.subject}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${item.badge}`}
                    >
                      <Clock className="h-3 w-3" /> {item.time}
                    </span>
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--muted)]">
                    {item.format}
                  </p>
                  <p className="mt-3 border-t border-black/5 pt-2.5 text-[11px] font-bold text-[var(--ink)]/75 dark:border-white/10">
                    Thang điểm 10 · Hệ số 1 · Lớp chuyên thi thêm môn chuyên (150p)
                  </p>
                  {item.subject === "Ngữ văn" && (
                    <span className="mt-2 inline-block rounded-full bg-slate-200/80 px-2.5 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      Cổng ôn không hỗ trợ môn Ngữ văn
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {/* Expected Schedule Timeline */}
          <div className="schedule-card-gsap rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-xs">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-black text-[var(--ink)]">
                <CalendarDays className="h-4 w-4 text-red-800 dark:text-amber-300" />
                Lịch thi dự kiến (năm 2027)
              </h3>
              <span className="text-[11px] font-semibold text-[var(--muted)]">
                Môn thi thứ 3 đề xuất: Ngoại ngữ
              </span>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { date: "31/05/2027 (Sáng 9h30)", desc: "Thí sinh sinh hoạt quy chế thi tại điểm thi" },
                { date: "01/06/2027", desc: "Sáng: Ngữ văn (120p) · Chiều: Ngoại ngữ (90p)" },
                { date: "02/06/2027", desc: "Sáng: Toán (120p) · Chiều: Môn chuyên (150p)" },
              ].map((row) => (
                <div
                  key={row.date}
                  className="rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-3"
                >
                  <p className="text-xs font-black text-blue-800 dark:text-sky-300">{row.date}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">{row.desc}</p>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11px] text-[var(--muted)]">
              Nguồn tham khảo:{" "}
              <a
                href="https://thanhnien.vn/tuyen-sinh-lop-10-nam-2027-tai-tphcm-du-kien-ngay-thi-va-mon-thi-thu-3-185261223201730083.htm"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-900 dark:text-sky-300"
              >
                Báo Thanh Niên — Tuyển sinh lớp 10 năm 2027 tại TP.HCM
              </a>
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}
