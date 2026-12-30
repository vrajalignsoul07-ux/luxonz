type ShoppingKey = "luxonz-cart" | "luxonz-wishlist" | "luxonz-cart-options";

export function shoppingKey(key: ShoppingKey) {
  const raw = sessionStorage.getItem("luxonz-auth-user");
  if (!raw || !sessionStorage.getItem("luxonz-auth-token")) return key;
  return key + ":" + JSON.parse(raw).id;
}

export function claimGuestItems(id: string) {
  for (const key of ["luxonz-cart", "luxonz-wishlist"]) {
    const raw = localStorage.getItem(key);
    if (!raw) continue;
    const target = key + ":" + id;
    const guest: { id: string }[] = JSON.parse(raw);
    const saved: { id: string }[] = JSON.parse(localStorage.getItem(target) ?? "[]");
    if (!Array.isArray(guest) || !Array.isArray(saved)) continue;
    const ids = new Set(guest.map(item => item.id));
    localStorage.setItem(target, JSON.stringify([...guest, ...saved.filter(item => !ids.has(item.id))]));
    localStorage.removeItem(key);
  }
  const options = sessionStorage.getItem("luxonz-cart-options");
  if (options) {
    sessionStorage.setItem("luxonz-cart-options:" + id, options);
    sessionStorage.removeItem("luxonz-cart-options");
  }
}
