export const ADMIN_PATH = "/qt~9xK7_mP2.vR8-qL4~zN6_wA3.tY5-hB9";

export const SITE_CONFIG = {
  cohort: "2K12",
  shortName: "2K12 TPHCM",
  title: "2K12 Ôn Thi Tuyển Sinh Vào 10 TPHCM",
  tagline: "Trang web tổng hợp tài liệu ôn thi và luyện tập",
  description:
    "Cổng ôn thi tuyển sinh vào lớp 10 TP.HCM miễn phí cho học sinh 2K12: bài tập Toán kèm lời giải, Flashcard Tiếng Anh, chuyên đề Trắc nghiệm, Phát âm, Trọng âm, Biển báo và Gia sư AI.",
  siteUrl: "https://webontap2k12.vercel.app",
  contactEmail: "phannghia211022@gmail.com",
  authorName: "Ban quản trị 2K12",
  aiDailyLimit: 25,
  adminEmails: ["phannghia211022@gmail.com"],
} as const;

export function isAdminUser(
  user: { email?: string | null; role?: string | null } | null | undefined
): boolean {
  if (!user) return false;
  if (user.role === "teacher") return true;
  const email = (user.email || "").trim().toLowerCase();
  if (!email) return false;
  return SITE_CONFIG.adminEmails.includes(
    email as (typeof SITE_CONFIG.adminEmails)[number]
  );
}
