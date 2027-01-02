"use client";

import Link from "next/link";
import { ADMIN_PATH } from "@/lib/siteConfig";
import {
  ArrowDownUp,
  BookOpenCheck,
  Calculator,
  Check,
  ChevronDown,
  Clock,
  EyeOff,
  Flag,
  Globe,
  HelpCircle,
  ImagePlus,
  Lightbulb,
  Lock,
  MessageCircle,
  MoreHorizontal,
  Pin,
  Plus,
  School,
  Search,
  Send,
  Share2,
  ShieldAlert,
  Sparkles,
  ThumbsUp,
  Trash2,
  UserX,
  Users,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { getCommunityPosts, saveCommunityPosts } from "@/lib/storage";
import { SITE_CONFIG, isAdminUser } from "@/lib/siteConfig";
import type { CommunityPost } from "@/types";

const TAGS: CommunityPost["tag"][] = ["Hỏi bài", "Toán", "Tiếng Anh", "Mẹo ôn thi"];

type FeedTab = "all" | "pinned" | CommunityPost["tag"];
type SortMode = "newest" | "popular";

const BLOCKED_WORDS = [
  "đm",
  "dm",
  "đkm",
  "dkm",
  "vl",
  "vcl",
  "cl",
  "đéo",
  "deo",
  "cặc",
  "lồn",
  "buồi",
  "địt",
  "chó đẻ",
  "ngu lồn",
  "fuck",
  "shit",
  "bitch",
  "asshole",
];

function containsProfanity(text: string): boolean {
  const clean = ` ${text.toLowerCase().replace(/[^a-zà-ỹ0-9\s]/g, " ")} `;
  return BLOCKED_WORDS.some((w) => clean.includes(` ${w} `));
}

function formatRelativeTime(iso: string): string {
  const ms = Date.now() - new Date(iso).getTime();
  if (Number.isNaN(ms) || ms < 60_000) return "Vừa xong";
  const mins = Math.floor(ms / 60_000);
  if (mins < 60) return `${mins} phút`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} giờ`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} ngày`;
  return new Date(iso).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit" });
}

function avatarColor(name: string): string {
  const palette = [
    "from-red-700 to-rose-600",
    "from-blue-600 to-indigo-600",
    "from-emerald-600 to-teal-600",
    "from-amber-500 to-orange-600",
    "from-violet-600 to-purple-600",
    "from-cyan-600 to-sky-600",
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  return palette[hash % palette.length];
}

function tagStyle(tag: CommunityPost["tag"]): string {
  switch (tag) {
    case "Toán":
      return "bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-red-300";
    case "Tiếng Anh":
      return "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300";
    case "Mẹo ôn thi":
      return "bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300";
    default:
      return "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300";
  }
}

type ExtendedPost = CommunityPost & {
  hidden?: boolean;
  reported?: boolean;
  anonymous?: boolean;
  authorEmail?: string;
};

const PINNED_DEFAULTS: ExtendedPost[] = [
  {
    id: "pin-rules",
    authorName: `Ban quản trị ${SITE_CONFIG.cohort}`,
    title: "Nội quy cộng đồng & cách hỏi bài hiệu quả",
    body: "1) Tôn trọng nhau, không dùng từ ngữ thô tục hoặc công kích.\n2) Ghi rõ môn, đề và câu hỏi khi đăng để bạn bè dễ hỗ trợ.\n3) Không chia sẻ thông tin cá nhân nhạy cảm (SĐT, mật khẩu, địa chỉ riêng).\n4) Thấy bài vi phạm, hãy bấm nút ••• → Báo cáo để quản trị viên xử lý.",
    tag: "Mẹo ôn thi",
    likesCount: 0,
    pinned: true,
    createdAt: "2026-12-24T00:00:00Z",
    comments: [],
  },
  {
    id: "pin-guide",
    authorName: `Ban quản trị ${SITE_CONFIG.cohort}`,
    title: `Hướng dẫn tận dụng web ôn thi tuyển sinh vào 10`,
    body: "• Tiếng Anh: học Flashcard 11 bộ từ vựng (gồm Topic 1–5 và SGK Unit 1–6 kèm trắc nghiệm), sau đó luyện 9 chuyên đề và 10 đề luyện tập tổng hợp.\n• Toán & Luyện thi: đã có 12 đề tham khảo Toán (Cụm 1–4) kèm lời giải chi tiết và 5 đề Tiếng Anh chính thức các năm (90 phút).\n• Tuyển sinh: cập nhật Công văn 14084/SGDĐT-QLCL, điểm chuẩn & tỉ lệ chọi 2026 (tham khảo) của 110+ trường THPT.",
    tag: "Mẹo ôn thi",
    likesCount: 0,
    pinned: true,
    createdAt: "2026-12-24T00:01:00Z",
    comments: [],
  },
];

const FEED_TABS: { id: FeedTab; label: string }[] = [
  { id: "all", label: "Thảo luận" },
  { id: "pinned", label: "Đáng chú ý" },
  { id: "Hỏi bài", label: "Hỏi bài" },
  { id: "Toán", label: "Toán" },
  { id: "Tiếng Anh", label: "Tiếng Anh" },
  { id: "Mẹo ôn thi", label: "Mẹo ôn thi" },
];

export default function CongDongPage() {
  const { user } = useAuth();
  const isAdmin = isAdminUser(user);

  const [posts, setPosts] = useState<ExtendedPost[]>([]);
  const [activeTab, setActiveTab] = useState<FeedTab>("all");
  const [sortMode, setSortMode] = useState<SortMode>("newest");
  const [sortMenuOpen, setSortMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [composerOpen, setComposerOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [images, setImages] = useState<string[]>([]);
  const [tag, setTag] = useState<CommunityPost["tag"]>("Hỏi bài");
  const [anonymous, setAnonymous] = useState(false);
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");
  const [zoomImage, setZoomImage] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [expandedComments, setExpandedComments] = useState<Record<string, boolean>>({});
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const commentRefs = useRef<Record<string, HTMLInputElement | null>>({});
  const sortRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = getCommunityPosts() as ExtendedPost[];
    if (saved && saved.length) {
      setPosts(saved);
    } else {
      setPosts(PINNED_DEFAULTS);
    }
  }, []);

  useEffect(() => {
    if (!openMenuId && !sortMenuOpen) return;
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (sortMenuOpen && sortRef.current && !sortRef.current.contains(target)) {
        setSortMenuOpen(false);
      }
      if (openMenuId && !target.closest(`[data-post-menu="${openMenuId}"]`)) {
        setOpenMenuId(null);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [openMenuId, sortMenuOpen]);

  function flash(msg: string) {
    setNotice(msg);
    window.setTimeout(() => setNotice((prev) => (prev === msg ? "" : prev)), 3000);
  }

  function updatePosts(next: ExtendedPost[]) {
    setPosts(next);
    saveCommunityPosts(next);
  }

  function openComposer(opts?: { tag?: CommunityPost["tag"]; anonymous?: boolean; pickImage?: boolean }) {
    setFormError("");
    if (opts?.tag) setTag(opts.tag);
    if (typeof opts?.anonymous === "boolean") setAnonymous(opts.anonymous);
    setComposerOpen(true);
    if (opts?.pickImage) {
      window.setTimeout(() => fileInputRef.current?.click(), 80);
    }
  }

  async function compressImageFile(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Không đọc được ảnh"));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error("Ảnh không hợp lệ"));
        img.onload = () => {
          const maxDim = 1200;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            resolve(String(reader.result));
            return;
          }
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL("image/jpeg", 0.78));
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });
  }

  async function handleSelectImages(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    e.target.value = "";
    if (!files.length) return;
    const remaining = Math.max(0, 4 - images.length);
    if (remaining === 0) {
      setFormError("Mỗi bài viết chỉ đính kèm tối đa 4 hình ảnh.");
      return;
    }
    const picked = files.slice(0, remaining);
    try {
      const encoded = await Promise.all(picked.map((f) => compressImageFile(f)));
      setImages((prev) => [...prev, ...encoded].slice(0, 4));
      setFormError("");
    } catch {
      setFormError("Không thể xử lý hình ảnh vừa chọn. Vui lòng chọn file ảnh hợp lệ.");
    }
  }

  function createPost(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    if (!user) {
      setFormError("Vui lòng đăng nhập để đăng bài.");
      return;
    }
    if (!body.trim() && images.length === 0) {
      setFormError("Vui lòng nhập nội dung hoặc đính kèm hình ảnh.");
      return;
    }
    if (containsProfanity(title) || containsProfanity(body)) {
      setFormError("Bài viết có từ ngữ không phù hợp. Vui lòng chỉnh sửa lại cho lịch sự nhé.");
      return;
    }
    const newPost: ExtendedPost = {
      id: `post-${Date.now()}`,
      authorName: anonymous
        ? "Thành viên ẩn danh"
        : user.fullName || `Học sinh ${SITE_CONFIG.cohort}`,
      authorEmail: user.email,
      anonymous,
      title: title.trim(),
      body: body.trim(),
      images: images.length > 0 ? images : undefined,
      tag,
      likesCount: 0,
      status: isAdmin ? "approved" : "pending",
      createdAt: new Date().toISOString(),
      comments: [],
    };
    const pinned = posts.filter((p) => p.pinned);
    const others = posts.filter((p) => !p.pinned);
    updatePosts([...pinned, newPost, ...others]);
    setTitle("");
    setBody("");
    setImages([]);
    setAnonymous(false);
    setComposerOpen(false);
    setActiveTab("all");
    flash(
      isAdmin
        ? "Đã đăng bài lên cộng đồng!"
        : "Đã gửi bài! Bài sẽ hiển thị công khai sau khi quản trị viên duyệt."
    );
  }

  function toggleLike(id: string) {
    updatePosts(
      posts.map((p) =>
        p.id === id
          ? {
              ...p,
              likedByMe: !p.likedByMe,
              likesCount: Math.max(0, p.likesCount + (p.likedByMe ? -1 : 1)),
            }
          : p
      )
    );
  }

  function reportPost(id: string) {
    setOpenMenuId(null);
    updatePosts(posts.map((p) => (p.id === id ? { ...p, reported: true } : p)));
    flash("Đã ghi nhận báo cáo. Quản trị viên sẽ xem xét bài viết này.");
  }

  function togglePinPost(id: string) {
    if (!isAdmin) return;
    setOpenMenuId(null);
    updatePosts(posts.map((p) => (p.id === id ? { ...p, pinned: !p.pinned } : p)));
  }

  function toggleHidePost(id: string) {
    if (!isAdmin) return;
    setOpenMenuId(null);
    updatePosts(posts.map((p) => (p.id === id ? { ...p, hidden: !p.hidden } : p)));
  }

  function deletePost(id: string) {
    setOpenMenuId(null);
    updatePosts(posts.filter((p) => p.id !== id));
    flash("Đã xóa bài viết.");
  }

  function copyShareLink(postId?: string) {
    const url = postId
      ? `${window.location.origin}/cong-dong#${postId}`
      : `${window.location.origin}/cong-dong`;
    navigator.clipboard?.writeText(url).catch(() => {});
    flash(postId ? "Đã sao chép liên kết bài viết!" : "Đã sao chép liên kết cộng đồng!");
  }

  function focusComment(postId: string) {
    setExpandedComments((prev) => ({ ...prev, [postId]: true }));
    window.setTimeout(() => {
      commentRefs.current[postId]?.focus();
    }, 60);
  }

  function addComment(postId: string) {
    if (!user) {
      flash("Vui lòng đăng nhập để bình luận.");
      return;
    }
    const text = (commentDrafts[postId] || "").trim();
    if (!text) return;
    if (containsProfanity(text)) {
      flash("Bình luận có từ ngữ không phù hợp. Vui lòng giữ lời nói lịch sự nhé.");
      return;
    }
    updatePosts(
      posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `c-${Date.now()}`,
                  authorName: user.fullName || `Học sinh ${SITE_CONFIG.cohort}`,
                  body: text,
                  createdAt: new Date().toISOString(),
                },
              ],
            }
          : p
      )
    );
    setCommentDrafts((d) => ({ ...d, [postId]: "" }));
    setExpandedComments((prev) => ({ ...prev, [postId]: true }));
  }

  const totalComments = useMemo(
    () => posts.reduce((sum, p) => sum + p.comments.length, 0),
    [posts]
  );
  const pinnedCount = useMemo(() => posts.filter((p) => p.pinned).length, [posts]);
  const userPostsCount = useMemo(
    () => posts.filter((p) => !p.pinned && (!p.hidden || isAdmin)).length,
    [posts, isAdmin]
  );

  const pendingCount = useMemo(
    () => posts.filter((p) => p.status === "pending").length,
    [posts]
  );

  const visiblePosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = posts.filter((p) => {
      const effectiveStatus = p.status || "approved";
      const isOwnPost = Boolean(
        user?.email && p.authorEmail?.toLowerCase() === user.email.toLowerCase()
      );
      if (effectiveStatus !== "approved" && !isAdmin && !isOwnPost) return false;
      if (p.hidden && !isAdmin) return false;
      if (activeTab === "pinned" && !p.pinned) return false;
      if (activeTab !== "all" && activeTab !== "pinned" && p.tag !== activeTab) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.body.toLowerCase().includes(q) ||
        p.authorName.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q)
      );
    });

    const sorted = [...list].sort((a, b) => {
      // Keep pinned posts first in "all" tab
      if (activeTab === "all" && Boolean(a.pinned) !== Boolean(b.pinned)) {
        return a.pinned ? -1 : 1;
      }
      if (sortMode === "popular") {
        const scoreA = a.likesCount + a.comments.length * 2;
        const scoreB = b.likesCount + b.comments.length * 2;
        if (scoreB !== scoreA) return scoreB - scoreA;
      }
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
    return sorted;
  }, [posts, activeTab, sortMode, searchQuery, isAdmin, user?.email]);

  const userInitial = (user?.fullName || user?.email || "B").trim().charAt(0).toUpperCase();

  return (
    <div className="mx-auto max-w-5xl space-y-4 sm:space-y-5">
      {/* Admin quick link for post approval */}
      {isAdmin && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50/90 px-4 py-3 text-xs text-amber-950 shadow-xs dark:border-amber-700/70 dark:bg-amber-950/40 dark:text-amber-200">
          <p className="font-semibold">
            {pendingCount > 0
              ? `Có ${pendingCount} bài viết đang chờ quản trị viên duyệt.`
              : "Tất cả bài viết cộng đồng đã được duyệt."}
          </p>
          <Link
            href={ADMIN_PATH}
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-red-800 px-3.5 text-xs font-bold text-white transition hover:bg-red-900"
          >
            Mở trang Quản trị →
          </Link>
        </div>
      )}

      {/* Facebook Group Header Card */}
      <section className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-sm">
        {/* Cover Banner */}
        <div className="relative h-36 overflow-hidden bg-gradient-to-br from-red-900 via-red-800 to-rose-700 sm:h-48">
          <div className="pointer-events-none absolute -right-10 -top-12 h-48 w-48 rounded-full bg-amber-300/25 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-12 -left-10 h-44 w-44 rounded-full bg-white/15 blur-2xl" />
          <div className="relative flex h-full flex-col items-center justify-center px-4 text-center text-white">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold tracking-wide backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5 text-amber-300" />
              Góc trao đổi · {SITE_CONFIG.cohort} TP.HCM
            </span>
            <p className="mt-2 text-2xl font-black tracking-tight drop-shadow-xs sm:text-4xl">
              {SITE_CONFIG.cohort}{" "}
              <span className="rounded-xl bg-amber-400 px-2.5 py-0.5 text-red-950 shadow-sm">
                Community
              </span>
            </p>
            <p className="mt-1.5 max-w-md text-balance text-xs font-medium text-white/90 sm:text-sm">
              Hỏi bài khó · Chia sẻ mẹo ôn thi · Cùng nhau vào lớp 10 mơ ước
            </p>
          </div>
        </div>

        {/* Group Title & Actions */}
        <div className="px-4 pb-3 pt-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h1 className="text-xl font-black leading-tight text-[var(--ink)] sm:text-2xl">
                Cộng đồng ôn thi {SITE_CONFIG.cohort} TP.HCM
              </h1>
              <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[var(--muted)] sm:text-sm">
                <span className="inline-flex items-center gap-1">
                  <Globe className="h-3.5 w-3.5" /> Nhóm công khai
                </span>
                <span>·</span>
                <span>{posts.length} bài viết</span>
                <span>·</span>
                <span>{totalComments} bình luận</span>
              </div>
            </div>

            {/* Action buttons: side-by-side on mobile like Facebook */}
            <div className="grid grid-cols-2 gap-2 sm:flex sm:shrink-0 sm:items-center">
              <button
                type="button"
                onClick={() => copyShareLink()}
                className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[var(--pill-bg)] px-4 text-sm font-bold text-[var(--ink)] transition hover:brightness-95 active:scale-[0.98]"
              >
                <Share2 className="h-4 w-4" /> Chia sẻ
              </button>
              {user ? (
                <button
                  type="button"
                  onClick={() => openComposer({ anonymous: false })}
                  className="inline-flex h-10 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-red-800 px-4 text-sm font-bold text-white shadow-xs transition hover:bg-red-900 active:scale-[0.98]"
                >
                  <Plus className="h-4 w-4" /> Đăng bài
                </button>
              ) : (
                <Link
                  href="/login"
                  className="inline-flex h-10 items-center justify-center gap-1.5 rounded-xl bg-red-800 px-4 text-sm font-bold text-white shadow-xs transition hover:bg-red-900 active:scale-[0.98]"
                >
                  <Lock className="h-4 w-4" /> Đăng nhập
                </Link>
              )}
            </div>
          </div>

          {/* Horizontal Tab Bar (pills on mobile, underline tabs on desktop) */}
          <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--line)] pt-2.5 sm:pt-1">
            <div className="no-scrollbar flex flex-1 items-center gap-1.5 overflow-x-auto pb-1 sm:gap-1 sm:pb-0">
              {FEED_TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-bold transition sm:rounded-lg sm:px-3.5 sm:py-2.5 sm:text-sm ${
                      active
                        ? "bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-amber-300 sm:bg-transparent sm:dark:bg-transparent"
                        : "bg-[var(--pill-bg)] text-[var(--muted)] hover:bg-[var(--pill-bg)]/80 hover:text-[var(--ink)] sm:bg-transparent sm:hover:bg-[var(--bg)]"
                    }`}
                  >
                    <span className="inline-flex items-center gap-1">
                      {tab.id === "pinned" && <Pin className="h-3 w-3" />}
                      {tab.label}
                    </span>
                    {active && (
                      <span className="hidden sm:block absolute bottom-0 left-2 right-2 h-0.5 rounded-full bg-red-800 dark:bg-amber-300" />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setSearchOpen((v) => !v);
                if (searchOpen) setSearchQuery("");
              }}
              aria-label="Tìm bài viết"
              className={`grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full transition ${
                searchOpen
                  ? "bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-amber-300"
                  : "bg-[var(--pill-bg)] text-[var(--muted)] hover:text-[var(--ink)]"
              }`}
            >
              {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
            </button>
          </div>

          {searchOpen && (
            <div className="animate-panel-switch relative mt-2.5 pb-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm bài viết, chủ đề, tên tác giả..."
                aria-label="Tìm kiếm trong cộng đồng"
                className="h-10 w-full rounded-full border border-[var(--line)] bg-[var(--bg)] pl-10 pr-9 text-sm outline-none focus:border-red-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--muted)] hover:text-[var(--ink)]"
                  aria-label="Xóa từ khóa"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Toast Notice */}
      {notice && (
        <div
          role="status"
          className="animate-card-rise flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-800 shadow-xs dark:border-emerald-800/50 dark:bg-emerald-950/50 dark:text-emerald-300"
        >
          <Check className="h-4 w-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Main 2-Column Facebook Group Layout */}
      <div className="grid gap-4 lg:grid-cols-12 lg:items-start lg:gap-5">
        {/* Left: Main Feed */}
        <div className="space-y-4 lg:col-span-8">
          {/* Composer Card ("Bạn viết gì đi...") */}
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-3.5 shadow-sm sm:p-4">
            <div className="flex items-center gap-2.5">
              <div
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br text-sm font-black text-white shadow-xs ${
                  user ? avatarColor(user.fullName || user.email) : "from-slate-400 to-slate-500"
                }`}
              >
                {user ? userInitial : <Users className="h-4 w-4" />}
              </div>

              {user ? (
                <button
                  type="button"
                  onClick={() => openComposer({ anonymous: false })}
                  className="flex h-10 flex-1 cursor-pointer items-center rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 text-left text-sm text-[var(--muted)] transition hover:bg-[var(--pill-bg)]"
                >
                  Bạn đang thắc mắc bài nào?
                </button>
              ) : (
                <Link
                  href="/login"
                  className="flex h-10 flex-1 items-center rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 text-left text-sm text-[var(--muted)] transition hover:bg-[var(--pill-bg)]"
                >
                  Đăng nhập để đặt câu hỏi hoặc chia sẻ...
                </Link>
              )}
            </div>

            {user && (
              <div className="mt-3 grid grid-cols-4 gap-1 border-t border-[var(--line)] pt-2.5">
                <button
                  type="button"
                  onClick={() => openComposer({ anonymous: false, tag: "Hỏi bài", pickImage: true })}
                  className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold text-[var(--muted)] transition hover:bg-[var(--bg)] hover:text-emerald-700 dark:hover:text-emerald-300"
                >
                  <ImagePlus className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="truncate">Ảnh/Đề</span>
                </button>
                <button
                  type="button"
                  onClick={() => openComposer({ anonymous: true, tag: "Hỏi bài" })}
                  className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold text-[var(--muted)] transition hover:bg-[var(--bg)] hover:text-sky-700 dark:hover:text-sky-300"
                >
                  <UserX className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                  <span className="truncate">Ẩn danh</span>
                </button>
                <button
                  type="button"
                  onClick={() => openComposer({ anonymous: false, tag: "Hỏi bài" })}
                  className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold text-[var(--muted)] transition hover:bg-[var(--bg)] hover:text-blue-700 dark:hover:text-blue-300"
                >
                  <HelpCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  <span className="truncate">Hỏi bài</span>
                </button>
                <button
                  type="button"
                  onClick={() => openComposer({ anonymous: false, tag: "Mẹo ôn thi" })}
                  className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold text-[var(--muted)] transition hover:bg-[var(--bg)] hover:text-amber-700 dark:hover:text-amber-300"
                >
                  <Lightbulb className="h-4 w-4 text-amber-500" />
                  <span className="truncate">Mẹo hay</span>
                </button>
              </div>
            )}
          </div>

          {/* Sort Header ("Bài viết mới ▾") */}
          <div className="flex items-center justify-between px-1">
            <div className="relative" ref={sortRef}>
              <button
                type="button"
                onClick={() => setSortMenuOpen((o) => !o)}
                aria-expanded={sortMenuOpen}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-extrabold text-[var(--ink)] transition hover:bg-[var(--surface)]"
              >
                {sortMode === "newest" ? "Bài viết mới" : "Nhiều tương tác"}
                <ChevronDown
                  className={`h-4 w-4 text-[var(--muted)] transition-transform ${
                    sortMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {sortMenuOpen && (
                <div className="animate-chat-pop absolute left-0 top-9 z-20 w-48 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 shadow-xl">
                  <button
                    type="button"
                    onClick={() => {
                      setSortMode("newest");
                      setSortMenuOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-bold transition ${
                      sortMode === "newest"
                        ? "bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-amber-300"
                        : "hover:bg-[var(--pill-bg)]"
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" /> Bài viết mới nhất
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSortMode("popular");
                      setSortMenuOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-bold transition ${
                      sortMode === "popular"
                        ? "bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-amber-300"
                        : "hover:bg-[var(--pill-bg)]"
                    }`}
                  >
                    <ArrowDownUp className="h-3.5 w-3.5" /> Nhiều tương tác nhất
                  </button>
                </div>
              )}
            </div>

            <span className="text-xs font-semibold text-[var(--muted)]">
              {visiblePosts.length} bài viết
            </span>
          </div>

          {/* Mobile-only compact rules pill */}
          <div className="flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs leading-relaxed text-amber-900 dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-amber-200 lg:hidden">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
            <p>
              <strong>Nội quy:</strong> Giao tiếp văn minh, không thô tục, không đăng thông tin cá nhân nhạy cảm.
            </p>
          </div>

          {/* Empty state when no student posts yet */}
          {userPostsCount === 0 && activeTab === "all" && !searchQuery && (
            <div className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface)] p-5 text-center shadow-xs">
              <p className="text-sm font-extrabold text-[var(--ink)]">
                Chưa có bài đăng mới từ học sinh
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Hãy là người đầu tiên đặt câu hỏi hoặc chia sẻ mẹo học cho cả cộng đồng nhé!
              </p>
              {user ? (
                <button
                  type="button"
                  onClick={() => openComposer({ anonymous: false })}
                  className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-red-800 px-5 py-2 text-xs font-bold text-white hover:bg-red-900"
                >
                  <Plus className="h-3.5 w-3.5" /> Đăng bài đầu tiên
                </button>
              ) : (
                <Link
                  href="/login"
                  className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-red-800 px-5 py-2 text-xs font-bold text-white hover:bg-red-900"
                >
                  <Lock className="h-3.5 w-3.5" /> Đăng nhập để đặt câu hỏi
                </Link>
              )}
            </div>
          )}

          {/* Posts Feed */}
          {visiblePosts.length === 0 ? (
            <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center shadow-sm">
              <p className="text-sm font-bold text-[var(--ink)]">
                Không tìm thấy bài viết nào
              </p>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Thử chuyển sang tab khác hoặc xóa từ khóa tìm kiếm nhé.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {visiblePosts.map((post) => {
                const isOwner = Boolean(
                  user && post.authorEmail && post.authorEmail === user.email
                );
                const canDelete = !post.pinned && (isAdmin || isOwner);
                const showComments =
                  expandedComments[post.id] || post.comments.length > 0;
                const isShortBody = !post.title && post.body.length <= 160;

                return (
                  <article
                    key={post.id}
                    id={post.id}
                    className={`overflow-visible rounded-2xl border bg-[var(--surface)] shadow-sm transition ${
                      post.hidden
                        ? "border-rose-300 opacity-65"
                        : "border-[var(--line)]"
                    }`}
                  >
                    {/* Post Header */}
                    <div className="flex items-start justify-between gap-2 p-4 pb-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <div
                          className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-black text-white shadow-xs ${
                            post.anonymous
                              ? "bg-slate-600 dark:bg-slate-700"
                              : `bg-gradient-to-br ${avatarColor(post.authorName)}`
                          }`}
                        >
                          {post.anonymous ? (
                            <UserX className="h-4 w-4" />
                          ) : (
                            post.authorName.trim().charAt(0).toUpperCase()
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="truncate text-sm font-extrabold text-[var(--ink)]">
                              {post.authorName}
                            </span>
                            {post.pinned && (
                              <span className="inline-flex items-center gap-0.5 rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                                <Pin className="h-2.5 w-2.5" /> Đã ghim
                              </span>
                            )}
                            {post.reported && isAdmin && (
                              <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[10px] font-bold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                                Bị báo cáo
                              </span>
                            )}
                          </div>
                          <div className="mt-0.5 flex items-center gap-1.5 text-[11px] font-medium text-[var(--muted)]">
                            <span>{formatRelativeTime(post.createdAt)}</span>
                            <span>·</span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${tagStyle(
                                post.tag
                              )}`}
                            >
                              {post.tag}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Overflow ••• Menu */}
                      <div className="relative" data-post-menu={post.id}>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMenuId((cur) => (cur === post.id ? null : post.id))
                          }
                          aria-label="Tùy chọn bài viết"
                          className="grid h-8 w-8 cursor-pointer place-items-center rounded-full text-[var(--muted)] transition hover:bg-[var(--pill-bg)] hover:text-[var(--ink)]"
                        >
                          <MoreHorizontal className="h-5 w-5" />
                        </button>

                        {openMenuId === post.id && (
                          <div className="animate-chat-pop absolute right-0 top-9 z-20 w-44 overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1 shadow-xl">
                            {!post.pinned && (
                              <button
                                type="button"
                                onClick={() => reportPost(post.id)}
                                className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold text-[var(--ink)] hover:bg-rose-50 hover:text-rose-700 dark:hover:bg-rose-950/40"
                              >
                                <Flag className="h-3.5 w-3.5" /> Báo cáo bài viết
                              </button>
                            )}
                            {isAdmin && (
                              <button
                                type="button"
                                onClick={() => togglePinPost(post.id)}
                                className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold text-[var(--ink)] hover:bg-[var(--pill-bg)]"
                              >
                                <Pin className="h-3.5 w-3.5" />{" "}
                                {post.pinned ? "Bỏ ghim" : "Ghim bài"}
                              </button>
                            )}
                            {isAdmin && !post.pinned && (
                              <button
                                type="button"
                                onClick={() => toggleHidePost(post.id)}
                                className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold text-amber-700 hover:bg-amber-50 dark:text-amber-300 dark:hover:bg-amber-950/40"
                              >
                                <EyeOff className="h-3.5 w-3.5" />{" "}
                                {post.hidden ? "Hiện lại" : "Ẩn bài"}
                              </button>
                            )}
                            {canDelete && (
                              <button
                                type="button"
                                onClick={() => deletePost(post.id)}
                                className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold text-rose-700 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-950/40"
                              >
                                <Trash2 className="h-3.5 w-3.5" /> Xóa bài viết
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                setOpenMenuId(null);
                                copyShareLink(post.id);
                              }}
                              className="flex w-full cursor-pointer items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-semibold text-[var(--ink)] hover:bg-[var(--pill-bg)]"
                            >
                              <Share2 className="h-3.5 w-3.5" /> Sao chép liên kết
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Post Body */}
                    <div className="px-4 pb-3 pt-1">
                      {post.title && (
                        <h2 className="mb-1.5 text-base font-extrabold leading-snug text-[var(--ink)] sm:text-lg">
                          {post.title}
                        </h2>
                      )}
                      {post.body && (
                        <p
                          className={`whitespace-pre-line leading-relaxed text-[var(--ink)]/90 ${
                            isShortBody ? "text-lg font-medium sm:text-xl" : "text-sm"
                          }`}
                        >
                          {post.body}
                        </p>
                      )}
                      {post.images && post.images.length > 0 && (
                        <div
                          className={`mt-2.5 grid gap-2 ${
                            post.images.length === 1 ? "grid-cols-1" : "grid-cols-2"
                          }`}
                        >
                          {post.images.map((src, idx) => (
                            <button
                              key={`${post.id}-img-${idx}`}
                              type="button"
                              onClick={() => setZoomImage(src)}
                              className="group relative cursor-zoom-in overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg)]"
                            >
                              <img
                                src={src}
                                alt={`Ảnh đính kèm ${idx + 1}`}
                                className={`w-full object-cover transition duration-200 group-hover:scale-[1.01] ${
                                  post.images!.length === 1 ? "max-h-96 object-contain" : "h-44 sm:h-52"
                                }`}
                                loading="lazy"
                              />
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Counts Summary Row */}
                    {(post.likesCount > 0 || post.comments.length > 0) && (
                      <div className="flex items-center justify-between px-4 pb-2 text-xs text-[var(--muted)]">
                        <span className="inline-flex items-center gap-1.5">
                          {post.likesCount > 0 && (
                            <>
                              <span className="grid h-4 w-4 place-items-center rounded-full bg-red-800 text-white">
                                <ThumbsUp className="h-2.5 w-2.5" fill="currentColor" />
                              </span>
                              <span className="tabular-nums">{post.likesCount}</span>
                            </>
                          )}
                        </span>
                        {post.comments.length > 0 && (
                          <span className="tabular-nums">
                            {post.comments.length} bình luận
                          </span>
                        )}
                      </div>
                    )}

                    {/* Facebook-Style 3-Button Action Bar */}
                    <div className="mx-4 grid grid-cols-3 border-t border-[var(--line)] py-1">
                      <button
                        type="button"
                        onClick={() => toggleLike(post.id)}
                        className={`flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg text-xs font-bold transition hover:bg-[var(--bg)] active:scale-95 sm:text-sm ${
                          post.likedByMe
                            ? "text-red-800 dark:text-amber-300"
                            : "text-[var(--muted)]"
                        }`}
                      >
                        <ThumbsUp
                          className="h-4 w-4"
                          fill={post.likedByMe ? "currentColor" : "none"}
                        />
                        <span>Thích</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => focusComment(post.id)}
                        className="flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg text-xs font-bold text-[var(--muted)] transition hover:bg-[var(--bg)] active:scale-95 sm:text-sm"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Bình luận</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => copyShareLink(post.id)}
                        className="flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-lg text-xs font-bold text-[var(--muted)] transition hover:bg-[var(--bg)] active:scale-95 sm:text-sm"
                      >
                        <Share2 className="h-4 w-4" />
                        <span>Chia sẻ</span>
                      </button>
                    </div>

                    {/* Comments Thread (Facebook Bubble Style) */}
                    {showComments && (
                      <div className="space-y-2.5 border-t border-[var(--line)] px-4 pb-3.5 pt-3">
                        {post.comments.map((c) => (
                          <div key={c.id} className="flex items-start gap-2">
                            <div
                              className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br text-[11px] font-black text-white ${avatarColor(
                                c.authorName
                              )}`}
                            >
                              {c.authorName.trim().charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="inline-block max-w-full rounded-2xl bg-[var(--bg)] px-3.5 py-2">
                                <p className="text-xs font-extrabold text-[var(--ink)]">
                                  {c.authorName}
                                </p>
                                <p className="mt-0.5 whitespace-pre-line break-words text-xs leading-relaxed text-[var(--ink)]/90 sm:text-[13px]">
                                  {c.body}
                                </p>
                              </div>
                              <p className="ml-3 mt-0.5 text-[10px] font-semibold text-[var(--muted)]">
                                {formatRelativeTime(c.createdAt)}
                              </p>
                            </div>
                          </div>
                        ))}

                        {user ? (
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              addComment(post.id);
                            }}
                            className="flex items-center gap-2 pt-1"
                          >
                            <div
                              className={`grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br text-[11px] font-black text-white ${avatarColor(
                                user.fullName || user.email
                              )}`}
                            >
                              {userInitial}
                            </div>
                            <input
                              ref={(el) => {
                                commentRefs.current[post.id] = el;
                              }}
                              value={commentDrafts[post.id] || ""}
                              onChange={(e) =>
                                setCommentDrafts((d) => ({
                                  ...d,
                                  [post.id]: e.target.value,
                                }))
                              }
                              placeholder="Viết bình luận..."
                              aria-label="Viết bình luận"
                              className="h-9 flex-1 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3.5 text-xs outline-none focus:border-red-400 sm:text-sm"
                            />
                            <button
                              type="submit"
                              disabled={!(commentDrafts[post.id] || "").trim()}
                              className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full bg-red-800 text-white transition hover:bg-red-900 disabled:cursor-not-allowed disabled:opacity-40"
                              aria-label="Gửi bình luận"
                            >
                              <Send className="h-3.5 w-3.5" />
                            </button>
                          </form>
                        ) : (
                          <p className="text-center text-xs text-[var(--muted)]">
                            <Link
                              href="/login"
                              className="font-bold text-red-800 underline underline-offset-2 dark:text-amber-300"
                            >
                              Đăng nhập
                            </Link>{" "}
                            để tham gia bình luận.
                          </p>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Sidebar (Desktop Facebook Group style) */}
        <aside className="hidden space-y-4 lg:sticky lg:top-6 lg:col-span-4 lg:block">
          {/* Giới thiệu Card */}
          <div className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm">
            <h2 className="text-base font-black text-[var(--ink)]">Giới thiệu</h2>
            <p className="text-xs leading-relaxed text-[var(--muted)]">
              Nơi học sinh {SITE_CONFIG.cohort} TP.HCM trao đổi bài khó, chia sẻ mẹo ôn thi và kinh nghiệm chọn nguyện vọng tuyển sinh vào lớp 10.
            </p>

            <div className="space-y-2.5 border-t border-[var(--line)] pt-3 text-xs">
              <div className="flex items-start gap-2.5">
                <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[var(--muted)]" />
                <div>
                  <p className="font-extrabold text-[var(--ink)]">Công khai</p>
                  <p className="text-[var(--muted)]">
                    Mọi người đều có thể xem bài viết. Đăng nhập để đăng bài &amp; bình luận.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <div>
                  <p className="font-extrabold text-[var(--ink)]">Nội quy văn minh</p>
                  <p className="text-[var(--muted)]">
                    Không dùng từ ngữ thô tục, không đăng SĐT/mật khẩu hoặc công kích cá nhân.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 border-t border-[var(--line)] pt-3 text-center">
              <div className="rounded-xl bg-[var(--bg)] p-2">
                <p className="text-base font-black tabular-nums text-[var(--ink)]">
                  {posts.length}
                </p>
                <p className="text-[10px] font-semibold text-[var(--muted)]">Bài viết</p>
              </div>
              <div className="rounded-xl bg-[var(--bg)] p-2">
                <p className="text-base font-black tabular-nums text-[var(--ink)]">
                  {totalComments}
                </p>
                <p className="text-[10px] font-semibold text-[var(--muted)]">Bình luận</p>
              </div>
              <div className="rounded-xl bg-[var(--bg)] p-2">
                <p className="text-base font-black tabular-nums text-[var(--ink)]">
                  {pinnedCount}
                </p>
                <p className="text-[10px] font-semibold text-[var(--muted)]">Đã ghim</p>
              </div>
            </div>
          </div>

          {/* Lối tắt ôn thi Card */}
          <div className="space-y-2.5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm">
            <h2 className="text-base font-black text-[var(--ink)]">Lối tắt ôn thi</h2>
            <div className="space-y-1.5">
              <Link
                href="/tieng-anh"
                className="flex items-center gap-3 rounded-xl p-2.5 text-sm font-bold transition hover:bg-[var(--bg)]"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                  <BookOpenCheck className="h-4 w-4" />
                </span>
                <span>Tiếng Anh toàn diện</span>
              </Link>
              <Link
                href="/tuyen-sinh"
                className="flex items-center gap-3 rounded-xl p-2.5 text-sm font-bold transition hover:bg-[var(--bg)]"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                  <School className="h-4 w-4" />
                </span>
                <span>Điểm chuẩn &amp; Tỉ lệ chọi</span>
              </Link>
              <Link
                href="/toan"
                className="flex items-center gap-3 rounded-xl p-2.5 text-sm font-bold transition hover:bg-[var(--bg)]"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-red-50 text-red-800 dark:bg-red-950/60 dark:text-red-300">
                  <Calculator className="h-4 w-4" />
                </span>
                <span>Toán (12 đề tham khảo)</span>
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* Create Post Modal (Facebook-style centered dialog) */}
      {composerOpen && user && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
          onClick={() => setComposerOpen(false)}
        >
          <form
            onSubmit={createPost}
            onClick={(e) => e.stopPropagation()}
            className="animate-chat-pop w-full max-w-lg overflow-hidden rounded-t-3xl border border-[var(--line)] bg-[var(--surface)] shadow-2xl sm:rounded-2xl"
          >
            <div className="relative flex items-center justify-center border-b border-[var(--line)] px-4 py-3.5">
              <h2 className="text-base font-black text-[var(--ink)]">Tạo bài viết</h2>
              <button
                type="button"
                onClick={() => setComposerOpen(false)}
                aria-label="Đóng"
                className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-[var(--pill-bg)] text-[var(--muted)] hover:text-[var(--ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-3.5 p-4">
              {/* Author + Anonymous Switch */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`grid h-10 w-10 place-items-center rounded-full text-sm font-black text-white ${
                      anonymous
                        ? "bg-slate-600 dark:bg-slate-700"
                        : `bg-gradient-to-br ${avatarColor(user.fullName || user.email)}`
                    }`}
                  >
                    {anonymous ? <UserX className="h-4 w-4" /> : userInitial}
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-[var(--ink)]">
                      {anonymous
                        ? "Thành viên ẩn danh"
                        : user.fullName || `Học sinh ${SITE_CONFIG.cohort}`}
                    </p>
                    <p className="text-[11px] text-[var(--muted)]">
                      {anonymous
                        ? "Tên của bạn sẽ được ẩn khỏi bài đăng"
                        : "Hiển thị công khai trong cộng đồng"}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setAnonymous((v) => !v)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                    anonymous
                      ? "border-sky-500 bg-sky-50 text-sky-800 dark:border-sky-700 dark:bg-sky-950/60 dark:text-sky-300"
                      : "border-[var(--line)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  <UserX className="h-3.5 w-3.5" />
                  <span>Ẩn danh</span>
                </button>
              </div>

              {/* Tag Selector */}
              <div className="flex flex-wrap gap-1.5">
                {TAGS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTag(t)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold transition ${
                      tag === t
                        ? "bg-red-800 text-white"
                        : "bg-[var(--pill-bg)] text-[var(--muted)] hover:text-[var(--ink)]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Tiêu đề ngắn (không bắt buộc)"
                aria-label="Tiêu đề bài viết"
                className="h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 text-sm outline-none focus:border-red-400"
              />

              <textarea
                autoFocus
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={4}
                placeholder="Bạn đang muốn hỏi bài gì hoặc chia sẻ mẹo học nào?..."
                aria-label="Nội dung bài viết"
                className="w-full resize-none rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3.5 text-sm leading-relaxed outline-none focus:border-red-400"
              />

              {/* Image Upload Picker & Previews */}
              <div className="space-y-2.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleSelectImages}
                  className="hidden"
                />
                <div className="flex items-center justify-between gap-2 rounded-xl border border-dashed border-[var(--line)] bg-[var(--bg)]/60 px-3.5 py-2.5">
                  <span className="text-xs font-semibold text-[var(--muted)]">
                    Đính kèm ảnh đề bài / ghi chú ({images.length}/4)
                  </span>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={images.length >= 4}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ImagePlus className="h-3.5 w-3.5" />
                    Thêm ảnh
                  </button>
                </div>

                {images.length > 0 && (
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {images.map((src, idx) => (
                      <div
                        key={`preview-${idx}`}
                        className="relative overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--bg)]"
                      >
                        <img
                          src={src}
                          alt={`Ảnh xem trước ${idx + 1}`}
                          className="h-24 w-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setImages((prev) => prev.filter((_, i) => i !== idx))
                          }
                          aria-label="Xóa ảnh"
                          className="absolute right-1.5 top-1.5 grid h-6 w-6 cursor-pointer place-items-center rounded-full bg-black/70 text-white hover:bg-black"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {formError && (
                <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 dark:bg-red-950/50 dark:text-red-300">
                  {formError}
                </p>
              )}

              <button
                type="submit"
                disabled={!body.trim() && images.length === 0}
                className="h-11 w-full cursor-pointer rounded-xl bg-red-800 text-sm font-extrabold text-white transition hover:bg-red-900 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Đăng bài
              </button>
            </div>
          </form>
        </div>
      )}

      {zoomImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setZoomImage(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-4xl overflow-auto rounded-2xl bg-white p-2.5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={zoomImage}
              alt="Phóng to ảnh bài viết"
              className="max-h-[82vh] w-auto max-w-full rounded-xl object-contain"
            />
            <button
              type="button"
              onClick={() => setZoomImage(null)}
              className="mt-2 w-full cursor-pointer rounded-xl bg-slate-900 py-2 text-xs font-bold text-white hover:bg-slate-700"
            >
              Đóng ảnh
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
