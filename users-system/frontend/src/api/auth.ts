import type { AuthUser, LoginResponse} from "../types/auth"
const TOKEN_KEY = "Users_system_token";

export function getToken() {
    return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
    localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
    localStorage.removeItem(TOKEN_KEY);
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const res = await fetch(path, {
      headers: { "Content-Type": "application/json", ...(init?.headers ?? {}) },
      ...init,
    });
  
    if (!res.ok) {
      let message = `Request failed (${res.status})`;
      try {
        const body = await res.json();
        if (typeof body.error === "string") message = body.error;
      } catch {
        // ignore
      }
      throw new Error(message);
    }
  
    return res.json() as Promise<T>;
  }
  
  export async function login(
    email: string,
    password: string,
  ): Promise<LoginResponse["data"]> {
    const json = await request<LoginResponse>("/api/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    return json.data;
  }
  
  export async function fetchMe(token: string): Promise<AuthUser> {
    const json = await request<{ data: AuthUser }>("/api/me", {
      headers: { Authorization: `Bearer ${token}` },
    });
    return json.data;
  }

