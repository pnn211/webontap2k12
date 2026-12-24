"use client";

import Link from "next/link";
import {
  EyeOff,
  Flag,
  Heart,
  Lock,
  MessageCircle,
  Pin,
  Plus,
  Send,
  ShieldAlert,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { getCommunityPosts, saveCommunityPosts } from "@/lib/storage";
import { SITE_CONFIG } from "@/lib/siteConfig";
import type { CommunityPost } from "@/types";

const TAGS: CommunityPost["tag"][] = ["Toán", "Tiếng Anh", "Mẹo ôn thi", "Hỏi bài"];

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

const PINNED_DEFAULTS: (CommunityPost & { hidden?: boolean; reported?: boolean })[] = [
  {
    id: "pin-rules",
    authorName: `Ban quản trị ${SITE_CONFIG.cohort}`,
    title: "Nội quy cộng đồng & cách hỏi bài hiệu quả",
    body: "1) Tôn trọng nhau, không dùng từ ngữ thô tục hoặc công kích.\n2) Ghi rõ môn, đề và câu hỏi khi đăng để bạn bè dễ hỗ trợ.\n3) Không chia sẻ thông tin cá nhân nhạy cảm (SĐT, mật khẩu, địa chỉ riêng).\n4) Thấy bài vi phạm, hãy bấm nút Báo cáo để quản trị viên xử lý.",
    tag: "Mẹo ôn thi",
    likesCount: 0,
    pinned: true,
    createdAt: "2026-12-24T00:00:00Z",
    comments: [],
  },
  {
    id: "pin-guide",
    authorName: `Ban quản trị ${SITE_CONFIG.cohort}`,
    title: "Hướng dẫn tận dụng web ôn thi tuyển sinh vào 10",
    body: "• Toán: chọn từng Đề (Bài 1 → Bài 7) xem gợi ý và lời giải từng bước.\n• Tiếng Anh: học Flashcard 5 chủ đề trước, sau đó luyện các đề Phát âm, Trọng âm, Bứt phá trắc nghiệm & Biển báo.\n• Đừng quên đăng nhập để đồng bộ tiến độ khi đổi máy hoặc trình duyệt!",
    tag: "Mẹo ôn thi",
    likesCount: 0,
    pinned: true,
    createdAt: "2026-12-24T00:01:00Z",
    comments: [],
  },
];

type ExtendedPost = CommunityPost & { hidden?: boolean; reported?: boolean };

export default function CongDongPage() {
  const { user } = useAuth();
  const isAdmin = Boolean(
    user &&
      (user.role === "teacher" ||
        SITE_CONFIG.adminEmails.includes(user.email.toLowerCase() as (typeof SITE_CONFIG.adminEmails)[number]))
  );

  const [posts, setPosts] = useState<ExtendedPost[]>([]);
  const [filterTag, setFilterTag] = useState<string>("all");
  const [showNew, setShowNew] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tag, setTag] = useState<CommunityPost["tag"]>("Hỏi bài");
  const [formError, setFormError] = useState("");
  const [notice, setNotice] = useState("");
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    const saved = getCommunityPosts() as ExtendedPost[];
    if (saved && saved.length) {
      setPosts(saved);
    } else {
      setPosts(PINNED_DEFAULTS);
    }
  }, []);

  function updatePosts(next: ExtendedPost[]) {
    setPosts(next);
    saveCommunityPosts(next);
  }

  function createPost(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    if (!user) {
      setFormError("Vui lòng đăng nhập để đăng bài.");
      return;
    }
    if (!title.trim() || !body.trim()) {
      setFormError("Vui lòng nhập đủ tiêu đề và nội dung.");
      return;
    }
    if (containsProfanity(title) || containsProfanity(body)) {
      setFormError("Bài viết có từ ngữ không phù hợp. Vui lòng chỉnh sửa lại cho lịch sự nhé.");
      return;
    }
    const newPost: ExtendedPost = {
      id: `post-${Date.now()}`,
      authorName: user.fullName || "Học sinh " + SITE_CONFIG.cohort,
      title: title.trim(),
      body: body.trim(),
      tag,
      likesCount: 0,
      createdAt: new Date().toISOString(),
      comments: [],
    };
    const pinned = posts.filter((p) => p.pinned);
    const others = posts.filter((p) => !p.pinned);
    updatePosts([...pinned, newPost, ...others]);
    setTitle("");
    setBody("");
    setShowNew(false);
    setNotice("Đã đăng bài thành công!");
    setTimeout(() => setNotice(""), 3000);
  }

  function toggleLike(id: string) {
    updatePosts(
      posts.map((p) =>
        p.id === id
          ? {
              ...p,
              likedByMe: !p.likedByMe,
              likesCount: p.likesCount + (p.likedByMe ? -1 : 1),
            }
          : p
      )
    );
  }

  function reportPost(id: string) {
    updatePosts(posts.map((p) => (p.id === id ? { ...p, reported: true } : p)));
    setNotice("Đã ghi nhận báo cáo. Quản trị viên sẽ xem xét bài viết này.");
    setTimeout(() => setNotice(""), 3500);
  }

  function toggleHidePost(id: string) {
    if (!isAdmin) return;
    updatePosts(posts.map((p) => (p.id === id ? { ...p, hidden: !p.hidden } : p)));
  }

  function deletePost(id: string) {
    if (!isAdmin) return;
    updatePosts(posts.filter((p) => p.id !== id));
  }

  function addComment(postId: string) {
    if (!user) {
      setNotice("Vui lòng đăng nhập để bình luận.");
      return;
    }
    const text = (commentDrafts[postId] || "").trim();
    if (!text) return;
    if (containsProfanity(text)) {
      setNotice("Bình luận có từ ngữ không phù hợp. Vui lòng giữ lời nói lịch sự nhé.");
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
                  authorName: user.fullName || "Học sinh " + SITE_CONFIG.cohort,
                  body: text,
                  createdAt: new Date().toISOString(),
                },
              ],
            }
          : p
      )
    );
    setCommentDrafts((d) => ({ ...d, [postId]: "" }));
  }

  const userPosts = posts.filter((p) => !p.pinned && (!p.hidden || isAdmin));
  const visible = posts.filter(
    (p) => (!p.hidden || isAdmin) && (filterTag === "all" || p.tag === filterTag)
  );

  return (
    <div className="mx-auto max-w-4xl space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
        <div>
          <h1 className="text-2xl font-black sm:text-3xl">Cộng đồng học tập {SITE_CONFIG.cohort}</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Không gian trao đổi bài khó, chia sẻ mẹo ôn thi và kinh nghiệm học tập giữa các bạn học sinh.
          </p>
        </div>

        {user ? (
          <button
            type="button"
            onClick={() => {
              setShowNew((v) => !v);
              setFormError("");
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-red-800 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-900"
          >
            <Plus className="h-4 w-4" /> Đăng bài mới
          </button>
        ) : (
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 rounded-full bg-red-800 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-900"
          >
            <Lock className="h-4 w-4" /> Đăng nhập để đăng bài
          </Link>
        )}
      </div>

      {/* Rules banner */}
      <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-900 dark:border-amber-800/50 dark:bg-amber-950/30 dark:text-amber-200">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          <strong>Nội quy:</strong> Giao tiếp văn minh, không dùng từ ngữ thô tục, không đăng thông tin cá nhân nhạy cảm. Bài viết vi phạm có thể bị báo cáo và quản trị viên ẩn/xóa.
        </p>
      </div>

      {notice && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800 dark:border-emerald-800/50 dark:bg-emerald-950/40 dark:text-emerald-300">
          {notice}
        </div>
      )}

      {showNew && user && (
        <form
          onSubmit={createPost}
          className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm"
        >
          <h2 className="text-base font-extrabold">Tạo bài viết / Hỏi bài</h2>
          <div className="flex flex-wrap gap-2">
            {TAGS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTag(t)}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold ${
                  tag === t ? "bg-red-800 text-white" : "bg-[var(--pill-bg)] text-[var(--muted)]"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Tiêu đề (VD: Hỏi cách giải Bài 2 Vi-ét đề 1...)"
            aria-label="Tiêu đề bài viết"
            className="h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 text-sm outline-none focus:border-red-500"
          />
          <textarea
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={4}
            placeholder="Nhập nội dung câu hỏi hoặc chia sẻ của bạn..."
            aria-label="Nội dung bài viết"
            className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3.5 text-sm outline-none focus:border-red-500"
          />
          {formError && (
            <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 dark:bg-red-950/50 dark:text-red-300">
              {formError}
            </p>
          )}
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowNew(false)}
              className="cursor-pointer rounded-xl border border-[var(--line)] px-4 py-2 text-xs font-bold"
            >
              Hủy
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-red-800 px-5 py-2 text-xs font-bold text-white"
            >
              Đăng bài
            </button>
          </div>
        </form>
      )}

      {/* Tag filter */}
      <div className="flex flex-wrap gap-2">
        {["all", ...TAGS].map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setFilterTag(t)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition ${
              filterTag === t
                ? "bg-red-800 text-white"
                : "border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]"
            }`}
          >
            {t === "all" ? "Tất cả" : t}
          </button>
        ))}
      </div>

      {/* Empty prompt when no community user posts yet */}
      {userPosts.length === 0 && filterTag === "all" && (
        <div className="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--surface)] p-6 text-center">
          <p className="text-sm font-bold">Chưa có câu hỏi nào từ học sinh</p>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Hãy là người đầu tiên chia sẻ bài khó hoặc mẹo học hay cho cả lớp nhé!
          </p>
          {user ? (
            <button
              type="button"
              onClick={() => setShowNew(true)}
              className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-red-800 px-5 py-2 text-xs font-bold text-white hover:bg-red-900"
            >
              <Plus className="h-3.5 w-3.5" /> Đăng câu hỏi đầu tiên
            </button>
          ) : (
            <Link
              href="/login"
              className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-red-800 px-5 py-2 text-xs font-bold text-white hover:bg-red-900"
            >
              <Lock className="h-3.5 w-3.5" /> Đăng nhập để đặt câu hỏi đầu tiên
            </Link>
          )}
        </div>
      )}

      {/* Posts list */}
      <div className="space-y-4">
        {visible.map((post) => (
          <article
            key={post.id}
            className={`rounded-2xl border bg-[var(--surface)] p-5 shadow-sm ${
              post.hidden ? "border-rose-300 opacity-60" : "border-[var(--line)]"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                {post.pinned && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                    <Pin className="h-3 w-3" /> Đã ghim
                  </span>
                )}
                <span className="rounded-full bg-[var(--pill-bg)] px-2.5 py-0.5 font-bold">
                  {post.tag}
                </span>
                {post.reported && isAdmin && (
                  <span className="rounded-full bg-rose-100 px-2.5 py-0.5 font-bold text-rose-700">
                    Bị báo cáo
                  </span>
                )}
                <span className="font-bold">{post.authorName}</span>
                <span className="text-[var(--muted)]">
                  · {new Date(post.createdAt).toLocaleDateString("vi-VN")}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                {!post.pinned && (
                  <button
                    type="button"
                    onClick={() => reportPost(post.id)}
                    title="Báo cáo bài viết vi phạm"
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-[var(--muted)] hover:bg-rose-50 hover:text-rose-700"
                  >
                    <Flag className="h-3.5 w-3.5" /> Báo cáo
                  </button>
                )}
                {isAdmin && !post.pinned && (
                  <>
                    <button
                      type="button"
                      onClick={() => toggleHidePost(post.id)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-amber-700 hover:bg-amber-50"
                    >
                      <EyeOff className="h-3.5 w-3.5" /> {post.hidden ? "Hiện" : "Ẩn"}
                    </button>
                    <button
                      type="button"
                      onClick={() => deletePost(post.id)}
                      className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-rose-700 hover:bg-rose-50"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Xóa
                    </button>
                  </>
                )}
              </div>
            </div>

            <h2 className="mt-2.5 text-lg font-extrabold">{post.title}</h2>
            <p className="mt-1.5 whitespace-pre-line text-sm leading-relaxed text-[var(--muted)]">
              {post.body}
            </p>

            <div className="mt-4 flex items-center gap-4 border-t border-[var(--line)] pt-3 text-xs font-bold">
              <button
                type="button"
                onClick={() => toggleLike(post.id)}
                className={`inline-flex cursor-pointer items-center gap-1.5 ${
                  post.likedByMe ? "text-rose-600" : "text-[var(--muted)] hover:text-rose-600"
                }`}
              >
                <Heart className="h-4 w-4" fill={post.likedByMe ? "currentColor" : "none"} />
                {post.likesCount} thích
              </button>
              <span className="inline-flex items-center gap-1.5 text-[var(--muted)]">
                <MessageCircle className="h-4 w-4" />
                {post.comments.length} bình luận
              </span>
            </div>

            {post.comments.length > 0 && (
              <div className="mt-3 space-y-2 rounded-xl bg-[var(--bg)] p-3">
                {post.comments.map((c) => (
                  <div key={c.id} className="text-xs leading-relaxed">
                    <strong className="text-[var(--ink)]">{c.authorName}: </strong>
                    <span className="text-[var(--muted)]">{c.body}</span>
                  </div>
                ))}
              </div>
            )}

            {user && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  addComment(post.id);
                }}
                className="mt-3 flex items-center gap-2"
              >
                <input
                  value={commentDrafts[post.id] || ""}
                  onChange={(e) =>
                    setCommentDrafts((d) => ({ ...d, [post.id]: e.target.value }))
                  }
                  placeholder="Viết bình luận..."
                  aria-label="Viết bình luận"
                  className="h-9 flex-1 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3.5 text-xs outline-none focus:border-red-500"
                />
                <button
                  type="submit"
                  className="grid h-9 w-9 cursor-pointer place-items-center rounded-full bg-red-800 text-white"
                  aria-label="Gửi bình luận"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
