# FC Chernihiv website

## Project overview

This repository contains the official FC Chernihiv website. It consists of:

- `web/`: Nuxt 4 frontend using Vue 3, TypeScript, Tailwind CSS and urql.
- `docker/`: local WordPress CMS, MariaDB, WP-CLI and phpMyAdmin.
- `import/`: one-off WordPress content migration scripts and data. Do not edit or
  run these unless the task explicitly concerns content migration.
- `.github/workflows/deploy.yml`: static-site generation and production deploy.

WordPress with WPGraphQL and ACF is the content source. The frontend does not
access the database directly.

## Frontend architecture

Follow the existing Nuxt directory structure instead of introducing a separate
architecture without a concrete need:

- Routes and page-level SEO belong in `web/app/pages/`.
- Reusable UI belongs in `web/app/components/`.
- Data fetching and reusable state belong in `web/app/composables/`.
- GraphQL documents belong in `web/app/graphql/queries/`.
- Shared TypeScript declarations belong in `web/app/types/`.
- Server endpoints belong in `web/app/server/api/` and should remain thin.

The normal GraphQL data flow is:

1. Define the operation in a `.gql` file.
2. Execute and type it in a composable with `@urql/vue`.
3. Expose computed data, `fetching`, `error`, and the existing SSR readiness
   pattern to the page or component.

GraphQL response keys are case-sensitive. Type names and property access in a
composable must exactly match the root fields selected by its query.

## Coding rules

- Use Vue Composition API and `<script setup lang="ts">`.
- Keep TypeScript strict and do not introduce `any`; add a focused declaration
  for browser libraries when necessary.
- Keep business/data transformation logic out of templates and move reusable
  logic into composables or utilities.
- Preserve SSR/SSG behavior. Guard browser-only APIs with client-only lifecycle
  hooks or `import.meta.client`.
- Use runtime configuration for environment-dependent values. Never commit,
  expose, or log secrets.
- Do not leave debug `console.log` statements in application code.
- Keep loading, error, empty, and success states explicit on data-driven pages.
- Reuse existing components and styles before adding new abstractions.
- Do not manually edit generated or third-party content, including
  `web/.nuxt/`, `web/.output/`, `web/node_modules/`, and vendor WordPress
  plugins.
- Preserve unrelated user changes in the working tree.

## Package manager and commands

Use `pnpm` in `web/`. The lockfile is `web/pnpm-lock.yaml`.
Use Node.js 22.21.1 as pinned by `.nvmrc` and `.node-version`; Vite 7 does not
support Node.js 18.

```bash
cd web
pnpm install
pnpm dev
pnpm typecheck
pnpm lint
pnpm check
pnpm generate
```

`pnpm check` is the normal validation command. Run `pnpm generate` as well when
changes can affect routing, prerendering, runtime configuration, or deployment.
Generation requires a reachable GraphQL endpoint.

## Change workflow

Before significant architectural changes, explain the proposed architecture,
the affected files, and the data flow, and wait for approval. Small fixes and
changes that follow the established architecture do not require an approval
pause.

After implementation, report the files changed and the validation commands run.
If a check could not run, state the reason explicitly.
