import type { AuthUser } from "@/types/auth.types";
import type { LocalOrder } from "./orderHistory";
import { apiClient } from "./api/client";

export type Address = {
  id: string;
  name: string;
  phone: string;
  line1: string;
  line2: string;
  city: string;
  region: string;
  postalCode: string;
  country: string;
};

export type AccountData = { user: AuthUser; addresses: Address[]; orders: LocalOrder[] };
export type Session = { user: AuthUser; token: string };
type Envelope = { iv: string; ciphertext: string };
const encoder = new TextEncoder();
export const dataKey = (id: string) => "luxonz-private:" + id;

export function encode(bytes: Uint8Array) {
  return btoa(Array.from(bytes, byte => String.fromCharCode(byte)).join(""));
}

function decode(value: string) {
  return Uint8Array.from(atob(value), char => char.charCodeAt(0));
}

export function randomSalt() {
  return encode(crypto.getRandomValues(new Uint8Array(16)));
}

export async function deriveToken(password: string, salt: string) {
  if (!crypto.subtle) throw new Error("Open Luxonz over HTTPS or localhost to sign in.");
  const material = await crypto.subtle.importKey("raw", encoder.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({
    name: "PBKDF2", hash: "SHA-256", iterations: 600000, salt: decode(salt),
  }, material, 256);
  return encode(new Uint8Array(bits));
}

function importKey(token: string) {
  return crypto.subtle.importKey("raw", decode(token), "AES-GCM", false, ["encrypt", "decrypt"]);
}

export async function seal(data: AccountData, token: string) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv, additionalData: encoder.encode(data.user.id) },
    await importKey(token), encoder.encode(JSON.stringify(data))
  );
  return JSON.stringify({ iv: encode(iv), ciphertext: encode(new Uint8Array(ciphertext)) });
}

export async function unlock(id: string, token: string) {
  const raw = localStorage.getItem(dataKey(id));
  if (!raw) throw new Error("Account data unavailable.");
  const envelope: Envelope = JSON.parse(raw);
  const clear = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv: decode(envelope.iv), additionalData: encoder.encode(id) },
    await importKey(token), decode(envelope.ciphertext)
  );
  const data: AccountData = JSON.parse(new TextDecoder().decode(clear));
  if (data.user.id !== id || !Array.isArray(data.addresses) || !Array.isArray(data.orders)) {
    throw new Error("Invalid account data.");
  }
  return data;
}

export async function readAccount({ user, token }: Session) {
  const data = apiClient.baseUrl
    ? await apiClient.get<AccountData>("/auth/me/account", { token })
    : await unlock(user.id, token);
  if (data.user.id !== user.id || data.user.email !== user.email) throw new Error("Please sign in again.");
  return data;
}

export async function updateAccount(session: Session, modify: (current: AccountData) => Partial<AccountData>) {
  const key = dataKey(session.user.id);
  const previous = localStorage.getItem(key);
  const current = await readAccount(session);
  const change = modify(current);
  const next = { ...current, ...change };
  if (next.user.id !== current.user.id || next.user.email !== current.user.email) throw new Error("Invalid account.");
  if (apiClient.baseUrl) {
    await apiClient.patch("/auth/me/account", change, { token: session.token });
  } else {
    const encrypted = await seal(next, session.token);
    if (previous !== localStorage.getItem(key)) throw new Error("Account changed. Refresh and try again.");
    localStorage.setItem(key, encrypted);
  }
  window.dispatchEvent(new Event("luxonz:account-updated"));
}
