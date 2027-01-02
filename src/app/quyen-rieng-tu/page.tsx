import { SITE_CONFIG } from "@/lib/siteConfig";

export default function QuyenRiengTuPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-7 shadow-sm">
        <h1 className="text-2xl font-black sm:text-3xl">Chính sách quyền riêng tư</h1>
        <p className="mt-1 text-xs text-[var(--muted)]">Cập nhật lần cuối: 24/12/2026</p>

        <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--muted)]">
          <section>
            <h2 className="font-extrabold text-[var(--ink)]">1. Thông tin chúng tôi thu thập</h2>
            <p className="mt-1">
              Khi bạn đăng ký tài khoản trên {SITE_CONFIG.title}, chúng tôi lưu: địa chỉ email, họ tên hiển thị, tiến độ học Flashcard, câu hỏi đã đánh dấu và lịch sử điểm bài thi. Nếu không đăng nhập, dữ liệu chỉ lưu cục bộ trên trình duyệt của bạn (`localStorage`).
            </p>
          </section>

          <section>
            <h2 className="font-extrabold text-[var(--ink)]">2. Mục đích sử dụng</h2>
            <p className="mt-1">
              Dữ liệu chỉ dùng để đồng bộ tiến độ học tập giữa các thiết bị, hiển thị điểm số cá nhân và bảo vệ hạn mức Gia sư AI. Chúng tôi <strong>không bán hoặc chia sẻ</strong> email/thông tin học sinh cho bên thứ ba quảng cáo.
            </p>
          </section>

          <section>
            <h2 className="font-extrabold text-[var(--ink)]">3. Lưu trữ &amp; bảo mật</h2>
            <p className="mt-1">
              Tài khoản và mật khẩu được quản lý an toàn qua <strong>Supabase Authentication</strong>. Mật khẩu được mã hóa, quản trị viên không thể xem mật khẩu gốc của bạn.
            </p>
          </section>

          <section>
            <h2 className="font-extrabold text-[var(--ink)]">4. Sử dụng Gia sư AI</h2>
            <p className="mt-1">
              Nội dung câu hỏi bạn gửi vào khung Gia sư AI được chuyển qua API Google Gemini để tạo lời giải. Vui lòng <strong>không nhập</strong> mật khẩu, số điện thoại, địa chỉ nhà hoặc thông tin cá nhân nhạy cảm vào khung chat AI.
            </p>
          </section>

          <section>
            <h2 className="font-extrabold text-[var(--ink)]">5. Yêu cầu xóa dữ liệu</h2>
            <p className="mt-1">
              Nếu bạn muốn xóa tài khoản hoặc toàn bộ dữ liệu học tập, vui lòng gửi email đến ban quản trị tại{" "}
              <a
                href={`mailto:${SITE_CONFIG.contactEmail}?subject=Y%C3%AAu%20c%E1%BA%A7u%20x%C3%B3a%20d%E1%BB%AF%20li%E1%BB%87u%20t%C3%A0i%20kho%E1%BA%A3n`}
                className="font-bold text-red-800 underline dark:text-amber-300"
              >
                {SITE_CONFIG.contactEmail}
              </a>{" "}
              (ghi rõ email tài khoản cần xóa) để được xử lý trực tiếp.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
