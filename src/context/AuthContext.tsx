"use client";

import { createContext, useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import type { AuthMode, AuthUser } from "@/types/auth.types";
import AuthModal from "@/components/auth/AuthModal";
import { claimGuestItems } from "@/lib/shoppingStorage";
import { logoutAccount } from "@/lib/api/auth";

const USER_STORAGE_KEY = "luxonz-auth-user";
const TOKEN_STORAGE_KEY = "luxonz-auth-token";
const AUTH_EVENT = "luxonz:auth-updated";

const REVOKE_KEY = "luxonz-session-revoked:";

function clearSession() {
  sessionStorage.removeItem(USER_STORAGE_KEY);
  sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  window.dispatchEvent(new Event(AUTH_EVENT));
}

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
    return window.sessionStorage.getItem(USER_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function readStoredToken(): string {
  try {
    return window.sessionStorage.getItem(TOKEN_STORAGE_KEY) ?? "";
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
    if (!rawUser || !rawToken) return null;
    try {
      return JSON.parse(rawUser) as AuthUser;
    } catch {
      return null;
    }
  }, [rawUser, rawToken]);

  const token = rawToken || null;

  useEffect(() => {
    if (!user) return;
    function onStorage(event: StorageEvent) {
      if (!event.key || event.key === REVOKE_KEY + user?.id) clearSession();
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, [user]);

  const openModal = useCallback((mode: AuthMode = "login") => {
    setModalMode(mode);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const setSession = useCallback((nextUser: AuthUser, nextToken?: string | null) => {
    try {
      if (!nextToken) throw new Error("Missing session.");
      if (!readStoredUser()) claimGuestItems(nextUser.id);
      else if (readStoredToken() !== nextToken) {
        localStorage.setItem(REVOKE_KEY + nextUser.id, crypto.randomUUID());
      }
      window.localStorage.removeItem(USER_STORAGE_KEY);
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
      window.sessionStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
      window.sessionStorage.setItem(TOKEN_STORAGE_KEY, nextToken);
      window.dispatchEvent(new Event(AUTH_EVENT));
    } catch {
      throw new Error("Enable browser storage to sign in.");
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await logoutAccount(token);
    } finally {
      try {
        clearSession();
        if (user) localStorage.setItem(REVOKE_KEY + user.id, crypto.randomUUID());
      } catch {
        // Ignore storage errors
      }
    }
  }, [token, user]);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      isModalOpen,
      modalMode,
      openModal,
      closeModal,
      setSession,
      logout,
    }),
    [user, token, isModalOpen, modalMode, openModal, closeModal, setSession, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
      <AuthModal open={isModalOpen} initialMode={modalMode} onClose={closeModal} />
    </AuthContext.Provider>
  );
}
