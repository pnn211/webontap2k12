"use client";

import { Heart, MessageCircle, Pin, Plus, Send } from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { getCommunityPosts, saveCommunityPosts } from "@/lib/storage";
import type { CommunityPost } from "@/types";

const TAGS: CommunityPost["tag"][] = ["Toán", "Tiếng Anh", "Mẹo ôn thi", "Hỏi bài"];

export default function CongDongPage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [filterTag, setFilterTag] = useState<string>("all");
  const [showNew, setShowNew] = useState(false);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [tag, setTag] = useState<CommunityPost["tag"]>("Hỏi bài");
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    setPosts(getCommunityPosts());
  }, []);

  function updatePosts(next: CommunityPost[]) {
    setPosts(next);
    saveCommunityPosts(next);
  }

  function createPost(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return;
    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      authorName: user?.fullName || "Học sinh 2K12",
      title: title.trim(),
      body: body.trim(),
      tag,
      likesCount: 0,
      createdAt: new Date().toISOString(),
      comments: [],
    };
    updatePosts([newPost, ...posts]);
    setTitle("");
    setBody("");
    setShowNew(false);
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

  function addComment(postId: string) {
    const text = (commentDrafts[postId] || "").trim();
    if (!text) return;
    updatePosts(
      posts.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `c-${Date.now()}`,
                  authorName: user?.fullName || "Học sinh 2K12",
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

  const visible = posts.filter((p) => filterTag === "all" || p.tag === filterTag);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
        <div>
          <h1 className="text-2xl font-black sm:text-3xl">Cộng đồng 2K12</h1>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Hỏi bài khó, chia sẻ mẹo giải Toán – Tiếng Anh và ôn thi cùng nhau.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowNew((v) => !v)}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-red-800 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-900"
        >
          <Plus className="h-4 w-4" /> Đăng bài mới
        </button>
      </div>

      {showNew && (
        <form
          onSubmit={createPost}
          className="space-y-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm"
        >
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Tiêu đề bài viết hoặc câu hỏi…"
            className="h-10 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3.5 text-sm font-semibold outline-none focus:border-red-500"
          />
          <textarea
            rows={3}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Nhập nội dung chi tiết cần hỏi hoặc chia sẻ…"
            className="w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] p-3.5 text-sm outline-none focus:border-red-500"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {TAGS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTag(t)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-bold ${
                    tag === t
                      ? "bg-red-800 text-white"
                      : "bg-[var(--pill-bg)] text-[var(--muted)]"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-red-800 px-5 py-2 text-sm font-bold text-white hover:bg-red-900"
            >
              Đăng ngay
            </button>
          </div>
        </form>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setFilterTag("all")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold ${
            filterTag === "all"
              ? "bg-red-800 text-white"
              : "border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]"
          }`}
        >
          Tất cả
        </button>
        {TAGS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setFilterTag(t)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold ${
              filterTag === t
                ? "bg-red-800 text-white"
                : "border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {visible.map((post) => (
          <article
            key={post.id}
            className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm"
          >
            <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
              {post.pinned && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
                  <Pin className="h-3 w-3" /> Đã ghim
                </span>
              )}
              <span className="rounded-full bg-[var(--pill-bg)] px-2.5 py-0.5 font-bold text-[var(--ink)]">
                {post.tag}
              </span>
              <span className="font-semibold text-[var(--muted)]">{post.authorName}</span>
            </div>

            <h2 className="text-lg font-extrabold">{post.title}</h2>
            <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-[var(--muted)]">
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
                {post.likesCount}
              </button>
              <span className="inline-flex items-center gap-1.5 text-[var(--muted)]">
                <MessageCircle className="h-4 w-4" />
                {post.comments.length} bình luận
              </span>
            </div>

            {post.comments.length > 0 && (
              <div className="mt-3 space-y-2 border-l-2 border-[var(--line)] pl-3">
                {post.comments.map((c) => (
                  <div key={c.id} className="rounded-xl bg-[var(--pill-bg)] px-3 py-2 text-xs">
                    <span className="font-bold">{c.authorName}: </span>
                    <span>{c.body}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-3 flex gap-2">
              <input
                value={commentDrafts[post.id] || ""}
                onChange={(e) =>
                  setCommentDrafts((d) => ({ ...d, [post.id]: e.target.value }))
                }
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addComment(post.id);
                  }
                }}
                placeholder="Viết bình luận hoặc gợi ý giải bài…"
                className="h-9 flex-1 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 text-xs outline-none focus:border-red-500"
              />
              <button
                type="button"
                onClick={() => addComment(post.id)}
                className="grid h-9 w-9 cursor-pointer place-items-center rounded-xl bg-red-800 text-white hover:bg-red-900"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
