"use client";

import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  CalendarDays,
  ChevronDown,
  ExternalLink,
  FileText,
  Info,
  MapPin,
  School,
  Search,
  Users,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { BENCHMARK_SCORES_2026 } from "@/data/benchmarkScores2026";

function normalizeVi(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

type TabId = "thong-tin" | "diem-chuan" | "ti-le-choi";

const EXAM_SCHEDULE = [
  {
    date: "31/5/2027",
    note: "(9 giờ 30 phút)",
    rows: [
      {
        session: "Sáng",
        subject: "Sinh hoạt Quy chế thi & kiểm tra thông tin cá nhân tại Điểm thi",
        colSpan: true,
      },
    ],
  },
  {
    date: "1/6/2027",
    rows: [
      {
        session: "Sáng",
        subject: "Ngữ văn",
        duration: "120 phút",
        openBag: "7 giờ 30",
        handOut: "7 giờ 55",
        start: "8 giờ 00",
      },
      {
        session: "Chiều",
        subject: "Ngoại ngữ",
        duration: "90 phút",
        openBag: "13 giờ 30",
        handOut: "13 giờ 55",
        start: "14 giờ 00",
      },
    ],
  },
  {
    date: "2/6/2027",
    rows: [
      {
        session: "Sáng",
        subject: "Toán",
        duration: "120 phút",
        openBag: "7 giờ 30",
        handOut: "7 giờ 55",
        start: "8 giờ 00",
      },
      {
        session: "Chiều",
        subject: "Môn chuyên",
        duration: "150 phút",
        openBag: "13 giờ 30",
        handOut: "13 giờ 55",
        start: "14 giờ 00",
      },
    ],
  },
];

const TABS: {
  id: TabId;
  title: string;
  desc: string;
  badge: string;
  icon: typeof CalendarDays;
  color: string;
}[] = [
  {
    id: "thong-tin",
    title: "Thông tin & lịch tuyển sinh",
    desc: "Phương án môn thi thứ 3, lịch thi dự kiến 2027–2028 và căn cứ pháp lý (tham khảo, chưa chính thức).",
    badge: "Tham khảo · 2027–2028",
    icon: CalendarDays,
    color: "from-red-700 to-rose-800",
  },
  {
    id: "diem-chuan",
    title: "Điểm chuẩn các trường THPT",
    desc: `Bảng tra cứu điểm trúng tuyển chính thức năm học 2026–2027 của ${BENCHMARK_SCORES_2026.length} trường, lọc theo phường/xã.`,
    badge: `Chính thức · ${BENCHMARK_SCORES_2026.length} trường`,
    icon: BarChart3,
    color: "from-blue-600 to-indigo-700",
  },
  {
    id: "ti-le-choi",
    title: "Chỉ tiêu & tỉ lệ chọi",
    desc: "So sánh chỉ tiêu tuyển sinh, số lượng đăng ký NV1 và tỉ lệ chọi giữa các trường công lập TP.HCM.",
    badge: "Đang cập nhật dữ liệu…",
    icon: Users,
    color: "from-emerald-600 to-teal-700",
  },
];

export default function TuyenSinhPage() {
  const [activeTab, setActiveTab] = useState<TabId | null>(null);
  const [search, setSearch] = useState("");
  const [selectedWard, setSelectedWard] = useState("ALL");
  const [wardDropdownOpen, setWardDropdownOpen] = useState(false);
  const [wardQuery, setWardQuery] = useState("");
  const wardBoxRef = useRef<HTMLDivElement>(null);
  const wardInputRef = useRef<HTMLInputElement>(null);
  const [sortBy, setSortBy] = useState<"default" | "nv1-desc" | "nv1-asc" | "name">("default");

  useEffect(() => {
    if (!wardDropdownOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (wardBoxRef.current && !wardBoxRef.current.contains(e.target as Node)) {
        setWardDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    const t = window.setTimeout(() => wardInputRef.current?.focus(), 20);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      window.clearTimeout(t);
    };
  }, [wardDropdownOpen]);

  const wards = useMemo(() => {
    const set = new Set(BENCHMARK_SCORES_2026.map((s) => s.ward));
    return Array.from(set).sort((a, b) => a.localeCompare(b, "vi"));
  }, []);

  const filteredWards = useMemo(() => {
    const q = normalizeVi(wardQuery);
    if (!q) return wards;
    return wards.filter((w) => normalizeVi(w).includes(q));
  }, [wards, wardQuery]);

  const filteredSchools = useMemo(() => {
    const q = normalizeVi(search);
    const list = BENCHMARK_SCORES_2026.filter((s) => {
      if (selectedWard !== "ALL" && s.ward !== selectedWard) return false;
      if (!q) return true;
      return (
        normalizeVi(s.name).includes(q) ||
        normalizeVi(s.code).includes(q) ||
        normalizeVi(s.ward).includes(q)
      );
    });
    if (sortBy === "nv1-desc")
      return [...list].sort((a, b) => b.nv1 - a.nv1 || a.name.localeCompare(b.name, "vi"));
    if (sortBy === "nv1-asc")
      return [...list].sort((a, b) => a.nv1 - b.nv1 || a.name.localeCompare(b.name, "vi"));
    if (sortBy === "name") return [...list].sort((a, b) => a.name.localeCompare(b.name, "vi"));
    return list;
  }, [search, selectedWard, sortBy]);

  const maxNv1 = filteredSchools.length
    ? Math.max(...filteredSchools.map((s) => s.nv1))
    : null;
  const minNv1 = filteredSchools.length
    ? Math.min(...filteredSchools.map((s) => s.nv1))
    : null;

  const toggleTab = (id: TabId) => {
    setActiveTab((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
          <School className="h-3.5 w-3.5" /> Tuyển sinh lớp 10 TP.HCM
        </span>
        <h1 className="mt-2 text-2xl font-black sm:text-3xl">
          Thông tin Tuyển sinh, Điểm chuẩn &amp; Tỉ lệ chọi
        </h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Bấm vào từng mục bên dưới để mở xem chi tiết.
        </p>
      </div>

      {/* 3 Collapsed Tab Cards */}
      <div className="grid gap-5 md:grid-cols-3">
        {TABS.map(({ id, title, desc, badge, icon: Icon, color }) => {
          const isOpen = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => toggleTab(id)}
              aria-expanded={isOpen}
              className={`group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-[var(--surface)] text-left shadow-sm transition duration-200 active:scale-[0.99] ${
                isOpen
                  ? "border-red-500 ring-2 ring-red-200 dark:border-amber-400 dark:ring-amber-900/50"
                  : "border-[var(--line)] hover:-translate-y-0.5 hover:shadow-md"
              }`}
            >
              <div className={`bg-gradient-to-br ${color} p-5 text-white`}>
                <div className="flex items-center justify-between">
                  <Icon className="h-6 w-6 opacity-90" />
                  <ChevronDown
                    className={`h-5 w-5 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
                <h2 className="mt-3 text-lg font-extrabold leading-snug">{title}</h2>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <p className="text-sm leading-relaxed text-[var(--muted)]">{desc}</p>
                <div className="mt-4 flex items-center justify-between gap-2">
                  <span className="inline-block rounded-full bg-[var(--pill-bg)] px-3 py-1 text-xs font-bold text-[var(--muted)]">
                    {badge}
                  </span>
                  <span className="text-xs font-extrabold text-red-800 dark:text-amber-300">
                    {isOpen ? "Thu gọn" : "Xem chi tiết"}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Expanded Panel 1: Thông tin & lịch tuyển sinh 2027-2028 */}
      {activeTab === "thong-tin" && (
        <div className="animate-card-rise space-y-5">
          {/* Prominent Disclaimer Banner */}
          <div
            role="alert"
            className="flex items-start gap-3.5 rounded-2xl border-2 border-amber-400 bg-amber-50 p-5 text-amber-950 shadow-sm dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-100"
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-400/30 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300">
              <AlertTriangle className="h-5 w-5" />
            </span>
            <div className="space-y-1 text-sm leading-relaxed">
              <p className="font-black uppercase tracking-wide text-amber-900 dark:text-amber-300">
                Thông tin chỉ mang tính tham khảo
              </p>
              <p>
                Các nội dung và lịch thi dự kiến bên dưới được tổng hợp từ báo cáo phương án tổ chức kỳ thi và{" "}
                <strong className="underline decoration-amber-600 underline-offset-2">
                  chưa có xác nhận chính thức từ Sở GD&amp;ĐT TP.HCM
                </strong>
                . Học sinh và phụ huynh vui lòng theo dõi thông báo chính thức từ Sở GD&amp;ĐT TP.HCM khi được công bố.
              </p>
            </div>
          </div>

          <section className="space-y-5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-800 dark:bg-red-950/60 dark:text-amber-300">
                  <FileText className="h-3.5 w-3.5" /> Báo cáo phương án (ngày 24/12)
                </span>
                <h2 className="text-xl font-black sm:text-2xl">
                  TP.HCM tiếp tục chọn Ngoại ngữ là môn thi thứ 3
                </h2>
              </div>
              <span className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:border-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                Dự kiến · Chưa chính thức
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
                <p className="text-xs font-bold uppercase text-[var(--muted)]">3 môn thi thường</p>
                <p className="mt-1 text-base font-black text-red-800 dark:text-amber-300">
                  Văn · Toán · Ngoại ngữ
                </p>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Ngữ văn 120p · Toán 120p · Ngoại ngữ 90p
                </p>
              </div>
              <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
                <p className="text-xs font-bold uppercase text-[var(--muted)]">Lịch thi dự kiến</p>
                <p className="mt-1 text-base font-black text-red-800 dark:text-amber-300">
                  01 &amp; 02/06/2027
                </p>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Sinh hoạt quy chế: sáng 31/5/2027 (9h30)
                </p>
              </div>
              <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4">
                <p className="text-xs font-bold uppercase text-[var(--muted)]">Lớp chuyên</p>
                <p className="mt-1 text-base font-black text-red-800 dark:text-amber-300">
                  Thêm 1 môn chuyên (150p)
                </p>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Đề thi riêng theo môn chuyên đăng ký
                </p>
              </div>
            </div>

            <div className="space-y-3 text-sm leading-relaxed text-[var(--ink)]/90">
              <p>
                Trong phương án tổ chức kỳ thi tuyển sinh lớp 10 năm học 2027–2028 báo cáo Chủ tịch UBND TP.HCM, Sở GD&amp;ĐT TP.HCM tiếp tục đề xuất lựa chọn{" "}
                <strong>Ngoại ngữ là môn thi thứ 3</strong>. Đây là năm thứ 3 liên tiếp TP.HCM lựa chọn Ngoại ngữ (sau năm học 2025–2026 và 2026–2027), bảo đảm đúng quy định không chọn cùng một môn thi thứ 3 quá 3 năm liên tiếp.
              </p>
              <p>
                Phó Giám đốc Sở GD&amp;ĐT TP.HCM Nguyễn Văn Phong cho biết việc giữ nguyên lựa chọn nhằm duy trì sự ổn định trong công tác tuyển sinh, giúp học sinh yên tâm học tập, đồng thời tạo điều kiện cho phụ huynh và nhà trường chủ động chuẩn bị.
              </p>
            </div>

            <div className="space-y-1.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 text-xs leading-relaxed text-[var(--muted)]">
              <p className="flex items-center gap-1.5 font-extrabold text-[var(--ink)]">
                <BookOpen className="h-4 w-4 text-red-800 dark:text-amber-300" />
                Căn cứ quy định được viện dẫn trong báo cáo:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>
                  Quy định chuyển tiếp tại <strong>khoản 1 Điều 3 Thông tư 113/2026</strong> của Bộ GD&amp;ĐT (ban hành ngày 22/12/2026) về quy chế tiếp nhận học sinh đầu cấp giáo dục phổ thông.
                </li>
                <li>
                  Việc tuyển vào lớp 10 THPT và lớp 10 THPT chuyên tiếp tục thực hiện theo <strong>khoản 1 Điều 13</strong>.
                </li>
                <li>
                  Tuyển thẳng, chế độ ưu tiên và khuyến khích thực hiện theo <strong>Điều 14</strong> quy chế ban hành kèm <strong>Thông tư 30/2024</strong> của Bộ GD&amp;ĐT (hiệu lực từ ngày 14/02/2025).
                </li>
                <li>
                  Phạm vi nội dung thi nằm trong chương trình GDPT cấp THCS, chủ yếu là <strong>chương trình lớp 9</strong>.
                </li>
              </ul>
            </div>
          </section>

          <section className="space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-lg font-black sm:text-xl">
                <CalendarDays className="h-5 w-5 text-red-800 dark:text-amber-300" />
                Lịch thi dự kiến (thường &amp; chuyên năm 2027)
              </h2>
              <span className="text-xs font-bold text-amber-700 dark:text-amber-300">
                * Chỉ mang tính tham khảo
              </span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-[var(--line)]">
              <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[var(--pill-bg)] text-[var(--ink)]">
                    <th className="border-b border-r border-[var(--line)] px-3 py-2.5 font-extrabold">
                      Ngày thi
                    </th>
                    <th className="border-b border-r border-[var(--line)] px-3 py-2.5 font-extrabold">
                      Buổi
                    </th>
                    <th className="border-b border-r border-[var(--line)] px-3 py-2.5 font-extrabold">
                      Bài thi
                    </th>
                    <th className="border-b border-r border-[var(--line)] px-3 py-2.5 font-extrabold">
                      Thời gian làm bài
                    </th>
                    <th className="border-b border-r border-[var(--line)] px-3 py-2.5 font-extrabold">
                      Giờ mở túi đề
                    </th>
                    <th className="border-b border-r border-[var(--line)] px-3 py-2.5 font-extrabold">
                      Giờ phát đề
                    </th>
                    <th className="border-b border-[var(--line)] px-3 py-2.5 font-extrabold">
                      Giờ bắt đầu làm bài
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {EXAM_SCHEDULE.map((day) =>
                    day.rows.map((row, idx) => (
                      <tr
                        key={`${day.date}-${row.session}`}
                        className="border-b border-[var(--line)] last:border-b-0"
                      >
                        {idx === 0 && (
                          <td
                            rowSpan={day.rows.length}
                            className="border-r border-[var(--line)] px-3 py-2.5 align-top font-bold whitespace-nowrap"
                          >
                            <div>{day.date}</div>
                            {"note" in day && day.note && (
                              <div className="mt-0.5 text-[11px] font-medium text-[var(--muted)]">
                                {day.note}
                              </div>
                            )}
                          </td>
                        )}
                        <td className="border-r border-[var(--line)] px-3 py-2.5 font-semibold whitespace-nowrap">
                          {row.session}
                        </td>
                        {"colSpan" in row && row.colSpan ? (
                          <td colSpan={5} className="px-3 py-2.5 text-[var(--muted)]">
                            {row.subject}
                          </td>
                        ) : (
                          <>
                            <td className="border-r border-[var(--line)] px-3 py-2.5 font-bold text-red-800 dark:text-amber-300 whitespace-nowrap">
                              {row.subject}
                            </td>
                            <td className="border-r border-[var(--line)] px-3 py-2.5 whitespace-nowrap">
                              {"duration" in row ? row.duration : ""}
                            </td>
                            <td className="border-r border-[var(--line)] px-3 py-2.5 whitespace-nowrap">
                              {"openBag" in row ? row.openBag : ""}
                            </td>
                            <td className="border-r border-[var(--line)] px-3 py-2.5 whitespace-nowrap">
                              {"handOut" in row ? row.handOut : ""}
                            </td>
                            <td className="px-3 py-2.5 font-semibold whitespace-nowrap">
                              {"start" in row ? row.start : ""}
                            </td>
                          </>
                        )}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="flex items-start gap-2 rounded-xl bg-[var(--bg)] p-3.5 text-xs leading-relaxed text-[var(--muted)]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400" />
              <div className="space-y-1.5">
                <p>
                  Sau khi báo cáo UBND TP.HCM về phương án tổ chức kỳ thi, Sở GD&amp;ĐT TP.HCM sẽ thông tin chi tiết về số môn thi, lịch thi và định hướng đề thi đến các địa phương, trường học. Kế hoạch tiếp nhận học sinh đầu cấp lớp 1, lớp 6 năm học 2027–2028 dự kiến tham mưu UBND TP.HCM trước ngày <strong>31/3/2027</strong>.
                </p>
                <p className="font-semibold text-[var(--ink)]">
                  Nguồn tham khảo:{" "}
                  <a
                    href="https://thanhnien.vn/tuyen-sinh-lop-10-nam-2027-tai-tphcm-du-kien-ngay-thi-va-mon-thi-thu-3-185261223201730083.htm"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-red-800 underline underline-offset-2 hover:text-red-900 dark:text-amber-300"
                  >
                    Báo Thanh Niên — Tuyển sinh lớp 10 năm 2027 tại TP.HCM: Dự kiến ngày thi và môn thi thứ 3
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </p>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Expanded Panel 2: Điểm chuẩn các trường THPT 2026-2027 */}
      {activeTab === "diem-chuan" && (
        <section
          id="diem-chuan"
          className="animate-card-rise space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm sm:p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 dark:bg-blue-950/60 dark:text-blue-300">
                <BarChart3 className="h-3.5 w-3.5" /> Điểm chính thức · Năm học 2026–2027
              </span>
              <h2 className="mt-2 text-lg font-black sm:text-xl">
                Bảng điểm chuẩn vào lớp 10 các trường THPT ({BENCHMARK_SCORES_2026.length} trường)
              </h2>
              <p className="mt-0.5 text-xs text-[var(--muted)]">
                Theo công bố của Sở GD&amp;ĐT TP.HCM (ngày 30/06/2026). Chọn phường/xã hoặc tìm tên trường để tra cứu nhanh.
              </p>
            </div>
          </div>

          {/* Search & Filter Controls */}
          <div className="grid gap-3 sm:grid-cols-12">
            <div className="relative sm:col-span-5">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm tên trường, mã trường..."
                aria-label="Tìm tên trường hoặc mã trường"
                className="h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] pl-9 pr-8 text-sm outline-none focus:border-red-400"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--muted)] hover:text-[var(--ink)]"
                  aria-label="Xóa từ khóa"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="relative sm:col-span-4" ref={wardBoxRef}>
              <button
                type="button"
                onClick={() => setWardDropdownOpen((o) => !o)}
                aria-expanded={wardDropdownOpen}
                aria-label="Lọc theo phường hoặc xã"
                className="flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] pl-9 pr-3 text-left text-sm font-medium outline-none transition hover:border-red-300 focus:border-red-400"
              >
                <MapPin className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-red-800 dark:text-amber-300" />
                <span className="truncate">
                  {selectedWard === "ALL"
                    ? `Tất cả phường/xã (${wards.length})`
                    : selectedWard}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--muted)] transition-transform ${
                    wardDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {wardDropdownOpen && (
                <div className="animate-chat-pop absolute left-0 right-0 top-12 z-30 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-xl">
                  <div className="relative border-b border-[var(--line)] p-2">
                    <Search className="pointer-events-none absolute left-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" />
                    <input
                      ref={wardInputRef}
                      type="text"
                      value={wardQuery}
                      onChange={(e) => setWardQuery(e.target.value)}
                      placeholder="Gõ tên phường/xã (VD: ben thanh)..."
                      aria-label="Tìm tên phường hoặc xã"
                      className="h-9 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] pl-8 pr-7 text-xs outline-none focus:border-red-400"
                    />
                    {wardQuery && (
                      <button
                        type="button"
                        onClick={() => setWardQuery("")}
                        className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--muted)] hover:text-[var(--ink)]"
                        aria-label="Xóa từ khóa phường/xã"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  <ul className="max-h-60 overflow-y-auto p-1 text-xs sm:text-sm">
                    <li>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedWard("ALL");
                          setWardQuery("");
                          setWardDropdownOpen(false);
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left font-bold transition ${
                          selectedWard === "ALL"
                            ? "bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-amber-300"
                            : "hover:bg-[var(--pill-bg)]"
                        }`}
                      >
                        <span>Tất cả phường/xã</span>
                        <span className="text-[11px] font-semibold opacity-70">{wards.length}</span>
                      </button>
                    </li>
                    {filteredWards.length === 0 ? (
                      <li className="px-3 py-4 text-center text-xs text-[var(--muted)]">
                        Không tìm thấy phường/xã phù hợp.
                      </li>
                    ) : (
                      filteredWards.map((ward) => (
                        <li key={ward}>
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedWard(ward);
                              setWardQuery("");
                              setWardDropdownOpen(false);
                            }}
                            className={`flex w-full cursor-pointer items-center rounded-lg px-3 py-2 text-left transition ${
                              selectedWard === ward
                                ? "bg-red-50 font-bold text-red-800 dark:bg-red-950/60 dark:text-amber-300"
                                : "hover:bg-[var(--pill-bg)]"
                            }`}
                          >
                            <span className="truncate">{ward}</span>
                          </button>
                        </li>
                      ))
                    )}
                  </ul>
                </div>
              )}
            </div>

            <div className="sm:col-span-3">
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "default" | "nv1-desc" | "nv1-asc" | "name")
                }
                aria-label="Sắp xếp danh sách"
                className="h-10 w-full cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 text-sm font-medium outline-none focus:border-red-400"
              >
                <option value="default">Sắp xếp: Mã trường</option>
                <option value="nv1-desc">NV1: Cao → Thấp</option>
                <option value="nv1-asc">NV1: Thấp → Cao</option>
                <option value="name">Tên trường: A → Z</option>
              </select>
            </div>
          </div>

          {/* Summary Chips */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-[var(--pill-bg)] px-3 py-1 font-bold text-[var(--ink)]">
              Hiển thị: {filteredSchools.length}/{BENCHMARK_SCORES_2026.length} trường
            </span>
            {maxNv1 !== null && minNv1 !== null && (
              <>
                <span className="rounded-full bg-emerald-50 px-3 py-1 font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                  NV1 cao nhất: {maxNv1}
                </span>
                <span className="rounded-full bg-amber-50 px-3 py-1 font-bold text-amber-800 dark:bg-amber-950/50 dark:text-amber-300">
                  NV1 thấp nhất: {minNv1}
                </span>
              </>
            )}
            {(selectedWard !== "ALL" || search.trim() || sortBy !== "default") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setSelectedWard("ALL");
                  setSortBy("default");
                }}
                className="cursor-pointer rounded-full border border-red-300 px-3 py-1 font-bold text-red-700 hover:bg-red-50 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-950/40"
              >
                Đặt lại bộ lọc
              </button>
            )}
          </div>

          {/* Responsive Table */}
          <div className="max-h-[540px] overflow-auto rounded-xl border border-[var(--line)]">
            <table className="w-full min-w-[620px] border-collapse text-left text-xs sm:text-sm">
              <thead className="sticky top-0 z-10 bg-[var(--pill-bg)] text-[var(--ink)] shadow-xs">
                <tr>
                  <th className="border-b border-r border-[var(--line)] px-3 py-2.5 font-extrabold whitespace-nowrap">
                    Mã trường
                  </th>
                  <th className="border-b border-r border-[var(--line)] px-3 py-2.5 font-extrabold">
                    Tên trường
                  </th>
                  <th className="border-b border-r border-[var(--line)] px-3 py-2.5 font-extrabold whitespace-nowrap">
                    Phường / Xã
                  </th>
                  <th className="border-b border-r border-[var(--line)] px-3 py-2.5 text-center font-extrabold whitespace-nowrap">
                    NV1
                  </th>
                  <th className="border-b border-r border-[var(--line)] px-3 py-2.5 text-center font-extrabold whitespace-nowrap">
                    NV2
                  </th>
                  <th className="border-b border-[var(--line)] px-3 py-2.5 text-center font-extrabold whitespace-nowrap">
                    NV3
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredSchools.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center text-sm text-[var(--muted)]">
                      Không tìm thấy trường phù hợp với bộ lọc hiện tại.
                    </td>
                  </tr>
                ) : (
                  filteredSchools.map((s) => (
                    <tr
                      key={s.code}
                      className="border-b border-[var(--line)] transition-colors last:border-b-0 hover:bg-[var(--bg)]"
                    >
                      <td className="border-r border-[var(--line)] px-3 py-2 font-mono text-xs font-semibold text-[var(--muted)] whitespace-nowrap">
                        {s.code}
                      </td>
                      <td className="border-r border-[var(--line)] px-3 py-2 font-bold text-[var(--ink)]">
                        {s.name}
                      </td>
                      <td className="border-r border-[var(--line)] px-3 py-2 text-[var(--muted)] whitespace-nowrap">
                        {s.ward}
                      </td>
                      <td className="border-r border-[var(--line)] px-3 py-2 text-center font-black tabular-nums text-red-800 dark:text-amber-300">
                        {s.nv1}
                      </td>
                      <td className="border-r border-[var(--line)] px-3 py-2 text-center font-semibold tabular-nums">
                        {s.nv2}
                      </td>
                      <td className="px-3 py-2 text-center font-semibold tabular-nums">
                        {s.nv3}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Expanded Panel 3: Chỉ tiêu & tỉ lệ chọi */}
      {activeTab === "ti-le-choi" && (
        <div className="animate-card-rise rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface)] p-10 text-center shadow-sm">
          <Users className="mx-auto h-10 w-10 text-[var(--muted)]" />
          <p className="mt-3 text-base font-bold">Chưa có dữ liệu chỉ tiêu &amp; tỉ lệ chọi</p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Dữ liệu chính thức sẽ được cập nhật sớm ngay khi Sở GD&amp;ĐT TP.HCM công bố.
          </p>
        </div>
      )}
    </div>
  );
}
