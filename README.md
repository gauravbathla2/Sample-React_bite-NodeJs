# Test Deployment App

Minimal React (Vite) + Node.js (Express) app for testing deployment connectivity.

## Structure

- `server/` — Express API (`/api/health`, `/api/message`)
- `client/` — React + Vite frontend that fetches from the server

## Run locally

Single install at the root (npm workspaces manage both packages):

```
npm install
npm run dev        # runs server + client concurrently
```

- Server: http://localhost:5000
- Client: http://localhost:5173 (proxies /api to localhost:5000)

Other root-level scripts:

```
npm run dev:server   # server only
npm run dev:client   # client only
npm run build         # builds client to client/dist
npm start              # runs server (production)
```

Open http://localhost:5173 — it should show a message fetched from the server.

## Pointing the client at a different server

Set `VITE_API_URL` (e.g. in `client/.env`) to the deployed backend's base URL, e.g.:

```
VITE_API_URL=https://my-server.example.com/api
```

Then `npm run build` to produce `client/dist` for static hosting.
