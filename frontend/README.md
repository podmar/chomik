# homik — frontend

React + Vite PWA. Mobile-first household inventory UI.

## Requirements

- Node 22+ (via nvm: `nvm install --lts`)

## Development

```bash
npm install
npm run dev        # http://localhost:5173
```

The dev server proxies `/api/*` to the FastAPI backend at `http://localhost:8000`. See [backend/README.md](../backend/README.md) to run the API locally.

## Commands

```bash
npm run dev          # start dev server
npm run build        # type-check + production build
npm run format       # reformat source files with Prettier
npm run format:check # check formatting (runs in CI)
npm run lint         # oxlint
npm run test         # vitest watch mode
npm run test:run     # vitest single pass (runs in CI)
```
