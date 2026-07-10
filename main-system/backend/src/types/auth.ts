export interface VerifiedUser {
  id: string;
  email: string;
  full_name: string;
  role: "admin" | "user";
  created_at: string;
}

export interface AuthPayload {
  sub: string;
  email: string;
  full_name: string;
  role: "admin" | "user";
}
