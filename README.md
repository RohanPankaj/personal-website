# rohanpankaj.com

Personal site, built with [Astro](https://astro.build) and deployed to GitHub Pages.

## Run it locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Editing the text

Most of the words on the site live in plain files in `src/content/`, so you can change them without touching any layout code:

| Page | File | What's in it |
| --- | --- | --- |
| About | `src/content/about.md` | Headline, photo caption, "Beyond the lab" cards, and the bio paragraphs below the `---` line |
| Home | `src/content/home.md` | The "Currently" strip |
| Research | `src/content/research.md` | Page title, intro, and one entry per research card |
| Experience | `src/content/experience.md` | Jobs, education, honors |
| Writing | `src/content/writing/` | One `.md` file per piece, or per link to a piece published elsewhere. [How to add one](src/content/writing/README.md) |

Tips:

- In `about.md`, wrap a phrase in `**double asterisks**` to show it in red, like the design.
- In the `.md` files, keep the indentation and the `- ` at the start of list items. If a line contains a colon followed by a space, put the whole value in quotes.
- To add a research card or job, copy an existing block and edit it. The first research entry gets the highlighted pink card.
- Run `npm run dev` to preview changes at http://localhost:4321 before pushing.

## Where the code lives

| What | File |
| --- | --- |
| Header, footer, fonts, page `<head>` | `src/layouts/Base.astro` |
| Colours and shared styles | `src/styles/global.css` |
| Page layouts | `src/pages/*.astro` |
| Photos | `src/assets/` (resized and converted to WebP at build time) |

## Deploying

Every push to `main` builds the site and deploys it with `.github/workflows/deploy.yml`. In the repo's **Settings → Pages**, **Source** must be set to **GitHub Actions**. That was already the case for the old site.

The workflow reads the site's address from GitHub Pages, so the same build works on the custom domain and at `https://<user>.github.io/<repo>/`.

## Old links

The previous site used URLs like `about.html` and `writing/what-is-quantum.html`. Small redirect pages in `public/` send those to the new pages, so links already shared keep working. Files in `public/docs/` (CV, thesis) stay at the same URLs as before.
