import { SITE_CONFIG } from "@/lib/siteConfig";

export default function DieuKhoanPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-7 shadow-sm">
        <h1 className="text-2xl font-black sm:text-3xl">Điều khoản sử dụng</h1>
        <p className="mt-1 text-xs text-[var(--muted)]">Cập nhật lần cuối: 24/12/2026</p>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--muted)]">
          <section>
            <h2 className="font-extrabold text-[var(--ink)]">1. Mục đích học tập</h2>
            <p className="mt-1">
              {SITE_CONFIG.title} được cung cấp miễn phí nhằm mục đích ôn tập kiến thức Toán và Tiếng Anh chuẩn bị cho kỳ thi tuyển sinh vào lớp 10 TP.HCM.
            </p>
          </section>

          <section>
            <h2 className="font-extrabold text-[var(--ink)]">2. Trách nhiệm khi dùng Cộng đồng</h2>
            <p className="mt-1">
              Người dùng cam kết không đăng tải nội dung thô tục, spam, quảng cáo hoặc công kích cá nhân. Quản trị viên có quyền ẩn hoặc xóa các bài viết vi phạm nội quy.
            </p>
          </section>

          <section>
            <h2 className="font-extrabold text-[var(--ink)]">3. Giới hạn Gia sư AI</h2>
            <p className="mt-1">
              Tính năng Gia sư AI yêu cầu đăng nhập và có giới hạn <strong>{SITE_CONFIG.aiDailyLimit} lượt hỏi/ngày/tài khoản</strong>. Kết quả AI chỉ mang tính tham khảo — <strong>AI có thể nhầm</strong>, hãy luôn đối chiếu với lời giải chuẩn và thầy cô.
            </p>
          </section>

          <section>
            <h2 className="font-extrabold text-[var(--ink)]">4. Thay đổi &amp; góp ý</h2>
            <p className="mt-1">
              Nội dung câu hỏi và tính năng sẽ tiếp tục được cập nhật. Mọi góp ý vui lòng liên hệ{" "}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}`}
                className="font-bold text-red-800 underline dark:text-amber-300"
              >
                {SITE_CONFIG.contactEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
