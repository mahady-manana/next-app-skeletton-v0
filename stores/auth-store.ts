import { create } from "zustand";
import { signIn, signOut } from "next-auth/react";
import type { SessionUser } from "@/types/user";

interface RegisterInput {
  name: string;
  email: string;
  password: string;
}

interface AuthState {
  user: SessionUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  register: (input: RegisterInput) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  refreshSession: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  login: async (email, password) => {
    set({ isLoading: true });
    const result = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (result?.error) {
      set({ isLoading: false });
      return { ok: false, error: result.error };
    }

    await useAuthStore.getState().refreshSession();
    set({ isLoading: false });
    return { ok: true };
  },
  register: async ({ name, email, password }) => {
    set({ isLoading: true });
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });
      const result: { success: boolean; message?: string } =
        await response.json();
      if (!response.ok || !result.success) {
        set({ isLoading: false });
        return { ok: false, error: result.message || "Registration failed" };
      }
      set({ isLoading: false });
      return { ok: true };
    } catch {
      set({ isLoading: false });
      return { ok: false, error: "Registration failed" };
    }
  },
  logout: async () => {
    set({ isLoading: true });
    await signOut({ redirect: false });
    set({ user: null, isAuthenticated: false, isLoading: false });
  },
  refreshSession: async () => {
    try {
      const response = await fetch("/api/auth/session");
      if (!response.ok) {
        set({ user: null, isAuthenticated: false });
        return;
      }
      const result: { success: boolean; data?: { user: SessionUser } } =
        await response.json();
      if (!result.success || !result.data?.user) {
        set({ user: null, isAuthenticated: false });
        return;
      }
      set({ user: result.data.user, isAuthenticated: true });
    } catch {
      set({ user: null, isAuthenticated: false });
    }
  },
}));
