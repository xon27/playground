import "dotenv/config";

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required env var: ${name}`);
  }
  return value;
}

export const env = {
  port: Number(process.env.PORT ?? 4002),
  usersApiUrl: requireEnv("USERS_API_URL").replace(/\/$/, ""),
  jwtSecret: requireEnv("JWT_SECRET"),
};
