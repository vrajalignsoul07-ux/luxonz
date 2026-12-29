import type { CartItem } from "@/lib/useCart";

export type LocalOrder = {
  id: string;
  createdAt: string;
  status: "Pending payment";
  email: string;
  total: number;
  items: CartItem[];
};

const ORDER_EVENT = "luxonz:orders-updated";
const orderKey = (userId: string) => `luxonz-orders:${userId}`;

export function readOrders(userId: string): LocalOrder[] {
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(orderKey(userId)) ?? "[]");
    return Array.isArray(parsed) ? parsed as LocalOrder[] : [];
  } catch {
    return [];
  }
}

export function savePreviewOrder(userId: string, email: string, total: number, items: CartItem[]): LocalOrder {
  const order: LocalOrder = {
    id: `LX-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: "Pending payment",
    email,
    total,
    items: items.map((item) => ({ ...item })),
  };
  window.localStorage.setItem(orderKey(userId), JSON.stringify([order, ...readOrders(userId)]));
  window.dispatchEvent(new Event(ORDER_EVENT));
  return order;
}

export function subscribeToOrders(callback: () => void) {
  window.addEventListener(ORDER_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(ORDER_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}
