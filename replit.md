# Seth Clark Music

A standalone music portfolio for Seth Peter Clark, converted from supplied Joomla page snippets.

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

- `artifacts/seth-clark-music/src/pages/` and `src/styles/` — homepage, biography, journey, overview, and album pages.
- `attached_assets/` — original album, biography, journey, and overview snippets. Earlier homepage snippets are preserved in `.local/conversation-workspace/files/attached_assets/`.

## Architecture decisions

- The supplied pages are migrated without redesigning their content or visual identity.
- Image assets remain hosted at `https://sethpeterclarkmusic.com` for now. The Gallery has not been supplied and still links to that site; all other menu destinations are local routes.
- The navigation mirrors the supplied header hierarchy. Four album pages retain the user-supplied track interactions as bundled, trusted source HTML and JavaScript, mounted from React without Joomla.

## Product

- Homepage plus About Me, The Complete Journey, Albums overview, and four individual albums. Album pages include searchable track cards, YouTube modals, and sharing controls.

## User preferences

- Use the existing website's logo file and internal files for now.

## Gotchas

- The source HTML uses root-relative `/images/...` URLs and Joomla image fragments; on this new domain they need absolute URLs to the original site, without the fragment.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
