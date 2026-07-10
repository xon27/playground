import { env } from "../config/env.js";
import type { VerifiedUser } from "../types/auth.js";

export class UsersApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = "UsersApiError";
  }
}

export async function verifyWithUsersSystem(
  email: string,
  password: string,
): Promise<VerifiedUser> {
  let response: Response;

  try {
    response = await fetch(`${env.usersApiUrl}/api/auth/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
  } catch {
    throw new UsersApiError(
      "Users System is unreachable. Is it running on port 4001?",
      503,
    );
  }

  if (response.status === 401) {
    throw new UsersApiError("Invalid email or password", 401);
  }

  if (!response.ok) {
    throw new UsersApiError("Users System verification failed", 502);
  }

  const body = (await response.json()) as {
    ok: boolean;
    user: VerifiedUser;
  };

  if (!body.ok || !body.user) {
    throw new UsersApiError("Invalid email or password", 401);
  }

  return body.user;
}
