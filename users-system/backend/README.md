# Users System — Backend

Express + TypeScript API backed by PostgreSQL.

## Scripts

| Command | What it does |
|---------|----------------|
| `npm run db:migrate` | Create `users` table |
| `npm run db:seed` | Insert sample users |
| `npm run dev` | Start API on port 4001 |
| `npm run typecheck` | TypeScript check |
| `npm run build` | Compile to `dist/` |

## Endpoints

- `GET /api/health`
- `GET /api/users`
- `GET /api/users/:id`
- `POST /api/users`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`
- `POST /api/auth/verify` — used by Main System
