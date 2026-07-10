import bcrypt from "bcryptjs";
import { pool } from "./pool.js";

const seedUsers = [
  {
    id: 1,
    email: "alice@example.com",
    full_name: "Alice Admin",
    role: "admin",
    password: "password123",
  },
  {
    id: 2,
    email: "bob@example.com",
    full_name: "Bob Builder",
    role: "user",
    password: "password123",
  },
  {
    id: 3,
    email: "cara@example.com",
    full_name: "Cara Contributor",
    role: "user",
    password: "password123",
  },
];

async function seed() {
  for (const user of seedUsers) {
    const password_hash = await bcrypt.hash(user.password, 10);
    await pool.query(
      `
      INSERT INTO users (email, password_hash, full_name, role)
      VALUES ($1, $2, $3, $4)
      ON CONFLICT (email) DO NOTHING
      `,
      [user.email, password_hash, user.full_name, user.role],
    );
  }

  console.log("Seed complete: alice / bob / cara (password: password123)");
  await pool.end();
}

seed().catch(async (err) => {
  console.error("Seed failed:", err);
  await pool.end();
  process.exit(1);
});
