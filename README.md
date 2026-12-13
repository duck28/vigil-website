# vigil-website

The product website for [Vigil for Mac](https://github.com/duck28/vigil-for-mac), at **https://vigil.rollando.dev**.

It's built with Vite, React and TypeScript, prerendered to static HTML, and served from a Cloudflare Worker with static assets. The site is in English and German, follows the light/dark theme, and generates `llms.txt` and a Markdown edition at build time.

```bash
npm install
npm run dev       # http://127.0.0.1:4173
npm run build     # type-check, build, prerender → dist/
npm run deploy    # build + wrangler deploy
```

To release a new app version, update `APP_VERSION` in `src/config.ts`, add an entry to `src/changelog.ts`, and update `softwareVersion`/`downloadUrl` in `index.html`.
