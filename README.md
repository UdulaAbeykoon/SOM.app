# SOM.app

SOM.app is a minimalist Electron + React experience for showcasing the **State of Mind** welcome surface. It ships with a translucent hero, Supabase-ready auth wiring, and a production-ready build pipeline powered by Vite-style hot reloading and Electron Forge packaging.

## Requirements

- Node.js 18+
- npm 9+

## Getting Started

```bash
npm install
npm start
```

This launches the renderer with hot reload plus an Electron shell for live previews of the landing hero.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Runs the app in development mode with live reload. |
| `npm run lint` | Lints source files. |
| `npm run test` | Executes unit tests (if present). |
| `npm run package` | Builds a distributable bundle for the current platform. |

## Environment

Create a `.env` file (see `.env.example`) to configure values such as `AUTH_PORTAL_URL`, which powers the “Sign up” CTA.

## Project Structure

- `src/main` – Electron main process utilities.
- `src/renderer` – React UI (landing hero, Supabase client, styling, etc.).
- `assets` – Media used by the hero surface.

## License

MIT © Udula Abeykoon
