"use client";

import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  CalendarDays,
  ExternalLink,
  FileText,
  Info,
  School,
  Users,
} from "lucide-react";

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

const PLACEHOLDER_SECTIONS = [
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
      {/* Header */}
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
          <School className="h-3.5 w-3.5" /> Tuyển sinh lớp 10 TP.HCM · 2027–2028
        </span>
        <h1 className="mt-2 text-2xl font-black sm:text-3xl">
          Thông tin Tuyển sinh, Điểm chuẩn &amp; Tỉ lệ chọi
        </h1>
        <p className="mt-1 text-sm text-[var(--muted)]">
          Tổng hợp thông tin phương án tổ chức kỳ thi tuyển sinh lớp 10 năm học 2027–2028 tại TP.HCM.
        </p>
      </div>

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

      {/* Main Proposal Highlight */}
      <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm space-y-5">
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

        {/* Legal Basis */}
        <div className="rounded-xl border border-[var(--line)] bg-[var(--bg)] p-4 text-xs leading-relaxed text-[var(--muted)] space-y-1.5">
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

      {/* Exam Schedule Table */}
      <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm space-y-4">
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

      {/* Upcoming sections: Điểm chuẩn & Tỉ lệ chọi */}
      <div className="grid gap-5 md:grid-cols-2">
        {PLACEHOLDER_SECTIONS.map(({ id, title, desc, icon: Icon, color }) => (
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
    </div>
  );
}
