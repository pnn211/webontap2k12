"use client";

import { Bot, Send, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { MathText } from "./MathText";

interface ChatMsg {
  role: "user" | "assistant";
  text: string;
}

export function FloatingChat() {
  const [open, setOpen] = useState(false);
  const [locked, setLocked] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "assistant",
      text: "Chào bạn! Mình là **Gia sư AI 2K12**. Bạn có thể dán câu hỏi **Toán** (parabol, Vi-ét, hình học...) hoặc **Tiếng Anh** (từ vựng, trọng âm, ngữ pháp), mình sẽ hướng dẫn giải từng bước thật dễ hiểu!",
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: Event) => {
      if (locked) return;
      const detail = (e as CustomEvent<{ prompt: string }>).detail;
      if (detail?.prompt) {
        setOpen(true);
        setInput(detail.prompt);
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
  }, [locked]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(textOverride?: string) {
    const text = (textOverride ?? input).trim();
    if (!text || loading) return;
    setInput("");
    const nextMsgs: ChatMsg[] = [...messages, { role: "user", text }];
    setMessages(nextMsgs);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMsgs }),
      });
      const data = await res.json();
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

  if (locked) return null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="fixed bottom-5 right-5 z-50 flex cursor-pointer items-center gap-2 rounded-full bg-red-800 px-4 py-3 text-sm font-bold text-white shadow-xl transition hover:scale-105 hover:bg-red-900"
        aria-label="Mở Gia sư AI"
      >
        {open ? <X className="h-5 w-5" /> : <Sparkles className="h-5 w-5 text-amber-300" />}
        <span className="hidden sm:inline">{open ? "Đóng AI" : "Hỏi AI giải bài"}</span>
      </button>

      {open && (
        <div className="fixed bottom-20 right-4 z-50 flex h-[520px] w-[min(410px,calc(100vw-32px))] flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-2xl">
          <div className="flex items-center justify-between bg-gradient-to-r from-red-900 to-red-700 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-amber-300" />
              <div>
                <p className="text-sm font-bold leading-tight">Gia sư AI 2K12</p>
                <p className="text-[11px] text-red-100">Hỗ trợ Toán & Tiếng Anh 24/7</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="cursor-pointer rounded-lg p-1 hover:bg-white/15"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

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
                      : "border border-[var(--line)] bg-[var(--pill-bg)] text-[var(--ink)]"
                  }`}
                >
                  {m.role === "assistant" ? (
                    <MathText content={m.text} className="text-[13.5px]" />
                  ) : (
                    <p className="whitespace-pre-wrap text-[13.5px]">{m.text}</p>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="text-xs text-[var(--muted)]">AI đang suy nghĩ lời giải…</div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t border-[var(--line)] p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Nhập câu hỏi hoặc dán đề bài…"
              className="h-10 flex-1 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 text-sm outline-none focus:border-red-500"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-xl bg-red-800 text-white transition hover:bg-red-900 disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
