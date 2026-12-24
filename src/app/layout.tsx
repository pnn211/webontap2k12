import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AuthProvider } from "@/components/AuthProvider";
import { Navbar } from "@/components/Navbar";
import { FloatingChat } from "@/components/FloatingChat";

export const metadata: Metadata = {
  title: "2K12 Ôn Thi Tuyển Sinh Vào 10 TPHCM",
  description:
    "Trang web tổng hợp tài liệu ôn thi, bài tập Toán kèm lời giải, Flashcard Tiếng Anh theo chủ đề, đề thực chiến 60 phút và gia sư AI.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <AuthProvider>
            <Navbar />
            <main className="mx-auto w-full max-w-[1380px] px-4 pb-20 pt-5">
              {children}
            </main>
            <footer className="border-t border-[var(--line)] bg-[var(--surface)] py-6 text-center text-xs text-[var(--muted)]">
              2K12 Ôn Thi Tuyển Sinh Vào 10 TPHCM · Toán & Tiếng Anh · Dữ liệu câu hỏi tự biên soạn (không đính kèm PDF gốc).
            </footer>
            <FloatingChat />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
