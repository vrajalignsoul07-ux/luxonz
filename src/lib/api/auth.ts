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
import { dataKey, deriveToken, encode, randomSalt, readAccount, seal, unlock, type AccountData, type Session } from "../accountData";
import { passwordError, validEmail, validPhone } from "../accountValidation";
import { apiClient } from "./client";

export const hasAuthApi = Boolean(apiClient.baseUrl);
const hasApiBase = hasAuthApi;
const LOCAL_ACCOUNTS_KEY = "luxonz-auth-accounts";

interface LocalAccount {
  user: Pick<AuthUser, "id" | "email">;
  salt: string;
  passwordHash?: string;
}

function readLocalAccounts(): LocalAccount[] {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem(LOCAL_ACCOUNTS_KEY) ?? "[]");
    return Array.isArray(value) ? value as LocalAccount[] : [];
  } catch {
    return [];
  }
}

async function storeAccount(data: AccountData, password: string, existing?: LocalAccount) {
  const { id, email } = data.user;
  const previous = localStorage.getItem(dataKey(id));
  const salt = randomSalt();
  const token = await deriveToken(password, salt);
  const encrypted = await seal(data, token);
  const accounts = readLocalAccounts();
  const index = accounts.findIndex(item => item.user.email === email);
  if (!existing && index >= 0) throw new Error("Email already registered. Please sign in.");
  if (existing && accounts[index]?.salt !== existing.salt) throw new Error("Please sign in again.");
  accounts[index < 0 ? accounts.length : index] = { user: { id, email }, salt };
  if (previous !== localStorage.getItem(dataKey(id))) throw new Error("Account changed. Please try again.");
  localStorage.setItem(dataKey(id), encrypted);
  try {
    localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch (error) {
    if (previous) localStorage.setItem(dataKey(id), previous);
    else localStorage.removeItem(dataKey(id));
    throw error;
  }
  return token;
}

// Only import the old plaintext records after checking the original password.
async function migrate(account: LocalAccount, password: string) {
  const id = account.user.id;
  const keys = ["luxonz-account-profile:", "luxonz-account-addresses:", "luxonz-orders:"].map(prefix => prefix + id);
  const [profile, addresses, orders] = keys.map(key => JSON.parse(localStorage.getItem(key) ?? "null"));
  const user = { ...account.user, ...profile, id, email: account.user.email };
  const token = await storeAccount({ user, addresses: addresses ?? [], orders: orders ?? [] }, password, account);
  keys.forEach(key => localStorage.removeItem(key));
  return { user, token, message: "Signed in." };
}

export async function loginWithPassword(payload: LoginPayload): Promise<AuthResponse> {
  const email = payload.email.trim().toLowerCase();
  if (!validEmail(email)) throw new Error("Enter a valid email address.");
  if (!payload.password.trim()) throw new Error("Enter your password.");
  if (hasApiBase) return apiClient.post<AuthResponse>("/auth/login", { ...payload, email });

  const key = "luxonz-attempts:" + email;
  const attempts = JSON.parse(localStorage.getItem(key) ?? "null");
  const blocked = "Too many attempts. Try again in five minutes.";
  if (attempts?.until > Date.now()) throw new Error(blocked);
  const account = readLocalAccounts().find(item => item.user.email === email);
  if (account?.passwordHash) {
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(account.salt + ":" + payload.password));
    if (encode(new Uint8Array(digest)) === account.passwordHash) {
      localStorage.removeItem(key);
      return migrate(account, payload.password);
    }
  } else if (account) {
    const token = await deriveToken(payload.password, account.salt);
    const data = await unlock(account.user.id, token).catch(() => null);
    if (data && data.user.email === email) {
      localStorage.removeItem(key);
      return { user: data.user, token, message: "Signed in." };
    }
  }
  const count = (attempts?.until ? 0 : attempts?.count ?? 0) + 1;
  localStorage.setItem(key, JSON.stringify({ count, until: count >= 5 ? Date.now() + 300000 : 0 }));
  throw new Error(count >= 5 ? blocked : "Incorrect email or password.");
}

export async function requestLoginOtp(payload: OtpRequestPayload): Promise<AuthResponse> {
  if (!validEmail(payload.email)) throw new Error("Enter a valid email address.");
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
  if (!validEmail(payload.email)) throw new Error("Enter a valid email address.");
  if (!hasApiBase) {
    throw new Error("Email verification is unavailable until an authentication service is connected. Sign in with your password.");
  }
  return apiClient.post<AuthResponse>("/auth/otp/verify", payload);
}

export async function registerAccount(payload: RegisterPayload): Promise<AuthResponse> {
  if (!validEmail(payload.email)) throw new Error("Enter a valid email address.");
  if (payload.phone && !validPhone(payload.phone)) throw new Error("Enter a valid phone number.");
  const error = passwordError(payload.password);
  if (error) throw new Error(error);
  if (!hasApiBase) {
    const email = payload.email.trim().toLowerCase();
    const accounts = readLocalAccounts();
    if (accounts.some((item) => item.user.email.toLowerCase() === email)) {
      throw new Error("An account with this email already exists. Please sign in.");
    }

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
    const token = await storeAccount({ user, addresses: [], orders: [] }, payload.password);
    return { user, token, message: "Your account is ready." };
  }
  return apiClient.post<AuthResponse>("/auth/register", payload);
}

export async function requestPasswordReset(
  payload: ForgotPasswordPayload
): Promise<AuthResponse> {
  if (!validEmail(payload.email)) throw new Error("Enter a valid email address.");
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

export async function deleteAccount(session: Session) {
  if (hasApiBase) return apiClient.delete("/auth/me", { token: session.token });
  const { user } = await readAccount(session);
  const accounts = readLocalAccounts().filter(item => item.user.id !== user.id);
  localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(accounts));
  localStorage.removeItem(dataKey(user.id));
  localStorage.removeItem("luxonz-cart:" + user.id);
  localStorage.removeItem("luxonz-wishlist:" + user.id);
  sessionStorage.removeItem("luxonz-cart-options:" + user.id);
}

export async function updateAccountPassword(session: Session, currentPassword: string, newPassword: string) {
  const error = passwordError(newPassword);
  if (error) throw new Error(error);
  if (hasApiBase) {
    await apiClient.post("/auth/password", { currentPassword, newPassword }, { token: session.token });
    return session.token;
  }
  const account = readLocalAccounts().find(item => item.user.id === session.user.id);
  if (!account || await deriveToken(currentPassword, account.salt) !== session.token) {
    throw new Error("Your current password is incorrect.");
  }
  return storeAccount(await readAccount(session), newPassword, account);
}

export async function fetchCurrentUser(token: string): Promise<AuthUser | null> {
  if (!hasApiBase || !token) return null;
  return apiClient.get<AuthUser>("/auth/me", { token });
}

export async function logoutAccount(token?: string | null): Promise<void> {
  if (!hasApiBase || !token) return;
  await apiClient.post("/auth/logout", undefined, { token });
}
