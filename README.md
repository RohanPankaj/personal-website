# rohanpankaj.com

Personal site, built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Where things live

| What | File |
| --- | --- |
| Header, footer, fonts, page `<head>` | `src/layouts/Base.astro` |
| Colours and shared styles | `src/styles/global.css` |
| Home (typed intro + ion-chain animation) | `src/pages/index.astro` |
| About, Research, Projects, Experience | `src/pages/*.astro` |
| Writing list and categories | `src/data/writing.ts` (the Writing page and Home both read it) |
| Photos | `src/assets/` (resized and converted to WebP at build time) |

To add a piece of writing, add an entry to `src/data/writing.ts`. Give it a `url` once it's published; without one it shows as "Coming soon". Set `homeRank` to feature it on the Home page.

## Deploying

Every push to `main` builds the site and deploys it with `.github/workflows/deploy.yml`. In the repo's **Settings → Pages**, **Source** must be set to **GitHub Actions**. That was already the case for the old site.

The workflow reads the site's address from GitHub Pages, so the same build works on the custom domain and at `https://<user>.github.io/<repo>/`.

## Old links

The previous site used URLs like `about.html` and `writing/what-is-quantum.html`. Small redirect pages in `public/` send those to the new pages, so links already shared keep working. Files in `public/docs/` (CV, thesis) stay at the same URLs as before.
