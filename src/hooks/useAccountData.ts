"use client";

import { useEffect, useState } from "react";
import { dataKey, readAccount, type AccountData } from "@/lib/accountData";
import { useAuth } from "./useAuth";

export function useAccountData(): { data?: AccountData; error?: string } {
  const { user, token } = useAuth();
  const [result, setResult] = useState<{ userId: string; data?: AccountData; error?: string }>();

  useEffect(() => {
    if (!user || !token) return;
    const userId = user.id;
    const key = dataKey(userId);
    let revision = 0;
    async function refresh() {
      if (!user || !token) return;
      const request = ++revision;
      try {
        const data = await readAccount({ user, token });
        if (revision === request) setResult({ userId, data });
      } catch {
        if (revision === request) setResult({ userId, error: "Unable to load your account. Please sign in again." });
      }
    }
    function onStorage(event: StorageEvent) {
      if (!event.key || event.key === key) void refresh();
    }
    void refresh();
    window.addEventListener("storage", onStorage);
    window.addEventListener("luxonz:account-updated", refresh);
    return () => {
      revision++;
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("luxonz:account-updated", refresh);
    };
  }, [user, token]);

  if (!user || result?.userId !== user.id || (result.data && result.data.user.id !== user.id)) return {};
  return result;
}
