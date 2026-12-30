import type { CartItem } from "@/lib/useCart";
import { updateAccount, type Session } from "./accountData";
import { apiClient } from "./api/client";

export const orderStages = ["Placed", "Shipped", "Delivered"] as const;

export type LocalOrder = {
  id: string;
  createdAt: string;
  status: "Pending payment" | typeof orderStages[number];
  email: string;
  total: number;
  items: CartItem[];
  packaging?: number;
};

export async function savePreviewOrder(session: Session, total: number, items: CartItem[]) {
  if (!items.length) throw new Error("Your cart is empty.");
  if (apiClient.baseUrl) {
    await apiClient.post("/auth/me/orders/preview", { items, total }, { token: session.token });
    window.dispatchEvent(new Event("luxonz:account-updated"));
    return;
  }
  const order: LocalOrder = {
    id: "LX-" + crypto.randomUUID().slice(0, 8).toUpperCase(),
    createdAt: new Date().toISOString(),
    status: "Pending payment",
    email: session.user.email,
    total,
    packaging: total - items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    items: items.map(item => ({ ...item })),
  };
  await updateAccount(session, data => ({ orders: [order, ...data.orders] }));
}
