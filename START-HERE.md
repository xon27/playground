# Two-System Auth Training Lab

Train on **PostgreSQL**, **TypeScript**, **React**, **Express**, **Node.js**, and **CI/CD** using two systems:

1. **Users System** — stores users in Postgres and shows them in a table
2. **Main System** — login works only if the user exists in System 1 (HTTP verify)

---

## Ports

| Service     | Port |
|-------------|------|
| Postgres    | 5432 |
| Users API   | 4001 |
| Users UI    | 5173 |
| Main API    | 4002 |
| Main UI     | 5174 |

---

## Prerequisites

- Node.js 20+
- A **Postgres database** (no local install required — use a free cloud DB)
- Git (for pushing to GitHub and seeing CI)

Docker and local Postgres installs are **optional** and can be skipped.

---

## Phase checklist

### Phase 1 — Users System

- [ ] Create a free cloud Postgres DB and set `DATABASE_URL` (see below)
- [ ] Install + run Users API (`users-system/backend`)
- [ ] Install + run Users UI (`users-system/frontend`)
- [ ] Open http://localhost:5173 — see seed users, create a user
- [ ] Verify login credentials with curl (see below)

### Phase 2 — Main System

- [ ] Keep Users API running on 4001
- [ ] Install + run Main API (`main-system/backend`)
- [ ] Install + run Main UI (`main-system/frontend`)
- [ ] Open http://localhost:5174 — log in with a user from System 1
- [ ] Confirm unknown emails cannot log in

### Phase 3 — CI/CD

- [ ] Push this repo to GitHub
- [ ] Open **Actions** tab and confirm the CI workflow runs

---

## Quick start — Phase 1

### 1. Get Postgres in the cloud (recommended — no install)

You still learn real PostgreSQL (SQL, tables, migrations) without installing anything locally.

1. Create a free account at [Neon](https://neon.tech) (or [Supabase](https://supabase.com) / [ElephantSQL](https://www.elephantsql.com))
2. Create a project / database
3. Copy the **connection string** (looks like `postgresql://user:pass@host/dbname?sslmode=require`)
4. Put it in `users-system/backend/.env`:

```
DATABASE_URL=postgresql://USER:PASSWORD@HOST/DBNAME?sslmode=require
PORT=4001
```

5. Run migrate + seed (creates the `users` table in the cloud DB)

You can also practice SQL in Neon’s / Supabase’s **SQL Editor** in the browser — same language as local Postgres.

> Optional later: local Postgres or Docker if your machine allows installs.

### 2. Users API

```powershell
cd users-system\backend
copy .env.example .env
# Edit .env and paste your cloud DATABASE_URL
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

API: http://localhost:4001/api/health

### 3. Users UI

```powershell
cd users-system\frontend
npm install
npm run dev
```

UI: http://localhost:5173

### 4. Test verify endpoint

In PowerShell, prefer `Invoke-RestMethod` (most reliable):

```powershell
Invoke-RestMethod -Method POST -Uri http://localhost:4001/api/auth/verify `
  -ContentType "application/json" `
  -Body '{"email":"alice@example.com","password":"password123"}'
```

Expected result includes `"ok": true` and Alice’s user object.

If you still want `curl.exe`, stop PowerShell parsing with `--%`:

```powershell
curl.exe --% -X POST http://localhost:4001/api/auth/verify -H "Content-Type: application/json" -d "{\"email\":\"alice@example.com\",\"password\":\"password123\"}"
```

Seed passwords for all sample users: `password123`

---

## Quick start — Phase 2

Keep Users API running, then:

```powershell
cd main-system\backend
copy .env.example .env
npm install
npm run dev
```

```powershell
cd main-system\frontend
npm install
npm run dev
```

Main UI: http://localhost:5174  
Log in as `alice@example.com` / `password123`

---

## Learning map

| Order | Skill                         | Where              |
|-------|-------------------------------|--------------------|
| 1     | Postgres schema + SQL         | Users backend      |
| 2     | Express + Node + TypeScript   | Users backend      |
| 3     | React + TypeScript table      | Users frontend     |
| 4     | HTTP between services         | Main → Users API   |
| 5     | JWT auth + protected route    | Main system        |
| 6     | CI pipeline                   | `.github/workflows`|
