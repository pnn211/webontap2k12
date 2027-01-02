import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { AuthProvider } from "@/components/AuthProvider";
import { AuthGate } from "@/components/AuthGate";
import { Navbar } from "@/components/Navbar";
import { FloatingChat } from "@/components/FloatingChat";
import { TopProgressBar } from "@/components/TopProgressBar";
import { PageTransition } from "@/components/PageTransition";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
  openGraph: {
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.shortName,
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
  },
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
      <body className="min-h-screen overflow-x-hidden antialiased">
        <ThemeProvider>
          <AuthProvider>
            <TopProgressBar />
            <div className="min-h-screen md:flex">
              <Navbar />
              <div className="app-shell-main flex min-h-screen min-w-0 flex-1 flex-col">
                <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 pb-24 pt-5 sm:px-6 md:pb-8">
                  <AuthGate>
                    <PageTransition>{children}</PageTransition>
                  </AuthGate>
                </main>
                <footer className="border-t border-[var(--line)] bg-[var(--surface)] px-4 pb-28 pt-6 text-center text-xs text-[var(--muted)] md:py-6 md:pl-6 md:pr-24">
                  <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-3 sm:flex-row sm:justify-between">
                    <p>
                      {SITE_CONFIG.title} · Toán &amp; Tiếng Anh.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 font-semibold">
                      <Link href="/gioi-thieu" className="hover:text-[var(--ink)] hover:underline">
                        Giới thiệu
                      </Link>
                      <Link href="/quyen-rieng-tu" className="hover:text-[var(--ink)] hover:underline">
                        Quyền riêng tư
                      </Link>
                      <Link href="/dieu-khoan" className="hover:text-[var(--ink)] hover:underline">
                        Điều khoản
                      </Link>
                    </div>
                  </div>
                </footer>
              </div>
            </div>
            <FloatingChat />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
