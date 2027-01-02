"use client";

import type {
  CommunityPost,
  ExamAttempt,
  UserProfile,
} from "@/types";
import { SAMPLE_POSTS } from "@/data/sampleData";
import { getSupabase } from "./supabase";

const KEYS = {
  user: "v10_user",
  mastered: "v10_flashcard_mastered",
  attempts: "v10_exam_attempts",
  answerSnapshots: "v10_exam_answer_snapshots",
  bookmarks: "v10_bookmarks",
  posts: "v10_community_posts",
  engProgress: "v10_eng_quiz_progress",
  dailyStudyLog: "v10_daily_study_log",
};

interface AnswerSnapshot {
  mcqAnswers?: Record<string, number>;
  textAnswers?: Record<string, string>;
}

function readSnapshots(): Record<string, AnswerSnapshot> {
  return readJSON<Record<string, AnswerSnapshot>>(KEYS.answerSnapshots, {});
}

function snapshotKey(examId: string, createdAt: string) {
  return `${examId}::${createdAt.slice(0, 16)}`;
}

export const PROGRESS_SYNC_EVENT = "v10-progress-synced";

function notifySynced() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(PROGRESS_SYNC_EVENT));
  }
}

function readJSON<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export function clearLocalProgress() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(KEYS.mastered);
    window.localStorage.removeItem(KEYS.attempts);
    window.localStorage.removeItem(KEYS.answerSnapshots);
    window.localStorage.removeItem(KEYS.bookmarks);
    window.localStorage.removeItem(KEYS.engProgress);
    window.localStorage.removeItem(KEYS.dailyStudyLog);
  } catch {}
  notifySynced();
}

export async function clearMyStudyData(userId?: string): Promise<{
  cloudCleared: boolean;
  error?: string;
}> {
  const sb = getSupabase();
  let cloudCleared = false;
  let error: string | undefined;

  if (sb && userId) {
    try {
      const [attRes, fcRes] = await Promise.all([
        sb.from("exam_attempts").delete().eq("user_id", userId),
        sb.from("flashcard_progress").delete().eq("user_id", userId),
        sb.from("daily_study_logs").delete().eq("user_id", userId),
      ]);
      if (attRes.error || fcRes.error) {
        error = attRes.error?.message || fcRes.error?.message;
      } else {
        cloudCleared = true;
      }
    } catch (e) {
      error = e instanceof Error ? e.message : "Lỗi xóa dữ liệu trên Supabase.";
    }
  }

  clearLocalProgress();
  return { cloudCleared, error };
}

export async function clearAllAdminStudyData(
  adminIds: string[],
  currentUserId?: string
): Promise<{
  cloudCleared: boolean;
  partialCurrentUserCleared: boolean;
  error?: string;
}> {
  const sb = getSupabase();
  let cloudCleared = false;
  let partialCurrentUserCleared = false;
  let error: string | undefined;

  const targetIds = Array.from(
    new Set([...adminIds, ...(currentUserId ? [currentUserId] : [])].filter(Boolean))
  );

  if (sb && targetIds.length > 0) {
    try {
      // 1. Prefer SECURITY DEFINER RPC when available
      const rpcRes = await sb.rpc("clear_all_admin_study_data");
      if (!rpcRes.error) {
        cloudCleared = true;
      } else {
        // 2. Fallback to direct DELETE using Teacher RLS policy
        const [attRes, fcRes] = await Promise.all([
          sb.from("exam_attempts").delete().in("user_id", targetIds),
          sb.from("flashcard_progress").delete().in("user_id", targetIds),
          sb.from("daily_study_logs").delete().in("user_id", targetIds),
        ]);
        if (!attRes.error && !fcRes.error) {
          cloudCleared = true;
        } else {
          error = attRes.error?.message || fcRes.error?.message || rpcRes.error.message;
          // Ensure current admin's own data is still cleared if RLS only allows own rows
          if (currentUserId) {
            const [ownAtt, ownFc] = await Promise.all([
              sb.from("exam_attempts").delete().eq("user_id", currentUserId),
              sb.from("flashcard_progress").delete().eq("user_id", currentUserId),
              sb.from("daily_study_logs").delete().eq("user_id", currentUserId),
            ]);
            if (!ownAtt.error && !ownFc.error) {
              partialCurrentUserCleared = true;
            }
          }
        }
      }
    } catch (e) {
      error = e instanceof Error ? e.message : "Lỗi xóa dữ liệu trên Supabase.";
    }
  }

  clearLocalProgress();
  return { cloudCleared, partialCurrentUserCleared, error };
}

export function getSavedUser(): UserProfile | null {
  return readJSON<UserProfile | null>(KEYS.user, null);
}

export function saveUser(user: UserProfile | null) {
  if (!user) {
    if (typeof window !== "undefined") window.localStorage.removeItem(KEYS.user);
    return;
  }
  writeJSON(KEYS.user, user);
}

/**
 * Pulls all progress (flashcards, exam attempts, bookmarks, English quiz progress)
 * from Supabase and merges with localStorage so switching browsers keeps everything.
 */
export async function syncProgressFromCloud(userId: string): Promise<void> {
  const sb = getSupabase();
  if (!sb || !userId) return;

  try {
    // 1. Flashcard mastered progress
    const { data: fcRows } = await sb
      .from("flashcard_progress")
      .select("card_id, status")
      .eq("user_id", userId);

    if (Array.isArray(fcRows)) {
      const cloudMastered = new Set(
        fcRows.filter((r) => r.status === "mastered").map((r) => String(r.card_id))
      );
      const localMastered = getMasteredCards();
      const cloudOnlySet = new Set(cloudMastered);
      // Merge: keep cloud mastered cards; if local has extra mastered cards, push them up
      const toPush = localMastered.filter((id) => !cloudOnlySet.has(id));
      if (toPush.length > 0) {
        await sb.from("flashcard_progress").upsert(
          toPush.map((card_id) => ({
            user_id: userId,
            card_id,
            status: "mastered",
            updated_at: new Date().toISOString(),
          })),
          { onConflict: "user_id,card_id" }
        );
        toPush.forEach((id) => cloudMastered.add(id));
      }
      writeJSON(KEYS.mastered, Array.from(cloudMastered));
    }

    // 2. Exam attempts
    const { data: attemptRows } = await sb
      .from("exam_attempts")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (Array.isArray(attemptRows)) {
      const existingLocal = getAttempts();
      const snapshots = readSnapshots();
      const mapped: ExamAttempt[] = attemptRows.map((r) => {
        const id = String(r.id);
        const examId = String(r.exam_id);
        const createdAt = String(r.created_at);
        const localMatch = existingLocal.find(
          (a) =>
            a.id === id ||
            (a.examId === examId &&
              a.score === Number(r.score) &&
              a.createdAt.slice(0, 16) === createdAt.slice(0, 16))
        );
        const snap =
          snapshots[id] ||
          (localMatch ? snapshots[localMatch.id] : undefined) ||
          snapshots[snapshotKey(examId, createdAt)];
        return {
          id,
          examId,
          examTitle: String(r.exam_title),
          subject: r.subject === "toan" ? "toan" : "anh",
          score: Number(r.score),
          correctCount: Number(r.correct_count),
          totalCount: Number(r.total_count),
          wrongQuestionIds: Array.isArray(r.wrong_question_ids)
            ? r.wrong_question_ids.map(String)
            : [],
          durationSeconds: Number(r.duration_seconds || 0),
          createdAt,
          mcqAnswers: snap?.mcqAnswers ?? localMatch?.mcqAnswers,
          textAnswers: snap?.textAnswers ?? localMatch?.textAnswers,
        };
      });
      writeJSON(KEYS.attempts, mapped);
    }

    // 3. Bookmarks & English quiz progress (stored in user_metadata — no extra SQL table needed)
    const { data: userRes } = await sb.auth.getUser();
    const meta = (userRes.user?.user_metadata || {}) as {
      bookmarks?: string[];
      eng_progress?: Record<string, number>;
    };

    const mergedBookmarks = Array.from(
      new Set([...(Array.isArray(meta.bookmarks) ? meta.bookmarks : []), ...getBookmarks()])
    );
    writeJSON(KEYS.bookmarks, mergedBookmarks);

    const mergedEng: Record<string, number> = {
      ...(meta.eng_progress && typeof meta.eng_progress === "object" ? meta.eng_progress : {}),
      ...getEnglishProgress(),
    };
    writeJSON(KEYS.engProgress, mergedEng);

    // 4. Daily study logs (merge cloud + local by max seconds per dateKey)
    const { data: logRows, error: logErr } = await sb
      .from("daily_study_logs")
      .select("date_key, active_seconds")
      .eq("user_id", userId);
    if (!logErr && Array.isArray(logRows)) {
      const localLogs = getDailyStudyLog();
      const mergedLogs: Record<string, number> = { ...localLogs };
      for (const row of logRows) {
        const k = String(row.date_key || "");
        const sec = Number(row.active_seconds || 0);
        if (k && sec > (mergedLogs[k] || 0)) {
          mergedLogs[k] = sec;
        }
      }
      writeJSON(KEYS.dailyStudyLog, mergedLogs);
    }

    notifySynced();
  } catch {
    // Keep local cache silently if offline
  }
}

async function syncMetadataToCloud(patch: {
  bookmarks?: string[];
  eng_progress?: Record<string, number>;
}) {
  const sb = getSupabase();
  if (!sb) return;
  try {
    const { data } = await sb.auth.getSession();
    if (!data.session?.user) return;
    await sb.auth.updateUser({ data: patch });
  } catch {}
}

export function getMasteredCards(): string[] {
  return readJSON<string[]>(KEYS.mastered, []);
}

export function toggleMasteredCard(cardId: string, force?: boolean): string[] {
  const set = new Set(getMasteredCards());
  const shouldHave = force !== undefined ? force : !set.has(cardId);
  if (shouldHave) set.add(cardId);
  else set.delete(cardId);
  const next = Array.from(set);
  writeJSON(KEYS.mastered, next);

  // Sync to Supabase in background
  const sb = getSupabase();
  if (sb) {
    sb.auth.getSession().then(({ data }) => {
      const uid = data.session?.user?.id;
      if (!uid) return;
      sb.from("flashcard_progress")
        .upsert(
          {
            user_id: uid,
            card_id: cardId,
            status: shouldHave ? "mastered" : "learning",
            updated_at: new Date().toISOString(),
          },
          { onConflict: "user_id,card_id" }
        )
        .then(() => {});
    });
  }

  return next;
}

export function getAttempts(): ExamAttempt[] {
  return readJSON<ExamAttempt[]>(KEYS.attempts, []);
}

export function saveAttempt(attempt: ExamAttempt): ExamAttempt[] {
  if (attempt.mcqAnswers || attempt.textAnswers) {
    const snaps = readSnapshots();
    const entry: AnswerSnapshot = {
      mcqAnswers: attempt.mcqAnswers,
      textAnswers: attempt.textAnswers,
    };
    snaps[attempt.id] = entry;
    snaps[snapshotKey(attempt.examId, attempt.createdAt)] = entry;
    writeJSON(KEYS.answerSnapshots, snaps);
  }
  const next = [attempt, ...getAttempts()];
  writeJSON(KEYS.attempts, next);
  notifySynced();

  // Sync to Supabase in background
  const sb = getSupabase();
  if (sb) {
    sb.auth.getSession().then(({ data }) => {
      const uid = data.session?.user?.id;
      if (!uid) return;
      sb.from("exam_attempts")
        .insert({
          user_id: uid,
          exam_id: attempt.examId,
          exam_title: attempt.examTitle,
          subject: attempt.subject,
          score: attempt.score,
          correct_count: attempt.correctCount,
          total_count: attempt.totalCount,
          wrong_question_ids: attempt.wrongQuestionIds,
          duration_seconds: attempt.durationSeconds,
        })
        .then(() => {});
    });
  }

  return next;
}

export async function updateAttemptScore(
  attemptId: string,
  score: number,
  correctCount?: number
): Promise<ExamAttempt[]> {
  const clamped = Math.min(10, Math.max(0, Math.round(score * 100) / 100));
  const current = getAttempts();
  let updatedAttempt: ExamAttempt | null = null;
  const next = current.map((a) => {
    if (a.id === attemptId) {
      updatedAttempt = {
        ...a,
        score: clamped,
        correctCount:
          typeof correctCount === "number" ? correctCount : a.correctCount,
      };
      return updatedAttempt;
    }
    return a;
  });
  writeJSON(KEYS.attempts, next);
  notifySynced();

  const sb = getSupabase();
  if (sb && updatedAttempt) {
    const target: ExamAttempt = updatedAttempt;
    try {
      const { data: sessionData } = await sb.auth.getSession();
      const uid = sessionData.session?.user?.id;
      if (uid) {
        const isUuid =
          /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
            attemptId
          );
        const patch =
          typeof correctCount === "number"
            ? { score: clamped, correct_count: correctCount }
            : { score: clamped };

        let targetRowId: string | null = isUuid ? attemptId : null;
        if (!targetRowId) {
          const { data: rows } = await sb
            .from("exam_attempts")
            .select("id, created_at")
            .eq("user_id", uid)
            .eq("exam_id", target.examId)
            .order("created_at", { ascending: false })
            .limit(5);
          if (rows && rows.length > 0) {
            const match =
              rows.find(
                (r) =>
                  String(r.created_at).slice(0, 16) ===
                  target.createdAt.slice(0, 16)
              ) || rows[0];
            targetRowId = String(match.id);
          }
        }

        let updatedOk = false;
        if (targetRowId) {
          const { data: updData, error: updErr } = await sb
            .from("exam_attempts")
            .update(patch)
            .eq("id", targetRowId)
            .eq("user_id", uid)
            .select("id");
          if (!updErr && updData && updData.length > 0) {
            updatedOk = true;
          }
        }

        // Fallback when UPDATE RLS policy is missing: delete old row + insert updated row
        if (!updatedOk) {
          if (targetRowId) {
            await sb
              .from("exam_attempts")
              .delete()
              .eq("id", targetRowId)
              .eq("user_id", uid);
          }
          await sb.from("exam_attempts").insert({
            user_id: uid,
            exam_id: target.examId,
            exam_title: target.examTitle,
            subject: target.subject,
            score: clamped,
            correct_count:
              typeof correctCount === "number" ? correctCount : target.correctCount,
            total_count: target.totalCount,
            wrong_question_ids: target.wrongQuestionIds,
            duration_seconds: target.durationSeconds,
          });
        }
      }
    } catch {
      // Keep local update if offline
    }
  }

  return next;
}

export function getBookmarks(): string[] {
  return readJSON<string[]>(KEYS.bookmarks, []);
}

export function toggleBookmark(questionId: string): string[] {
  const set = new Set(getBookmarks());
  if (set.has(questionId)) set.delete(questionId);
  else set.add(questionId);
  const next = Array.from(set);
  writeJSON(KEYS.bookmarks, next);
  syncMetadataToCloud({ bookmarks: next });
  return next;
}

export function getCommunityPosts(): CommunityPost[] {
  const saved = readJSON<CommunityPost[] | null>(KEYS.posts, null);
  if (saved && saved.length) return saved;
  return SAMPLE_POSTS;
}

export function saveCommunityPosts(posts: CommunityPost[]) {
  writeJSON(KEYS.posts, posts);
}

export function getEnglishProgress(): Record<string, number> {
  return readJSON<Record<string, number>>(KEYS.engProgress, {});
}

export function saveEnglishAnswer(
  questionId: string,
  optionIdx: number
): Record<string, number> {
  const next = { ...getEnglishProgress(), [questionId]: optionIdx };
  writeJSON(KEYS.engProgress, next);
  syncMetadataToCloud({ eng_progress: next });
  return next;
}

export function clearEnglishSkillProgress(questionIds: string[]): Record<string, number> {
  const cur = { ...getEnglishProgress() };
  questionIds.forEach((id) => delete cur[id]);
  writeJSON(KEYS.engProgress, cur);
  syncMetadataToCloud({ eng_progress: cur });
  return cur;
}

export function getLocalDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getDailyStudyLog(): Record<string, number> {
  return readJSON<Record<string, number>>(KEYS.dailyStudyLog, {});
}

async function syncDailyStudyToCloud(
  dateKey: string,
  totalSeconds: number,
  addSeconds: number,
  userId?: string
): Promise<void> {
  const sb = getSupabase();
  const saved = getSavedUser();
  const uid = userId || (saved?.mode === "supabase" ? saved.id : undefined);
  if (!sb || !uid || uid.startsWith("local-")) return;
  try {
    const rpcRes = await sb.rpc("upsert_daily_study_seconds", {
      p_date_key: dateKey,
      p_add_seconds: addSeconds,
    });
    if (
      rpcRes.error &&
      (rpcRes.error.code === "PGRST202" || /does not exist|not find the function/i.test(rpcRes.error.message))
    ) {
      await sb.from("daily_study_logs").upsert(
        {
          user_id: uid,
          date_key: dateKey,
          active_seconds: totalSeconds,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "user_id,date_key" }
      );
    }
  } catch {
    // Table/RPC may not be migrated yet; local log still works
  }
}

export function addDailyStudySeconds(
  seconds: number,
  userId?: string
): Record<string, number> {
  const add = Math.max(0, Math.round(seconds));
  if (!add) return getDailyStudyLog();
  const cur = getDailyStudyLog();
  const key = getLocalDateKey();
  const nextTotal = (cur[key] || 0) + add;
  const next = { ...cur, [key]: nextTotal };
  writeJSON(KEYS.dailyStudyLog, next);
  void syncDailyStudyToCloud(key, nextTotal, add, userId);
  return next;
}
