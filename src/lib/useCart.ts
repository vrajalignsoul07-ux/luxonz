import { shoppingKey } from "@/lib/shoppingStorage";
import { useSyncExternalStore } from "react";

export type CartItem = {
  id: string;
  name: string;
  subtitle?: string;
  href?: string;
  image?: string;
  price: number;
  original?: number;
  carat: string;
  metal: string;
  size: string;
  engraving?: string;
  eternity?: string;
  quantity: number;
};

export const GIFT_PACKAGING_PRICE = 1700;
function subscribe(callback: () => void) {
  window.addEventListener("luxonz:cart-updated", callback);
  window.addEventListener("luxonz:auth-updated", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("luxonz:cart-updated", callback);
    window.removeEventListener("luxonz:auth-updated", callback);
    window.removeEventListener("storage", callback);
  };
}

export function useCart() {
  const stored = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(shoppingKey("luxonz-cart")) ?? "[]",
    () => null
  );
  const ready = stored !== null;
  let items: CartItem[] = [];
  try {
    const parsed = JSON.parse(stored ?? "[]");
    if (Array.isArray(parsed)) items = parsed;
  } catch {
    items = [];
  }

  const options = useSyncExternalStore(subscribe, () => sessionStorage.getItem(shoppingKey("luxonz-cart-options")), () => null);
  const { giftPackaging, giftNote, discountCode } = {
    giftPackaging: false, giftNote: "", discountCode: "",
    ...JSON.parse(options ?? "{}") as Partial<{ giftPackaging: boolean; giftNote: string; discountCode: string }>,
  };

  function updateOptions(change: Partial<{ giftPackaging: boolean; giftNote: string; discountCode: string }>) {
    sessionStorage.setItem(shoppingKey("luxonz-cart-options"), JSON.stringify({ giftPackaging, giftNote, discountCode, ...change }));
    window.dispatchEvent(new Event("luxonz:cart-updated"));
  }

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const itemsSubtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const subtotal = itemsSubtotal + (giftPackaging && items.length > 0 ? GIFT_PACKAGING_PRICE : 0);
  const totalSavings = items.reduce((sum, item) => {
    const orig = item.original && item.original > item.price ? item.original : 0;
    return sum + (orig ? (orig - item.price) * item.quantity : 0);
  }, 0);

  return { ready, items, giftPackaging, giftNote, discountCode, updateOptions, totalCount, itemsSubtotal, subtotal, totalSavings };
}
