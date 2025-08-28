import React from "react";
import { useNavigate } from "react-router";
import SessionContext from "@/contexts/session";
import { SignInType, UserType } from "@/types/providers/session";
import { SignInOptions } from "@/interfaces/contexts/session";

export default function SessionProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = React.useState(false);
  const [user, setUser] = React.useState<UserType | null>(null);
  const [loading, setLoading] = React.useState(true);
  const navigate = useNavigate();

  const jaExecutou = React.useRef(false);

  React.useEffect(() => {
    if (jaExecutou.current) return;
    jaExecutou.current = true;

    const startSession = async () => {
      try {
        const token = await window.app.store.get("__private_token");
        if (!token) throw new Error("Token ausente");

        const resp = await fetch(`${import.meta.env.VITE_PUBLIC_API_URL}/auth/me`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!resp.ok) throw new Error("Sessão inválida");

        const userData = await resp.json();
        setUser(userData);
        setIsAuthenticated(true);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    startSession();
    console.log("Iniciando verificação de sessão...");
  }, []);


  // Listener do evento "auth-data" disparado pelo preload
  React.useEffect(() => {
    async function startApp(dados: unknown) {
      try {
        const data = (dados as { access_token: string; user?: any })
        // salva token no Electron Store
        await window.app.store.set("__private_token", data.access_token);
        setUser(data.user || null);
        setIsAuthenticated(true);
        navigate("/", { replace: true });
      } catch (err) {
        console.error("Erro ao processar dados de autenticação:", err);
      }
    }

    // registra listener
    window.app.onAuthSocial(startApp);

    // cleanup
    return () => {
      window.app.removeAuthSocialListeners?.();
    };
  }, [navigate]);

  const signIn = React.useCallback(
    async (type: SignInType, options?: SignInOptions) => {
      try {
        if (type !== "local") {
          // dispara evento para main iniciar fluxo social
          await window.ipcRenderer.invoke("auth-social", type);
          return;
        }

        const { login, password, durationType = "default" } = options || {};
        if (!login || !password) {
          throw new Error("Login e senha são obrigatórios para login local");
        }

        const res = await fetch(`${import.meta.env.VITE_PUBLIC_API_URL}/auth/sign-in`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ login, password, durationType }),
        });

        if (!res.ok) {
          throw new Error("Erro ao autenticar");
        }

        const data = await res.json(); // { access_token, user }

        if (!data.access_token) {
          throw new Error("Token não retornado pela API");
        }

        await window.app.store.set("__private_token", data.access_token);
        setUser(data.user || null);
        setIsAuthenticated(true);
        navigate("/", { replace: true });
      } catch (error) {
        console.error("Erro no signIn:", error);
        throw error;
      }
    },
    [navigate]
  );

  async function signOut() {
    try {
      await window.app.store.remove("__private_token");
    } catch (err) {
      console.error("Erro ao remover token:", err);
    }
    setIsAuthenticated(false);
    setUser(null);
    navigate("/auth/sign-in", { replace: true });
  }

  if (loading) {
    return <div>Carregando sessão...</div>;
  }

  return (
    <SessionContext.Provider value={{ isAuthenticated, user, signIn, signOut }}>
      {children}
    </SessionContext.Provider>
  );
}
