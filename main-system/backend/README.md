# Main System — Backend

Express + TypeScript login API. Does **not** own a users table — it verifies credentials by calling Users System over HTTP, then issues a JWT.

## Endpoints

- `GET /api/health`
- `POST /api/login` — `{ email, password }`
- `GET /api/me` — requires `Authorization: Bearer <token>`

## Env

See `.env.example` (`USERS_API_URL`, `JWT_SECRET`, `PORT`).
