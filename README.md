# Match — Next.js + Redux + Prisma + PostgreSQL

## Architecture

```
┌─────────────────┐     HTTP      ┌─────────────────┐     Prisma     ┌──────────────┐
│   Frontend      │ ────────────► │   API Server    │ ─────────────► │  PostgreSQL  │
│  Next.js 16     │               │  Express 5      │                │  (port 5432) │
│  Redux Toolkit  │               │  Prisma 7       │                └──────────────┘
│  (port 3000)    │               │  (port 4000)    │
└─────────────────┘               └─────────────────┘
```

| Container        | Tech                          | Port |
|-----------------|-------------------------------|------|
| `match_db`      | PostgreSQL 17                 | 5432 |
| `match_api`     | Node.js 22 + Express 5 + Prisma 7 | 4000 |
| `match_frontend`| Next.js 16 + Redux Toolkit 2  | 3000 |

---

## Quick Start (Production)

```bash
docker compose up --build
```

App is available at http://localhost:3000

---

## Development

```bash
docker compose -f docker-compose.dev.yml up
```

Hot reload is enabled for both frontend and API.

---

## Project Structure

```
match/
├── docker-compose.yml          # Production
├── docker-compose.dev.yml      # Development (hot reload)
│
├── frontend/                   # Next.js 16 + Redux Toolkit
│   ├── src/
│   │   ├── app/                # App Router pages & layouts
│   │   ├── components/         # Shared components
│   │   ├── hooks/              # Typed Redux hooks
│   │   └── store/
│   │       ├── types.ts        # Store config
│   │       └── slices/         # Redux slices (add yours here)
│   ├── Dockerfile
│   └── package.json
│
└── api/                        # Express 5 + Prisma 7
    ├── src/
    │   ├── index.js            # Server entry point
    │   ├── db.js               # Prisma client singleton
    │   └── routes/             # Route handlers (write Prisma queries here)
    │       └── users.js
    ├── prisma/
    │   ├── schema.prisma       # Data models
    │   └── seed.js             # Seed data
    ├── Dockerfile
    └── package.json
```

---

## Adding a New Model

1. Edit `api/prisma/schema.prisma` — add your model
2. Create a migration:
   ```bash
   # Run inside the api container or locally with DATABASE_URL set
   npx prisma migrate dev --name your_migration_name
   ```
3. Create a route file in `api/src/routes/yourModel.js`
4. Register it in `api/src/index.js`:
   ```js
   import yourModelRoutes from "./routes/yourModel.js";
   app.use("/your-model", yourModelRoutes);
   ```
5. Add a Redux slice in `frontend/src/store/slices/`

---

## Useful Commands

```bash
# Run DB migrations manually
docker compose exec api npx prisma migrate deploy

# Open Prisma Studio (DB GUI)
docker compose exec api npx prisma studio

# Seed the database
docker compose exec api node prisma/seed.js

# View logs
docker compose logs -f api
docker compose logs -f frontend
```

---

## Environment Variables

### API (`api/.env.example`)
| Variable        | Default                                          | Description            |
|----------------|--------------------------------------------------|------------------------|
| `DATABASE_URL` | `postgresql://postgres:postgres@db:5432/match`   | Postgres connection    |
| `PORT`         | `4000`                                           | API server port        |
| `NODE_ENV`     | `development`                                    | Environment            |
| `FRONTEND_URL` | `http://localhost:3000`                          | CORS allowed origin    |

### Frontend (`frontend/.env.example`)
| Variable                | Default                   | Description              |
|------------------------|---------------------------|--------------------------|
| `NEXT_PUBLIC_API_URL`  | `http://localhost:4000`   | API URL (browser-side)   |
