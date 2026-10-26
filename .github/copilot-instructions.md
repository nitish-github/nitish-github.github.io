# Project Guidelines

## Project structure

- `src/` contains the React and TypeScript application. Keep pages, shared UI,
  data access, authentication, and editor implementations in their existing
  folders.
- `src/editor/` contains the custom, Lexical, Markdown, and Tiptap editors and
  readers. Preserve the shared article and editor types in `src/types/article.ts`.
- `api/` is the Express/SQLite backend; `api-python/` is its FastAPI/SQLite
  alternative. Keep their HTTP behavior aligned.
- `public/data/` contains the static article manifest and article content.
- `.github/agents/` contains focused project agents. API and static-data JSON
  contracts are in `api/openapi.json` and `public/data/schemas/`.
- For whole-project reconstruction or architecture discovery, use the
  [Context Guide](skills/context-guide/SKILL.md) as the implementation brief.

## Coding standards

- Follow the surrounding TypeScript/React and Python patterns; prefer existing
  types, helpers, and components over parallel implementations.
- In TypeScript, use two-space indentation, single quotes, no semicolons,
  `PascalCase` React components, and `camelCase` functions and variables.
- Keep UI components focused, use typed props and explicit return behavior, and
  preserve lazy loading for editor implementations.
- In Python, use four-space indentation, type annotations, and the existing
  FastAPI/Pydantic patterns.
- Keep API payloads and responses consistent across both backends. Update the
  OpenAPI contract and the relevant JSON Schema whenever a public payload
  changes.
- Handle failures explicitly. Do not hide API, persistence, or editor errors
  behind success-shaped defaults.
- Keep changes scoped; do not reformat or rewrite unrelated files.

## Validation

- Run `npm run lint` and `npm run build` for frontend TypeScript or UI changes.
- Run backend-specific checks for changes under `api/` or `api-python/`.
- Validate JSON files as JSON and validate their data against the schemas when
  changing API or static article contracts.
- Update the relevant README or run guide when setup, behavior, or API contracts
  change.
