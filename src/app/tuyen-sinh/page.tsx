"use client";

import {
  AlertTriangle,
  ArrowUpDown,
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileText,
  Info,
  MapPin,
  Scale,
  School,
  Search,
  Users,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { BENCHMARK_SCORES_2026 } from "@/data/benchmarkScores2026";
import { COMPETITION_RATIO_2026 } from "@/data/competitionRatio2026";

function normalizeVi(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .trim();
}

function schoolMatchKey(name: string): string {
  return normalizeVi(name)
    .replace(/\b(truong|thpt|thcs|tieu hoc|ptth|pt|va)\b/g, " ")
    .replace(/[^a-z0-9]+/g, "");
}

const RATIO_BY_SCHOOL_KEY = new Map<string, (typeof COMPETITION_RATIO_2026)[number]>();
for (const item of COMPETITION_RATIO_2026) {
  RATIO_BY_SCHOOL_KEY.set(schoolMatchKey(item.name), item);
}

function getRatioBadgeClass(ratio: number): string {
  if (ratio >= 2) {
    return "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800/70 dark:bg-rose-950/60 dark:text-rose-300";
  }
  if (ratio >= 1.5) {
    return "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-800/70 dark:bg-amber-950/60 dark:text-amber-300";
  }
  if (ratio >= 1) {
    return "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800/70 dark:bg-blue-950/60 dark:text-blue-300";
  }
  return "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300";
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
    desc: `Bảng điểm chuẩn năm 2026 của ${BENCHMARK_SCORES_2026.length} trường (chỉ mang tính chất tham khảo), lọc theo phường/xã.`,
    badge: `Năm 2026 · Tham khảo`,
    icon: BarChart3,
    color: "from-blue-600 to-indigo-700",
  },
  {
    id: "ti-le-choi",
    title: "Chỉ tiêu & tỉ lệ chọi",
    desc: `Tổng hợp chỉ tiêu, NV1 và tỉ lệ chọi năm 2026 của ${COMPETITION_RATIO_2026.length} trường công lập (chỉ mang tính tham khảo).`,
    badge: "Năm 2026 · Tham khảo",
    icon: Users,
    color: "from-emerald-600 to-teal-700",
  },
];

const RATIO_SORT_OPTIONS: {
  value: "ratio-desc" | "ratio-asc" | "quota-desc" | "name";
  label: string;
}[] = [
  { value: "ratio-desc", label: "Tỉ lệ chọi: Cao → Thấp" },
  { value: "ratio-asc", label: "Tỉ lệ chọi: Thấp → Cao" },
  { value: "quota-desc", label: "Chỉ tiêu: Cao → Thấp" },
  { value: "name", label: "Tên trường: A → Z" },
];

const SORT_OPTIONS: { value: "default" | "nv1-desc" | "nv1-asc" | "name"; label: string }[] = [
  { value: "default", label: "Sắp xếp: Mã trường" },
  { value: "nv1-desc", label: "NV1: Cao → Thấp" },
  { value: "nv1-asc", label: "NV1: Thấp → Cao" },
  { value: "name", label: "Tên trường: A → Z" },
];

type WishKey = "nv1" | "nv2" | "nv3";
const WISH_STORAGE_KEY = "v10_tuyen_sinh_wishes";

export default function TuyenSinhPage() {
  const [activeTab, setActiveTab] = useState<TabId | null>(null);
  const [renderedTab, setRenderedTab] = useState<TabId | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);
  const [search, setSearch] = useState("");
  const [selectedWard, setSelectedWard] = useState("ALL");
  const [wardDropdownOpen, setWardDropdownOpen] = useState(false);
  const [wardQuery, setWardQuery] = useState("");
  const wardBoxRef = useRef<HTMLDivElement>(null);
  const wardInputRef = useRef<HTMLInputElement>(null);
  const [sortBy, setSortBy] = useState<"default" | "nv1-desc" | "nv1-asc" | "name">("default");
  const [sortDropdownOpen, setSortDropdownOpen] = useState(false);
  const sortBoxRef = useRef<HTMLDivElement>(null);
  const [ratioSearch, setRatioSearch] = useState("");
  const [ratioSort, setRatioSort] = useState<"ratio-desc" | "ratio-asc" | "quota-desc" | "name">(
    "ratio-desc"
  );
  const [ratioSortOpen, setRatioSortOpen] = useState(false);
  const ratioSortRef = useRef<HTMLDivElement>(null);
  const [wishes, setWishes] = useState<Record<WishKey, string | null>>({
    nv1: null,
    nv2: null,
    nv3: null,
  });

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(WISH_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<Record<WishKey, string | null>>;
        setWishes({
          nv1: parsed.nv1 || null,
          nv2: parsed.nv2 || null,
          nv3: parsed.nv3 || null,
        });
      }
    } catch {}
  }, []);

  const updateWishes = (next: Record<WishKey, string | null>) => {
    setWishes(next);
    try {
      window.localStorage.setItem(WISH_STORAGE_KEY, JSON.stringify(next));
    } catch {}
  };

  const assignWish = (slot: WishKey, code: string) => {
    const next: Record<WishKey, string | null> = { ...wishes };
    if (next[slot] === code) {
      next[slot] = null;
    } else {
      // Remove from other slots so a school isn't duplicated across wishes
      (["nv1", "nv2", "nv3"] as WishKey[]).forEach((k) => {
        if (next[k] === code) next[k] = null;
      });
      next[slot] = code;
    }
    updateWishes(next);
  };

  const selectedWishSchools = useMemo(() => {
    const find = (code: string | null) =>
      code ? BENCHMARK_SCORES_2026.find((s) => s.code === code) || null : null;
    return {
      nv1: find(wishes.nv1),
      nv2: find(wishes.nv2),
      nv3: find(wishes.nv3),
    };
  }, [wishes]);

  const hasAnyWish = Boolean(
    selectedWishSchools.nv1 || selectedWishSchools.nv2 || selectedWishSchools.nv3
  );

  const wishWarnings = useMemo(() => {
    const msgs: string[] = [];
    const { nv1, nv2, nv3 } = selectedWishSchools;
    const fmt = (n: number) => Number(n.toFixed(2)).toString();

    const comparePair = (
      higherLabel: string,
      higherName: string,
      higherScore: number,
      lowerLabel: string,
      lowerName: string,
      lowerScore: number
    ) => {
      const diff = Number((higherScore - lowerScore).toFixed(2));
      if (diff < 0) {
        msgs.push(
          `${lowerLabel} (${lowerName}: ${lowerScore}đ) đang cao hơn ${fmt(-diff)} điểm so với ${higherLabel} (${higherName}: ${higherScore}đ).`
        );
      } else if (diff === 0) {
        msgs.push(
          `${lowerLabel} (${lowerName}: ${lowerScore}đ) đang bằng điểm ${higherLabel} (${higherName}: ${higherScore}đ).`
        );
      } else if (diff <= 0.75) {
        msgs.push(
          `${lowerLabel} (${lowerName}: ${lowerScore}đ) chỉ thấp hơn ${fmt(diff)} điểm so với ${higherLabel} (${higherName}: ${higherScore}đ) (≤ 0,75đ).`
        );
      }
    };

    if (nv1 && nv2) comparePair("NV1", nv1.name, nv1.nv1, "NV2", nv2.name, nv2.nv2);
    if (nv2 && nv3) comparePair("NV2", nv2.name, nv2.nv2, "NV3", nv3.name, nv3.nv3);
    if (nv1 && !nv2 && nv3) comparePair("NV1", nv1.name, nv1.nv1, "NV3", nv3.name, nv3.nv3);

    return msgs;
  }, [selectedWishSchools]);

  useEffect(() => {
    if (!wardDropdownOpen && !sortDropdownOpen && !ratioSortOpen) return;
    const onClickOutside = (e: MouseEvent) => {
      if (wardDropdownOpen && wardBoxRef.current && !wardBoxRef.current.contains(e.target as Node)) {
        setWardDropdownOpen(false);
      }
      if (sortDropdownOpen && sortBoxRef.current && !sortBoxRef.current.contains(e.target as Node)) {
        setSortDropdownOpen(false);
      }
      if (ratioSortOpen && ratioSortRef.current && !ratioSortRef.current.contains(e.target as Node)) {
        setRatioSortOpen(false);
      }
    };
    document.addEventListener("mousedown", onClickOutside);
    const t = wardDropdownOpen
      ? window.setTimeout(() => wardInputRef.current?.focus(), 20)
      : undefined;
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      if (t !== undefined) window.clearTimeout(t);
    };
  }, [wardDropdownOpen, sortDropdownOpen, ratioSortOpen]);

  const filteredRatios = useMemo(() => {
    const q = normalizeVi(ratioSearch);
    const list = COMPETITION_RATIO_2026.filter((r) =>
      !q ? true : normalizeVi(r.name).includes(q)
    );
    if (ratioSort === "ratio-asc") return [...list].sort((a, b) => a.ratio - b.ratio || a.name.localeCompare(b.name, "vi"));
    if (ratioSort === "quota-desc") return [...list].sort((a, b) => b.quota - a.quota || a.name.localeCompare(b.name, "vi"));
    if (ratioSort === "name") return [...list].sort((a, b) => a.name.localeCompare(b.name, "vi"));
    return [...list].sort((a, b) => b.ratio - a.ratio || a.rank - b.rank);
  }, [ratioSearch, ratioSort]);

  const totalQuotaFiltered = useMemo(
    () => filteredRatios.reduce((sum, r) => sum + r.quota, 0),
    [filteredRatios]
  );
  const maxRatio = filteredRatios.length
    ? Math.max(...filteredRatios.map((r) => r.ratio))
    : null;
  const minRatio = filteredRatios.length
    ? Math.min(...filteredRatios.map((r) => r.ratio))
    : null;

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

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  const toggleTab = (id: TabId) => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }

    if (activeTab === id) {
      // Smoothly collapse before unmounting
      setActiveTab(null);
      setPanelOpen(false);
      closeTimerRef.current = window.setTimeout(() => {
        setRenderedTab(null);
        closeTimerRef.current = null;
      }, 520);
      return;
    }

    setActiveTab(id);
    setRenderedTab(id);
    setPanelOpen(false);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setPanelOpen(true);
      });
    });
  };

  const renderPanel = (id: TabId) => {
    if (id === "thong-tin") {
      return (
        <div
          key="panel-thong-tin"
          className="animate-card-rise min-w-0 w-full space-y-4 sm:space-y-5 md:order-4 md:col-span-3"
        >
          {/* Prominent Disclaimer Banner */}
          <div
            role="alert"
            className="flex min-w-0 items-start gap-3 rounded-2xl border-2 border-amber-400 bg-amber-50 p-4 text-amber-950 shadow-sm dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-100 sm:gap-3.5 sm:p-5"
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

          <section className="min-w-0 space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm sm:space-y-5 sm:p-6">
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

          <section className="min-w-0 space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="flex items-center gap-2 text-lg font-black sm:text-xl">
                <CalendarDays className="h-5 w-5 text-red-800 dark:text-amber-300" />
                Lịch thi dự kiến (thường &amp; chuyên năm 2027)
              </h2>
              <span className="text-xs font-bold text-amber-700 dark:text-amber-300">
                * Chỉ mang tính tham khảo
              </span>
            </div>

            <div className="w-full min-w-0 max-w-full overflow-x-auto rounded-xl border border-[var(--line)]">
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
      );
    }

    if (id === "diem-chuan") {
      return (
        <section
          key="panel-diem-chuan"
          id="diem-chuan"
          className="animate-card-rise min-w-0 w-full space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm sm:p-6 md:order-4 md:col-span-3"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                <BarChart3 className="h-3.5 w-3.5" /> Điểm chuẩn năm 2026 · Chỉ mang tính chất tham khảo
              </span>
              <h2 className="mt-2 text-lg font-black sm:text-xl">
                Bảng điểm chuẩn năm 2026 ({BENCHMARK_SCORES_2026.length} trường THPT)
              </h2>
              <p className="mt-0.5 text-xs text-[var(--muted)]">
                Số liệu điểm chuẩn năm 2026 <strong>chỉ mang tính chất tham khảo</strong> cho kỳ thi năm tới. Chọn phường/xã hoặc tìm tên trường để tra cứu nhanh.
              </p>
            </div>
          </div>

          {/* 3-Wish Comparison Panel */}
          <div className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-xl bg-red-800 text-amber-300">
                  <Scale className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="text-sm font-black text-[var(--ink)]">
                    So sánh 3 nguyện vọng của bạn
                  </h3>
                  <p className="text-[11px] text-[var(--muted)]">
                    Bấm nút <strong>1 / 2 / 3</strong> ở bảng dưới để chọn trường cho NV1, NV2, NV3 (tự lưu trên máy).
                  </p>
                </div>
              </div>
              {hasAnyWish && (
                <button
                  type="button"
                  onClick={() => updateWishes({ nv1: null, nv2: null, nv3: null })}
                  className="cursor-pointer rounded-full border border-red-300 px-3 py-1 text-[11px] font-bold text-red-700 hover:bg-red-50 dark:border-red-800 dark:text-red-300 dark:hover:bg-red-950/40"
                >
                  Xóa hết
                </button>
              )}
            </div>

            <div className="grid gap-2.5 md:grid-cols-3">
              {(["nv1", "nv2", "nv3"] as WishKey[]).map((slot, idx) => {
                const school = selectedWishSchools[slot];
                const slotLabel = `NV${idx + 1}`;
                const targetScore = school ? school[slot] : null;
                return (
                  <div
                    key={slot}
                    className={`rounded-xl border p-3 transition ${
                      school
                        ? "border-red-200 bg-[var(--surface)] shadow-xs dark:border-red-900/60"
                        : "border-dashed border-[var(--line)] bg-[var(--surface)]/60"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                          idx === 0
                            ? "bg-red-800 text-white"
                            : idx === 1
                            ? "bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300"
                            : "bg-blue-100 text-blue-900 dark:bg-blue-950/60 dark:text-blue-300"
                        }`}
                      >
                        {slotLabel}
                      </span>
                      {school && (
                        <button
                          type="button"
                          onClick={() => assignWish(slot, school.code)}
                          className="cursor-pointer rounded-full p-1 text-[var(--muted)] hover:bg-[var(--pill-bg)] hover:text-red-700"
                          aria-label={`Bỏ chọn ${slotLabel}`}
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>

                    {school ? (
                      <div className="mt-2 space-y-1.5">
                        <p className="line-clamp-1 text-sm font-extrabold text-[var(--ink)]">
                          {school.name}
                        </p>
                        <p className="text-[11px] text-[var(--muted)]">
                          {school.ward} · {school.code}
                        </p>
                        <div className="flex items-baseline justify-between border-t border-[var(--line)] pt-2">
                          <span className="text-[11px] font-semibold text-[var(--muted)]">
                            Điểm {slotLabel} (2026)
                          </span>
                          <span className="text-lg font-black tabular-nums text-red-800 dark:text-amber-300">
                            {targetScore}đ
                          </span>
                        </div>
                        <div className="flex gap-2 text-[11px] text-[var(--muted)] tabular-nums">
                          <span className={slot === "nv1" ? "font-bold text-[var(--ink)]" : ""}>
                            NV1: {school.nv1}
                          </span>
                          <span className={slot === "nv2" ? "font-bold text-[var(--ink)]" : ""}>
                            NV2: {school.nv2}
                          </span>
                          <span className={slot === "nv3" ? "font-bold text-[var(--ink)]" : ""}>
                            NV3: {school.nv3}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <p className="mt-2 text-xs text-[var(--muted)]">
                        Chưa chọn trường cho {slotLabel}.
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Smart safety comparison */}
            {hasAnyWish && (
              wishWarnings.length > 0 ? (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border-2 border-red-400 bg-red-50 p-3.5 text-xs text-red-900 dark:border-red-700 dark:bg-red-950/50 dark:text-red-200"
                >
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                  <div className="space-y-1">
                    <p className="font-black uppercase tracking-wide text-red-700 dark:text-red-300">
                      Cảnh báo nguy hiểm — khoảng cách điểm quá sát (≤ 0,75 điểm)
                    </p>
                    {wishWarnings.map((m) => (
                      <p key={m} className="font-semibold">
                        • {m}
                      </p>
                    ))}
                    <p className="opacity-90">
                      Nên chọn nguyện vọng sau thấp hơn nguyện vọng trước <strong>trên 0,75 điểm</strong> để tránh rủi ro trượt đồng thời cả 2–3 nguyện vọng.
                    </p>
                  </div>
                </div>
              ) : (
                selectedWishSchools.nv1 &&
                selectedWishSchools.nv2 && (
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-semibold text-emerald-800 dark:border-emerald-800/60 dark:bg-emerald-950/40 dark:text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>
                      Thứ tự hợp lý! Chênh lệch an toàn: NV1→NV2 giảm{" "}
                      <strong>
                        {(selectedWishSchools.nv1.nv1 - selectedWishSchools.nv2.nv2).toFixed(2).replace(/\.00$/, "")}đ
                      </strong>
                      {selectedWishSchools.nv3 && (
                        <>
                          {" "}· NV2→NV3 giảm{" "}
                          <strong>
                            {(selectedWishSchools.nv2.nv2 - selectedWishSchools.nv3.nv3).toFixed(2).replace(/\.00$/, "")}đ
                          </strong>
                        </>
                      )}
                      .
                    </span>
                  </div>
                )
              )
            )}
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

            <div className="relative sm:col-span-3" ref={sortBoxRef}>
              <button
                type="button"
                onClick={() => setSortDropdownOpen((o) => !o)}
                aria-expanded={sortDropdownOpen}
                aria-label="Sắp xếp danh sách"
                className="flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] pl-9 pr-3 text-left text-sm font-medium outline-none transition hover:border-red-300 focus:border-red-400"
              >
                <ArrowUpDown className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-red-800 dark:text-amber-300" />
                <span className="truncate">
                  {SORT_OPTIONS.find((o) => o.value === sortBy)?.label}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--muted)] transition-transform ${
                    sortDropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {sortDropdownOpen && (
                <div className="animate-chat-pop absolute left-0 right-0 top-12 z-30 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-1 shadow-xl">
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setSortBy(opt.value);
                        setSortDropdownOpen(false);
                      }}
                      className={`flex w-full cursor-pointer items-center rounded-lg px-3 py-2 text-left text-xs transition sm:text-sm ${
                        sortBy === opt.value
                          ? "bg-red-50 font-bold text-red-800 dark:bg-red-950/60 dark:text-amber-300"
                          : "hover:bg-[var(--pill-bg)]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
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

          {/* Competition ratio legend so the pill beside each school name is instantly clear */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 rounded-xl border border-[var(--line)] bg-[var(--bg)]/70 px-3 py-2 text-[11px] text-[var(--muted)]">
            <span className="font-bold text-[var(--ink)]">Chú thích tỉ lệ chọi (2026):</span>
            <span className="inline-flex items-center rounded-md border border-rose-200 bg-rose-50 px-1.5 py-0.5 font-bold text-rose-700 dark:border-rose-800/70 dark:bg-rose-950/60 dark:text-rose-300">
              ≥ 2,00 · Rất cao
            </span>
            <span className="inline-flex items-center rounded-md border border-amber-200 bg-amber-50 px-1.5 py-0.5 font-bold text-amber-800 dark:border-amber-800/70 dark:bg-amber-950/60 dark:text-amber-300">
              1,50–1,99 · Cao
            </span>
            <span className="inline-flex items-center rounded-md border border-blue-200 bg-blue-50 px-1.5 py-0.5 font-bold text-blue-700 dark:border-blue-800/70 dark:bg-blue-950/60 dark:text-blue-300">
              1,00–1,49 · Trung bình
            </span>
            <span className="inline-flex items-center rounded-md border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 font-bold text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-300">
              &lt; 1,00 · Thấp
            </span>
          </div>

          {/* Mobile Card List (inner scroll box like desktop table) */}
          <div className="max-h-[60vh] space-y-2.5 overflow-y-auto rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-2.5 md:hidden">
            {filteredSchools.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[var(--line)] bg-[var(--bg)] px-4 py-8 text-center text-sm text-[var(--muted)]">
                Không tìm thấy trường phù hợp với bộ lọc hiện tại.
              </div>
            ) : (
              filteredSchools.map((s) => {
                const ratioItem = RATIO_BY_SCHOOL_KEY.get(schoolMatchKey(s.name));
                return (
                <div
                  key={s.code}
                  className="rounded-2xl border border-[var(--line)] bg-[var(--bg)]/60 p-3.5 shadow-xs transition"
                >
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <h3 className="text-sm font-extrabold leading-snug text-[var(--ink)]">
                          {s.name}
                        </h3>
                        {ratioItem && (
                          <span
                            title={`Tỉ lệ chọi 2026: ${ratioItem.ratio.toFixed(2).replace(".", ",")} (Chỉ tiêu ${ratioItem.quota} · NV1 ${ratioItem.nv1Applicants})`}
                            className={`inline-flex shrink-0 items-center rounded-md border px-1.5 py-0.5 text-[10px] font-black tabular-nums ${getRatioBadgeClass(
                              ratioItem.ratio
                            )}`}
                          >
                            Chọi 1:{ratioItem.ratio.toFixed(2).replace(".", ",")}
                          </span>
                        )}
                      </div>
                      <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-[var(--muted)]">
                        <span className="rounded-md border border-[var(--line)] bg-[var(--surface)] px-1.5 py-0.5 font-mono font-semibold text-[var(--ink)]/80">
                          {s.code}
                        </span>
                        <span className="inline-flex items-center gap-0.5 truncate">
                          <MapPin className="h-3 w-3 shrink-0 text-red-700/80 dark:text-amber-300/80" />
                          {s.ward}
                        </span>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col items-end gap-1">
                      <span className="text-[10px] font-bold uppercase tracking-wide text-[var(--muted)]">
                        Chọn NV
                      </span>
                      <div className="inline-flex items-center gap-1">
                        {(["nv1", "nv2", "nv3"] as WishKey[]).map((slot, idx) => {
                          const selected = wishes[slot] === s.code;
                          return (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => assignWish(slot, s.code)}
                              aria-label={`Chọn ${s.name} làm nguyện vọng ${idx + 1}`}
                              className={`grid h-7 w-7 cursor-pointer place-items-center rounded-lg border text-[11px] font-extrabold transition active:scale-90 ${
                                selected
                                  ? idx === 0
                                    ? "border-red-800 bg-red-800 text-white"
                                    : idx === 1
                                    ? "border-amber-500 bg-amber-400 text-red-950"
                                    : "border-blue-600 bg-blue-600 text-white"
                                  : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]"
                              }`}
                            >
                              {idx + 1}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <div className="rounded-xl border border-red-200/90 bg-red-50/80 px-2 py-1.5 text-center dark:border-red-900/60 dark:bg-red-950/40">
                      <div className="text-[10px] font-bold uppercase text-red-700 dark:text-red-300">
                        NV1
                      </div>
                      <div className="text-sm font-black tabular-nums text-red-800 dark:text-red-200">
                        {s.nv1}
                      </div>
                    </div>
                    <div className="rounded-xl border border-amber-200/90 bg-amber-50/80 px-2 py-1.5 text-center dark:border-amber-800/60 dark:bg-amber-950/40">
                      <div className="text-[10px] font-bold uppercase text-amber-700 dark:text-amber-300">
                        NV2
                      </div>
                      <div className="text-sm font-black tabular-nums text-amber-800 dark:text-amber-200">
                        {s.nv2}
                      </div>
                    </div>
                    <div className="rounded-xl border border-blue-200/90 bg-blue-50/80 px-2 py-1.5 text-center dark:border-blue-900/60 dark:bg-blue-950/40">
                      <div className="text-[10px] font-bold uppercase text-blue-700 dark:text-blue-300">
                        NV3
                      </div>
                      <div className="text-sm font-black tabular-nums text-blue-800 dark:text-blue-200">
                        {s.nv3}
                      </div>
                    </div>
                  </div>
                </div>
                );
              })
            )}
          </div>

          {/* Desktop Table */}
          <div className="hidden max-h-[540px] overflow-auto rounded-xl border border-[var(--line)] md:block">
            <table className="w-full min-w-[620px] border-collapse text-left text-xs sm:text-sm">
              <thead className="sticky top-0 z-10 bg-[var(--pill-bg)] text-[var(--ink)] shadow-xs">
                <tr>
                  <th className="border-b border-r border-[var(--line)] px-3 py-2.5 font-extrabold whitespace-nowrap">
                    Mã trường
                  </th>
                  <th className="border-b border-r border-[var(--line)] px-3 py-2.5 font-extrabold">
                    Tên trường &amp; Tỉ lệ chọi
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
                  <th className="border-b border-r border-[var(--line)] px-3 py-2.5 text-center font-extrabold whitespace-nowrap">
                    NV3
                  </th>
                  <th className="border-b border-[var(--line)] px-3 py-2.5 text-center font-extrabold whitespace-nowrap">
                    Chọn NV
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredSchools.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-4 py-10 text-center text-sm text-[var(--muted)]">
                      Không tìm thấy trường phù hợp với bộ lọc hiện tại.
                    </td>
                  </tr>
                ) : (
                  filteredSchools.map((s) => {
                    const ratioItem = RATIO_BY_SCHOOL_KEY.get(schoolMatchKey(s.name));
                    return (
                    <tr
                      key={s.code}
                      className="border-b border-[var(--line)] transition-colors last:border-b-0 hover:bg-[var(--bg)]"
                    >
                      <td className="border-r border-[var(--line)] px-3 py-2 font-mono text-xs font-semibold text-[var(--muted)] whitespace-nowrap">
                        {s.code}
                      </td>
                      <td className="border-r border-[var(--line)] px-3 py-2 font-bold text-[var(--ink)]">
                        <div className="flex flex-wrap items-center gap-2">
                          <span>{s.name}</span>
                          {ratioItem && (
                            <span
                              title={`Tỉ lệ chọi 2026: ${ratioItem.ratio.toFixed(2).replace(".", ",")} (Chỉ tiêu ${ratioItem.quota} · NV1 ${ratioItem.nv1Applicants})`}
                              className={`inline-flex shrink-0 items-center rounded-md border px-2 py-0.5 text-[11px] font-black tabular-nums ${getRatioBadgeClass(
                                ratioItem.ratio
                              )}`}
                            >
                              Chọi 1:{ratioItem.ratio.toFixed(2).replace(".", ",")}
                            </span>
                          )}
                        </div>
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
                      <td className="border-r border-[var(--line)] px-3 py-2 text-center font-semibold tabular-nums">
                        {s.nv3}
                      </td>
                      <td className="px-2 py-1.5 text-center whitespace-nowrap">
                        <div className="inline-flex items-center gap-1">
                          {(["nv1", "nv2", "nv3"] as WishKey[]).map((slot, idx) => {
                            const selected = wishes[slot] === s.code;
                            return (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => assignWish(slot, s.code)}
                                title={`Chọn làm Nguyện vọng ${idx + 1}`}
                                aria-label={`Chọn ${s.name} làm nguyện vọng ${idx + 1}`}
                                className={`grid h-7 w-7 cursor-pointer place-items-center rounded-lg border text-[11px] font-extrabold transition active:scale-90 ${
                                  selected
                                    ? idx === 0
                                      ? "border-red-800 bg-red-800 text-white"
                                      : idx === 1
                                      ? "border-amber-500 bg-amber-400 text-red-950"
                                      : "border-blue-600 bg-blue-600 text-white"
                                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-red-400 hover:text-[var(--ink)]"
                                }`}
                              >
                                {idx + 1}
                              </button>
                            );
                          })}
                        </div>
                      </td>
                    </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      );
    }

    return (
      <section
        key="panel-ti-le-choi"
        className="animate-card-rise min-w-0 w-full space-y-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm sm:p-6 md:order-4 md:col-span-3"
      >
          {/* Disclaimer Banner */}
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border-2 border-amber-400 bg-amber-50 p-4 text-sm text-amber-950 dark:border-amber-600 dark:bg-amber-950/50 dark:text-amber-100"
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-300" />
            <div className="space-y-0.5 leading-relaxed">
              <p className="font-black uppercase tracking-wide text-amber-900 dark:text-amber-300">
                Dữ liệu năm 2026 — chỉ mang tính chất tham khảo
              </p>
              <p className="text-xs sm:text-sm">
                Chỉ tiêu và tỉ lệ chọi năm nay chưa được công bố chính thức. Bảng dưới đây là số liệu của năm 2026–2027 để học sinh tham khảo.
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-black sm:text-xl">
              Chỉ tiêu &amp; tỉ lệ chọi năm 2026 ({COMPETITION_RATIO_2026.length} trường công lập)
            </h2>
          </div>

          {/* Search & Animated Sort Controls */}
          <div className="grid gap-3 sm:grid-cols-12">
            <div className="relative sm:col-span-8">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="search"
                value={ratioSearch}
                onChange={(e) => setRatioSearch(e.target.value)}
                placeholder="Tìm tên trường (không dấu)..."
                aria-label="Tìm tên trường trong bảng tỉ lệ chọi"
                className="h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] pl-9 pr-8 text-sm outline-none focus:border-emerald-500"
              />
              {ratioSearch && (
                <button
                  type="button"
                  onClick={() => setRatioSearch("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--muted)] hover:text-[var(--ink)]"
                  aria-label="Xóa từ khóa tìm kiếm"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="relative sm:col-span-4" ref={ratioSortRef}>
              <button
                type="button"
                onClick={() => setRatioSortOpen((o) => !o)}
                aria-expanded={ratioSortOpen}
                aria-label="Sắp xếp bảng tỉ lệ chọi"
                className="flex h-10 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--bg)] pl-9 pr-3 text-left text-sm font-medium outline-none transition hover:border-emerald-400 focus:border-emerald-500"
              >
                <ArrowUpDown className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-700 dark:text-emerald-400" />
                <span className="truncate">
                  {RATIO_SORT_OPTIONS.find((o) => o.value === ratioSort)?.label}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--muted)] transition-transform ${
                    ratioSortOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {ratioSortOpen && (
                <div className="animate-chat-pop absolute left-0 right-0 top-12 z-30 overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-1 shadow-xl">
                  {RATIO_SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setRatioSort(opt.value);
                        setRatioSortOpen(false);
                      }}
                      className={`flex w-full cursor-pointer items-center rounded-lg px-3 py-2 text-left text-xs transition sm:text-sm ${
                        ratioSort === opt.value
                          ? "bg-emerald-50 font-bold text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                          : "hover:bg-[var(--pill-bg)]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Summary Chips */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-[var(--pill-bg)] px-3 py-1 font-bold text-[var(--ink)]">
              Hiển thị: {filteredRatios.length}/{COMPETITION_RATIO_2026.length} trường
            </span>
            <span className="rounded-full bg-blue-50 px-3 py-1 font-bold text-blue-700 dark:bg-blue-950/50 dark:text-blue-300">
              Tổng chỉ tiêu: {totalQuotaFiltered.toLocaleString("vi-VN")}
            </span>
            {maxRatio !== null && minRatio !== null && (
              <>
                <span className="rounded-full bg-rose-50 px-3 py-1 font-bold text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
                  Cao nhất: 1/{maxRatio.toFixed(2).replace(".", ",")}
                </span>
                <span className="rounded-full bg-emerald-50 px-3 py-1 font-bold text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                  Thấp nhất: 1/{minRatio.toFixed(2).replace(".", ",")}
                </span>
              </>
            )}
          </div>

          {/* Mobile Card List (inner scroll box like desktop table) */}
          <div className="max-h-[60vh] space-y-2.5 overflow-y-auto rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-2.5 md:hidden">
            {filteredRatios.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[var(--line)] bg-[var(--bg)] px-4 py-8 text-center text-sm text-[var(--muted)]">
                Không tìm thấy trường phù hợp.
              </div>
            ) : (
              filteredRatios.map((r, idx) => {
                const badgeCls =
                  r.ratio >= 2
                    ? "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-900/50"
                    : r.ratio >= 1.5
                    ? "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-900/50"
                    : r.ratio >= 1
                    ? "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-900/50"
                    : "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-900/50";
                const barCls =
                  r.ratio >= 2
                    ? "bg-rose-500"
                    : r.ratio >= 1.5
                    ? "bg-amber-500"
                    : r.ratio >= 1
                    ? "bg-blue-500"
                    : "bg-emerald-500";
                const barPct = maxRatio ? Math.min(100, Math.round((r.ratio / maxRatio) * 100)) : 0;

                return (
                  <div
                    key={r.rank}
                    className="rounded-2xl border border-[var(--line)] bg-[var(--bg)]/60 p-3.5 shadow-xs"
                  >
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex min-w-0 flex-1 items-start gap-2">
                        <span className="mt-0.5 inline-flex h-5 min-w-6 shrink-0 items-center justify-center rounded-md border border-[var(--line)] bg-[var(--surface)] px-1 font-mono text-[10px] font-bold text-[var(--muted)]">
                          {idx + 1}
                        </span>
                        <h3 className="text-sm font-extrabold leading-snug text-[var(--ink)]">
                          {r.name}
                        </h3>
                      </div>

                      <div
                        className={`shrink-0 rounded-xl border px-2.5 py-1 text-center ${badgeCls}`}
                      >
                        <div className="text-[9px] font-bold uppercase opacity-80">
                          Tỉ lệ chọi
                        </div>
                        <div className="text-sm font-black tabular-nums leading-tight">
                          1/{r.ratio.toFixed(2).replace(".", ",")}
                        </div>
                      </div>
                    </div>

                    <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--line)]/60">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${barCls}`}
                        style={{ width: `${barPct}%` }}
                      />
                    </div>

                    <div className="mt-2.5 grid grid-cols-2 gap-2">
                      <div className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5">
                        <span className="text-[11px] font-semibold text-[var(--muted)]">
                          Chỉ tiêu
                        </span>
                        <span className="text-xs font-black tabular-nums text-[var(--ink)]">
                          {r.quota.toLocaleString("vi-VN")}
                        </span>
                      </div>
                      <div className="flex items-center justify-between rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5">
                        <span className="text-[11px] font-semibold text-[var(--muted)]">
                          Số NV1
                        </span>
                        <span className="text-xs font-black tabular-nums text-[var(--ink)]">
                          {r.nv1Applicants.toLocaleString("vi-VN")}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Desktop Table */}
          <div className="hidden max-h-[540px] overflow-auto rounded-xl border border-[var(--line)] md:block">
            <table className="w-full min-w-[560px] border-collapse text-left text-xs sm:text-sm">
              <thead className="sticky top-0 z-10 bg-[var(--pill-bg)] text-[var(--ink)] shadow-xs">
                <tr>
                  <th className="border-b border-r border-[var(--line)] px-3 py-2.5 text-center font-extrabold whitespace-nowrap">
                    #
                  </th>
                  <th className="border-b border-r border-[var(--line)] px-3 py-2.5 font-extrabold">
                    Tên trường
                  </th>
                  <th className="border-b border-r border-[var(--line)] px-3 py-2.5 text-center font-extrabold whitespace-nowrap">
                    Tổng chỉ tiêu
                  </th>
                  <th className="border-b border-r border-[var(--line)] px-3 py-2.5 text-center font-extrabold whitespace-nowrap">
                    Số NV1
                  </th>
                  <th className="border-b border-[var(--line)] px-3 py-2.5 text-center font-extrabold whitespace-nowrap">
                    Tỉ lệ chọi
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredRatios.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-10 text-center text-sm text-[var(--muted)]">
                      Không tìm thấy trường phù hợp.
                    </td>
                  </tr>
                ) : (
                  filteredRatios.map((r, idx) => {
                    const badgeCls =
                      r.ratio >= 2
                        ? "bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                        : r.ratio >= 1.5
                        ? "bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                        : r.ratio >= 1
                        ? "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300"
                        : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300";

                    return (
                      <tr
                        key={r.rank}
                        className="border-b border-[var(--line)] transition-colors last:border-b-0 hover:bg-[var(--bg)]"
                      >
                        <td className="border-r border-[var(--line)] px-3 py-2 text-center font-mono text-xs text-[var(--muted)] whitespace-nowrap">
                          {idx + 1}
                        </td>
                        <td className="border-r border-[var(--line)] px-3 py-2 font-bold text-[var(--ink)]">
                          {r.name}
                        </td>
                        <td className="border-r border-[var(--line)] px-3 py-2 text-center font-semibold tabular-nums whitespace-nowrap">
                          {r.quota.toLocaleString("vi-VN")}
                        </td>
                        <td className="border-r border-[var(--line)] px-3 py-2 text-center font-semibold tabular-nums whitespace-nowrap">
                          {r.nv1Applicants.toLocaleString("vi-VN")}
                        </td>
                        <td className="px-3 py-2 text-center whitespace-nowrap">
                          <span
                            className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-black tabular-nums ${badgeCls}`}
                          >
                            {r.ratio.toFixed(2).replace(".", ",")}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      );
    };

  return (
    <div className="w-full min-w-0 space-y-5 sm:space-y-6">
      {/* Header */}
      <div className="min-w-0 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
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

      {/* 3 Tab Cards — horizontal row on both mobile and desktop */}
      <div className="grid w-full min-w-0 grid-cols-3 gap-2 sm:gap-3 md:gap-5">
        {TABS.map(({ id, title, desc, badge, icon: Icon, color }, index) => {
          const isOpen = activeTab === id;
          const orderCls =
            index === 0 ? "order-1" : index === 1 ? "order-2" : "order-3";
          const shortTitle =
            id === "thong-tin" ? "Lịch thi" : id === "diem-chuan" ? "Điểm chuẩn" : "Tỉ lệ chọi";
          return (
            <div key={id} className="contents">
              <button
                type="button"
                onClick={() => toggleTab(id)}
                aria-expanded={isOpen}
                className={`group flex h-full w-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl border bg-[var(--surface)] text-left shadow-sm transition duration-200 active:scale-[0.98] ${orderCls} ${
                  isOpen
                    ? "border-red-500 ring-2 ring-red-200 dark:border-amber-400 dark:ring-amber-900/50"
                    : "border-[var(--line)] hover:-translate-y-0.5 hover:shadow-md"
                }`}
              >
                <div className={`bg-gradient-to-br ${color} p-3 text-white md:p-5`}>
                  <div className="flex items-center justify-between gap-1">
                    <Icon className="h-5 w-5 opacity-95 md:h-6 md:w-6" />
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:h-5 md:w-5 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                  <h2 className="mt-2 truncate text-xs font-extrabold leading-tight md:hidden">
                    {shortTitle}
                  </h2>
                  <h2 className="mt-3 hidden text-lg font-extrabold leading-snug md:block">
                    {title}
                  </h2>
                  <p className="mt-1 text-[10px] font-semibold text-white/85 md:hidden">
                    {isOpen ? "Thu gọn" : "Xem"}
                  </p>
                </div>
                <div className="hidden flex-1 flex-col justify-between p-5 md:flex">
                  <p className="text-sm leading-relaxed text-[var(--muted)]">{desc}</p>
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <span className="inline-block rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-extrabold text-red-700 dark:border-red-800/70 dark:bg-red-950/60 dark:text-red-300">
                      {badge}
                    </span>
                    <span className="text-xs font-extrabold text-red-800 dark:text-amber-300">
                      {isOpen ? "Thu gọn" : "Xem chi tiết"}
                    </span>
                  </div>
                </div>
              </button>
              {renderedTab === id && (
                <div
                  className="accordion-shell order-4 col-span-3 min-w-0 w-full"
                  data-open={panelOpen ? "true" : "false"}
                  aria-hidden={!panelOpen}
                >
                  <div className="accordion-inner min-w-0 w-full pb-1 pt-0.5">
                    {renderPanel(id)}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
