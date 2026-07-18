import { useEffect, useState } from "react";
import { adminApi } from "../api/admin";

export interface AdminSession {
  isAdmin: boolean;
  email?: string;
}

// null while the initial session check is in flight
export function useAdminSession(): AdminSession | null {
  const [session, setSession] = useState<AdminSession | null>(null);

  useEffect(() => {
    let cancelled = false;
    adminApi
      .session()
      .then((res) => {
        if (!cancelled) setSession(res);
      })
      .catch(() => {
        if (!cancelled) setSession({ isAdmin: false });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return session;
}
