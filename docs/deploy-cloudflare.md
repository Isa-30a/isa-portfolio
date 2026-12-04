# Deploying to Cloudflare Workers

The site runs on [vinext](https://vinext.dev) and deploys to Cloudflare Workers
with the native `cf` toolchain. The `next` commands still work for local Next.js
development, so both toolchains can be compared during a migration.

## Local commands

| Command                | What it does                                     |
| ---------------------- | ------------------------------------------------ |
| `npm run dev:vinext`   | Vite dev server on port 3001                     |
| `npm run build:vinext` | Production build and route prerendering          |
| `npm run start:vinext` | Preview the built Worker locally                 |
| `npm run deploy:vinext`| Build and deploy the Worker to Cloudflare        |

## First deploy

```bash
npx cf auth login
npm run deploy:vinext
```

`cloudflare.config.ts` declares the Worker (`isa-portfolio`). Set
`CLOUDFLARE_ACCOUNT_ID` in CI, or add `accountId` to the top level of the
configuration.

## Custom domain

Both hostnames are attached in `cloudflare.config.ts`:

```ts
domains: ["ialvarados.dev", "www.ialvarados.dev"],
```

The `ialvarados.dev` zone must be in the same Cloudflare account. Custom domains
are applied when the Worker is deployed; Cloudflare creates the DNS records.

## Workers Builds (CI)

When connecting the repository in the Cloudflare dashboard:

- **Build command**: leave empty.
- **Deploy command**: `npm run deploy:vinext`.
- **Preview command**: `npx vinext-cloudflare previews deploy`.
- Authenticate with `CLOUDFLARE_API_TOKEN` (and `CLOUDFLARE_ACCOUNT_ID` unless it
  is set in `cloudflare.config.ts`).

## Caching

The project uses the Static Assets cache (`staticAssetsAdapter` in
`vite.config.ts`) and prerenders every route at build time
(`prerender: { routes: "*" }`). Pages are served from Workers Static Assets; no
KV namespace or data cache is required for this portfolio.
