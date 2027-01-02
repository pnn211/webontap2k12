"use client";

import Link from "next/link";
import {
  AlertTriangle,
  BarChart3,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Eye,
  EyeOff,
  FileCheck2,
  Flag,
  Layers,
  Lock,
  Pin,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  Users,
  XCircle,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { useAuth } from "@/components/AuthProvider";
import { SAMPLE_DECKS } from "@/data/sampleData";
import { getSupabase } from "@/lib/supabase";
import { isAdminUser } from "@/lib/siteConfig";
import {
  clearAllAdminStudyData,
  getAttempts,
  getCommunityPosts,
  getDailyStudyLog,
  getLocalDateKey,
  getMasteredCards,
  saveCommunityPosts,
} from "@/lib/storage";
import type { CommunityPost, ExamAttempt, PostModerationStatus } from "@/types";

interface TopicProgress {
  id: string;
  title: string;
  done: number;
  total: number;
  pct: number;
}

interface StudentRow {
  id: string;
  fullName: string;
  email: string;
  className: string;
  role: "student" | "teacher";
  createdAt: string;
  visitCount: number;
  lastSeenAt: string | null;
  examCount: number;
  englishCount: number;
  mathCount: number;
  realExamCount: number;
  totalDurationSeconds: number;
  avgScore: number | null;
  bestScore: number | null;
  masteredCards: number;
  topicProgress: TopicProgress[];
  lastActiveAt: string | null;
  attempts: ExamAttempt[];
  activeDailyMap: Record<string, number>;
}

type AdminTab = "posts" | "students";
type PostFilter = "pending" | "reported" | "approved" | "rejected" | "all";
type StudentSort = "exams" | "time" | "visits" | "avg" | "recent" | "name";

function formatDurationVi(sec: number): string {
  const s = Math.max(0, Math.round(sec));
  if (s === 0) return "0 phút";
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const r = s % 60;
  if (h > 0) return m > 0 ? `${h}g ${m}p` : `${h}g`;
  if (m > 0) return r > 0 ? `${m}p ${r}s` : `${m}p`;
  return `${r}s`;
}

function formatTimeRange(endIso: string, durationSec: number): string {
  const end = new Date(endIso);
  if (Number.isNaN(end.getTime())) return formatDateTime(endIso);
  const start = new Date(end.getTime() - Math.max(0, durationSec) * 1000);
  const fmtTime = (d: Date) =>
    d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });
  const fmtDate = (d: Date) =>
    d.toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
  const sameDay =
    start.getFullYear() === end.getFullYear() &&
    start.getMonth() === end.getMonth() &&
    start.getDate() === end.getDate();
  if (sameDay) {
    return `${fmtTime(start)} → ${fmtTime(end)} · ${fmtDate(end)}`;
  }
  return `${fmtTime(start)} (${fmtDate(start)}) → ${fmtTime(end)} (${fmtDate(end)})`;
}

function computeTopicProgress(masteredCardIds: string[]): TopicProgress[] {
  const idSet = new Set(masteredCardIds);
  return SAMPLE_DECKS.map((deck) => {
    const done = deck.cards.filter((c) => idSet.has(c.id)).length;
    const total = deck.cards.length;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;
    return {
      id: deck.id,
      title: deck.title,
      done,
      total,
      pct,
    };
  });
}

function formatDateTime(iso: string | null): string {
  if (!iso) return "Chưa hoạt động";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

interface DailyStudyRow {
  dateKey: string;
  label: string;
  totalSeconds: number;
  examCount: number;
  mathCount: number;
  engCount: number;
  avgScore: number | null;
}

function formatDayLabel(dateKey: string): string {
  const todayKey = getLocalDateKey();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yestKey = getLocalDateKey(yesterday);
  const [y, m, d] = dateKey.split("-").map(Number);
  const dateObj = new Date(y, (m || 1) - 1, d || 1);
  const ddmm = dateObj.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
  if (dateKey === todayKey) return `Hôm nay · ${ddmm}`;
  if (dateKey === yestKey) return `Hôm qua · ${ddmm}`;
  const weekday = dateObj.toLocaleDateString("vi-VN", { weekday: "short" });
  return `${weekday} · ${ddmm}`;
}

function buildDailyStudyLogs(
  attempts: ExamAttempt[],
  activeDailyMap?: Record<string, number>
): DailyStudyRow[] {
  const map = new Map<
    string,
    { examSec: number; activeSec: number; exams: ExamAttempt[] }
  >();

  for (const a of attempts) {
    const dt = new Date(a.createdAt);
    if (Number.isNaN(dt.getTime())) continue;
    const key = getLocalDateKey(dt);
    const entry = map.get(key) || { examSec: 0, activeSec: 0, exams: [] };
    entry.examSec += Math.max(0, a.durationSeconds || 0);
    entry.exams.push(a);
    map.set(key, entry);
  }

  if (activeDailyMap) {
    for (const [key, sec] of Object.entries(activeDailyMap)) {
      if (!sec || sec <= 0) continue;
      const entry = map.get(key) || { examSec: 0, activeSec: 0, exams: [] };
      entry.activeSec = Math.max(entry.activeSec, sec);
      map.set(key, entry);
    }
  }

  return Array.from(map.entries())
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([dateKey, v]) => {
      const scores = v.exams.map((e) => e.score);
      const totalSeconds = Math.max(v.examSec, v.activeSec);
      return {
        dateKey,
        label: formatDayLabel(dateKey),
        totalSeconds,
        examCount: v.exams.length,
        mathCount: v.exams.filter((e) => e.subject === "toan").length,
        engCount: v.exams.filter((e) => e.subject === "anh").length,
        avgScore: scores.length
          ? Math.round((scores.reduce((s, n) => s + n, 0) / scores.length) * 100) / 100
          : null,
      };
    });
}

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function effectiveStatus(post: CommunityPost): PostModerationStatus {
  return post.status || "approved";
}

export default function QuanTriPage() {
  const { user, loading: authLoading } = useAuth();
  const [serverAdminState, setServerAdminState] = useState<
    "checking" | "verified" | "denied"
  >("checking");
  const isAdmin = isAdminUser(user) && serverAdminState === "verified";

  const [tab, setTab] = useState<AdminTab>("posts");
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [postFilter, setPostFilter] = useState<PostFilter>("pending");
  const [postSearch, setPostSearch] = useState("");
  const [toast, setToast] = useState("");

  const [students, setStudents] = useState<StudentRow[]>([]);
  const [studentsLoading, setStudentsLoading] = useState(false);
  const [studentsError, setStudentsError] = useState("");
  const [dataSource, setDataSource] = useState<"supabase" | "local">("local");
  const [flashcardBlocked, setFlashcardBlocked] = useState(false);
  const [visitColumnsMissing, setVisitColumnsMissing] = useState(false);
  const [dailyLogsTableMissing, setDailyLogsTableMissing] = useState(false);
  const [studentSearch, setStudentSearch] = useState("");
  const [studentSort, setStudentSort] = useState<StudentSort>("exams");
  const [expandedStudentId, setExpandedStudentId] = useState<string | null>(null);
  const [clearModalOpen, setClearModalOpen] = useState(false);
  const [clearingData, setClearingData] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function verifyAdminServerSide() {
      if (authLoading) return;
      if (!user) {
        if (!cancelled) setServerAdminState("denied");
        return;
      }
      const sb = getSupabase();
      if (!sb || user.mode === "local") {
        if (!cancelled) {
          setServerAdminState(isAdminUser(user) ? "verified" : "denied");
        }
        return;
      }
      setServerAdminState("checking");
      try {
        const { data: authData, error: authErr } = await sb.auth.getUser();
        const authUser = authData.user;
        if (authErr || !authUser) {
          if (!cancelled) setServerAdminState("denied");
          return;
        }
        const { data: prof } = await sb
          .from("profiles")
          .select("role, email")
          .eq("id", authUser.id)
          .maybeSingle();
        const ok = isAdminUser({
          email: prof?.email || authUser.email,
          role: prof?.role === "teacher" ? "teacher" : "student",
        });
        if (!cancelled) setServerAdminState(ok ? "verified" : "denied");
      } catch {
        if (!cancelled) setServerAdminState("denied");
      }
    }
    void verifyAdminServerSide();
    return () => {
      cancelled = true;
    };
  }, [authLoading, user]);

  const flash = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((prev) => (prev === msg ? "" : prev)), 3200);
  }, []);

  // Load community posts (localStorage source used by /cong-dong)
  const loadPosts = useCallback(() => {
    setPosts(getCommunityPosts());
  }, []);

  // Load students & progress from Supabase (with local fallback)
  const loadStudents = useCallback(async () => {
    if (!user || !isAdmin) return;
    setStudentsLoading(true);
    setStudentsError("");
    setFlashcardBlocked(false);
    setVisitColumnsMissing(false);
    setDailyLogsTableMissing(false);

    const sb = getSupabase();
    if (!sb) {
      const localAttempts = getAttempts();
      const localMasteredIds = getMasteredCards();
      const scores = localAttempts.map((a) => a.score);
      const totalDurationSeconds = localAttempts.reduce(
        (sum, a) => sum + (a.durationSeconds || 0),
        0
      );
      const row: StudentRow = {
        id: user.id,
        fullName: user.fullName || "Tài khoản hiện tại",
        email: user.email,
        className: user.className || "2K12",
        role: user.role,
        createdAt: new Date().toISOString(),
        visitCount: 1,
        lastSeenAt: new Date().toISOString(),
        examCount: localAttempts.length,
        englishCount: localAttempts.filter((a) => a.subject === "anh").length,
        mathCount: localAttempts.filter((a) => a.subject === "toan").length,
        realExamCount: localAttempts.filter(
          (a) => a.examId.startsWith("anh-ts10-") || a.examId.startsWith("anh-vd-")
        ).length,
        totalDurationSeconds,
        avgScore: scores.length
          ? Math.round((scores.reduce((s, n) => s + n, 0) / scores.length) * 100) / 100
          : null,
        bestScore: scores.length ? Math.max(...scores) : null,
        masteredCards: localMasteredIds.length,
        topicProgress: computeTopicProgress(localMasteredIds),
        lastActiveAt: localAttempts[0]?.createdAt || null,
        attempts: localAttempts,
        activeDailyMap: getDailyStudyLog(),
      };
      setStudents([row]);
      setDataSource("local");
      setStudentsLoading(false);
      return;
    }

    try {
      const PAGE_SIZE = 1000;
      async function fetchAll<T>(
        makeQuery: (from: number, to: number) => PromiseLike<{
          data: T[] | null;
          error: { message: string } | null;
        }>
      ): Promise<{ data: T[]; error: { message: string } | null }> {
        const all: T[] = [];
        let from = 0;
        while (from < 50_000) {
          const res = await makeQuery(from, from + PAGE_SIZE - 1);
          if (res.error) return { data: all, error: res.error };
          const batch = Array.isArray(res.data) ? res.data : [];
          all.push(...batch);
          if (batch.length < PAGE_SIZE) break;
          from += PAGE_SIZE;
        }
        return { data: all, error: null };
      }

      let profilesRes = await fetchAll<Record<string, unknown>>((from, to) =>
        sb
          .from("profiles")
          .select("id, email, full_name, class_name, role, created_at, visit_count, last_seen_at")
          .range(from, to)
      );

      if (profilesRes.error && /visit_count|last_seen_at/i.test(profilesRes.error.message)) {
        setVisitColumnsMissing(true);
        profilesRes = await fetchAll<Record<string, unknown>>((from, to) =>
          sb
            .from("profiles")
            .select("id, email, full_name, class_name, role, created_at")
            .range(from, to)
        );
      }

      const [attemptsRes, fcRes, initialDailyLogsRes] = await Promise.all([
        fetchAll<Record<string, unknown>>((from, to) =>
          sb
            .from("exam_attempts")
            .select("*")
            .order("created_at", { ascending: false })
            .range(from, to)
        ),
        fetchAll<Record<string, unknown>>((from, to) =>
          sb
            .from("flashcard_progress")
            .select("user_id, card_id, status")
            .eq("status", "mastered")
            .range(from, to)
        ),
        fetchAll<Record<string, unknown>>((from, to) =>
          sb
            .from("daily_study_logs")
            .select("user_id, date_key, active_seconds, updated_at")
            .range(from, to)
        ),
      ]);

      let dailyLogsRes = initialDailyLogsRes;
      if (dailyLogsRes.error && /updated_at/i.test(dailyLogsRes.error.message)) {
        dailyLogsRes = await fetchAll<Record<string, unknown>>((from, to) =>
          sb
            .from("daily_study_logs")
            .select("user_id, date_key, active_seconds")
            .range(from, to)
        );
      }

      if (dailyLogsRes.error) {
        setDailyLogsTableMissing(true);
      }

      if (profilesRes.error) {
        setStudentsError(
          `Không thể đọc danh sách học sinh từ Supabase: ${profilesRes.error.message}. Hãy chắc chắn tài khoản hiện tại có role = 'teacher' trong bảng profiles.`
        );
        setStudentsLoading(false);
        return;
      }

      if (fcRes.error) {
        setFlashcardBlocked(true);
      }

      const attemptMap = new Map<string, ExamAttempt[]>();
      const attemptRows = Array.isArray(attemptsRes.data) ? attemptsRes.data : [];
      for (const r of attemptRows) {
        const uid = String(r.user_id || "");
        if (!uid) continue;
        const item: ExamAttempt = {
          id: String(r.id),
          examId: String(r.exam_id),
          examTitle: String(r.exam_title),
          subject: r.subject === "toan" ? "toan" : "anh",
          score: Number(r.score),
          correctCount: Number(r.correct_count),
          totalCount: Number(r.total_count),
          wrongQuestionIds: Array.isArray(r.wrong_question_ids)
            ? r.wrong_question_ids.map(String)
            : [],
          durationSeconds: Number(r.duration_seconds || 0),
          createdAt: String(r.created_at),
        };
        const arr = attemptMap.get(uid) || [];
        arr.push(item);
        attemptMap.set(uid, arr);
      }

      const fcMap = new Map<string, string[]>();
      if (Array.isArray(fcRes.data)) {
        for (const r of fcRes.data) {
          const uid = String(r.user_id || "");
          const cid = String((r as Record<string, unknown>).card_id || "");
          if (!uid || !cid) continue;
          const arr = fcMap.get(uid) || [];
          arr.push(cid);
          fcMap.set(uid, arr);
        }
      }

      const dailyLogsMap = new Map<string, Record<string, number>>();
      const dailyLatestMap = new Map<string, string>();
      if (Array.isArray(dailyLogsRes.data)) {
        for (const r of dailyLogsRes.data) {
          const uid = String(r.user_id || "");
          const dk = String(r.date_key || "");
          const sec = Number(r.active_seconds || 0);
          const upd = r.updated_at ? String(r.updated_at) : "";
          if (!uid || !dk) continue;
          const mapForUser = dailyLogsMap.get(uid) || {};
          mapForUser[dk] = Math.max(mapForUser[dk] || 0, sec);
          dailyLogsMap.set(uid, mapForUser);
          if (upd) {
            const prev = dailyLatestMap.get(uid);
            if (!prev || new Date(upd).getTime() > new Date(prev).getTime()) {
              dailyLatestMap.set(uid, upd);
            }
          }
        }
      }

      const profRows = Array.isArray(profilesRes.data) ? profilesRes.data : [];
      const mapped: StudentRow[] = profRows.map((p) => {
        const row = p as Record<string, unknown>;
        const id = String(row.id);
        const list = attemptMap.get(id) || [];
        const scores = list.map((a) => a.score);
        const masteredIds = fcMap.get(id) || [];
        const userDailyMap = dailyLogsMap.get(id) || {};
        const mergedDays = buildDailyStudyLogs(list, userDailyMap);
        const totalDurationSeconds = mergedDays.reduce(
          (sum, d) => sum + d.totalSeconds,
          0
        );
        const lastSeenAt = row.last_seen_at ? String(row.last_seen_at) : null;
        const createdAt = String(row.created_at || "");
        const lastAttemptAt = list[0]?.createdAt || null;
        const lastDailyAt = dailyLatestMap.get(id) || null;
        const candidates = [lastSeenAt, lastAttemptAt, lastDailyAt].filter(
          Boolean
        ) as string[];
        const latest = candidates.sort(
          (a, b) => new Date(b).getTime() - new Date(a).getTime()
        )[0] || null;
        return {
          id,
          fullName: String(row.full_name || String(row.email || "").split("@")[0] || "Học sinh"),
          email: String(row.email || ""),
          className: String(row.class_name || "2K12"),
          role: row.role === "teacher" ? "teacher" : "student",
          createdAt,
          visitCount: Number(row.visit_count || 0),
          lastSeenAt,
          examCount: list.length,
          englishCount: list.filter((a) => a.subject === "anh").length,
          mathCount: list.filter((a) => a.subject === "toan").length,
          realExamCount: list.filter(
            (a) =>
              a.examId.startsWith("anh-ts10-") ||
              a.examId.startsWith("anh-vd-") ||
              a.examId.startsWith("cum")
          ).length,
          totalDurationSeconds,
          avgScore: scores.length
            ? Math.round((scores.reduce((s, n) => s + n, 0) / scores.length) * 100) / 100
            : null,
          bestScore: scores.length ? Math.max(...scores) : null,
          masteredCards: masteredIds.length,
          topicProgress: computeTopicProgress(masteredIds),
          lastActiveAt: latest,
          attempts: list,
          activeDailyMap: userDailyMap,
        };
      });

      // Also alert if admin only sees 1 row (own profile) due to RLS
      if (mapped.length <= 1 && attemptsRes.error) {
        setStudentsError(
          `Không thể đọc lịch sử làm bài: ${attemptsRes.error.message}`
        );
      }

      setStudents(mapped);
      setDataSource("supabase");
    } catch (err) {
      setStudentsError(err instanceof Error ? err.message : "Đã có lỗi khi tải dữ liệu.");
    } finally {
      setStudentsLoading(false);
    }
  }, [user, isAdmin]);

  useEffect(() => {
    if (!isAdmin) return;
    loadPosts();
    void loadStudents();
  }, [isAdmin, loadPosts, loadStudents]);

  function persistPosts(next: CommunityPost[]) {
    setPosts(next);
    saveCommunityPosts(next);
  }

  function setPostStatus(id: string, status: PostModerationStatus) {
    persistPosts(
      posts.map((p) =>
        p.id === id
          ? {
              ...p,
              status,
              hidden: status === "rejected" ? true : false,
              reported: status === "approved" ? false : p.reported,
            }
          : p
      )
    );
    flash(
      status === "approved"
        ? "Đã duyệt bài viết — hiện công khai trên Cộng đồng."
        : status === "rejected"
        ? "Đã từ chối và ẩn bài viết."
        : "Đã chuyển bài viết về trạng thái chờ duyệt."
    );
  }

  function togglePin(id: string) {
    persistPosts(posts.map((p) => (p.id === id ? { ...p, pinned: !p.pinned } : p)));
    flash("Đã cập nhật trạng thái ghim.");
  }

  function toggleHide(id: string) {
    persistPosts(posts.map((p) => (p.id === id ? { ...p, hidden: !p.hidden } : p)));
    flash("Đã cập nhật hiển thị bài viết.");
  }

  function clearReport(id: string) {
    persistPosts(posts.map((p) => (p.id === id ? { ...p, reported: false } : p)));
    flash("Đã bỏ đánh dấu báo cáo.");
  }

  function deletePost(id: string) {
    persistPosts(posts.filter((p) => p.id !== id));
    flash("Đã xóa vĩnh viễn bài viết.");
  }

  async function handleClearAllAdminStudyData() {
    if (!user) return;
    setClearingData(true);
    const adminIds = Array.from(
      new Set([
        user.id,
        ...students
          .filter((s) => s.role === "teacher" || isAdminUser({ email: s.email }))
          .map((s) => s.id),
      ])
    );
    const res = await clearAllAdminStudyData(adminIds, user.id);
    setClearingData(false);
    setClearModalOpen(false);
    const adminIdSet = new Set(adminIds);
    setStudents((prev) =>
      prev.map((s) =>
        adminIdSet.has(s.id)
          ? {
              ...s,
              examCount: 0,
              attempts: [],
              avgScore: null,
              masteredCount: 0,
              totalDurationSeconds: 0,
              dailyLogs: [],
              activeDailyMap: {},
              topicProgress: s.topicProgress.map((t) => ({
                ...t,
                mastered: 0,
                percent: 0,
              })),
            }
          : s
      )
    );
    await loadStudents();
    if (res.cloudCleared) {
      flash(
        `Đã xóa sạch dữ liệu học tập của toàn bộ ${adminIds.length} tài khoản quản trị (trên máy & Supabase).`
      );
    } else if (res.error) {
      flash(
        res.partialCurrentUserCleared
          ? `Đã xóa dữ liệu của bạn; để xóa các quản trị viên khác cần chạy SQL policy trong schema.sql (${res.error}).`
          : `Đã xóa dữ liệu trên máy. Lưu ý Supabase: ${res.error}`
      );
    } else {
      flash("Đã xóa dữ liệu học tập lưu trên máy.");
    }
  }

  const pendingCount = useMemo(
    () => posts.filter((p) => effectiveStatus(p) === "pending").length,
    [posts]
  );
  const reportedCount = useMemo(
    () => posts.filter((p) => Boolean(p.reported)).length,
    [posts]
  );
  const approvedCount = useMemo(
    () => posts.filter((p) => effectiveStatus(p) === "approved").length,
    [posts]
  );
  const rejectedCount = useMemo(
    () => posts.filter((p) => effectiveStatus(p) === "rejected").length,
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const q = postSearch.trim().toLowerCase();
    return posts
      .filter((p) => {
        const st = effectiveStatus(p);
        if (postFilter === "pending" && st !== "pending") return false;
        if (postFilter === "reported" && !p.reported) return false;
        if (postFilter === "approved" && st !== "approved") return false;
        if (postFilter === "rejected" && st !== "rejected") return false;
        if (!q) return true;
        return (
          p.title.toLowerCase().includes(q) ||
          p.body.toLowerCase().includes(q) ||
          p.authorName.toLowerCase().includes(q) ||
          (p.authorEmail || "").toLowerCase().includes(q)
        );
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [posts, postFilter, postSearch]);

  const studentOnlyRows = useMemo(
    () => students.filter((s) => s.role !== "teacher"),
    [students]
  );

  const totalAttemptsAll = useMemo(
    () => students.reduce((sum, s) => sum + s.examCount, 0),
    [students]
  );

  const totalVisitsAll = useMemo(
    () => students.reduce((sum, s) => sum + s.visitCount, 0),
    [students]
  );

  const overallAvgScore = useMemo(() => {
    const allScores = students.flatMap((s) => s.attempts.map((a) => a.score));
    if (!allScores.length) return null;
    return Math.round((allScores.reduce((s, n) => s + n, 0) / allScores.length) * 100) / 100;
  }, [students]);

  const filteredStudents = useMemo(() => {
    const q = studentSearch.trim().toLowerCase();
    const list = students.filter((s) => {
      if (!q) return true;
      return (
        s.fullName.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.className.toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) => {
      if (studentSort === "exams") return b.examCount - a.examCount;
      if (studentSort === "time") return b.totalDurationSeconds - a.totalDurationSeconds;
      if (studentSort === "visits") return b.visitCount - a.visitCount;
      if (studentSort === "avg") return (b.avgScore ?? -1) - (a.avgScore ?? -1);
      if (studentSort === "recent") {
        const ta = a.lastActiveAt ? new Date(a.lastActiveAt).getTime() : 0;
        const tb = b.lastActiveAt ? new Date(b.lastActiveAt).getTime() : 0;
        return tb - ta;
      }
      return a.fullName.localeCompare(b.fullName, "vi");
    });
  }, [students, studentSearch, studentSort]);

  if (authLoading || serverAdminState === "checking") {
    return (
      <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-10 text-center text-sm text-[var(--muted)]">
        Đang kiểm tra quyền quản trị...
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="mx-auto max-w-lg rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center shadow-sm">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300">
          <Lock className="h-7 w-7" />
        </span>
        <h1 className="mt-4 text-xl font-black text-[var(--ink)]">
          Khu vực dành riêng cho Quản trị viên
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
          {user
            ? "Tài khoản hiện tại không có quyền truy cập trang quản trị."
            : "Vui lòng đăng nhập bằng tài khoản quản trị để duyệt bài đăng và xem tiến độ học sinh."}
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
          <Link
            href={user ? "/" : "/login"}
            className="inline-flex h-10 items-center justify-center rounded-xl bg-red-800 px-5 text-sm font-bold text-white transition hover:bg-red-900"
          >
            {user ? "Về trang chủ" : "Đăng nhập ngay"}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {toast && (
        <div className="fixed bottom-20 left-1/2 z-50 -translate-x-1/2 rounded-full bg-slate-900 px-4 py-2 text-xs font-bold text-white shadow-lg dark:bg-amber-400 dark:text-slate-950 md:bottom-6">
          {toast}
        </div>
      )}

      {/* Header */}
      <section className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-xs font-bold text-red-800 dark:bg-red-950/60 dark:text-amber-300">
              <ShieldCheck className="h-3.5 w-3.5" /> Bảng điều khiển Quản trị
            </span>
            <h1 className="mt-2 text-2xl font-black sm:text-3xl">
              Quản trị hệ thống &amp; Theo dõi học sinh
            </h1>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Duyệt bài đăng cộng đồng, xem tiến độ học tập, số bài đã làm và lịch sử điểm của các học sinh.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setClearModalOpen(true)}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 text-xs font-bold text-rose-700 transition hover:bg-rose-100 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300 dark:hover:bg-rose-950/70"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Xóa dữ liệu học tập quản trị
            </button>
            <button
              type="button"
              onClick={() => {
                loadPosts();
                void loadStudents();
                flash("Đã làm mới dữ liệu.");
              }}
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 text-xs font-bold text-[var(--ink)] transition hover:border-red-300"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${studentsLoading ? "animate-spin" : ""}`} />
              Làm mới
            </button>
          </div>
        </div>

        {/* Summary KPIs */}
        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--muted)]">
              <FileCheck2 className="h-4 w-4 text-amber-500" /> Chờ duyệt
            </div>
            <p className="mt-1.5 text-2xl font-black text-amber-600 dark:text-amber-300">
              {pendingCount}
            </p>
            <p className="text-[11px] text-[var(--muted)]">
              {reportedCount > 0 ? `${reportedCount} bài bị báo cáo` : "Không có báo cáo mới"}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--muted)]">
              <Users className="h-4 w-4 text-blue-600" /> Học sinh
            </div>
            <p className="mt-1.5 text-2xl font-black text-blue-700 dark:text-blue-300">
              {studentOnlyRows.length}
            </p>
            <p className="text-[11px] text-[var(--muted)]">
              Tổng {totalVisitsAll} lượt truy cập
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--muted)]">
              <BookOpen className="h-4 w-4 text-emerald-600" /> Lượt làm bài
            </div>
            <p className="mt-1.5 text-2xl font-black text-emerald-700 dark:text-emerald-300">
              {totalAttemptsAll}
            </p>
            <p className="text-[11px] text-[var(--muted)]">
              {dataSource === "supabase" ? "Đồng bộ Supabase" : "Dữ liệu cục bộ"}
            </p>
          </div>
          <div className="rounded-2xl border border-[var(--line)] bg-[var(--bg)] p-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[var(--muted)]">
              <BarChart3 className="h-4 w-4 text-red-700" /> Điểm TB chung
            </div>
            <p className="mt-1.5 text-2xl font-black text-red-800 dark:text-rose-300">
              {overallAvgScore !== null ? `${overallAvgScore}/10` : "—"}
            </p>
            <p className="text-[11px] text-[var(--muted)]">
              Tính trên mọi lượt nộp
            </p>
          </div>
        </div>

        {/* Main tabs */}
        <div className="mt-5 grid grid-cols-1 gap-2.5 sm:max-w-lg sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setTab("posts")}
            className={`flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 px-4 py-3 text-sm font-extrabold transition ${
              tab === "posts"
                ? "border-red-800 bg-gradient-to-br from-red-800 to-rose-700 text-white shadow-md"
                : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-red-300"
            }`}
          >
            <FileCheck2 className="h-4 w-4" />
            <span>Duyệt bài đăng</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-black ${
                tab === "posts"
                  ? "bg-white/20 text-white"
                  : pendingCount > 0
                  ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                  : "bg-[var(--pill-bg)] text-[var(--muted)]"
              }`}
            >
              {pendingCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setTab("students")}
            className={`flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 px-4 py-3 text-sm font-extrabold transition ${
              tab === "students"
                ? "border-indigo-600 bg-gradient-to-br from-indigo-600 to-blue-700 text-white shadow-md"
                : "border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-indigo-400"
            }`}
          >
            <Users className="h-4 w-4" />
            <span>Học sinh &amp; Tiến độ</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[11px] font-black ${
                tab === "students"
                  ? "bg-white/20 text-white"
                  : "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
              }`}
            >
              {studentOnlyRows.length}
            </span>
          </button>
        </div>
      </section>

      {/* ==================== TAB 1: DUYỆT BÀI ĐĂNG ==================== */}
      {tab === "posts" && (
        <section key="tab-posts" className="animate-panel-switch space-y-4">
          <div className="flex flex-col gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "pending", label: `Chờ duyệt (${pendingCount})` },
                  { id: "reported", label: `Bị báo cáo (${reportedCount})` },
                  { id: "approved", label: `Đã duyệt (${approvedCount})` },
                  { id: "rejected", label: `Đã từ chối (${rejectedCount})` },
                  { id: "all", label: `Tất cả (${posts.length})` },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setPostFilter(f.id)}
                  className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold transition ${
                    postFilter === f.id
                      ? "bg-red-800 text-white"
                      : "bg-[var(--pill-bg)] text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="text"
                value={postSearch}
                onChange={(e) => setPostSearch(e.target.value)}
                placeholder="Tìm tiêu đề, tác giả..."
                className="h-9 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] pl-9 pr-3 text-xs text-[var(--ink)] outline-none focus:border-red-400"
              />
            </div>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[var(--line)] bg-[var(--surface)] px-6 py-12 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-500" />
              <h3 className="mt-3 text-base font-black text-[var(--ink)]">
                Không có bài viết nào trong mục này
              </h3>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Khi học sinh đăng bài mới trên tab Cộng đồng, bài viết sẽ xuất hiện ở mục Chờ duyệt để bạn kiểm tra.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredPosts.map((post) => {
                const st = effectiveStatus(post);
                return (
                  <article
                    key={post.id}
                    className={`rounded-2xl border bg-[var(--surface)] p-4 shadow-xs sm:p-5 ${
                      st === "pending"
                        ? "border-amber-300 dark:border-amber-700/70"
                        : post.reported
                        ? "border-rose-300 dark:border-rose-700/70"
                        : "border-[var(--line)]"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-bold ${
                            st === "pending"
                              ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                              : st === "rejected"
                              ? "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                              : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                          }`}
                        >
                          {st === "pending"
                            ? "Chờ duyệt"
                            : st === "rejected"
                            ? "Đã từ chối"
                            : "Đã duyệt"}
                        </span>
                        <span className="rounded-full bg-[var(--pill-bg)] px-2.5 py-0.5 font-bold text-[var(--ink)]">
                          {post.tag}
                        </span>
                        {post.pinned && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                            <Pin className="h-3 w-3" /> Đã ghim
                          </span>
                        )}
                        {post.hidden && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-200 px-2.5 py-0.5 font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                            <EyeOff className="h-3 w-3" /> Đang ẩn
                          </span>
                        )}
                        {post.reported && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 font-bold text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                            <Flag className="h-3 w-3" /> Bị báo cáo
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-[var(--muted)]">
                        {formatDateTime(post.createdAt)}
                      </span>
                    </div>

                    <div className="mt-3">
                      <p className="text-xs font-semibold text-[var(--muted)]">
                        Tác giả: <strong className="text-[var(--ink)]">{post.authorName}</strong>
                        {post.authorEmail && (
                          <span className="ml-1.5 opacity-80">({post.authorEmail})</span>
                        )}
                        {post.anonymous && (
                          <span className="ml-1.5 rounded bg-[var(--pill-bg)] px-1.5 py-0.5 text-[10px]">
                            Ẩn danh
                          </span>
                        )}
                      </p>
                      {post.title && (
                        <h3 className="mt-1.5 text-base font-black text-[var(--ink)]">
                          {post.title}
                        </h3>
                      )}
                      <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-[var(--ink)]/90">
                        {post.body}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--line)] pt-3">
                      {st !== "approved" && (
                        <button
                          type="button"
                          onClick={() => setPostStatus(post.id, "approved")}
                          className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-xl bg-emerald-700 px-3 text-xs font-bold text-white transition hover:bg-emerald-800"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" /> Duyệt đăng
                        </button>
                      )}
                      {st !== "rejected" && (
                        <button
                          type="button"
                          onClick={() => setPostStatus(post.id, "rejected")}
                          className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-xl bg-amber-600 px-3 text-xs font-bold text-white transition hover:bg-amber-700"
                        >
                          <XCircle className="h-3.5 w-3.5" /> Từ chối
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => togglePin(post.id)}
                        className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 text-xs font-bold text-[var(--ink)] hover:border-indigo-400"
                      >
                        <Pin className="h-3.5 w-3.5" /> {post.pinned ? "Bỏ ghim" : "Ghim"}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleHide(post.id)}
                        className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-xl border border-[var(--line)] bg-[var(--bg)] px-3 text-xs font-bold text-[var(--ink)] hover:border-slate-400"
                      >
                        {post.hidden ? (
                          <>
                            <Eye className="h-3.5 w-3.5" /> Hiện lại
                          </>
                        ) : (
                          <>
                            <EyeOff className="h-3.5 w-3.5" /> Ẩn bài
                          </>
                        )}
                      </button>
                      {post.reported && (
                        <button
                          type="button"
                          onClick={() => clearReport(post.id)}
                          className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-xl border border-emerald-300 bg-emerald-50 px-3 text-xs font-bold text-emerald-700 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300"
                        >
                          Bỏ báo cáo
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => deletePost(post.id)}
                        className="ml-auto inline-flex h-8 cursor-pointer items-center gap-1 rounded-xl border border-rose-200 bg-rose-50 px-3 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-800 dark:bg-rose-950/40 dark:text-rose-300"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Xóa
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* ==================== TAB 2: HỌC SINH & TIẾN ĐỘ ==================== */}
      {tab === "students" && (
        <section key="tab-students" className="animate-panel-switch space-y-4">
          {dataSource === "local" && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-amber-300 bg-amber-50/80 px-4 py-3 text-xs text-amber-950 dark:border-amber-700/70 dark:bg-amber-950/40 dark:text-amber-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <p>
                Đang chạy chế độ cục bộ (chưa kết nối Supabase). Khi kết nối Supabase và chạy file{" "}
                <code>supabase/schema.sql</code>, bảng này sẽ tự động hiển thị tiến độ của{" "}
                <strong>toàn bộ học sinh</strong>.
              </p>
            </div>
          )}

          {studentsError && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-rose-300 bg-rose-50 px-4 py-3 text-xs text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <p>{studentsError}</p>
            </div>
          )}

          {visitColumnsMissing && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-amber-300 bg-amber-50/80 px-4 py-3 text-xs text-amber-950 dark:border-amber-700/70 dark:bg-amber-950/40 dark:text-amber-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <p>
                Chưa có cột <code>visit_count</code> / <code>last_seen_at</code> trên bảng{" "}
                <code>profiles</code>. Hãy chạy đoạn SQL cập nhật trong{" "}
                <code>supabase/schema.sql</code> để bắt đầu ghi nhận lượt truy cập &amp; thời gian
                truy cập của từng tài khoản.
              </p>
            </div>
          )}

          {flashcardBlocked && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-amber-300 bg-amber-50/80 px-4 py-3 text-xs text-amber-950 dark:border-amber-700/70 dark:bg-amber-950/40 dark:text-amber-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <p>
                Chưa bật quyền cho giáo viên đọc bảng <code>flashcard_progress</code>. Hãy chạy policy{" "}
                <code>&quot;Teacher views all flashcard progress&quot;</code> trong file{" "}
                <code>supabase/schema.sql</code> để xem số từ đã thuộc của từng học sinh.
              </p>
            </div>
          )}

          {dailyLogsTableMissing && (
            <div className="flex items-start gap-2.5 rounded-2xl border border-amber-300 bg-amber-50/80 px-4 py-3 text-xs text-amber-950 dark:border-amber-700/70 dark:bg-amber-950/40 dark:text-amber-200">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <p>
                Chưa có bảng <code>daily_study_logs</code> trên Supabase. Hãy chạy đoạn SQL tạo bảng{" "}
                <code>daily_study_logs</code> &amp; hàm <code>upsert_daily_study_seconds</code> trong{" "}
                <code>supabase/schema.sql</code> để đồng bộ log thời gian học theo ngày của mọi học sinh.
              </p>
            </div>
          )}

          <div className="flex flex-col gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="text"
                value={studentSearch}
                onChange={(e) => setStudentSearch(e.target.value)}
                placeholder="Tìm tên, email hoặc lớp..."
                className="h-9 w-full rounded-xl border border-[var(--line)] bg-[var(--bg)] pl-9 pr-3 text-xs text-[var(--ink)] outline-none focus:border-indigo-400"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "exams", label: "Nhiều bài nhất" },
                  { id: "time", label: "Học lâu nhất" },
                  { id: "visits", label: "Truy cập nhiều nhất" },
                  { id: "avg", label: "Điểm TB cao" },
                  { id: "recent", label: "Mới hoạt động" },
                  { id: "name", label: "Tên A–Z" },
                ] as const
              ).map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStudentSort(s.id)}
                  className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-bold transition ${
                    studentSort === s.id
                      ? "bg-indigo-600 text-white"
                      : "bg-[var(--pill-bg)] text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {studentsLoading ? (
            <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-10 text-center text-sm text-[var(--muted)]">
              Đang tải dữ liệu học sinh...
            </div>
          ) : filteredStudents.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-[var(--line)] bg-[var(--surface)] px-6 py-12 text-center text-sm text-[var(--muted)]">
              Không tìm thấy học sinh phù hợp.
            </div>
          ) : (
            <div className="space-y-3">
              <div className="hidden text-[11px] font-bold uppercase tracking-wider text-[var(--muted)] lg:grid lg:grid-cols-[minmax(0,1fr)_96px_96px_112px_108px_92px_24px] lg:items-center lg:gap-3 lg:px-5 lg:pb-0.5">
                <span>Học sinh</span>
                <span className="text-center">Lượt</span>
                <span className="text-center">TG học</span>
                <span className="text-center">Bài đã làm</span>
                <span className="text-center">Điểm TB</span>
                <span className="text-center">Từ vựng</span>
                <span aria-hidden="true" />
              </div>
              {filteredStudents.map((st) => {
                const isExpanded = expandedStudentId === st.id;
                const lowAvg = st.avgScore !== null && st.avgScore < 5;
                return (
                  <article
                    key={st.id}
                    className="overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)] shadow-xs"
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedStudentId(isExpanded ? null : st.id)}
                      className="flex w-full cursor-pointer flex-col gap-3 p-4 text-left transition hover:bg-[var(--bg)]/60 sm:p-5 lg:grid lg:grid-cols-[minmax(0,1fr)_96px_96px_112px_108px_92px_24px] lg:items-center lg:gap-3"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-sm font-black text-white ${
                            st.role === "teacher" ? "bg-red-800" : "bg-indigo-600"
                          }`}
                        >
                          {st.fullName.trim().charAt(0).toUpperCase() || "H"}
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="truncate text-sm font-black text-[var(--ink)]">
                              {st.fullName}
                            </p>
                            <span className="rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 px-2 py-0.5 text-[10px] font-black leading-none tracking-wide text-white shadow-[0_2px_8px_rgba(245,158,11,0.4)] ring-1 ring-white/50">
                              2K12
                            </span>
                            {st.role === "teacher" && (
                              <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-bold text-red-700 dark:bg-red-950/60 dark:text-amber-300">
                                Quản trị
                              </span>
                            )}
                          </div>
                          <p className="truncate text-xs text-[var(--muted)]">
                            {st.email || "—"} · Truy cập gần nhất:{" "}
                            {formatDateTime(st.lastActiveAt || st.lastSeenAt)}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold lg:contents">
                        <span className="inline-flex items-center justify-center gap-1 rounded-full bg-cyan-50 px-2.5 py-1 text-xs font-bold text-cyan-700 tabular-nums lg:w-full lg:whitespace-nowrap dark:bg-cyan-950/60 dark:text-cyan-300">
                          <Eye className="h-3 w-3 shrink-0" /> {st.visitCount} lượt
                        </span>
                        <span className="inline-flex items-center justify-center gap-1 rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-bold text-indigo-700 tabular-nums lg:w-full lg:whitespace-nowrap dark:bg-indigo-950/60 dark:text-indigo-300">
                          <Clock className="h-3 w-3 shrink-0" /> {formatDurationVi(st.totalDurationSeconds)}
                        </span>
                        <span className="inline-flex items-center justify-center rounded-full bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700 tabular-nums lg:w-full lg:whitespace-nowrap dark:bg-blue-950/60 dark:text-blue-300">
                          {st.examCount} bài đã làm
                        </span>
                        <span
                          className={`inline-flex items-center justify-center rounded-full px-2.5 py-1 text-xs font-bold tabular-nums lg:w-full lg:whitespace-nowrap ${
                            st.avgScore === null
                              ? "bg-[var(--pill-bg)] text-[var(--muted)]"
                              : lowAvg
                              ? "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                              : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                          }`}
                        >
                          TB: {st.avgScore !== null ? `${st.avgScore}/10` : "—"}
                        </span>
                        <span className="inline-flex items-center justify-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 tabular-nums lg:w-full lg:whitespace-nowrap dark:bg-amber-950/60 dark:text-amber-300">
                          <Layers className="h-3 w-3 shrink-0" /> {st.masteredCards} từ
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="h-4 w-4 text-[var(--muted)] lg:justify-self-center" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-[var(--muted)] lg:justify-self-center" />
                        )}
                      </div>
                    </button>

                    {isExpanded && (() => {
                      const localDailyMap =
                        user && st.id === user.id ? getDailyStudyLog() : {};
                      const activeDailyMap: Record<string, number> = { ...st.activeDailyMap };
                      for (const [k, v] of Object.entries(localDailyMap)) {
                        if (v > (activeDailyMap[k] || 0)) activeDailyMap[k] = v;
                      }
                      const dailyLogs = buildDailyStudyLogs(st.attempts, activeDailyMap);
                      const maxDaySec = Math.max(
                        1,
                        ...dailyLogs.map((d) => d.totalSeconds)
                      );
                      const todayKey = getLocalDateKey();
                      const todayRow = dailyLogs.find((d) => d.dateKey === todayKey);

                      return (
                      <div className="space-y-4 border-t border-[var(--line)] bg-[var(--bg)]/60 p-4 sm:p-5">
                        <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-[var(--muted)]">
                          <span>Tổng TG học: <strong className="text-indigo-700 dark:text-indigo-300">{formatDurationVi(st.totalDurationSeconds)}</strong></span>
                          <span>·</span>
                          <span>Tiếng Anh: <strong className="text-[var(--ink)]">{st.englishCount}</strong></span>
                          <span>·</span>
                          <span>Toán: <strong className="text-[var(--ink)]">{st.mathCount}</strong></span>
                          <span>·</span>
                          <span>Đề thực chiến: <strong className="text-[var(--ink)]">{st.realExamCount}</strong></span>
                          <span>·</span>
                          <span>Cao nhất: <strong className="text-[var(--ink)]">{st.bestScore !== null ? `${st.bestScore}/10` : "—"}</strong></span>
                        </div>

                        {/* Daily Study Time Log */}
                        <div>
                          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                            <h4 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[var(--muted)]">
                              <CalendarDays className="h-3.5 w-3.5 text-indigo-600" /> Log thời gian học theo ngày
                            </h4>
                            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
                              <span className="rounded-full bg-[var(--surface)] px-2.5 py-0.5 text-[var(--ink)] ring-1 ring-[var(--line)]">
                                {dailyLogs.length} ngày có hoạt động
                              </span>
                              <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                                Hôm nay: {todayRow ? formatDurationVi(todayRow.totalSeconds) : "0 phút"}
                              </span>
                            </div>
                          </div>

                          {dailyLogs.length === 0 ? (
                            <p className="text-xs italic text-[var(--muted)]">
                              Chưa có log thời gian học theo ngày.
                            </p>
                          ) : (
                            <div className="max-h-60 space-y-1.5 overflow-y-auto pr-0.5">
                              {dailyLogs.slice(0, 30).map((day) => {
                                const pct = Math.max(
                                  6,
                                  Math.round((day.totalSeconds / maxDaySec) * 100)
                                );
                                return (
                                  <div
                                    key={day.dateKey}
                                    className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs"
                                  >
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                      <span className="font-bold text-[var(--ink)]">
                                        {day.label}
                                      </span>
                                      <div className="flex flex-wrap items-center gap-2 tabular-nums">
                                        {day.examCount > 0 && (
                                          <span className="text-[11px] font-semibold text-[var(--muted)]">
                                            {day.examCount} bài
                                            {day.engCount > 0 || day.mathCount > 0
                                              ? ` (${[
                                                  day.engCount > 0 ? `${day.engCount} Anh` : "",
                                                  day.mathCount > 0 ? `${day.mathCount} Toán` : "",
                                                ]
                                                  .filter(Boolean)
                                                  .join(", ")})`
                                              : ""}
                                          </span>
                                        )}
                                        {day.avgScore !== null && (
                                          <span
                                            className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                                              day.avgScore < 5
                                                ? "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                                                : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                                            }`}
                                          >
                                            TB {day.avgScore}/10
                                          </span>
                                        )}
                                        <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 font-extrabold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                                          <Clock className="h-3 w-3" /> {formatDurationVi(day.totalSeconds)}
                                        </span>
                                      </div>
                                    </div>
                                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--pill-bg)]">
                                      <div
                                        className="h-full rounded-full bg-indigo-500 transition-all"
                                        style={{ width: `${pct}%` }}
                                      />
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>

                        {/* Vocabulary Topic Breakdown */}
                        <div>
                          <h4 className="mb-2 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[var(--muted)]">
                            <Layers className="h-3.5 w-3.5 text-amber-600" /> Tiến độ từ vựng theo Topic
                          </h4>
                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                            {st.topicProgress.map((tp) => (
                              <div
                                key={tp.id}
                                className={`rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3 py-2 text-xs ${
                                  tp.done === 0 ? "opacity-60" : ""
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2 font-bold">
                                  <span className="truncate text-[var(--ink)]">{tp.title}</span>
                                  <span
                                    className={`shrink-0 tabular-nums ${
                                      tp.done > 0
                                        ? "text-emerald-700 dark:text-emerald-400"
                                        : "text-[var(--muted)]"
                                    }`}
                                  >
                                    {tp.done}/{tp.total} ({tp.pct}%)
                                  </span>
                                </div>
                                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[var(--pill-bg)]">
                                  <div
                                    className="h-full rounded-full bg-emerald-500 transition-all"
                                    style={{ width: `${tp.pct}%` }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Exam Attempt History with Start -> End Time & Duration */}
                        <div>
                          <h4 className="mb-2 flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[var(--muted)]">
                            <Clock className="h-3.5 w-3.5 text-blue-600" /> Lịch sử làm đề &amp; thời gian chi tiết
                          </h4>
                          {st.attempts.length === 0 ? (
                            <p className="text-xs italic text-[var(--muted)]">
                              Học sinh này chưa nộp bài nào.
                            </p>
                          ) : (
                            <div className="space-y-2">
                              {st.attempts.slice(0, 15).map((a) => {
                                const wrong = Math.max(0, a.totalCount - a.correctCount);
                                return (
                                  <div
                                    key={a.id}
                                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-3.5 py-2.5 text-xs"
                                  >
                                    <div className="min-w-0">
                                      <p className="truncate font-bold text-[var(--ink)]">
                                        {a.examTitle}
                                      </p>
                                      <p className="mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-[var(--muted)]">
                                        <span>
                                          Bắt đầu → Nộp:{" "}
                                          <strong className="font-semibold text-[var(--ink)]">
                                            {formatTimeRange(a.createdAt, a.durationSeconds)}
                                          </strong>
                                        </span>
                                        <span className="inline-flex items-center gap-1 font-semibold text-indigo-700 dark:text-indigo-300">
                                          <Clock className="h-3 w-3" /> Làm trong {formatDurationVi(a.durationSeconds)} ({formatClock(a.durationSeconds)})
                                        </span>
                                      </p>
                                    </div>
                                    <div className="flex items-center gap-2 font-bold tabular-nums">
                                      <span className="text-emerald-700 dark:text-emerald-300">
                                        {a.correctCount} đúng
                                      </span>
                                      <span className="text-rose-700 dark:text-rose-300">
                                        {wrong} sai
                                      </span>
                                      <span
                                        className={`rounded-full px-2.5 py-0.5 ${
                                          a.score < 5
                                            ? "bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300"
                                            : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                                        }`}
                                      >
                                        {a.score}/10
                                      </span>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </div>
                      );
                    })()}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Confirmation modal for clearing admin's own study data */}
      {mounted &&
        clearModalOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Xác nhận xóa dữ liệu học tập của các tài khoản quản trị"
          >
            <div
              className="animate-backdrop-fade absolute inset-0 bg-black/55 backdrop-blur-xs"
              onClick={() => {
                if (!clearingData) setClearModalOpen(false);
              }}
            />
            <div className="animate-sheet-up relative z-10 w-full max-w-md rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-2xl">
              <div className="flex items-start gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300">
                  <AlertTriangle className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-lg font-black text-[var(--ink)]">
                    Xóa toàn bộ dữ liệu học của các tài khoản quản trị?
                  </h2>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">
                    Thao tác này sẽ xóa toàn bộ <strong>lịch sử làm bài</strong> và{" "}
                    <strong>tiến độ flashcard</strong> của tất cả tài khoản quản trị (cả trên máy và Supabase). Dữ liệu của học sinh không bị ảnh hưởng.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-2">
                <button
                  type="button"
                  disabled={clearingData}
                  onClick={() => setClearModalOpen(false)}
                  className="cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--bg)] px-4 py-2 text-xs font-bold text-[var(--ink)] transition hover:bg-[var(--pill-bg)] disabled:opacity-60"
                >
                  Hủy
                </button>
                <button
                  type="button"
                  disabled={clearingData}
                  onClick={() => void handleClearAllAdminStudyData()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-rose-600 px-4 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-rose-700 disabled:opacity-60"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {clearingData ? "Đang xóa..." : "Xác nhận xóa"}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
