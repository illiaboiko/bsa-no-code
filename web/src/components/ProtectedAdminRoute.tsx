import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAdminSession } from "../hooks/useAdminSession";
import { LoadingSpinner } from "./LoadingSpinner";

export function ProtectedAdminRoute({ children }: { children: ReactNode }) {
  const session = useAdminSession();

  if (session === null) {
    return <LoadingSpinner label="Checking session..." />;
  }

  if (!session.isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return <>{children}</>;
}
