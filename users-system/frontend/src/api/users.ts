import type { CreateUserInput, User } from "../types/user";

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
      // ignore parse errors
    }
    throw new Error(message);
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export async function fetchUsers(): Promise<User[]> {
  const json = await request<{ data: User[] }>("/api/users");
  return json.data;
}

export async function createUser(input: CreateUserInput): Promise<User> {
  const json = await request<{ data: User }>("/api/users", {
    method: "POST",
    body: JSON.stringify(input),
  });
  return json.data;
}

export async function deleteUser(id: string): Promise<void> {
  await request<void>(`/api/users/${id}`, { method: "DELETE" });
}
