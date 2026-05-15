# Astro backend proxy

Run the Odeva booking widget on a server-rendered Astro site where the GraphQL API key stays on the server. The browser talks to your own `/api/graphql` endpoint, which forwards each request to `https://booking.odeva.app/graphql` with the secret `ODEVA_API_KEY` attached.

Pick this pattern when:

- You already have a backend and want one place to apply auth, logging, or caching to Odeva traffic.
- Your API key has no origin restriction (e.g. a server-only key) and must never reach the browser.
- You want to expose only the subset of GraphQL operations your frontend needs by filtering them in the proxy.

For a no-backend integration, see [`../astro-public-embed`](../astro-public-embed) instead.

## Run it

```sh
cp .env.example .env       # then set ODEVA_API_KEY
npm install
npm run dev                # http://localhost:4321
```

Build for production:

```sh
npm run build              # outputs a Node server bundle
node ./dist/server/entry.mjs
```

The example is wired for `@astrojs/node` in standalone mode. Swap the adapter in `astro.config.mjs` if you deploy to Vercel, Netlify, Cloudflare, etc.

## Next Steps

- The `orgSlug` in `src/pages/index.astro` is set to `crystal-springs` (our demo org). Replace it with your own org slug.
- The proxy currently forwards every operation. For a public-facing site, restrict it to the operations your widget actually uses.
