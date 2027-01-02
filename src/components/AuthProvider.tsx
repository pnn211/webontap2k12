"use client";

import { createContext, useContext, useEffect, useState } from "react";
import type { UserProfile } from "@/types";
import { getSupabase, isSupabaseConfigured } from "@/lib/supabase";
import {
  addDailyStudySeconds,
  clearLocalProgress,
  getSavedUser,
  saveUser,
  syncProgressFromCloud,
} from "@/lib/storage";

interface AuthCtxValue {
  user: UserProfile | null;
  loading: boolean;
  loginWithEmail: (email: string, password: string, fullName?: string) => Promise<{ error?: string }>;
  signUpWithEmail: (email: string, password: string, fullName: string) => Promise<{ error?: string }>;
  loginWithGoogle: (nextPath?: string) => Promise<{ error?: string }>;
  requestPasswordReset: (email: string) => Promise<{ error?: string }>;
  updatePassword: (newPassword: string) => Promise<{ error?: string }>;
  logout: () => Promise<void>;
  isSupabaseReady: boolean;
}

const AuthCtx = createContext<AuthCtxValue | null>(null);

function normalizeLoginEmail(identifier: string) {
  const clean = identifier.trim().toLowerCase();
  if (!clean) return "";
  if (clean.includes("@")) return clean;
  return `${clean}@webontap2k12.app`;
}

async function trackVisit(
  sb: NonNullable<ReturnType<typeof getSupabase>>,
  userId: string,
  force = false
) {
  if (typeof window === "undefined" || !userId) return;
  const flagKey = `v10_visit_recorded_${userId}`;
  if (!force) {
    try {
      if (window.sessionStorage.getItem(flagKey) === "1") return;
      window.sessionStorage.setItem(flagKey, "1");
    } catch {}
  } else {
    try {
      window.sessionStorage.setItem(flagKey, "1");
    } catch {}
  }
  try {
    await sb.rpc("record_my_visit");
  } catch {
    // RPC not migrated yet — fail silently so login is never blocked
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const cached = getSavedUser();
    if (cached) {
      setUser(cached);
      setLoading(false);
    }

    const sb = getSupabase();
    if (!sb) {
      setLoading(false);
      return;
    }

    sb.auth.getSession().then(async ({ data }) => {
      const u = data.session?.user;
      if (!u) {
        saveUser(null);
        setUser(null);
        setLoading(false);
        return;
      }

      const googleName =
        (typeof u.user_metadata?.full_name === "string" && u.user_metadata.full_name) ||
        (typeof u.user_metadata?.name === "string" && u.user_metadata.name) ||
        u.email?.split("@")[0] ||
        "Học sinh";
      const fallbackProfile: UserProfile = {
        id: u.id,
        email: u.email || "",
        fullName: cached?.fullName || googleName,
        className: cached?.className || "2K12",
        role: cached?.role || "student",
        mode: "supabase",
      };
      setUser(fallbackProfile);
      setLoading(false);

      const { data: prof } = await sb
        .from("profiles")
        .select("full_name, class_name, role")
        .eq("id", u.id)
        .maybeSingle();
      if (!prof && u.email) {
        await sb.from("profiles").upsert({
          id: u.id,
          email: u.email.toLowerCase(),
          full_name: googleName,
          class_name: "2K12",
          role: "student",
        });
      }
      const resolved: UserProfile = {
        id: u.id,
        email: u.email || "",
        fullName: prof?.full_name || googleName,
        className: prof?.class_name || "2K12",
        role: prof?.role === "teacher" ? "teacher" : "student",
        mode: "supabase",
      };
      setUser(resolved);
      saveUser(resolved);
      void syncProgressFromCloud(u.id);
      void trackVisit(sb, u.id);
    });
    const { data: listener } = sb.auth.onAuthStateChange(async (event, session) => {
      const u = session?.user;
      if (!u) {
        saveUser(null);
        setUser(null);
        return;
      }
      const googleName =
        (typeof u.user_metadata?.full_name === "string" && u.user_metadata.full_name) ||
        (typeof u.user_metadata?.name === "string" && u.user_metadata.name) ||
        u.email?.split("@")[0] ||
        "Học sinh";
      const { data: prof } = await sb
        .from("profiles")
        .select("full_name, class_name, role")
        .eq("id", u.id)
        .maybeSingle();
      if (!prof && u.email) {
        await sb.from("profiles").upsert({
          id: u.id,
          email: u.email.toLowerCase(),
          full_name: googleName,
          class_name: "2K12",
          role: "student",
        });
      }
      const resolved: UserProfile = {
        id: u.id,
        email: u.email || "",
        fullName: prof?.full_name || googleName,
        className: prof?.class_name || "2K12",
        role: prof?.role === "teacher" ? "teacher" : "student",
        mode: "supabase",
      };
      setUser(resolved);
      saveUser(resolved);
      if (event === "SIGNED_IN") {
        void syncProgressFromCloud(u.id);
        void trackVisit(sb, u.id, true);
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const userId = user?.id;
  useEffect(() => {
    if (!userId) return;
    // Record initial presence once per session per day (avoids double-counting on profile re-renders)
    if (typeof document !== "undefined" && document.visibilityState === "visible") {
      const todayKey = new Date().toISOString().slice(0, 10);
      const pingKey = `v10_daily_ping_${userId}_${todayKey}`;
      try {
        if (window.sessionStorage.getItem(pingKey) !== "1") {
          window.sessionStorage.setItem(pingKey, "1");
          addDailyStudySeconds(10, userId);
        }
      } catch {
        // ignore storage errors
      }
    }
    const timer = window.setInterval(() => {
      if (typeof document !== "undefined" && document.visibilityState === "visible") {
        addDailyStudySeconds(30, userId);
      }
    }, 30_000);
    return () => window.clearInterval(timer);
  }, [userId]);

  async function loginWithEmail(email: string, password: string) {
    const raw = email.trim().toLowerCase();
    const cleanEmail = normalizeLoginEmail(email);
    if (!cleanEmail || !password) return { error: "Vui lòng nhập đầy đủ Email/Tên đăng nhập và mật khẩu." };

    const sb = getSupabase();
    if (!sb) {
      const displayName = raw.includes("@") ? raw.split("@")[0] : email.trim();
      const localUser: UserProfile = {
        id: `local-${cleanEmail}`,
        email: cleanEmail,
        fullName: displayName,
        className: "2K12",
        role:
          cleanEmail.startsWith("admin") ||
          cleanEmail.startsWith("gv") ||
          cleanEmail === "ltkabc09@webontap2k12.app"
            ? "teacher"
            : "student",
        mode: "local",
      };
      saveUser(localUser);
      setUser(localUser);
      return {};
    }

    const { data, error } = await sb.auth.signInWithPassword({
      email: cleanEmail,
      password,
    });
    if (error) return { error: error.message };
    if (data.user) {
      const { data: prof } = await sb
        .from("profiles")
        .select("full_name, class_name, role")
        .eq("id", data.user.id)
        .maybeSingle();
      setUser({
        id: data.user.id,
        email: data.user.email || cleanEmail,
        fullName: prof?.full_name || cleanEmail.split("@")[0],
        className: prof?.class_name || "10C09",
        role: prof?.role === "teacher" ? "teacher" : "student",
        mode: "supabase",
      });
      void syncProgressFromCloud(data.user.id);
      void trackVisit(sb, data.user.id, true);
    }
    return {};
  }

  async function signUpWithEmail(email: string, password: string, fullName: string) {
    const cleanEmail = email.trim().toLowerCase();
    const cleanName = fullName.trim();
    if (!cleanEmail || !password || !cleanName) {
      return { error: "Vui lòng nhập Họ tên, Email và mật khẩu." };
    }
    if (password.length < 6) {
      return { error: "Mật khẩu cần tối thiểu 6 ký tự." };
    }

    const sb = getSupabase();
    if (!sb) {
      const localUser: UserProfile = {
        id: `local-${cleanEmail}`,
        email: cleanEmail,
        fullName: cleanName,
        className: "2K12",
        role: "student",
        mode: "local",
      };
      saveUser(localUser);
      setUser(localUser);
      return {};
    }

    const { data, error } = await sb.auth.signUp({ email: cleanEmail, password });
    if (error) return { error: error.message };
    if (data.user) {
      await sb.from("profiles").upsert({
        id: data.user.id,
        email: cleanEmail,
        full_name: cleanName,
        class_name: "2K12",
        role: "student",
      });
      setUser({
        id: data.user.id,
        email: cleanEmail,
        fullName: cleanName,
        className: "2K12",
        role: "student",
        mode: "supabase",
      });
      void trackVisit(sb, data.user.id, true);
    }
    return {};
  }

  async function loginWithGoogle(nextPath?: string) {
    const sb = getSupabase();
    if (!sb) {
      return { error: "Chế độ xem thử chưa kết nối Supabase nên không dùng được đăng nhập Google." };
    }
    const safeNext =
      nextPath && nextPath.startsWith("/") && !nextPath.startsWith("//") && nextPath !== "/"
        ? `?next=${encodeURIComponent(nextPath)}`
        : "";
    const redirectTo =
      typeof window !== "undefined" ? `${window.location.origin}/login${safeNext}` : undefined;
    const { error } = await sb.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo },
    });
    if (error) return { error: error.message };
    return {};
  }

  async function requestPasswordReset(email: string) {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail) return { error: "Vui lòng nhập Email tài khoản của bạn." };

    const sb = getSupabase();
    if (!sb) {
      return { error: "Chế độ xem thử chưa kết nối Supabase nên không gửi được email." };
    }

    const redirectTo =
      typeof window !== "undefined" ? `${window.location.origin}/doi-mat-khau` : undefined;
    const { error } = await sb.auth.resetPasswordForEmail(cleanEmail, { redirectTo });
    if (error) return { error: error.message };
    return {};
  }

  async function updatePassword(newPassword: string) {
    if (!newPassword || newPassword.length < 6) {
      return { error: "Mật khẩu mới cần tối thiểu 6 ký tự." };
    }

    const sb = getSupabase();
    if (!sb) {
      return { error: "Chế độ xem thử chưa kết nối Supabase nên không đổi được mật khẩu." };
    }

    const { error } = await sb.auth.updateUser({ password: newPassword });
    if (error) return { error: error.message };
    return {};
  }

  async function logout() {
    const sb = getSupabase();
    if (sb) await sb.auth.signOut();
    saveUser(null);
    clearLocalProgress();
    setUser(null);
  }

  return (
    <AuthCtx.Provider
      value={{
        user,
        loading,
        loginWithEmail,
        signUpWithEmail,
        loginWithGoogle,
        requestPasswordReset,
        updatePassword,
        logout,
        isSupabaseReady: isSupabaseConfigured,
      }}
    >
      {children}
    </AuthCtx.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
