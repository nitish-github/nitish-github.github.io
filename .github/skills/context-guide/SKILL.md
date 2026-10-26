---
name: context-guide
description: 'Reconstruct or rebuild this article application from its project context. Use when recreating the repository, restoring major features, mapping architecture, or deciding implementation order and acceptance checks.'
---

# Context Guide: Recreate the Article App

Use this guide as the implementation brief when rebuilding the project or a
large part of it. Recreate the behavior and data contracts described here, not
just the visual shell. The checked-in source, shared contracts, and focused
project agents are the final authority when details differ from this summary.

## Product Goal

Build a browser-based article library and authoring app. Readers browse a
category tree and read articles; signed-in users create, edit, and delete their
own articles. Articles may come from bundled static content or a selected
persistence backend. The article structure model in
`.github/docs/structure.md` describes articles as a discriminated union with
ordered content items. Each content item's `ContentType` selects its
rendering/editing behavior; versions belong to that item and do not have an
independent editor type.

## Required Technology and Runtime Shape

- Frontend: React, TypeScript, Vite, Material UI, and React Router's
  `HashRouter`; keep it deployable as a static GitHub Pages site.
- Readers/editors: custom plain-text, Tiptap, Lexical, and Markdown
  implementations. Load editor/reader implementations lazily through the
  shared renderer and preserve editor JSON when saving.
- Data/persistence: static manifest and files under `public/data/`, IndexedDB
  caching, an Express + SQLite API under `api/`, a behavior-compatible
  FastAPI + SQLite alternative under `api-python/`, and an optional
  Firebase/Firestore repository.
- Shared backend SQL, schema, and migrations live in `database/`. The Python
  backend defaults to the Node backend's SQLite database.

## Architecture Map

| Area | Responsibility |
| --- | --- |
| `src/App.tsx`, `src/pages/` | Hash routes, shared shell, article browsing, and user authoring console |
| `src/components/` | Article listing and reading UI |
| `src/ArticleEditor.tsx`, `src/editor/` | Article composition plus four editor and reader implementations |
| `src/types/article.ts` | Shared runtime article, category, and content serialization types |
| `src/lib/articleData.ts` | Article normalization and static-manifest helpers |
| `src/database/articleRepository.ts` | Static article loading, caching, and backend selection / CRUD |
| `src/database/` | IndexedDB and Firebase persistence adapters |
| `src/auth/` | Authentication context, local API session, and protected-route behavior |
| `public/data/articles.json`, `public/data/` | Nested category manifest and JSON/Markdown article files |
| `api/` | Node/Express HTTP service backed by SQLite |
| `api-python/` | Alternative FastAPI service implementing the same API contract |
| `database/` | SQL schema, migrations, and queries shared by the backends |
| `api/openapi.json` | Shared REST contract |
| `public/data/schemas/` | Article and static-manifest JSON Schemas |
| `tests/e2e/` | Playwright browser tests for article CRUD and editor serialization |
| `.github/workflows/pages.yml` | Build and deploy the static frontend to GitHub Pages |

Read the existing pages/components and repositories before replacing them:
their current boundaries capture where routing, persistence, and rendering
belong. Keep the Node and Python API behavior aligned, and use the focused
agents in `.github/agents/` for specialized auth, editor, or server work.

## Core Contracts and Behavior

### Article representation

Use `.github/docs/structure.md` and its companion
`.github/docs/structure-typescript.ts` for the documented article structure
model. It defines `Article` as a discriminated union of standard, question, and
quote articles. Shared fields include `articleId`, `type`, `title`, `slug`,
`tags`, `authors`, numeric timestamps, and an ordered `structure` of content
items. Optional `summary` and the `display()`, `edit()`, and `download()`
interface methods also belong to the model; methods are behavior, not
serialized JSON fields. `validateArticle` rejects blank titles or slugs,
requires at least one author and a non-empty structure, requires at least two
items for question articles, and exactly one for quote articles.

Each content item is discriminated by `ContentType` (`text`, `markdown`,
`embed`, `image`, `code`, `tiptap`, or `lexical`) and has string `content`,
`contentId`, and a required `history` of versions. The item type determines
the rendering and editing behavior. A `ContentVersion` contains its own
`versionId`, numeric `updatedAt`, and string `content`; it has no separate
editor/type field. `tiptap` and `lexical` items may carry optional JSON, while
Markdown items may carry optional `frontMatter`.

The TypeScript structure document is a data/interface model, not an API
contract or proof that every runtime implementation uses identical field
names. Inspect `src/types/article.ts`, the static-data schemas, and
`api/openapi.json` before changing runtime serialization or public payloads.
Treat those runtime and API contracts as authoritative for their respective
surfaces, keep the Node and Python APIs aligned, and do not silently flatten or
discard persisted content.

### Static content

`public/data/articles.json` describes nested categories. Category entries may
point to JSON articles or Markdown articles; Markdown entries use `format:
"markdown"`, a `path`, and `articleIds`. The repository fetches article files,
parses optional YAML front matter for Markdown metadata, normalizes the result,
and caches category results in IndexedDB. The structure model's Markdown
content item can carry optional `frontMatter`; do not assume the model's
serialized example is the static Markdown file or API payload. Preserve GFM
rendering and do not assume every category or article is API-backed.

### Backend selection and authoring

The article repository chooses SQLite or Firestore from the configured
`DATA_SOURCE` / `VITE_DATA_SOURCE` value and defaults to SQLite. Keep persistence
behind repository functions; UI components should not implement parallel
network or database logic. Protected authoring routes require an authenticated
user. SQLite-backed authoring uses the local API; Firestore-backed authoring
uses the Firebase adapter.

The Node service listens on port `3001`, and the frontend currently targets
`http://localhost:3001`. The Python alternative defaults to port `8000`.
Routes cover health, login/session/preferences, categories, public articles,
the current user's articles, and article create/update/delete. Consult
`api/openapi.json` and the Python README for full request/response details.

## Rebuild Order

1. Establish the runtime article and manifest types plus the JSON/OpenAPI
   contracts. Use the documented structure model as a reference, and preserve
   each runtime content format through serialization and rendering.
2. Implement the static manifest loader, category traversal, Markdown metadata
   parsing, normalization, and IndexedDB cache.
3. Implement backend adapters and API behavior against the same article
   contract; use the shared SQL assets and keep Express/FastAPI behavior
   equivalent.
4. Implement authentication state and route protection, then the shared app
   shell, article list/reader, and user authoring flow.
5. Implement the content renderers/editors behind the common runtime contract.
   Preserve lazy loading so an article only loads the necessary implementation.
6. Add end-to-end CRUD coverage, including create/read-after-reload/update/
   delete and persistence of content type and content.
7. Verify static production build and GitHub Pages deployment configuration.

## Local Setup and Verification

From the repository root:

```bash
npm install
npm run dev
```

For SQLite development, start the API in another terminal:

```bash
cd api
npm install
npm run dev
```

Configure `DATA_SOURCE=sqlite` and `VITE_DATA_SOURCE=sqlite` for local API
development. Firestore requires valid project configuration; the checked-in
Firebase values are demo placeholders and must not be treated as usable
credentials. The Firebase module is `src/database/firebase.ts`.

Run the frontend checks:

```bash
npm run lint
npm run build
npm run test:e2e
```

The Playwright setup starts the app and Node API and uses a temporary SQLite
database. Install Chromium with `npx playwright install chromium` when it is not
available. For FastAPI setup and environment variables, follow
`api-python/README.md`. For Pages deployment, preserve
`.github/workflows/pages.yml`.

## Acceptance Checks

- Category navigation and static JSON/Markdown articles work without requiring
  an API-backed copy of every article.
- Supported content formats round-trip their serialized content through the
  authoring API and reader.
- Authentication protects authoring routes and the Node/FastAPI endpoints
  enforce the same contract.
- Article and manifest JSON validate against the checked-in schemas.
- `npm run lint`, `npm run build`, and the Playwright CRUD test pass.
- New runtime configuration is documented, and no real credentials or local
  database contents are committed.

## Documentation Notes

Use `RUN_GUIDE.md` for current local setup and end-to-end test instructions.
`README.md` contains the basic user workflow, but some paths/details there may
lag the source; for example, the Firebase module currently lives at
`src/database/firebase.ts`. Verify paths in the repository rather than
recreating stale documentation literally.
