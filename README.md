# IconMarket (MVP)

## Stack
- Frontend: React 18 + Vite, React Router DOM v6, Axios, CSS Modules
- Backend: Node.js + Express, JWT auth, bcryptjs password hashing, persistence via `server/data/db.json`

## Prerequisites
- Node.js 18+

## Setup
From repository root (`c:/Users/oOo/Desktop/IconMarketMVP`):

```bash
npm install
npm run dev
```

### Environment
Create `server/.env`:

```bash
JWT_SECRET=secretkey
```

(You can use the provided `server/.env.example`.)

## Credentials
On first start the server initializes `server/data/db.json`.
If it doesn't exist.

- Test user is created on first run if the db file is missing.
- Registration/login works via:
  - `POST /api/auth/register`
  - `POST /api/auth/login`

## Commands
- `npm run dev` - starts both server and client

## API
See backend routes in `/server/routes`.

