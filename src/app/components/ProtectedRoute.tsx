import type { ReactNode } from "react";
import { Navigate } from "react-router";
import { useApp } from "../context/AppContext";
import type { Role } from "../lib/types";

export function ProtectedRoute({ role, children }: { role: Role; children: ReactNode }) {
  const { currentUser } = useApp();
  if (!currentUser || currentUser.role !== role) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}
