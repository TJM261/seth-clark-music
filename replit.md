# Seth Clark Music

A standalone music portfolio for Seth Peter Clark, converted from the supplied Joomla homepage HTML.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm --filter @workspace/seth-clark-music run dev` — run the website (through its managed workflow)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- The current website is frontend-only and does not require a database or API.

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)
- Website: React + Vite

## Where things live

- `artifacts/seth-clark-music/src/` — standalone homepage and styling.
- `.local/conversation-workspace/files/attached_assets/` — the two original Joomla HTML snippets supplied for conversion.

## Architecture decisions

- The supplied homepage is being migrated without redesigning its content or visual identity.
- Image assets remain hosted at `https://sethpeterclarkmusic.com` for now. Secondary pages are not migrated yet, so their links should point to that site, not unresolved local routes.
- The navigation mirrors the supplied header hierarchy but must not depend on Joomla scripts.

## Product

- Homepage introduces Seth, his four albums, biography, and gallery imagery.

## User preferences

- Use the existing website's logo file and internal files for now.

## Gotchas

- The source HTML uses root-relative `/images/...` URLs and Joomla image fragments; on this new domain they need absolute URLs to the original site, without the fragment.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
