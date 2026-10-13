# Run Guide

This project is a React + TypeScript article app with a static-first data source, IndexedDB caching, a local SQLite API, and a Firebase-ready production path.

## 1) Install dependencies

From the project root:

```bash
npm install
```

For the local API:

```bash
cd api
npm install
```

## 2) Configure the backend source

Create a `.env` file in the project root with either SQLite or Firestore:

```env
DATA_SOURCE=sqlite
VITE_DATA_SOURCE=sqlite
```

or

```env
DATA_SOURCE=firestore
VITE_DATA_SOURCE=firestore
```

The app reads `DATA_SOURCE` and uses SQLite or Firestore for article reads and writes.

## 3) Start the app in development mode

From the project root:

```bash
npm run dev
```

The app runs by default on:

```text
http://localhost:5173/
```

## 4) Start the local SQLite API

In a second terminal:

```bash
cd api
node server.js
```

The API runs on:

```text
http://localhost:3001/
```

Available endpoints:

- GET /health
- GET /api/categories
- GET /api/articles
- GET /api/articles/:category
- GET /api/articles/:category/:slug
- POST /api/articles

The shared contract for all Node and Python REST endpoints is
[api/openapi.json](api/openapi.json). Use
[public/data/schemas/article.schema.json](public/data/schemas/article.schema.json)
to validate article JSON and
[public/data/schemas/article-manifest.schema.json](public/data/schemas/article-manifest.schema.json)
to validate `public/data/articles.json`.

## 5) Run the Python FastAPI backend

An alternative Python backend with the same API routes and SQLite database is
available in `api-python/`. See [api-python/README.md](api-python/README.md) for
virtual-environment setup, configuration, and the full endpoint list. By
default it listens on port `8000` and shares `api/data/articles.db`.

The frontend currently connects to the Node backend on port `3001`; point its
API URLs at port `8000` or configure a proxy to use FastAPI.

## 6) Build for production

From the project root:

```bash
npm run build
```

The build output is generated in:

```text
dist/
```

## 7) Run end-to-end CRUD tests

Install the project dependencies and Playwright's Chromium browser:

```bash
npm install
npx playwright install chromium
```

Playwright starts the Vite app and Node API for the test run. The API uses a
new temporary SQLite database for each run and removes it when the run ends;
the normal `api/data/articles.db` database is not used.

```bash
npm run test:e2e          # Headless browser
npm run test:e2e:headed   # Visible browser window
npm run test:e2e:ui       # Interactive Playwright Test UI
```

The CRUD test signs in with the local demo account, creates an article, checks
that it can be read after a page reload, updates it, and deletes it.

## 8) Deploy to GitHub Pages

The project includes a Pages deployment workflow in:

```text
.github/workflows/pages.yml
```

Push to the main branch, or run the workflow manually from GitHub Actions.

## 9) Firebase mode

The code includes a Firebase-ready configuration in:

```text
src/firebase/firebase.ts
```

Replace the demo config with your real Firebase project values to enable the authenticated production write path.

## 10) Useful commands

```bash
npm run dev
npm run build
npm run preview
```

For the local API:

```bash
cd api
node server.js
```
