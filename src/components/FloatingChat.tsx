"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, Lock, Send, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MathText } from "./MathText";
import { useAuth } from "./AuthProvider";
import { getSupabase } from "@/lib/supabase";
import { SITE_CONFIG } from "@/lib/siteConfig";

interface ChatMsg {
  role: "user" | "assistant";
  text: string;
}

export function FloatingChat() {
  const pathname = usePathname();
  const { user } = useAuth();
  const isExamSection = pathname.startsWith("/de-thuc-chien");
  const [open, setOpen] = useState(false);
  const [locked, setLocked] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "assistant",
      text: `Chào bạn! Mình là **Gia sư AI ${SITE_CONFIG.cohort}**. Bạn có thể hỏi bài **Toán** (parabol, Vi-ét, hình học...) hoặc **Tiếng Anh** (từ vựng, trọng âm, phát âm, biển báo...), mình sẽ giải từng bước thật rõ ràng!`,
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      if (locked) return;
      const detail = (e as CustomEvent<{ prompt: string }>).detail;
      if (detail?.prompt) {
        setOpen(true);
        if (user) {
          setInput(detail.prompt);
        }
      }
    };
    const lockHandler = (e: Event) => {
      const isLocked = Boolean((e as CustomEvent<{ locked: boolean }>).detail?.locked);
      setLocked(isLocked);
      if (isLocked) setOpen(false);
    };
    window.addEventListener("ask-ai", handler);
    window.addEventListener("v10-exam-lock", lockHandler);
    return () => {
      window.removeEventListener("ask-ai", handler);
      window.removeEventListener("v10-exam-lock", lockHandler);
    };
  }, [locked, user]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(textOverride?: string) {
    const text = (textOverride ?? input).trim();
    if (!text || loading || !user) return;
    setInput("");
    const nextMsgs: ChatMsg[] = [...messages, { role: "user", text }];
    setMessages(nextMsgs);
    setLoading(true);

    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      const sb = getSupabase();
      if (sb) {
        const { data } = await sb.auth.getSession();
        const token = data.session?.access_token;
        if (token) headers.Authorization = `Bearer ${token}`;
      }

      const res = await fetch("/api/chat", {
        method: "POST",
        headers,
        body: JSON.stringify({ messages: nextMsgs }),
      });
      const data = await res.json();
      if (typeof data.remainingToday === "number") {
        setRemaining(data.remainingToday);
      }
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply || data.error || "Không thể kết nối AI lúc này.",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Lỗi kết nối mạng. Vui lòng thử lại sau ít giây.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  if (locked || isExamSection) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-20 right-4 z-40 flex cursor-pointer items-center gap-2 rounded-full bg-red-800 px-4 py-2.5 text-sm font-bold text-white shadow-xl transition hover:scale-105 hover:bg-red-900 active:scale-95 md:bottom-5 md:right-5 md:z-50 md:py-3"
        aria-label="Mở Gia sư AI"
      >
        {open ? (
          <X className="h-4 w-4 md:h-5 md:w-5" />
        ) : (
          <>
            <span className="h-2.5 w-2.5 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(252,211,77,0.9)] md:hidden" />
            <Sparkles className="hidden h-5 w-5 text-amber-300 md:block" />
          </>
        )}
        <span className="md:hidden">{open ? "Đóng" : "Hỏi AI"}</span>
        <span className="hidden md:inline">{open ? "Đóng AI" : "Hỏi AI giải bài"}</span>
      </button>

      {open && (
        <div className="animate-chat-pop fixed bottom-32 right-4 z-50 flex h-[min(500px,calc(100dvh-10rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-2xl md:bottom-20 md:h-[500px]">
          <div className="flex items-center justify-between bg-gradient-to-r from-red-900 to-red-800 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-amber-300" />
              <div>
                <p className="text-sm font-bold leading-none">Gia sư AI {SITE_CONFIG.cohort}</p>
                <p className="mt-0.5 text-[11px] text-red-100">
                  {user
                    ? remaining !== null
                      ? `Còn ${remaining}/${SITE_CONFIG.aiDailyLimit} lượt hỏi hôm nay`
                      : `Hỗ trợ Toán & Tiếng Anh (${SITE_CONFIG.aiDailyLimit} lượt/ngày)`
                    : "Yêu cầu đăng nhập tài khoản"}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="cursor-pointer rounded-lg p-1 hover:bg-white/10"
              aria-label="Đóng khung chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {!user ? (
            <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-amber-300">
                <Lock className="h-7 w-7" />
              </span>
              <h3 className="mt-4 text-base font-black">Đăng nhập để dùng Gia sư AI</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--muted)]">
                Để tránh spam và bảo vệ hạn mức miễn phí cho tất cả học sinh {SITE_CONFIG.cohort}, vui lòng đăng nhập tài khoản email ({SITE_CONFIG.aiDailyLimit} lượt hỏi/ngày).
              </p>
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="mt-5 inline-flex h-10 items-center justify-center rounded-full bg-red-800 px-6 text-xs font-bold text-white transition hover:bg-red-900"
              >
                Đăng nhập / Đăng ký ngay
              </Link>
              <p className="mt-6 text-[10px] text-[var(--muted)]">
                AI có thể nhầm, hãy đối chiếu với lời giải và thầy cô.
              </p>
            </div>
          ) : (
            <>
              <div className="flex-1 space-y-3 overflow-y-auto p-3.5 text-sm">
                {messages.map((m, i) => (
                  <div
                    key={i}
                    className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 ${
                        m.role === "user"
                          ? "bg-red-800 text-white"
                          : "bg-[var(--pill-bg)] text-[var(--ink)]"
                      }`}
                    >
                      {m.role === "assistant" ? (
                        <MathText content={m.text} className="text-[13px] leading-relaxed" />
                      ) : (
                        <p className="whitespace-pre-line text-[13px] leading-relaxed">{m.text}</p>
                      )}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="rounded-2xl bg-[var(--pill-bg)] px-3.5 py-2 text-xs text-[var(--muted)]">
                      Gia sư AI đang suy nghĩ…
                    </div>
                  </div>
                )}
                <div ref={endRef} />
              </div>

              <div className="border-t border-[var(--line)] px-3 pb-2.5 pt-2">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendMessage();
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Nhập câu hỏi hoặc dán đề bài..."
                    aria-label="Nhập câu hỏi cho Gia sư AI"
                    className="h-10 flex-1 rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 text-sm outline-none focus:border-red-500"
                  />
                  <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-full bg-red-800 text-white transition hover:bg-red-900 disabled:opacity-40"
                    aria-label="Gửi câu hỏi"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </form>
                <p className="mt-1.5 text-center text-[10px] text-[var(--muted)]">
                  AI có thể nhầm, hãy đối chiếu với lời giải và thầy cô.
                </p>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
