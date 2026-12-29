"use client";

import type {
  AuthResponse,
  AuthUser,
  ForgotPasswordPayload,
  LoginPayload,
  OtpRequestPayload,
  OtpVerifyPayload,
  RegisterPayload,
} from "@/types/auth.types";
import { apiClient } from "./client";

export const hasAuthApi = Boolean(apiClient.baseUrl);
const hasApiBase = hasAuthApi;
const LOCAL_ACCOUNTS_KEY = "luxonz-auth-accounts";

interface LocalAccount {
  user: AuthUser;
  salt: string;
  passwordHash: string;
}

function readLocalAccounts(): LocalAccount[] {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(LOCAL_ACCOUNTS_KEY) ?? "[]");
    return Array.isArray(value) ? value as LocalAccount[] : [];
  } catch {
    return [];
  }
}

function toBase64(bytes: Uint8Array): string {
  return btoa(Array.from(bytes, (byte) => String.fromCharCode(byte)).join(""));
}

function createLocalToken(): string {
  return toBase64(window.crypto.getRandomValues(new Uint8Array(24)));
}

async function hashPassword(password: string, salt: string): Promise<string> {
  const digest = await window.crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(`${salt}:${password}`)
  );
  return toBase64(new Uint8Array(digest));
}

export async function loginWithPassword(payload: LoginPayload): Promise<AuthResponse> {
  if (!hasApiBase) {
    const email = payload.email.trim().toLowerCase();
    const account = readLocalAccounts().find((item) => item.user.email.toLowerCase() === email);
    if (!account || await hashPassword(payload.password, account.salt) !== account.passwordHash) {
      throw new Error("Email or password is incorrect.");
    }
    return { user: account.user, token: createLocalToken(), message: "You’re signed in." };
  }
  return apiClient.post<AuthResponse>("/auth/login", payload);
}

export async function requestLoginOtp(payload: OtpRequestPayload): Promise<AuthResponse> {
  if (!hasApiBase) {
    const exists = readLocalAccounts().some(
      (item) => item.user.email.toLowerCase() === payload.email.trim().toLowerCase()
    );
    if (!exists) throw new Error("No account was found for this email address.");
    return { message: "Email verification is unavailable until an authentication service is connected. Sign in with your password." };
  }
  return apiClient.post<AuthResponse>("/auth/otp/request", payload);
}

export async function verifyLoginOtp(payload: OtpVerifyPayload): Promise<AuthResponse> {
  if (!hasApiBase) {
    throw new Error("Email verification is unavailable until an authentication service is connected. Sign in with your password.");
  }
  return apiClient.post<AuthResponse>("/auth/otp/verify", payload);
}

export async function registerAccount(payload: RegisterPayload): Promise<AuthResponse> {
  if (!hasApiBase) {
    const email = payload.email.trim().toLowerCase();
    const accounts = readLocalAccounts();
    if (accounts.some((item) => item.user.email.toLowerCase() === email)) {
      throw new Error("An account with this email already exists. Please sign in.");
    }
    const salt = createLocalToken();
    const user: AuthUser = {
      id: window.crypto.randomUUID(),
      firstName: payload.firstName.trim(),
      lastName: payload.lastName.trim(),
      email,
      phone: payload.phone,
      ringSize: payload.ringSize,
      metalPref: payload.metalPref,
      dateOfBirth: payload.dateOfBirth,
      gender: payload.gender,
      relationshipStatus: payload.relationshipStatus,
    };
    accounts.push({ user, salt, passwordHash: await hashPassword(payload.password, salt) });
    window.localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(accounts));
    return { user, token: createLocalToken(), message: "Your account is ready." };
  }
  return apiClient.post<AuthResponse>("/auth/register", payload);
}

export async function requestPasswordReset(
  payload: ForgotPasswordPayload
): Promise<AuthResponse> {
  if (!hasApiBase) {
    const exists = readLocalAccounts().some(
      (item) => item.user.email.toLowerCase() === payload.email.trim().toLowerCase()
    );
    return {
      message: exists
        ? "Password reset requires a connected email service."
        : "No account was found for this email address.",
    };
  }
  return apiClient.post<AuthResponse>("/auth/forgot-password", payload);
}

export function deleteLocalAccount(email: string): void {
  const normalizedEmail = email.trim().toLowerCase();
  const accounts = readLocalAccounts().filter((item) => item.user.email.toLowerCase() !== normalizedEmail);
  window.localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(accounts));
}
export async function updateAccountPassword(email: string, currentPassword: string, newPassword: string): Promise<void> {
  if (hasApiBase) {
    await apiClient.post("/auth/password", { currentPassword, newPassword });
    return;
  }
  const normalizedEmail = email.trim().toLowerCase();
  const accounts = readLocalAccounts();
  const index = accounts.findIndex((item) => item.user.email.toLowerCase() === normalizedEmail);
  const account = accounts[index];
  if (!account || await hashPassword(currentPassword, account.salt) !== account.passwordHash) {
    throw new Error("Your current password is incorrect.");
  }
  const salt = createLocalToken();
  accounts[index] = { ...account, salt, passwordHash: await hashPassword(newPassword, salt) };
  window.localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(accounts));
}
export async function fetchCurrentUser(token: string): Promise<AuthUser | null> {
  if (!hasApiBase || !token) return null;
  return apiClient.get<AuthUser>("/auth/me", { token });
}

export async function logoutAccount(token?: string | null): Promise<void> {
  if (!hasApiBase || !token) return;
  await apiClient.post("/auth/logout", undefined, { token });
}
