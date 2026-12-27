# bhnmzm.com

Personal site of Behnam Azimi. Next.js 16 (App Router), TypeScript, Tailwind CSS v4. Deployed on Vercel from `main`.

```bash
npm ci
npm run dev        # http://localhost:3000
npm run build
npm run typecheck && npm run lint && npm test
```

## Layout

- `src/app`: routes only (home, `/blog`, `/blog/[slug]`, metadata routes).
- `src/features`: one folder per home section. A feature never imports another feature.
- `src/components`: shared presentational pieces and SVG illustrations.
- `src/content`: typed data (profile, projects, proxy notes) and the blog posts in `posts/*.md`.
- `src/lib`: posts and markdown pipeline, dates, site settings (theme, cat), clarinet synth.

## Analytics and post loves

PostHog starts in `src/instrumentation-client.ts`. The heart under a post sends a `post_loved` or `post_unloved` event. Each visitor's latest one decides whether they count, and visitors on the same network count once. The public count comes from the PostHog endpoint in `endpoints/post-loves.yaml`, refreshed hourly. After changing that file, run `hog endpoints push endpoints/post-loves.yaml`.

PostHog runs `posthog/hash-love-ip.hog` as a transformation on love events before storing them: it swaps the visitor's IP for a keyed hash. That file is a copy, so paste changes into the "Hash IP on love events" transformation in PostHog.

PostHog is off in local dev. Run `npm run dev:posthog` to turn it on for that session.

Copy `.env.example` to `.env.local` and fill it in, and set the same variables in Vercel.

The design source is `docs/design/home-v10.dc.html`.

Posts are licensed as in `LICENSE-posts`, the source as in `LICENSE-project-source`.
