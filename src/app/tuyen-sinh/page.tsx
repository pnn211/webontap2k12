"use client";

import { CalendarDays, BarChart3, School, Users } from "lucide-react";

const SECTIONS = [
  {
    id: "thong-tin",
    title: "Thông tin & lịch tuyển sinh",
    desc: "Mốc thời gian đăng ký nguyện vọng, lịch thi chính thức, quy chế cộng điểm ưu tiên và lưu ý phòng thi lớp 10 TP.HCM.",
    icon: CalendarDays,
    color: "from-red-700 to-rose-800",
  },
  {
    id: "diem-chuan",
    title: "Điểm chuẩn các trường THPT",
    desc: "Bảng tra cứu điểm chuẩn NV1, NV2, NV3 theo từng năm để học sinh dễ đặt mục tiêu và chọn trường phù hợp năng lực.",
    icon: BarChart3,
    color: "from-blue-600 to-indigo-700",
  },
  {
    id: "ti-le-choi",
    title: "Chỉ tiêu & tỉ lệ chọi",
    desc: "So sánh chỉ tiêu tuyển sinh, số lượng đăng ký NV1 và tỉ lệ chọi giữa các trường công lập TP.HCM.",
    icon: Users,
    color: "from-emerald-600 to-teal-700",
  },
];

export default function TuyenSinhPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
          <School className="h-3.5 w-3.5" /> Tuyển sinh lớp 10 TP.HCM
        </span>
        <h1 className="mt-2 text-2xl font-black sm:text-3xl">
          Thông tin Tuyển sinh, Điểm chuẩn &amp; Tỉ lệ chọi
        </h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Tổng hợp thông tin chính thức, bảng điểm chuẩn các trường THPT và tỉ lệ chọi từng năm.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {SECTIONS.map(({ id, title, desc, icon: Icon, color }) => (
          <div
            key={id}
            className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm"
          >
            <div className={`bg-gradient-to-br ${color} p-5 text-white`}>
              <Icon className="h-6 w-6 opacity-90" />
              <h2 className="mt-3 text-lg font-extrabold leading-snug">{title}</h2>
            </div>
            <div className="p-5">
              <p className="text-sm leading-relaxed text-[var(--muted)]">{desc}</p>
              <span className="mt-4 inline-block rounded-full bg-[var(--pill-bg)] px-3 py-1 text-xs font-bold text-[var(--muted)]">
                Đang cập nhật dữ liệu…
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface)] p-10 text-center">
        <School className="mx-auto h-10 w-10 text-[var(--muted)]" />
        <p className="mt-3 text-base font-bold">Chưa có dữ liệu điểm chuẩn &amp; tỉ lệ chọi</p>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Dữ liệu chính thức sẽ được cập nhật sớm (có bảng tìm kiếm &amp; lọc theo quận/huyện, điểm chuẩn NV1–NV3).
        </p>
      </div>
    </div>
  );
}
