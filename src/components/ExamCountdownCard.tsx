"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

// Target exam date: June 1, 2027 (08:00 GMT+7)
const EXAM_TARGET_MS = new Date("2027-06-01T08:00:00+07:00").getTime();

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  ended: boolean;
}

function calcTimeLeft(): TimeLeft {
  const diff = EXAM_TARGET_MS - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, ended: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, ended: false };
}

export function ExamCountdownCard({ compact = false }: { compact?: boolean }) {
  const [left, setLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setLeft(calcTimeLeft());
    const id = window.setInterval(() => {
      setLeft(calcTimeLeft());
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const cells = [
    { label: "NGÀY", value: left ? String(left.days) : "—" },
    { label: "GIỜ", value: left ? String(left.hours).padStart(2, "0") : "—" },
    { label: "PHÚT", value: left ? String(left.minutes).padStart(2, "0") : "—" },
    { label: "GIÂY", value: left ? String(left.seconds).padStart(2, "0") : "—" },
  ];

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

        <div className="mt-3 grid grid-cols-4 gap-2">
          {cells.map((c) => (
            <div
              key={c.label}
              className="rounded-xl border border-[var(--line)] bg-[var(--bg)] py-2.5 text-center"
            >
              <p className="text-lg font-black leading-none tabular-nums text-blue-800 dark:text-sky-300">
                {c.value}
              </p>
              <p className="mt-1 text-[9px] font-bold tracking-wider text-[var(--muted)]">
                {c.label}
              </p>
            </div>
          ))}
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

      <div className="grid grid-cols-2 gap-3">
        {cells.map((c) => (
          <div
            key={c.label}
            className="flex flex-col items-center justify-center rounded-2xl border border-[var(--line)] bg-[var(--bg)]/80 px-3 py-5 shadow-[0_1px_2px_rgba(15,23,42,0.03)] transition hover:border-blue-300 dark:hover:border-sky-600/60"
          >
            <span className="text-3xl font-black leading-none tabular-nums text-blue-800 dark:text-sky-300 xl:text-[34px]">
              {c.value}
            </span>
            <span className="mt-1.5 text-[11px] font-bold tracking-[0.14em] text-[var(--muted)]">
              {c.label}
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
}
