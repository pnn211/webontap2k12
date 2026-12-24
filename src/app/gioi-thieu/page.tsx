import Link from "next/link";
import { BookOpen, GraduationCap, Mail, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/lib/siteConfig";

export default function GioiThieuPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-7 shadow-sm">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-800 dark:bg-red-950/60 dark:text-amber-300">
          <GraduationCap className="h-3.5 w-3.5" /> Giới thiệu
        </span>
        <h1 className="mt-3 text-2xl font-black sm:text-3xl">
          Về {SITE_CONFIG.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
          {SITE_CONFIG.description}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm">
          <BookOpen className="h-5 w-5 text-red-800 dark:text-amber-300" />
          <h2 className="mt-3 text-base font-extrabold">Ai làm web &amp; mục đích?</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
            Trang web do <strong>{SITE_CONFIG.authorName}</strong> xây dựng phi lợi nhuận nhằm giúp các bạn học sinh{" "}
            <strong>{SITE_CONFIG.cohort}</strong> ôn thi tuyển sinh vào lớp 10 TP.HCM thuận tiện, miễn phí và có thể luyện tập mọi lúc trên máy tính lẫn điện thoại.
          </p>
        </div>

        <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm">
          <ShieldCheck className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
          <h2 className="mt-3 text-base font-extrabold">Nguồn đề &amp; bản quyền</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-[var(--muted)]">
            Câu hỏi được biên tập, cấu trúc lại theo dạng bài chuẩn tuyển sinh TP.HCM (<strong>không đăng tải nguyên file PDF gốc</strong>). Nếu có nội dung cần điều chỉnh hoặc ghi nhận nguồn, vui lòng liên hệ email bên dưới.
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
        <div className="flex items-start gap-3">
          <Mail className="mt-0.5 h-5 w-5 shrink-0 text-blue-700 dark:text-blue-400" />
          <div>
            <h2 className="text-base font-extrabold">Liên hệ &amp; Góp ý</h2>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Phát hiện đáp án sai, lỗi hiển thị, hoặc muốn đóng góp thêm đề mới? Hãy gửi email về:
            </p>
            <a
              href={`mailto:${SITE_CONFIG.contactEmail}`}
              className="mt-2 inline-block font-bold text-red-800 underline dark:text-amber-300"
            >
              {SITE_CONFIG.contactEmail}
            </a>
            <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
              <Link href="/quyen-rieng-tu" className="text-[var(--muted)] hover:underline">
                Chính sách quyền riêng tư →
              </Link>
              <Link href="/dieu-khoan" className="text-[var(--muted)] hover:underline">
                Điều khoản sử dụng →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
