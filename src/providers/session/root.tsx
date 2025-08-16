// src/providers/SessionRoot.tsx
import { Outlet, Navigate, useLocation } from "react-router";
import SessionProvider from "./index";
import { useSession } from "../../hooks/session";

function SessionGuard() {
  const { isAuthenticated } = useSession();
  const location = useLocation();

  // se não autenticado e não estiver em /auth/sign-in -> redireciona
  if (!isAuthenticated && location.pathname !== "/auth/sign-in") {
    return <Navigate to="/auth/sign-in" replace />;
  }

  // se autenticado e estiver em /auth/sign-in -> redireciona para root
  if (isAuthenticated && location.pathname === "/auth/sign-in") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default function SessionRoot() {
  return (
    <SessionProvider>
      <SessionGuard />
    </SessionProvider>
  );
}
