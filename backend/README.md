# Backend - Calendario final

- Node 18
- Express + TypeScript
- SQLite DB stored at /app/data/calendar.db (persisted via docker volume)

Endpoints:
- POST /api/auth/register { username, password }
- POST /api/auth/login { username, password } -> { token }
- GET /api/events  (Authorization: Bearer <token>)
- POST /api/events { title, description, startISO, endISO }
- PUT /api/events/:id
- DELETE /api/events/:id
