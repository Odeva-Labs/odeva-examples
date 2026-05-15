# Astro public embed

Drop the Odeva booking widget into a static Astro site with no backend at all. The browser calls `https://booking.odeva.app/graphql` directly using an origin-restricted public API key (`pk_live_…`).

Pick this pattern when:

- You only have a static site.
- You can lock the API key to the exact origin(s) you serve from. The Odeva dashboard rejects requests from any other origin, so the key is safe to ship in the page source.
- You're embedding into a static-site host (Netlify, GitHub Pages, S3, Vercel static, etc.).

If you can't restrict the key by origin, or you want to keep the key off the client entirely, see [`../astro-backend-proxy`](../astro-backend-proxy) instead.

## Run it

```sh
cp .env.example .env       # then set PUBLIC_ODEVA_API_KEY
npm install
npm run dev                # http://localhost:4321
```

For local development your key must allow `http://localhost:4321` as an origin. Add it to the key's allowed-origins list in the dashboard, or create
a separate dev-only key.

Build for production:

```sh
npm run build              # outputs static files to ./dist
```

## Next steps

- The `orgSlug` in `src/pages/index.astro` is set to `crystal-springs` (a demo org). Replace it with your own org slug.
- Use `PUBLIC_ODEVA_API_KEY` only for keys you have already restricted by origin. Anything in `import.meta.env.PUBLIC_*` ends up in the bundle.
