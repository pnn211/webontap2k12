"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

// Target exam date: June 1, 2027 (08:00 GMT+7)
const EXAM_TARGET_MS = new Date("2027-06-01T08:00:00+07:00").getTime();

interface TimeLeft {
  days: number;
  months: number;
  weeks: number;
  remDays: number;
  hours: number;
  minutes: number;
  seconds: number;
  ended: boolean;
}

function calcTimeLeft(): TimeLeft {
  const now = new Date();
  const diff = EXAM_TARGET_MS - now.getTime();
  if (diff <= 0) {
    return {
      days: 0,
      months: 0,
      weeks: 0,
      remDays: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      ended: true,
    };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  // Calendar breakdown: months / weeks / remaining days
  const target = new Date(EXAM_TARGET_MS);
  const startDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const endDay = new Date(target.getFullYear(), target.getMonth(), target.getDate());
  let months =
    (endDay.getFullYear() - startDay.getFullYear()) * 12 +
    (endDay.getMonth() - startDay.getMonth());
  const anchor = new Date(startDay.getFullYear(), startDay.getMonth() + months, startDay.getDate());
  if (anchor.getTime() > endDay.getTime()) {
    months -= 1;
    anchor.setMonth(anchor.getMonth() - 1);
  }
  const leftoverDays = Math.max(
    0,
    Math.round((endDay.getTime() - anchor.getTime()) / (1000 * 60 * 60 * 24))
  );
  const weeks = Math.floor(leftoverDays / 7);
  const remDays = leftoverDays % 7;

  return { days, months: Math.max(0, months), weeks, remDays, hours, minutes, seconds, ended: false };
}

export function ExamCountdownCard({ compact = false }: { compact?: boolean }) {
  const [left, setLeft] = useState<TimeLeft | null>(null);
  const [mode, setMode] = useState<"days" | "mwd">("days");
  const [displayDays, setDisplayDays] = useState<number | null>(null);
  const countedRef = useRef(false);
  const slideRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!left || countedRef.current) return;
      countedRef.current = true;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const obj = { val: 0 };
        gsap.to(obj, {
          val: left.days,
          duration: 0.75,
          ease: "power3.out",
          snap: { val: 1 },
          onUpdate: () => setDisplayDays(Math.round(obj.val)),
          onComplete: () => setDisplayDays(left.days),
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        setDisplayDays(left.days);
      });
      return () => mm.revert();
    },
    { dependencies: [Boolean(left)] }
  );

  useGSAP(
    () => {
      if (!slideRef.current) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(slideRef.current, {
          xPercent: mode === "days" ? 0 : -50,
          duration: 0.38,
          ease: "power3.inOut",
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(slideRef.current, { xPercent: mode === "days" ? 0 : -50 });
      });
      return () => mm.revert();
    },
    { dependencies: [mode] }
  );

  useEffect(() => {
    setLeft(calcTimeLeft());
    const tickId = window.setInterval(() => {
      setLeft(calcTimeLeft());
    }, 1000);
    const modeId = window.setInterval(() => {
      setMode((m) => (m === "days" ? "mwd" : "days"));
    }, 5000);
    return () => {
      window.clearInterval(tickId);
      window.clearInterval(modeId);
    };
  }, []);

  const daysStr = left ? String(displayDays ?? left.days) : "—";
  const hoursStr = left ? String(left.hours).padStart(2, "0") : "--";
  const minsStr = left ? String(left.minutes).padStart(2, "0") : "--";
  const secsStr = left ? String(left.seconds).padStart(2, "0") : "--";
  const toggleMode = () => setMode((m) => (m === "days" ? "mwd" : "days"));

  if (compact) {
    return (
      <section className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[var(--muted)]">
              Đường tới kỳ thi vào 10 · 01/06/2027
            </p>
            <p className="text-sm font-black text-blue-800 dark:text-amber-300">
              {left?.ended ? "Đã đến ngày thi! Chúc bạn thi tốt!" : "Đếm ngược ngày thi còn lại"}
            </p>
          </div>
          <Link
            href="/tuyen-sinh"
            aria-label="Xem lịch thi tuyển sinh"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blue-700 text-white shadow-xs transition hover:bg-blue-800 active:scale-95"
          >
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-3 flex items-stretch justify-between gap-2.5">
          {/* Interactive Days <-> Months/Weeks/Days Sliding Tile */}
          <button
            type="button"
            onClick={toggleMode}
            title="Bấm để chuyển đổi Ngày ↔ Tháng / Tuần / Ngày"
            className="block w-[108px] shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-blue-200/80 bg-blue-50/70 py-2.5 text-center transition hover:border-blue-400 active:scale-95 dark:border-sky-800/70 dark:bg-blue-950/35"
          >
            <div className="w-full overflow-hidden">
              <div
                ref={slideRef}
                className="flex w-[200%] items-center will-change-transform"
              >
                <div className="flex w-1/2 shrink-0 flex-col items-center justify-center px-2">
                  <span className="block text-2xl font-black leading-none tabular-nums text-blue-800 dark:text-sky-300">
                    {daysStr}
                  </span>
                  <span className="mt-1 block text-[9px] font-extrabold tracking-[0.14em] text-blue-700/80 dark:text-sky-300/80">
                    NGÀY
                  </span>
                </div>

                <div className="flex w-1/2 shrink-0 items-center justify-center gap-1.5 px-1.5 text-blue-800 dark:text-sky-300">
                  <div>
                    <span className="block text-sm font-black leading-none tabular-nums">{left?.months ?? "—"}</span>
                    <span className="text-[7.5px] font-bold opacity-80">THG</span>
                  </div>
                  <div>
                    <span className="block text-sm font-black leading-none tabular-nums">{left?.weeks ?? "—"}</span>
                    <span className="text-[7.5px] font-bold opacity-80">TUẦN</span>
                  </div>
                  <div>
                    <span className="block text-sm font-black leading-none tabular-nums">{left?.remDays ?? "—"}</span>
                    <span className="text-[7.5px] font-bold opacity-80">NGÀY</span>
                  </div>
                </div>
              </div>
            </div>
          </button>

          {/* Horizontal HH:MM:SS Row */}
          <div className="flex flex-1 flex-col items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--bg)] px-3 py-2.5">
            <p className="font-mono text-2xl font-black leading-none tracking-wider tabular-nums text-blue-800 dark:text-sky-300">
              {hoursStr}
              <span className="mx-0.5 text-blue-400 dark:text-sky-500">:</span>
              {minsStr}
              <span className="mx-0.5 text-blue-400 dark:text-sky-500">:</span>
              {secsStr}
            </p>
            <div className="mt-1 flex items-center gap-5 text-[9px] font-bold tracking-wider text-[var(--muted)]">
              <span>GIỜ</span>
              <span>PHÚT</span>
              <span>GIÂY</span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <aside className="flex h-full flex-col justify-between rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
      <div className="flex justify-end">
        <Link
          href="/tuyen-sinh"
          title="Xem lịch thi & thông tin tuyển sinh"
          aria-label="Xem lịch thi tuyển sinh"
          className="grid h-10 w-10 place-items-center rounded-full bg-blue-700 text-white shadow-sm transition hover:bg-blue-800 hover:shadow-md active:scale-95"
        >
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>

      <div className="my-4 text-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--muted)]">
          Đường tới
        </p>
        <h2 className="mt-1.5 text-xl font-black uppercase leading-snug tracking-tight text-blue-800 dark:text-sky-300 xl:text-2xl">
          Kỳ thi Tuyển sinh vào 10 2027
        </h2>
        <p className="mt-2 inline-block rounded-full bg-blue-50 px-3 py-0.5 text-[11px] font-bold text-blue-700 dark:bg-blue-950/60 dark:text-sky-300">
          Dự kiến 01/06/2027 · {left?.ended ? "Đã đến ngày thi" : "Còn lại"}
        </p>
      </div>

      <div className="space-y-3">
        {/* Interactive Big Days <-> Months/Weeks/Days Sliding Box on Top */}
        <button
          type="button"
          onClick={toggleMode}
          title="Bấm để chuyển đổi Ngày ↔ Tháng / Tuần / Ngày"
          className="block min-h-[118px] w-full cursor-pointer overflow-hidden rounded-2xl border border-blue-200/80 bg-blue-50/70 py-5 text-center shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition hover:border-blue-400 hover:bg-blue-50 active:scale-[0.98] dark:border-sky-800/70 dark:bg-blue-950/35 dark:hover:border-sky-500"
        >
          <div className="w-full overflow-hidden">
            <div
              ref={slideRef}
              className="flex w-[200%] items-center will-change-transform"
            >
              {/* Slide 1: Total Days */}
              <div className="w-1/2 shrink-0 px-4 text-center">
                <span className="block text-5xl font-black leading-none tabular-nums text-blue-800 dark:text-sky-300">
                  {daysStr}
                </span>
                <span className="mt-1.5 block text-xs font-extrabold tracking-[0.18em] text-blue-700/80 dark:text-sky-300/80">
                  NGÀY
                </span>
              </div>

              {/* Slide 2: Months / Weeks / Days */}
              <div className="w-1/2 shrink-0 px-4 text-center">
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <span className="block text-3xl font-black leading-none tabular-nums text-blue-800 dark:text-sky-300">
                      {left?.months ?? "—"}
                    </span>
                    <span className="mt-1 block text-[10px] font-extrabold tracking-[0.12em] text-blue-700/80 dark:text-sky-300/80">
                      THÁNG
                    </span>
                  </div>
                  <div className="border-x border-blue-200/80 dark:border-sky-800/70">
                    <span className="block text-3xl font-black leading-none tabular-nums text-blue-800 dark:text-sky-300">
                      {left?.weeks ?? "—"}
                    </span>
                    <span className="mt-1 block text-[10px] font-extrabold tracking-[0.12em] text-blue-700/80 dark:text-sky-300/80">
                      TUẦN
                    </span>
                  </div>
                  <div>
                    <span className="block text-3xl font-black leading-none tabular-nums text-blue-800 dark:text-sky-300">
                      {left?.remDays ?? "—"}
                    </span>
                    <span className="mt-1 block text-[10px] font-extrabold tracking-[0.12em] text-blue-700/80 dark:text-sky-300/80">
                      NGÀY
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Smooth morphing dot indicator */}
          <div className="mt-2.5 flex items-center justify-center gap-1.5">
            <span
              className={`h-1.5 rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mode === "days"
                  ? "w-4 bg-blue-600 dark:bg-sky-400"
                  : "w-1.5 bg-blue-300 dark:bg-sky-800"
              }`}
            />
            <span
              className={`h-1.5 rounded-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                mode === "mwd"
                  ? "w-4 bg-blue-600 dark:bg-sky-400"
                  : "w-1.5 bg-blue-300 dark:bg-sky-800"
              }`}
            />
          </div>
        </button>

        {/* Horizontal HH:MM:SS Row Underneath */}
        <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--bg)]/80 px-4 py-4 shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
          <p className="flex items-center font-mono text-3xl font-black leading-none tracking-wide tabular-nums text-blue-800 dark:text-sky-300 xl:text-[34px]">
            <span>{hoursStr}</span>
            <span className="mx-1 text-blue-400 dark:text-sky-500">:</span>
            <span>{minsStr}</span>
            <span className="mx-1 text-blue-400 dark:text-sky-500">:</span>
            <span>{secsStr}</span>
          </p>
          <div className="mt-1.5 grid w-full max-w-[190px] grid-cols-3 text-center text-[10px] font-bold tracking-[0.12em] text-[var(--muted)]">
            <span>GIỜ</span>
            <span>PHÚT</span>
            <span>GIÂY</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
