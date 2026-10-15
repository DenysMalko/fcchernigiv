# FC Chernihiv frontend

Nuxt 4 frontend for the FC Chernihiv website. Content is loaded from WordPress
through WPGraphQL.

Use Node.js 22.21.1. Vite 7 is not compatible with Node.js 18.

## Setup

```bash
cp .env.example .env.local
pnpm install
```

Set `GRAPHQL_URL` in `.env.local` if WordPress is not available at the default
local address.

## Development

```bash
pnpm dev
```

The application is available at <http://localhost:3000>.

## Validation

```bash
pnpm check
```

This runs Nuxt TypeScript checking and ESLint. To validate static generation
against the configured GraphQL endpoint, run:

```bash
pnpm generate
```

## Main directories

- `app/pages`: routes and page-level SEO.
- `app/components`: reusable UI.
- `app/composables`: GraphQL execution and reusable state.
- `app/graphql/queries`: GraphQL operations.
- `app/server/api`: Nuxt server endpoints.
- `app/types`: shared TypeScript declarations.
