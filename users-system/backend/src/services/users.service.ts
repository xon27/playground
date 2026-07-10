import bcrypt from "bcryptjs";
import { query } from "../db/pool.js";
import type { PublicUser, UserWithPassword } from "../types/user.js";

const publicColumns = `id, email, full_name, role, created_at`;

function toPublic(row: UserWithPassword | PublicUser): PublicUser {
  return {
    id: row.id,
    email: row.email,
    full_name: row.full_name,
    role: row.role,
    created_at:
      typeof row.created_at === "string"
        ? row.created_at
        : new Date(row.created_at).toISOString(),
  };
}

export async function listUsers(): Promise<PublicUser[]> {
  const result = await query<PublicUser>(
    `SELECT ${publicColumns} FROM users ORDER BY created_at DESC`,
  );
  return result.rows.map(toPublic);
}

export async function getUserById(id: string): Promise<PublicUser | null> {
  const result = await query<PublicUser>(
    `SELECT ${publicColumns} FROM users WHERE id = $1`,
    [id],
  );
  return result.rows[0] ? toPublic(result.rows[0]) : null;
}

export async function getUserByEmail(
  email: string,
): Promise<UserWithPassword | null> {
  const result = await query<UserWithPassword>(
    `SELECT id, email, password_hash, full_name, role, created_at
     FROM users WHERE email = $1`,
    [email.toLowerCase()],
  );
  return result.rows[0] ?? null;
}

export async function createUser(input: {
  email: string;
  password: string;
  full_name: string;
  role: "admin" | "user";
}): Promise<PublicUser> {
  const password_hash = await bcrypt.hash(input.password, 10);
  const result = await query<PublicUser>(
    `
    INSERT INTO users (email, password_hash, full_name, role)
    VALUES ($1, $2, $3, $4)
    RETURNING ${publicColumns}
    `,
    [input.email.toLowerCase(), password_hash, input.full_name, input.role],
  );
  return toPublic(result.rows[0]);
}

export async function updateUser(
  id: string,
  input: {
    email?: string;
    password?: string;
    full_name?: string;
    role?: "admin" | "user";
  },
): Promise<PublicUser | null> {
  const existing = await getUserById(id);
  if (!existing) return null;

  const email = input.email?.toLowerCase() ?? existing.email;
  const full_name = input.full_name ?? existing.full_name;
  const role = input.role ?? existing.role;

  let password_hash: string | null = null;
  if (input.password) {
    password_hash = await bcrypt.hash(input.password, 10);
  }

  const result = await query<PublicUser>(
    `
    UPDATE users
    SET
      email = $2,
      full_name = $3,
      role = $4,
      password_hash = COALESCE($5, password_hash)
    WHERE id = $1
    RETURNING ${publicColumns}
    `,
    [id, email, full_name, role, password_hash],
  );

  return result.rows[0] ? toPublic(result.rows[0]) : null;
}

export async function deleteUser(id: string): Promise<boolean> {
  const result = await query(`DELETE FROM users WHERE id = $1`, [id]);
  return (result.rowCount ?? 0) > 0;
}

export async function verifyCredentials(
  email: string,
  password: string,
): Promise<PublicUser | null> {
  const user = await getUserByEmail(email);
  if (!user) return null;

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return null;

  return toPublic(user);
}
