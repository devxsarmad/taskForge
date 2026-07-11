# TaskForge

TaskForge is a polished full-stack task management dashboard built for a hiring assessment. It uses a React/Vite client, an Express API, PostgreSQL, Prisma, Zod validation, TanStack Query, and a small Open-Meteo weather widget.

## Tech Stack

Frontend:
- React, TypeScript, Vite
- Tailwind CSS
- React Hook Form and Zod
- TanStack Query and Axios
- Lucide React icons

Backend:
- Node.js, Express, TypeScript
- PostgreSQL with Prisma ORM
- Zod validation
- Helmet, CORS, rate limiting

## Project Structure

```text
client/
  src/
    components/
    features/tasks/
    features/weather/
    pages/
    services/
    utils/
server/
  prisma/
  src/
    controllers/
    middleware/
    prisma/
    routes/
    services/
    utils/
    validators/
```

## Database Schema

`Task`

| Field | Type | Notes |
| --- | --- | --- |
| `id` | UUID | Primary key |
| `title` | string | Required, max 160 characters |
| `description` | string | Optional |
| `priority` | enum | `LOW`, `MEDIUM`, `HIGH` |
| `dueDate` | datetime | Optional |
| `completed` | boolean | Defaults to `false` |
| `createdAt` | datetime | Created timestamp |
| `updatedAt` | datetime | Updated timestamp |

## Setup

1. Install dependencies:

```bash
npm install
```

2. Configure the server:

```bash
cp server/.env.example server/.env
```

Set `DATABASE_URL` to your PostgreSQL connection string.

3. Configure the client:

```bash
cp client/.env.example client/.env
```

4. Generate Prisma Client and run the migration:

```bash
npm run prisma:generate --workspace server
npm run prisma:migrate --workspace server
```

5. Seed sample tasks:

```bash
npm run seed
```

6. Start both apps in separate terminals:

```bash
npm run dev:server
npm run dev:client
```

Client: `http://localhost:5173`  
API: `http://localhost:4000`

## Scripts

Root:
- `npm run dev:client`
- `npm run dev:server`
- `npm run build`
- `npm run typecheck`
- `npm run lint`
- `npm run seed`

Server:
- `npm run prisma:generate --workspace server`
- `npm run prisma:migrate --workspace server`
- `npm run start --workspace server`

## API Documentation

Base URL: `/api`

### `GET /tasks`

Optional query parameters:
- `search`: title search
- `status`: `all`, `active`, `completed`
- `priority`: `LOW`, `MEDIUM`, `HIGH`

### `POST /tasks`

```json
{
  "title": "Prepare launch notes",
  "description": "Summarize completed work",
  "priority": "HIGH",
  "dueDate": "2026-07-20",
  "completed": false
}
```

### `PATCH /tasks/:id`

Accepts any subset of task fields:

```json
{
  "completed": true
}
```

### `DELETE /tasks/:id`

Deletes a task by UUID.

Responses use a consistent envelope:

```json
{
  "success": true,
  "data": {}
}
```

Errors:

```json
{
  "success": false,
  "error": {
    "message": "Validation failed",
    "details": {}
  }
}
```

## Architecture Notes

The backend separates routing, controllers, services, validators, middleware, and Prisma access. Controllers handle HTTP concerns, services hold business logic, Zod schemas validate request inputs, and centralized middleware handles errors consistently.

The frontend separates shared UI components from feature modules. Task CRUD uses TanStack Query for fetching, mutations, and cache invalidation. Forms use React Hook Form with Zod validation. The weather widget lives in its own feature folder so the public API integration stays separate from core task CRUD.

## Public API Integration

The dashboard uses Open-Meteo for current weather because it does not require an API key. The default city and coordinates are configured in `client/.env`:

```bash
VITE_WEATHER_CITY=New York
VITE_WEATHER_LATITUDE=40.7128
VITE_WEATHER_LONGITUDE=-74.0060
```

The widget handles loading, success, and error states independently from task data.

## Security Decisions

- Helmet adds common HTTP security headers.
- CORS is restricted to `CLIENT_ORIGIN`.
- Express JSON body size is limited.
- Rate limiting reduces abusive request volume.
- Zod validates params, query strings, and request bodies.
- Prisma parameterizes database access.
- Environment variables are validated at startup.

## Deployment

Frontend on Vercel:
- Set root directory to `client`.
- Build command: `npm run build`.
- Output directory: `dist`.
- Add `VITE_API_URL` pointing to the Render backend `/api` URL.

Backend on Render:
- Set root directory to `server`.
- Build command: `npm install && npm run prisma:generate && npm run build`.
- Start command: `npm run start`.
- Add `DATABASE_URL`, `CLIENT_ORIGIN`, `NODE_ENV=production`, and `PORT`.

Database on Neon:
- Create a PostgreSQL project.
- Copy the pooled connection string into `server/.env` or Render environment variables.
- Run Prisma migrations from a trusted environment:

```bash
npm run prisma:migrate --workspace server
```
