import type { AuthSession, LoginCredentials } from "@/types";
import { mockAdminUsers } from "@/services/mock/faq.mock";
import { delay, ServiceError } from "@/lib/asyncUtils";

const SESSION_KEY = "daraqiya_admin_session";

/**
 * DEMO AUTH ONLY.
 * This is a client-side simulation for UI/UX purposes. There is no real
 * authentication, password hashing, or token validation happening here —
 * the "token" is a random string and the session lives in localStorage.
 * Replace this file's internals with real calls to Supabase Auth /
 * ASP.NET Core identity endpoints when a backend is introduced; the
 * exported function signatures are designed to stay the same.
 */

// Demo credentials shown on the login screen itself.
const DEMO_EMAIL = "sara@daraqiya.example";
const DEMO_PASSWORD = "demo1234";

export const authService = {
  async login({ email, password }: LoginCredentials): Promise<AuthSession> {
    await delay(500);
    const user = mockAdminUsers.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (!user || password !== DEMO_PASSWORD) {
      throw new ServiceError("البريد الإلكتروني أو كلمة المرور غير صحيحة", 401);
    }
    const session: AuthSession = {
      user,
      token: `mock-token-${Date.now().toString(36)}`,
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  },

  async logout(): Promise<void> {
    await delay(150);
    localStorage.removeItem(SESSION_KEY);
  },

  getSession(): AuthSession | null {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AuthSession;
    } catch {
      return null;
    }
  },

  demoCredentials: { email: DEMO_EMAIL, password: DEMO_PASSWORD },
};
