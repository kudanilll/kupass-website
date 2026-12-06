# Kupass website

The official site for [Kupass](https://github.com/kudanilll/kupass), a free, open-source offline password manager for Android.

## Local development

Use Bun 1.4.5 and Node.js 26.

```bash
bun install --frozen-lockfile
bun run dev
```

Open `http://localhost:3000`. Routes live in `src/app/`, shared fonts and styles in `src/common/`, and the interface and motion in `src/components/`. Edit `src/data/site.ts` to update the APK and checksum links.

## Checks

```bash
bun run lint
bun run build
bunx playwright install chromium
bun run test:e2e
```

Playwright runs the production build in desktop and mobile Chromium. GitHub Actions also runs Lighthouse and checks the Docker image. To enable the optional repository hooks, use `git config core.hooksPath .githooks`. On Unix, mark them executable with `chmod +x .githooks/*` if needed.

## Deploying

Use the Next.js preset on Vercel. The canonical URL defaults to the Vercel production URL. Set `NEXT_PUBLIC_SITE_URL` at build time to override it.

For self-hosting, pass the public URL to the Docker build so canonical metadata, the sitemap and robots.txt point to the deployed site.

```bash
docker build --build-arg NEXT_PUBLIC_SITE_URL=https://your-domain.example -t kupass-website .
docker run --rm -p 3000:3000 kupass-website
```

Based on the [Nielcode Next.js boilerplate v0.5.0](https://github.com/nielcode-id/boilerplate/tree/5f79feb4dd4b54820391c5e5aed9ca9fab363f56). See [RULES.md](RULES.md) for Kupass conventions.
