# CBW26 — Backend Local Setup and Technologies

This project has two independent halves, each with its own dependencies:

- `frontend` — React + TypeScript, built with Vite (runs in the browser)
- `backend` — Node.js + Express + TypeScript (runs as a local server)

They communicate over HTTP; they do **not** share a `package.json` or `node_modules`.
They do share a `.gitignore`.

## Prerequisites

- Node.js installed (check with `node -v`)
- npm installed (comes with Node)

## 1. Clone and install

```bash
git clone <repo-url>
cd CBW26
```

This is one repo, but it contains two separate npm packages — `frontend` and `backend` each have their own dependency list, so each needs its own `npm install`:

```bash
cd frontend
npm install

cd ../../backend
npm install
```

This creates `node_modules/` in both folders (not committed to git — regenerated from `package.json` + `package-lock.json` every time).

## 2. Set up backend environment variables

The backend reads secrets/config from a `.env` file, which is **not** committed to git. Create one in `backend/`:

```bash
cd backend
touch .env
```

Ask a teammate which keys/values need to go in it and fill those in — share values privately.

## 3. Run the backend

**Terminal 1 — backend:**
```bash
cd backend
npm run dev
```
Should print `Server running on http://localhost:3000`. Sanity check: visit `http://localhost:3000/api/health` in a browser — you should see a JSON response. (Visiting `http://localhost:3000/` directly will say `Cannot GET /` — that's expected, since the API only responds on defined routes like `/api/health`, not the root path.)

# Technologies & Project Structure


- **React** — JavaScript frontend library. Component-based; handles updating and rendering. Components are independent building blocks of the site (e.g. a search bar), and behave like functions that take `props` as input and return React elements in JSX. Uses **JSX** (JavaScript XML), similar to HTML, to describe UI trees — this gets compiled into plain JS calls before running. Can also `fetch()` from third-party APIs directly, without going through a backend.

- **TypeScript** — type-checking extension language for JavaScript. Layers on top of React, enforcing type-correctness within and between components. Currently pinned to version `^5.7.0` in the backend to avoid compatibility issues with `ts-node`/`ts-node-dev` (newer major versions broke that toolchain).

- **Node.js** — backend runtime. This is the environment that allows the backend to run outside the browser. Enables the full-stack TypeScript development we're going for, allowing us to use TS on both frontend and backend.

- **Express** — web framework for Node.js, abstracting HTTP handling. Makes API routing much easier, and also helps with error handling when network issues arise.

- **CORS** (Cross-Origin Resource Sharing) — middleware package that allows frontend and backend (on different `localhost` ports) to communicate with each other. ([docs](https://expressjs.com/en/resources/middleware/cors/))

- **dotenv** — module that manages secrets (like API keys) from a `.env` file. Loads these environment variables from `.env` into Node.js's `process.env`.

## Project Structure

The project is divided into `backend` and `frontend` root folders. Each has its own `package.json`.

The backend stores API keys, hidden from users. To fetch from third-party APIs, the React frontend calls the backend server, which holds the API keys. The server then passes the response back to the frontend, where it can be displayed.

- **`package.json`** — the central config file for each app. Manages dependencies (like React and Express), runs scripts (command-line tasks used regularly while working on the project, like `start`), and records the name/version of the project.

- **`tsconfig.json`** — config file that informs the TypeScript compiler (`tsc`) how to compile the code.

- **`node_modules/`** — where installed dependencies actually live, generated per-folder by `npm install` from `package.json`. Not committed to git.

- **`.env`** — holds secrets (like API keys) for the backend. Not committed to git, unlike `package.json` and `tsconfig.json`.

- **`.gitignore`** — a single copy at the repo root, excluding `node_modules/`, `.env`, and build output from git across both `frontend` and `backend`.

## APIs and Data

- **`open-meteo`** - Weather. npm native package install. No API key.
- **`TrailSplits`** - Trails. no native npm package, use Express routes to fetch data. No API key. Can work with MapLibreGL JS to create interactive, 3D or 2D maps.