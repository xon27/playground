import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import type { AuthPayload, VerifiedUser } from "../types/auth.js";

export function signToken(user: VerifiedUser): string {
  const payload: AuthPayload = {
    sub: user.id,
    email: user.email,
    full_name: user.full_name,
    role: user.role,
  };

  return jwt.sign(payload, env.jwtSecret, { expiresIn: "8h" });
}

export function verifyToken(token: string): AuthPayload {
  return jwt.verify(token, env.jwtSecret) as AuthPayload;
}
