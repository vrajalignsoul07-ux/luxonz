"use client";

import { createContext, useCallback, useMemo, useState, useSyncExternalStore } from "react";
import type { AuthMode, AuthUser } from "@/types/auth.types";
import { logoutAccount } from "@/lib/api/auth";

const USER_STORAGE_KEY = "luxonz-auth-user";
const TOKEN_STORAGE_KEY = "luxonz-auth-token";
const AUTH_EVENT = "luxonz:auth-updated";

export interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isModalOpen: boolean;
  modalMode: AuthMode;
  openModal: (mode?: AuthMode) => void;
  closeModal: () => void;
  setSession: (user: AuthUser, token?: string | null) => void;
  logout: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextValue | null>(null);

function subscribe(callback: () => void) {
  window.addEventListener(AUTH_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(AUTH_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function readStoredUser(): string {
  try {
    return window.localStorage.getItem(USER_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function readStoredToken(): string {
  try {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const rawUser = useSyncExternalStore(subscribe, readStoredUser, () => "");
  const rawToken = useSyncExternalStore(subscribe, readStoredToken, () => "");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<AuthMode>("login");

  const user = useMemo<AuthUser | null>(() => {
    if (!rawUser) return null;
    try {
      return JSON.parse(rawUser) as AuthUser;
    } catch {
      return null;
    }
  }, [rawUser]);

  const token = rawToken || null;

  const openModal = useCallback((mode: AuthMode = "login") => {
    setModalMode(mode);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const setSession = useCallback((nextUser: AuthUser, nextToken?: string | null) => {
    try {
      window.localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
      if (nextToken) {
        window.localStorage.setItem(TOKEN_STORAGE_KEY, nextToken);
      }
      window.dispatchEvent(new Event(AUTH_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutAccount(token);
    } finally {
      try {
        window.localStorage.removeItem(USER_STORAGE_KEY);
        window.localStorage.removeItem(TOKEN_STORAGE_KEY);
        window.dispatchEvent(new Event(AUTH_EVENT));
      } catch {
        // Ignore storage errors
      }
    }
  }, [token]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user),
      isModalOpen,
      modalMode,
      openModal,
      closeModal,
      setSession,
      logout,
    }),
    [user, token, isModalOpen, modalMode, openModal, closeModal, setSession, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
