"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Flame,
  Layers,
  ListChecks,
  RotateCcw,
  Shuffle,
  Volume2,
  X,
  XCircle,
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
  const [studyMode, setStudyMode] = useState<"flashcard" | "quiz">("flashcard");
  const [order, setOrder] = useState<string[]>(deck.cards.map((c) => c.id));
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [guess, setGuess] = useState("");
  const [checkResult, setCheckResult] = useState<"idle" | "correct" | "wrong">("idle");
  const [matchedPart, setMatchedPart] = useState<string>("");
  const inputRef = useRef<HTMLInputElement>(null);

  // Quiz mode state (luyentu.com-style 4-option vocab quiz)
  const [quizDir, setQuizDir] = useState<"en-vi" | "vi-en">("en-vi");
  const [quizQueue, setQuizQueue] = useState<string[]>(deck.cards.map((c) => c.id));
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizPicked, setQuizPicked] = useState<string | null>(null);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [quizWrongIds, setQuizWrongIds] = useState<string[]>([]);
  const [quizStreak, setQuizStreak] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizOptions, setQuizOptions] = useState<
    { id: string; label: string; isCorrect: boolean }[]
  >([]);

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

  const startQuiz = useCallback(
    (cardIds?: string[]) => {
      const source = cardIds && cardIds.length > 0 ? [...cardIds] : deck.cards.map((c) => c.id);
      for (let i = source.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [source[i], source[j]] = [source[j], source[i]];
      }
      setQuizQueue(source);
      setQuizIdx(0);
      setQuizPicked(null);
      setQuizCorrect(0);
      setQuizWrongIds([]);
      setQuizStreak(0);
      setQuizFinished(false);
    },
    [deck.cards]
  );

  const quizCurrentCard = useMemo(() => {
    const id = quizQueue[quizIdx];
    return deck.cards.find((c) => c.id === id) || null;
  }, [deck.cards, quizQueue, quizIdx]);

  useEffect(() => {
    if (studyMode !== "quiz" || !quizCurrentCard) {
      setQuizOptions([]);
      return;
    }
    const others = deck.cards.filter((c) => c.id !== quizCurrentCard.id);
    const shuffledOthers = [...others];
    for (let i = shuffledOthers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffledOthers[i], shuffledOthers[j]] = [shuffledOthers[j], shuffledOthers[i]];
    }
    const distractors = shuffledOthers.slice(0, 3);
    const opts = [quizCurrentCard, ...distractors].map((c) => ({
      id: c.id,
      label: quizDir === "en-vi" ? c.meaning : c.term,
      isCorrect: c.id === quizCurrentCard.id,
    }));
    for (let i = opts.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [opts[i], opts[j]] = [opts[j], opts[i]];
    }
    setQuizOptions(opts);
  }, [studyMode, quizCurrentCard, quizDir, deck.cards]);

  const handleQuizPick = useCallback(
    (optionId: string, isCorrect: boolean) => {
      if (quizPicked !== null || !quizCurrentCard) return;
      setQuizPicked(optionId);
      if (isCorrect) {
        setQuizCorrect((n) => n + 1);
        setQuizStreak((s) => s + 1);
        setMastered(toggleMasteredCard(quizCurrentCard.id, true));
      } else {
        setQuizStreak(0);
        setQuizWrongIds((prev) =>
          prev.includes(quizCurrentCard.id) ? prev : [...prev, quizCurrentCard.id]
        );
      }
    },
    [quizPicked, quizCurrentCard]
  );

  const handleQuizNext = useCallback(() => {
    if (quizIdx + 1 >= quizQueue.length) {
      setQuizFinished(true);
    } else {
      setQuizIdx((i) => i + 1);
      setQuizPicked(null);
    }
  }, [quizIdx, quizQueue.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (studyMode === "quiz") {
        if (quizFinished || !quizCurrentCard) return;
        if (["1", "2", "3", "4"].includes(e.key) && quizPicked === null) {
          const opt = quizOptions[Number(e.key) - 1];
          if (opt) handleQuizPick(opt.id, opt.isCorrect);
        } else if ((e.key === "Enter" || e.key === " ") && quizPicked !== null) {
          e.preventDefault();
          handleQuizNext();
        }
        return;
      }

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
  }, [
    studyMode,
    quizFinished,
    quizCurrentCard,
    quizPicked,
    quizOptions,
    handleQuizPick,
    handleQuizNext,
    go,
    current,
    speak,
    markForgot,
    markMastered,
  ]);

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

      {/* Mode switcher: Flashcard 3D vs Vocab Quiz */}
      <div className="grid grid-cols-2 gap-2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-1.5 shadow-sm">
        <button
          type="button"
          onClick={() => setStudyMode("flashcard")}
          className={`flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl text-xs font-extrabold transition-all duration-200 sm:text-sm ${
            studyMode === "flashcard"
              ? "bg-red-800 text-white shadow-sm"
              : "text-[var(--muted)] hover:bg-[var(--pill-bg)] hover:text-[var(--ink)]"
          }`}
        >
          <Layers className="h-4 w-4" /> Thẻ lật 3D
        </button>
        <button
          type="button"
          onClick={() => {
            setStudyMode("quiz");
            if (quizQueue.length === 0 || quizFinished) {
              startQuiz(onlyUnmastered ? deck.cards.filter((c) => !mastered.includes(c.id)).map((c) => c.id) : undefined);
            }
          }}
          className={`flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl text-xs font-extrabold transition-all duration-200 sm:text-sm ${
            studyMode === "quiz"
              ? "bg-emerald-600 text-white shadow-sm"
              : "text-[var(--muted)] hover:bg-[var(--pill-bg)] hover:text-[var(--ink)]"
          }`}
        >
          <ListChecks className="h-4 w-4" /> Trắc nghiệm từ vựng
        </button>
      </div>

      {studyMode === "quiz" ? (
        <div key="vocab-quiz" className="animate-panel-switch space-y-4">
          {quizFinished ? (
            <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center shadow-sm">
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
              <h2 className="mt-3 text-2xl font-black">Hoàn thành vòng trắc nghiệm!</h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Đúng{" "}
                <strong className="text-emerald-600">
                  {quizCorrect}/{quizQueue.length}
                </strong>{" "}
                từ ({quizQueue.length ? Math.round((quizCorrect / quizQueue.length) * 100) : 0}%)
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-2.5">
                {quizWrongIds.length > 0 && (
                  <button
                    type="button"
                    onClick={() => startQuiz(quizWrongIds)}
                    className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-amber-500 px-6 text-sm font-bold text-red-950 transition hover:bg-amber-400 active:scale-95"
                  >
                    <RotateCcw className="h-4 w-4" /> Ôn lại {quizWrongIds.length} từ sai
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => startQuiz()}
                  className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-emerald-600 px-6 text-sm font-bold text-white transition hover:bg-emerald-700 active:scale-95"
                >
                  <Shuffle className="h-4 w-4" /> Chơi lại từ đầu
                </button>
              </div>
            </div>
          ) : quizCurrentCard ? (
            <>
              {/* Quiz status bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-xs font-bold shadow-xs">
                <div className="flex items-center gap-3">
                  <span className="text-[var(--ink)]">
                    Câu {quizIdx + 1}/{quizQueue.length}
                  </span>
                  <span className="text-emerald-600">Đúng: {quizCorrect}</span>
                  <span className="text-rose-600">Sai: {quizWrongIds.length}</span>
                  {quizStreak >= 2 && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                      <Flame className="h-3.5 w-3.5" /> {quizStreak}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setQuizDir((d) => (d === "en-vi" ? "vi-en" : "en-vi"));
                      setQuizPicked(null);
                    }}
                    className="cursor-pointer rounded-full border border-[var(--line)] bg-[var(--pill-bg)] px-3 py-1 text-[11px] font-bold hover:border-emerald-500"
                  >
                    {quizDir === "en-vi" ? "Anh → Việt" : "Việt → Anh"}
                  </button>
                  <button
                    type="button"
                    onClick={() => startQuiz()}
                    className="cursor-pointer rounded-full border border-[var(--line)] bg-[var(--surface)] p-1.5 hover:border-emerald-500"
                    title="Trộn đề lại"
                    aria-label="Trộn đề trắc nghiệm lại"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Quiz Question Card */}
              <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm sm:p-7">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full bg-emerald-50 px-3 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      {quizDir === "en-vi" ? "Chọn nghĩa đúng" : "Chọn từ tiếng Anh đúng"}
                    </span>
                    <p className="mt-3 text-2xl font-black leading-snug text-[var(--ink)] sm:text-3xl">
                      {quizDir === "en-vi" ? quizCurrentCard.term : quizCurrentCard.meaning}
                    </p>
                    {quizDir === "en-vi" && (
                      <p className="mt-1 text-sm text-[var(--muted)]">
                        <span className="font-bold uppercase">{formatPos(quizCurrentCard.partOfSpeech)}</span>
                        {quizCurrentCard.phonetic ? ` · ${quizCurrentCard.phonetic}` : ""}
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => speak(quizCurrentCard.term)}
                    aria-label="Nghe phát âm"
                    className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full bg-emerald-600 text-white shadow-sm transition hover:bg-emerald-700 active:scale-90"
                  >
                    <Volume2 className="h-5 w-5" />
                  </button>
                </div>

                {/* 4 Options */}
                <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                  {quizOptions.map((opt, i) => {
                    const answered = quizPicked !== null;
                    const chosen = quizPicked === opt.id;
                    let cls =
                      "border-[var(--line)] bg-[var(--bg)] hover:border-emerald-400 hover:bg-emerald-50/40 dark:hover:bg-emerald-950/20";
                    let anim = "";
                    if (answered) {
                      if (opt.isCorrect) {
                        cls =
                          "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-950/50 dark:text-emerald-200";
                        if (chosen) anim = "animate-answer-pop";
                      } else if (chosen) {
                        cls =
                          "border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-950/50 dark:text-rose-200";
                        anim = "animate-answer-shake";
                      } else {
                        cls = "border-[var(--line)] bg-[var(--bg)] opacity-55";
                      }
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={answered}
                        onClick={() => handleQuizPick(opt.id, opt.isCorrect)}
                        className={`flex cursor-pointer items-center justify-between gap-2 rounded-2xl border px-4 py-3.5 text-left text-sm font-semibold transition active:scale-[0.985] disabled:cursor-default ${cls} ${anim}`}
                      >
                        <span className="flex items-start gap-2.5">
                          <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[var(--surface)] text-xs font-extrabold shadow-xs">
                            {i + 1}
                          </span>
                          <span className="leading-snug">{opt.label}</span>
                        </span>
                        {answered && opt.isCorrect && (
                          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                        )}
                        {answered && chosen && !opt.isCorrect && (
                          <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Feedback + Example + Next */}
                {quizPicked !== null && (
                  <div className="animate-card-rise mt-5 space-y-3 border-t border-[var(--line)] pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[var(--ink)]">
                        {quizCurrentCard.term}{" "}
                        <span className="font-normal text-[var(--muted)]">
                          {quizCurrentCard.phonetic}
                        </span>{" "}
                        — <span className="text-emerald-700 dark:text-emerald-300">{quizCurrentCard.meaning}</span>
                      </p>
                      <button
                        type="button"
                        onClick={handleQuizNext}
                        className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-red-800 px-5 text-xs font-bold text-white transition hover:bg-red-900 active:scale-95"
                      >
                        {quizIdx + 1 >= quizQueue.length ? "Xem kết quả" : "Câu tiếp theo"}
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                    {quizCurrentCard.example && (
                      <p className="rounded-xl bg-[var(--bg)] px-3.5 py-2 text-xs italic text-[var(--muted)]">
                        “{quizCurrentCard.example}”
                      </p>
                    )}
                  </div>
                )}
              </div>
              <p className="text-center text-[11px] text-[var(--muted)]">
                Mẹo phím tắt: nhấn <strong>1–4</strong> để chọn đáp án · nhấn <strong>Enter / Space</strong> để sang câu tiếp.
              </p>
            </>
          ) : null}
        </div>
      ) : !current ? (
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
