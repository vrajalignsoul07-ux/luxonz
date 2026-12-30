"use client";

import { shoppingKey } from "@/lib/shoppingStorage";
import { useSyncExternalStore } from "react";

export type WishlistItem = {
  id: string;
  name: string;
  subtitle?: string;
  price: number;
  original?: number;
  priceLabel?: string;
  image: string;
  href: string;
};

const STORAGE_KEY = "luxonz-wishlist";
const EVENT_NAME = "luxonz:wishlist-updated";

function subscribe(callback: () => void) {
  window.addEventListener(EVENT_NAME, callback);
  window.addEventListener("luxonz:auth-updated", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT_NAME, callback);
    window.removeEventListener("luxonz:auth-updated", callback);
    window.removeEventListener("storage", callback);
  };
}

function readRaw(): string {
  try {
    return window.localStorage.getItem(shoppingKey(STORAGE_KEY)) ?? "[]";
  } catch {
    return "[]";
  }
}

function parseItems(raw: string | null): WishlistItem[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as WishlistItem[]) : [];
  } catch {
    return [];
  }
}

function writeItems(next: WishlistItem[]) {
  try {
    window.localStorage.setItem(shoppingKey(STORAGE_KEY), JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT_NAME));
  } catch {
    // Ignore storage quota/access errors
  }
}

export function normalizeWishlistId(id: string): string {
  return id.toLowerCase().replace(/^the-/, "");
}

export function useWishlist() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  const ready = raw !== null;
  const items = parseItems(raw);

  function has(id: string) {
    const key = normalizeWishlistId(id);
    return items.some((item) => normalizeWishlistId(item.id) === key);
  }

  function toggle(item: WishlistItem) {
    const current = parseItems(readRaw());
    const key = normalizeWishlistId(item.id);
    const exists = current.some((entry) => normalizeWishlistId(entry.id) === key);
    if (exists) {
      writeItems(current.filter((entry) => normalizeWishlistId(entry.id) !== key));
    } else {
      writeItems([{ ...item, id: key }, ...current]);
    }
  }

  function remove(id: string) {
    const key = normalizeWishlistId(id);
    const current = parseItems(readRaw());
    writeItems(current.filter((entry) => normalizeWishlistId(entry.id) !== key));
  }

  return {
    items,
    ready,
    count: items.length,
    has,
    toggle,
    remove,
  };
}
