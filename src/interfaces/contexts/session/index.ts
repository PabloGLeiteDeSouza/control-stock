import { SignInType, UserType } from "@/types/providers/session";

export interface SignInOptions {
  login: string;
  password: string;
  durationType?: "default" | "long-term"; // Exemplo de tipos, ajuste conforme necessário
}

export interface ISessionContext {
  user: UserType | null;
  isAuthenticated: boolean;
  signIn: (type: SignInType, options?: SignInOptions) => Promise<void>;
  signOut: VoidFunction;
};