# San José Central Market visitor guide

Independent Spanish and English visitor information for the market in San José, Costa Rica. This is a static Astro7.2.10 site with a link to the official Costa Rican IMN forecast and Google Analytics choice controls.

Normal routes: home, privacy, terms, cookie settings and photo credits, in both existing languages. Error routes and aliases return404/noindex through the default Worker. The established www entrance redirects to HTTPS apex preserving path/query; no new hostname binding is configured here.

Use the pinned pnpm11.24.0 package manager and declared Node24.20.0:

```sh
corepack pnpm install --frozen-lockfile
corepack pnpm check
corepack pnpm audit:source
corepack pnpm build
npx wrangler deploy --dry-run
```

Cloudflare project: sanjosecentralmarket. The default deploy uses src/worker.js with ASSETS on dist and run_worker_first. Dry-run does not establish browser or production acceptance. Photographic sources/licences are documented in PHOTO-SOURCES.md and the visible credit pages.
