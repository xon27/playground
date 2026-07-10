# Two-System Auth Training Lab

See **[START-HERE.md](./START-HERE.md)** for setup, ports, and the Phase 1 → 2 → 3 checklist.

| Folder | Role |
|--------|------|
| `users-system/` | System 1 — user table in Postgres + CRUD UI |
| `main-system/` | System 2 — login that verifies against System 1 |
| `docker-compose.yml` | Local Postgres |
| `.github/workflows/ci.yml` | Typecheck + build CI |
