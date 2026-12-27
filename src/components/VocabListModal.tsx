"use client";

import Link from "next/link";
import {
  Check,
  ChevronDown,
  Copy,
  Download,
  FileSpreadsheet,
  FileText,
  Play,
  Search,
  Share2,
  Volume2,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { FlashcardDeck, FlashcardItem } from "@/types";
import { toggleMasteredCard } from "@/lib/storage";

export function formatPosBadge(pos?: string): string {
  if (!pos) return "WORD";
  const raw = pos.trim().toLowerCase();
  if (raw.includes("phr.v")) return "PHRASAL VERB";
  if (raw.includes("idm")) return "IDIOM";
  if (raw.includes("phr")) return "PHRASE";
  const parts = raw.split("/").map((p) => {
    const t = p.trim();
    if (t === "n") return "NOUN";
    if (t === "v") return "VERB";
    if (t === "adj") return "ADJECTIVE";
    if (t === "adv") return "ADVERB";
    return t.toUpperCase();
  });
  return parts.join(" / ");
}

function getCardPosTags(pos?: string): string[] {
  return formatPosBadge(pos)
    .split(" / ")
    .map((t) => t.trim())
    .filter(Boolean);
}

const POS_ORDER = [
  "NOUN",
  "VERB",
  "ADJECTIVE",
  "ADVERB",
  "PHRASE",
  "PHRASAL VERB",
  "IDIOM",
  "WORD",
];

function cleanSpeechTerm(term: string): string {
  return term
    .replace(/\+\s*(V-ing|NP|sb|sth|sb\/sth).*/i, "")
    .replace(/\b(sb\/sth|sb|sth)\b/gi, "")
    .replace(/\([^)]*\)/g, "")
    .replace(/\s+\/\s+.*/, "")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function renderHighlightedEnglish(sentence: string, term: string) {
  const cleaned = cleanSpeechTerm(term);
  if (!cleaned) return sentence;

  const words = cleaned.split(/\s+/).filter(Boolean);
  let pattern: string;
  if (words.length > 1) {
    pattern = `\\b(${words.map(escapeRegExp).join("[\\s-]+")})\\b`;
  } else {
    const w = words[0];
    const stem =
      w.length > 4 && /[ey]$/i.test(w) ? w.slice(0, -1) : w;
    pattern = `\\b(${escapeRegExp(stem)}[a-z']*)\\b`;
  }

  try {
    const regex = new RegExp(pattern, "gi");
    const parts = sentence.split(regex);
    if (parts.length === 1) return sentence;
    return parts.map((part, idx) =>
      idx % 2 === 1 ? (
        <u
          key={idx}
          className="underline decoration-current decoration-2 underline-offset-2"
        >
          {part}
        </u>
      ) : (
        part
      )
    );
  } catch {
    return sentence;
  }
}

function renderHighlightedVietnamese(sentence: string, meaning: string) {
  if (!meaning) return sentence;
  const candidates = meaning
    .replace(/\([^)]*\)/g, "")
    .split(/[;,]/)
    .map((s) => s.trim())
    .filter((s) => s.length >= 2)
    .sort((a, b) => b.length - a.length);

  if (candidates.length === 0) return sentence;

  try {
    const pattern = `(${candidates.map(escapeRegExp).join("|")})`;
    const regex = new RegExp(pattern, "gi");
    const parts = sentence.split(regex);
    if (parts.length === 1) return sentence;
    return parts.map((part, idx) =>
      idx % 2 === 1 ? (
        <u
          key={idx}
          className="underline decoration-current decoration-1 underline-offset-2"
        >
          {part}
        </u>
      ) : (
        part
      )
    );
  } catch {
    return sentence;
  }
}

function renderExampleBlock(
  example: string | undefined,
  term: string,
  meaning: string
) {
  if (!example) {
    return <span className="text-[var(--muted)]">—</span>;
  }
  const parenIdx = example.indexOf(" (");
  const enEx = parenIdx > -1 ? example.slice(0, parenIdx).trim() : example.trim();
  const viEx =
    parenIdx > -1
      ? example.slice(parenIdx + 2).replace(/\)$/, "").trim()
      : "";

  return (
    <div className="space-y-0.5 leading-relaxed">
      <p className="font-bold text-[var(--ink)]">
        {renderHighlightedEnglish(enEx, term)}
      </p>
      {viEx && (
        <p className="text-[12.5px] font-normal text-[var(--muted)]">
          {renderHighlightedVietnamese(viEx, meaning)}
        </p>
      )}
    </div>
  );
}

interface VocabListModalProps {
  deck: FlashcardDeck | null;
  masteredIds: string[];
  onMasteredChange?: (next: string[]) => void;
  onClose: () => void;
  onStartStudy?: () => void;
}

export function VocabListModal({
  deck,
  masteredIds,
  onMasteredChange,
  onClose,
  onStartStudy,
}: VocabListModalProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "unmastered" | "mastered">("all");
  const [posFilter, setPosFilter] = useState<string>("ALL");
  const [exportOpen, setExportOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);
  const exportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2400);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Reset search/filter when switching deck
  useEffect(() => {
    setQuery("");
    setFilter("all");
    setPosFilter("ALL");
    setExportOpen(false);
  }, [deck?.id]);

  // Escape to close + lock body scroll
  useEffect(() => {
    if (!deck) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [deck, onClose]);

  // Click outside export menu
  useEffect(() => {
    if (!exportOpen) return;
    const onDown = (e: MouseEvent) => {
      if (exportRef.current && !exportRef.current.contains(e.target as Node)) {
        setExportOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [exportOpen]);

  const speak = useCallback((card: FlashcardItem) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const text = cleanSpeechTerm(card.term) || card.term;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.92;
    setSpeakingId(card.id);
    u.onend = () => setSpeakingId((cur) => (cur === card.id ? null : cur));
    u.onerror = () => setSpeakingId((cur) => (cur === card.id ? null : cur));
    window.speechSynthesis.speak(u);
  }, []);

  const masteredSet = useMemo(() => new Set(masteredIds), [masteredIds]);

  const doneCount = useMemo(() => {
    if (!deck) return 0;
    return deck.cards.filter((c) => masteredSet.has(c.id)).length;
  }, [deck, masteredSet]);

  const availablePos = useMemo(() => {
    if (!deck) return [] as { tag: string; count: number }[];
    const counts = new Map<string, number>();
    for (const c of deck.cards) {
      if (filter === "mastered" && !masteredSet.has(c.id)) continue;
      if (filter === "unmastered" && masteredSet.has(c.id)) continue;
      for (const tag of getCardPosTags(c.partOfSpeech)) {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      }
    }
    const allTags = new Set<string>();
    for (const c of deck.cards) {
      for (const tag of getCardPosTags(c.partOfSpeech)) {
        allTags.add(tag);
      }
    }
    return Array.from(allTags)
      .sort((a, b) => {
        const ia = POS_ORDER.indexOf(a);
        const ib = POS_ORDER.indexOf(b);
        return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib) || a.localeCompare(b);
      })
      .map((tag) => ({ tag, count: counts.get(tag) || 0 }));
  }, [deck, filter, masteredSet]);

  const filteredCards = useMemo(() => {
    if (!deck) return [];
    const q = query.trim().toLowerCase();
    return deck.cards.filter((c) => {
      if (filter === "mastered" && !masteredSet.has(c.id)) return false;
      if (filter === "unmastered" && masteredSet.has(c.id)) return false;
      if (posFilter !== "ALL" && !getCardPosTags(c.partOfSpeech).includes(posFilter)) {
        return false;
      }
      if (!q) return true;
      return (
        c.term.toLowerCase().includes(q) ||
        c.meaning.toLowerCase().includes(q) ||
        (c.example && c.example.toLowerCase().includes(q)) ||
        (c.partOfSpeech && c.partOfSpeech.toLowerCase().includes(q))
      );
    });
  }, [deck, query, filter, posFilter, masteredSet]);

  if (!deck || !mounted) return null;

  function handleToggleMastered(cardId: string) {
    const next = toggleMasteredCard(cardId);
    onMasteredChange?.(next);
  }

  function handleExportCsv() {
    if (!deck) return;
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const rows = [
      ["#", "Từ vựng", "Phiên âm", "Loại từ", "Nghĩa", "Ví dụ"].map(esc).join(","),
      ...deck.cards.map((c, i) =>
        [
          String(i + 1),
          c.term,
          c.phonetic || "",
          formatPosBadge(c.partOfSpeech),
          c.meaning,
          c.example || "",
        ]
          .map(esc)
          .join(",")
      ),
    ];
    const blob = new Blob(["\uFEFF" + rows.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${deck.id}-tu-vung.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setExportOpen(false);
    showToast("Đã tải file CSV bộ từ vựng!");
  }

  function handleExportTxt() {
    if (!deck) return;
    const lines = deck.cards.map(
      (c) => `${c.term}\t${c.meaning}${c.phonetic ? ` (${c.phonetic})` : ""}`
    );
    const blob = new Blob([lines.join("\n")], {
      type: "text/plain;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${deck.id}-quizlet.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setExportOpen(false);
    showToast("Đã tải file TXT (dùng cho Quizlet / Anki)!");
  }

  async function handleCopyList() {
    if (!deck) return;
    const text = deck.cards
      .map(
        (c, i) =>
          `${i + 1}. ${c.term}${c.phonetic ? ` ${c.phonetic}` : ""} (${
            c.partOfSpeech || "word"
          }): ${c.meaning}`
      )
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      showToast(`Đã sao chép ${deck.cards.length} từ vựng!`);
    } catch {
      showToast("Không thể sao chép tự động.");
    }
    setExportOpen(false);
  }

  async function handleShare() {
    if (!deck || typeof window === "undefined") return;
    const shareUrl = `${window.location.origin}/flashcards/${deck.id}?view=list`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${deck.title} — Bộ từ vựng Tiếng Anh vào 10`,
          url: shareUrl,
        });
        return;
      }
    } catch {
      // Fall back to clipboard if user cancelled or share unsupported
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast("Đã sao chép liên kết chia sẻ bộ từ!");
    } catch {
      showToast(shareUrl);
    }
  }

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Bộ từ vựng ${deck.title}`}
    >
      {/* Backdrop */}
      <div
        className="animate-backdrop-fade absolute inset-0 bg-black/55 backdrop-blur-xs"
        onClick={onClose}
      />

      {/* Modal Panel */}
      <div className="animate-sheet-up relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl border border-[var(--line)] bg-[var(--surface)] shadow-2xl sm:max-h-[88vh] sm:rounded-3xl">
        {/* Toast feedback */}
        {toast && (
          <div className="pointer-events-none absolute left-1/2 top-3 z-30 -translate-x-1/2 rounded-full bg-slate-900 px-4 py-1.5 text-xs font-bold text-white shadow-lg dark:bg-emerald-600">
            {toast}
          </div>
        )}

        {/* Top Header (inspired by reference screenshot) */}
        <div className="relative flex flex-col gap-3 border-b border-[var(--line)] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
          <div className="min-w-0 pr-10 sm:flex-1 sm:pr-0">
            <h2 className="truncate text-base font-black text-[var(--ink)] sm:text-xl">
              {deck.title}
            </h2>
            <p className="mt-0.5 text-xs font-semibold text-[var(--muted)]">
              {deck.cards.length} từ vựng
              <span className="mx-1.5">·</span>
              <span className="text-emerald-600 dark:text-emerald-400">
                Đã thuộc {doneCount}/{deck.cards.length}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Xuất dropdown */}
            <div ref={exportRef} className="relative">
              <button
                type="button"
                onClick={() => setExportOpen((v) => !v)}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 text-xs font-bold text-[var(--ink)] shadow-2xs transition hover:bg-[var(--pill-bg)]"
              >
                <Download className="h-3.5 w-3.5 text-[var(--muted)]" />
                Xuất
                <ChevronDown className="h-3.5 w-3.5 text-[var(--muted)]" />
              </button>

              {exportOpen && (
                <div className="animate-chat-pop absolute left-0 top-11 z-30 w-56 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-1.5 shadow-xl sm:left-auto sm:right-0">
                  <button
                    type="button"
                    onClick={handleExportCsv}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-[var(--ink)] hover:bg-[var(--pill-bg)]"
                  >
                    <FileSpreadsheet className="h-4 w-4 text-emerald-600" />
                    Tải CSV (Excel / Sheets)
                  </button>
                  <button
                    type="button"
                    onClick={handleExportTxt}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-[var(--ink)] hover:bg-[var(--pill-bg)]"
                  >
                    <FileText className="h-4 w-4 text-sky-600" />
                    Tải TXT (Quizlet / Anki)
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyList}
                    className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-[var(--ink)] hover:bg-[var(--pill-bg)]"
                  >
                    <Copy className="h-4 w-4 text-violet-600" />
                    Sao chép danh sách từ
                  </button>
                </div>
              )}
            </div>

            {/* Chia sẻ */}
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 text-xs font-bold text-[var(--ink)] shadow-2xs transition hover:bg-[var(--pill-bg)]"
            >
              <Share2 className="h-3.5 w-3.5 text-[var(--muted)]" />
              Chia sẻ
            </button>

            {/* Primary Green Action Pill (Học bộ từ) */}
            {onStartStudy ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartStudy();
                }}
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full bg-emerald-600 px-4 text-xs font-extrabold text-white shadow-sm transition hover:bg-emerald-700 active:scale-95"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Luyện học
              </button>
            ) : (
              <Link
                href={`/flashcards/${deck.id}`}
                onClick={onClose}
                className="inline-flex h-9 items-center gap-1.5 rounded-full bg-emerald-600 px-4 text-xs font-extrabold text-white shadow-sm transition hover:bg-emerald-700 active:scale-95"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Học ngay
              </Link>
            )}

            {/* Close X */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Đóng bảng từ vựng"
              className="absolute right-3 top-3.5 grid h-8 w-8 cursor-pointer place-items-center rounded-full text-[var(--muted)] transition hover:bg-[var(--pill-bg)] hover:text-[var(--ink)] sm:static sm:ml-1"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="space-y-2 border-b border-[var(--line)] bg-[var(--bg)]/60 px-4 py-2.5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="relative min-w-[200px] flex-1 sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm từ vựng, nghĩa, ví dụ..."
                className="h-8 w-full rounded-full border border-[var(--line)] bg-[var(--surface)] pl-8 pr-7 text-xs font-medium text-[var(--ink)] outline-none transition focus:border-indigo-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Xóa tìm kiếm"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--muted)] hover:text-[var(--ink)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-xs font-bold">
              {(
                [
                  { id: "all", label: `Tất cả (${deck.cards.length})` },
                  { id: "unmastered", label: `Chưa thuộc (${deck.cards.length - doneCount})` },
                  { id: "mastered", label: `Đã thuộc (${doneCount})` },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-bold transition ${
                    filter === tab.id
                      ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                      : "bg-[var(--pill-bg)] text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {availablePos.length > 1 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <span className="mr-0.5 shrink-0 text-[10.5px] font-extrabold uppercase tracking-wider text-[var(--muted)]">
                Loại từ:
              </span>
              <button
                type="button"
                onClick={() => setPosFilter("ALL")}
                className={`shrink-0 cursor-pointer rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold tracking-wide transition ${
                  posFilter === "ALL"
                    ? "bg-violet-600 text-white shadow-2xs"
                    : "bg-violet-100/75 text-violet-700 hover:bg-violet-200/80 dark:bg-violet-950/60 dark:text-violet-300 dark:hover:bg-violet-900/70"
                }`}
              >
                Tất cả
              </button>
              {availablePos.map(({ tag, count }) => {
                const active = posFilter === tag;
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setPosFilter(active ? "ALL" : tag)}
                    className={`shrink-0 cursor-pointer rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold tracking-wide transition ${
                      active
                        ? "bg-violet-600 text-white shadow-2xs"
                        : count === 0
                        ? "bg-[var(--pill-bg)] text-[var(--muted)] opacity-60 hover:opacity-100"
                        : "bg-violet-100/75 text-violet-700 hover:bg-violet-200/80 dark:bg-violet-950/60 dark:text-violet-300 dark:hover:bg-violet-900/70"
                    }`}
                  >
                    {tag} ({count})
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Scrollable Vocabulary List */}
        <div className="flex-1 overflow-y-auto">
          {filteredCards.length === 0 ? (
            <div className="px-6 py-14 text-center text-sm text-[var(--muted)]">
              Không tìm thấy từ vựng phù hợp.
            </div>
          ) : (
            <>
              {/* Desktop 5-Column Table matching reference UI */}
              <table className="hidden w-full border-collapse text-left md:table">
                <thead className="sticky top-0 z-10 border-b border-[var(--line)] bg-[var(--bg)]/95 text-[11px] font-extrabold uppercase tracking-wider text-[var(--muted)] backdrop-blur-xs">
                  <tr>
                    <th className="w-12 py-3 pl-6 pr-2">#</th>
                    <th className="w-[23%] px-3 py-3">Từ vựng</th>
                    <th className="w-[24%] px-3 py-3">Nghĩa</th>
                    <th className="w-[15%] px-3 py-3">Loại từ</th>
                    <th className="py-3 pl-3 pr-6">Ví dụ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)] text-sm">
                  {filteredCards.map((card, i) => {
                    const isMastered = masteredSet.has(card.id);
                    const isSpeaking = speakingId === card.id;

                    return (
                      <tr
                        key={card.id}
                        className="group transition-colors hover:bg-[var(--pill-bg)]/45"
                      >
                        {/* # */}
                        <td className="py-3.5 pl-6 pr-2 align-top text-xs font-extrabold text-[var(--ink)]">
                          {i + 1}
                        </td>

                        {/* TỪ VỰNG + Speaker + Phonetic */}
                        <td className="px-3 py-3.5 align-top">
                          <div className="flex items-start gap-2.5">
                            <button
                              type="button"
                              onClick={() => speak(card)}
                              title="Nghe phát âm"
                              aria-label={`Nghe phát âm ${card.term}`}
                              className={`mt-0.5 grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-full transition active:scale-90 ${
                                isSpeaking
                                  ? "bg-sky-500 text-white"
                                  : "text-sky-500 hover:bg-sky-50 hover:text-sky-600 dark:hover:bg-sky-950/60"
                              }`}
                            >
                              <Volume2 className="h-4 w-4" />
                            </button>
                            <div className="min-w-0">
                              <p className="font-extrabold leading-snug text-[var(--ink)]">
                                {card.term}
                              </p>
                              {card.phonetic && (
                                <p className="mt-0.5 text-xs italic text-[var(--muted)]">
                                  {card.phonetic}
                                </p>
                              )}
                            </div>
                          </div>
                        </td>

                        {/* NGHĨA */}
                        <td className="px-3 py-3.5 align-top text-[13.5px] font-medium leading-snug text-[var(--ink)]">
                          {card.meaning}
                        </td>

                        {/* LOẠI TỪ */}
                        <td className="px-3 py-3.5 align-top">
                          <span className="inline-block rounded-full bg-violet-100/90 px-2.5 py-0.5 text-[10.5px] font-extrabold tracking-wide text-violet-700 dark:bg-violet-950/70 dark:text-violet-300">
                            {formatPosBadge(card.partOfSpeech)}
                          </span>
                        </td>

                        {/* VÍ DỤ + Mastered quick toggle */}
                        <td className="py-3.5 pl-3 pr-6 align-top">
                          <div className="flex items-start justify-between gap-3">
                            <div className="text-[13px]">
                              {renderExampleBlock(card.example, card.term, card.meaning)}
                            </div>

                            <button
                              type="button"
                              onClick={() => handleToggleMastered(card.id)}
                              title={isMastered ? "Bỏ đánh dấu đã thuộc" : "Đánh dấu đã thuộc"}
                              className={`mt-0.5 grid h-6 w-6 shrink-0 cursor-pointer place-items-center rounded-full border transition ${
                                isMastered
                                  ? "border-emerald-500 bg-emerald-500 text-white"
                                  : "border-[var(--line)] text-transparent hover:border-emerald-400 hover:text-emerald-500"
                              }`}
                            >
                              <Check className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {/* Mobile Stacked Cards (< md) */}
              <div className="divide-y divide-[var(--line)] md:hidden">
                {filteredCards.map((card, i) => {
                  const isMastered = masteredSet.has(card.id);
                  const isSpeaking = speakingId === card.id;
                  return (
                    <div key={card.id} className="space-y-1.5 px-4 py-3.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex min-w-0 items-start gap-2">
                          <span className="mt-1 w-5 shrink-0 text-xs font-extrabold text-[var(--muted)]">
                            {i + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => speak(card)}
                            aria-label={`Nghe phát âm ${card.term}`}
                            className={`mt-0.5 grid h-7 w-7 shrink-0 cursor-pointer place-items-center rounded-full transition active:scale-90 ${
                              isSpeaking
                                ? "bg-sky-500 text-white"
                                : "bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-300"
                            }`}
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                          <div className="min-w-0">
                            <p className="text-sm font-extrabold leading-snug text-[var(--ink)]">
                              {card.term}
                            </p>
                            {card.phonetic && (
                              <p className="text-xs italic text-[var(--muted)]">
                                {card.phonetic}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">
                          <span className="rounded-full bg-violet-100/90 px-2 py-0.5 text-[10px] font-extrabold text-violet-700 dark:bg-violet-950/70 dark:text-violet-300">
                            {formatPosBadge(card.partOfSpeech)}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleToggleMastered(card.id)}
                            aria-label="Đánh dấu đã thuộc"
                            className={`grid h-6 w-6 cursor-pointer place-items-center rounded-full border transition ${
                              isMastered
                                ? "border-emerald-500 bg-emerald-500 text-white"
                                : "border-[var(--line)] text-transparent"
                            }`}
                          >
                            <Check className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <p className="pl-7 text-[13px] font-semibold text-[var(--ink)]">
                        {card.meaning}
                      </p>
                      {card.example && (
                        <div className="pl-7 text-xs">
                          {renderExampleBlock(card.example, card.term, card.meaning)}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
