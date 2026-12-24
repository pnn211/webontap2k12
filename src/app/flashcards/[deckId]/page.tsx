"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  Volume2,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { SAMPLE_DECKS } from "@/data/sampleData";
import {
  PROGRESS_SYNC_EVENT,
  getMasteredCards,
  toggleMasteredCard,
} from "@/lib/storage";

function normalizeVi(str: string): string {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function formatPos(pos?: string): string {
  if (!pos) return "WORD";
  const p = pos.toLowerCase();
  if (p.includes("phr.v")) return "PHRASAL VERB";
  if (p.includes("phr")) return "PHRASE";
  if (p.includes("idm")) return "IDIOM";
  if (p === "n") return "NOUN";
  if (p === "v") return "VERB";
  if (p === "adj") return "ADJECTIVE";
  if (p === "adv") return "ADVERB";
  return pos.toUpperCase();
}

function extractMeaningParts(meaning: string): string[] {
  return meaning
    .replace(/\([^)]*\)/g, " ")
    .split(/[,;\/]+/)
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter((s) => s.length >= 2);
}

function checkMeaningAnswer(
  guess: string,
  meaning: string
): { matched: boolean; matchedPart?: string } {
  const g = normalizeVi(guess);
  if (!g || g.length < 2) return { matched: false };

  const rawParts = extractMeaningParts(meaning);
  const gWords = g.split(" ").filter(Boolean);

  for (const raw of rawParts) {
    const p = normalizeVi(raw);
    if (!p) continue;
    // Exact or substring match (without diacritics or punctuation)
    if (p === g || p.includes(g) || (p.length >= 2 && g.includes(p))) {
      return { matched: true, matchedPart: raw };
    }
    // Word overlap match for multi-word phrases (e.g. "lam ngac nhien" vs "lam kinh ngac")
    const pWords = p.split(" ").filter(Boolean);
    if (gWords.length >= 2 && pWords.length >= 2) {
      const common = gWords.filter((w) => pWords.includes(w)).length;
      const ratio = common / Math.min(gWords.length, pWords.length);
      if (ratio >= 0.7) {
        return { matched: true, matchedPart: raw };
      }
    }
  }

  return { matched: false };
}

export default function FlashcardDeckPage() {
  const { deckId } = useParams<{ deckId: string }>();
  const deck = SAMPLE_DECKS.find((d) => d.id === deckId) || SAMPLE_DECKS[0];

  const [mastered, setMastered] = useState<string[]>([]);
  const [onlyUnmastered, setOnlyUnmastered] = useState(false);
  const [order, setOrder] = useState<string[]>(deck.cards.map((c) => c.id));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [guess, setGuess] = useState("");
  const [checkResult, setCheckResult] = useState<"idle" | "correct" | "wrong">("idle");
  const [matchedPart, setMatchedPart] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMastered(getMasteredCards());
    setOrder(deck.cards.map((c) => c.id));
    setIdx(0);
    setFlipped(false);
    setGuess("");
    setCheckResult("idle");
    const onSync = () => setMastered(getMasteredCards());
    window.addEventListener(PROGRESS_SYNC_EVENT, onSync);
    return () => window.removeEventListener(PROGRESS_SYNC_EVENT, onSync);
  }, [deck]);

  const cards = useMemo(() => {
    const ordered = order
      .map((id) => deck.cards.find((c) => c.id === id))
      .filter((c): c is NonNullable<typeof c> => Boolean(c));
    return onlyUnmastered ? ordered.filter((c) => !mastered.includes(c.id)) : ordered;
  }, [deck.cards, order, onlyUnmastered, mastered]);

  const safeIdx = cards.length ? Math.min(idx, cards.length - 1) : 0;
  const current = cards[safeIdx];

  const speak = useCallback((text: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.92;
    window.speechSynthesis.speak(u);
  }, []);

  const go = useCallback(
    (step: number) => {
      if (!cards.length) return;
      setFlipped(false);
      setGuess("");
      setCheckResult("idle");
      setMatchedPart("");
      setIdx((prev) => (prev + step + cards.length) % cards.length);
    },
    [cards.length]
  );

  const markForgot = useCallback(() => {
    if (!current) return;
    setMastered(toggleMasteredCard(current.id, false));
    if (cards.length > 1) go(1);
    else {
      setFlipped(false);
      setGuess("");
      setCheckResult("idle");
    }
  }, [current, cards.length, go]);

  const markMastered = useCallback(() => {
    if (!current) return;
    setMastered(toggleMasteredCard(current.id, true));
    if (cards.length > 1) go(1);
    else {
      setFlipped(false);
      setGuess("");
      setCheckResult("idle");
    }
  }, [current, cards.length, go]);

  const handleCheck = useCallback(
    (e?: React.FormEvent) => {
      e?.preventDefault();
      if (!current || !guess.trim()) return;
      const res = checkMeaningAnswer(guess, current.meaning);
      setCheckResult(res.matched ? "correct" : "wrong");
      setMatchedPart(res.matchedPart || "");
      setFlipped(true);
      if (res.matched) {
        setMastered(toggleMasteredCard(current.id, true));
      }
    },
    [current, guess]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (e.ctrlKey || e.metaKey) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(-1);
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          go(1);
        } else if (e.key.toLowerCase() === "s" && current) {
          e.preventDefault();
          speak(current.term);
        } else if (e.key === "1") {
          e.preventDefault();
          markForgot();
        } else if (e.key === "2") {
          e.preventDefault();
          markMastered();
        }
        return;
      }

      if (typing) return;

      if (e.key === " ") {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === "ArrowRight") {
        go(1);
      } else if (e.key === "ArrowLeft") {
        go(-1);
      } else if (e.key.toLowerCase() === "s" && current) {
        speak(current.term);
      } else if (e.key === "1" || e.key.toLowerCase() === "x") {
        markForgot();
      } else if (e.key === "2") {
        markMastered();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, current, speak, markForgot, markMastered]);

  function shuffleDeck() {
    const arr = [...order];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setOrder(arr);
    setIdx(0);
    setFlipped(false);
    setGuess("");
    setCheckResult("idle");
  }

  const doneCount = deck.cards.filter((c) => mastered.includes(c.id)).length;
  const pct = deck.cards.length ? Math.round((doneCount / deck.cards.length) * 100) : 0;

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {/* Top breadcrumb & quick controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/flashcards"
          className="inline-flex items-center gap-1 text-sm font-bold text-[var(--muted)] hover:text-[var(--ink)]"
        >
          <ArrowLeft className="h-4 w-4" /> Danh sách chủ đề
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={shuffleDeck}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-bold hover:border-indigo-400"
          >
            <Shuffle className="h-3.5 w-3.5" /> Xáo trộn
          </button>
          <button
            type="button"
            onClick={() => {
              setOnlyUnmastered((v) => !v);
              setIdx(0);
              setFlipped(false);
              setGuess("");
              setCheckResult("idle");
            }}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs font-bold ${
              onlyUnmastered
                ? "border-emerald-600 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]"
            }`}
          >
            Chỉ từ chưa thuộc
          </button>
        </div>
      </div>

      {/* Title & Progress bar frame */}
      <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-5 py-4 shadow-sm">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs font-bold">
          <span className="text-[var(--ink)]">{deck.title}</span>
          <span className="text-emerald-600 dark:text-emerald-400">
            Đã thuộc {doneCount}/{deck.cards.length} từ ({pct}%)
          </span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {!current ? (
        <div className="rounded-3xl border border-dashed border-[var(--line)] bg-[var(--surface)] p-12 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
          <p className="mt-3 text-lg font-bold">Bạn đã thuộc hết từ trong chủ đề này!</p>
          <button
            type="button"
            onClick={() => setOnlyUnmastered(false)}
            className="mt-4 cursor-pointer rounded-full bg-emerald-600 px-5 py-2 text-sm font-bold text-white hover:bg-emerald-700"
          >
            Xem lại toàn bộ
          </button>
        </div>
      ) : (
        <>
          {/* Main 3D Flip Card */}
          <div className="perspective h-[330px] w-full sm:h-[360px]">
            <div
              onClick={() => setFlipped((f) => !f)}
              className={`flip-inner cursor-pointer ${flipped ? "flipped" : ""}`}
            >
              {/* Front — Indigo/Purple Gradient Card */}
              <div className="flip-face flex flex-col items-center justify-between rounded-[28px] bg-gradient-to-br from-[#637cf1] via-[#6561d9] to-[#6a44b5] px-6 py-7 text-center shadow-xl">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-white/85">
                  <span>Từ tiếng Anh</span>
                  <span className="opacity-50">·</span>
                  <span>
                    {safeIdx + 1}/{cards.length}
                  </span>
                </div>

                <div className="my-auto flex flex-col items-center">
                  <p className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl">
                    {current.term}
                  </p>
                  <span className="mt-4 rounded-full bg-white/25 px-4 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white">
                    {formatPos(current.partOfSpeech)}
                  </span>
                  {current.phonetic && (
                    <p className="mt-3 text-base font-medium italic text-white/90 sm:text-lg">
                      {current.phonetic}
                    </p>
                  )}
                </div>

                <p className="text-xs font-medium text-white/80">
                  👆 Nhấn Space hoặc click để lật
                </p>
              </div>

              {/* Back — Emerald Meaning Card */}
              <div className="flip-face flip-back flex flex-col items-center justify-between rounded-[28px] bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-700 px-6 py-7 text-center text-white shadow-xl">
                <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/85">
                  Nghĩa tiếng Việt
                </span>

                <div className="my-auto flex flex-col items-center">
                  <p className="text-2xl font-extrabold leading-snug sm:text-4xl">
                    {current.meaning}
                  </p>
                  <p className="mt-3 text-sm font-semibold text-white/80">
                    {current.term} {current.phonetic ? `· ${current.phonetic}` : ""}
                  </p>
                  {current.example && (
                    <p className="mt-4 max-w-md rounded-2xl bg-white/15 px-4 py-2.5 text-sm italic text-white/95">
                      “{current.example}”
                    </p>
                  )}
                </div>

                <p className="text-xs font-medium text-white/80">
                  👆 Nhấn Space hoặc click để quay lại mặt trước
                </p>
              </div>
            </div>
          </div>

          {/* Type-to-check bar */}
          <form
            onSubmit={handleCheck}
            className="mx-auto flex max-w-md flex-col items-center gap-2 pt-1"
          >
            <div className="flex w-full items-center gap-2.5">
              <input
                ref={inputRef}
                type="text"
                value={guess}
                onChange={(e) => {
                  setGuess(e.target.value);
                  if (checkResult !== "idle") setCheckResult("idle");
                }}
                placeholder="Gõ 1 nghĩa bất kỳ (không cần dấu)..."
                className={`h-11 flex-1 rounded-full border bg-[var(--surface)] px-5 text-sm outline-none transition ${
                  checkResult === "correct"
                    ? "border-emerald-500 ring-2 ring-emerald-200 dark:ring-emerald-900"
                    : checkResult === "wrong"
                      ? "border-rose-500 ring-2 ring-rose-200 dark:ring-rose-900"
                      : "border-[var(--line)] focus:border-emerald-500"
                }`}
              />
              <button
                type="submit"
                className="h-11 cursor-pointer rounded-full bg-emerald-600 px-6 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 active:scale-95"
              >
                Check
              </button>
            </div>

            {checkResult === "idle" && (
              <p className="text-[11px] text-[var(--muted)]">
                Chỉ cần gõ <strong>1 nghĩa</strong>, không cần dấu hay <code>(v.)/(n.)</code> — hoặc tự bấm <strong>Thuộc</strong> nếu nhớ đúng.
              </p>
            )}
            {checkResult === "correct" && (
              <p className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                ✓ Chính xác{matchedPart ? ` (khớp: “${matchedPart}”)` : ""}! Đã tự động đánh dấu thuộc.
              </p>
            )}
            {checkResult === "wrong" && (
              <p className="text-xs font-bold text-rose-600 dark:text-rose-400">
                ✕ Chưa khớp — bạn chỉ cần gõ 1 trong các nghĩa trên thẻ (hoặc bấm <strong>Thuộc</strong> nếu đồng nghĩa).
              </p>
            )}
          </form>

          {/* Bottom 5-button action bar */}
          <div className="mx-auto grid max-w-xl grid-cols-5 items-start justify-items-center gap-2 pt-2 text-center">
            {/* Prev */}
            <div className="flex flex-col items-center gap-1.5">
              <button
                type="button"
                onClick={() => go(-1)}
                className="inline-flex h-11 cursor-pointer items-center gap-0.5 px-2 text-sm font-bold text-sky-500 transition hover:text-sky-600"
              >
                <ChevronLeft className="h-4 w-4" /> Trước
              </button>
              <span className="hidden text-[10px] text-[var(--muted)] sm:block">
                Ctrl+←
              </span>
            </div>

            {/* Speaker */}
            <div className="flex flex-col items-center gap-1.5">
              <button
                type="button"
                onClick={() => speak(current.term)}
                aria-label="Nghe phát âm"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-emerald-600 text-white shadow-sm transition hover:bg-emerald-700 active:scale-95"
              >
                <Volume2 className="h-5 w-5" />
              </button>
              <span className="hidden text-[10px] text-[var(--muted)] sm:block">
                Ctrl+S
              </span>
            </div>

            {/* Quên */}
            <div className="flex flex-col items-center gap-1.5">
              <button
                type="button"
                onClick={markForgot}
                className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full bg-emerald-600 px-4 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 active:scale-95 sm:px-5"
              >
                <X className="h-4 w-4" /> Quên
              </button>
              <span className="hidden text-[10px] text-[var(--muted)] sm:block">
                Ctrl+1 / X
              </span>
            </div>

            {/* Thuộc */}
            <div className="flex flex-col items-center gap-1.5">
              <button
                type="button"
                onClick={markMastered}
                className="inline-flex h-11 cursor-pointer items-center gap-1.5 rounded-full bg-emerald-600 px-4 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700 active:scale-95 sm:px-5"
              >
                <Check className="h-4 w-4" /> Thuộc
              </button>
              <span className="hidden text-[10px] text-[var(--muted)] sm:block">
                Ctrl+2
              </span>
            </div>

            {/* Next */}
            <div className="flex flex-col items-center gap-1.5">
              <button
                type="button"
                onClick={() => go(1)}
                className="inline-flex h-11 cursor-pointer items-center gap-0.5 px-2 text-sm font-bold text-sky-500 transition hover:text-sky-600"
              >
                Tiếp <ChevronRight className="h-4 w-4" />
              </button>
              <span className="hidden text-[10px] text-[var(--muted)] sm:block">
                Ctrl+→
              </span>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
