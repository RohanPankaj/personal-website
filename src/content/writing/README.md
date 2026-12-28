# Adding a piece of writing

Each `.md` file in this folder is one entry on the Writing page. Add a file to `main` and the site updates itself in a minute or two.

On GitHub: **Add file → Upload files**, drop your `.md` in, and commit.

## Something you wrote for this site

```
---
title: What Is a Qubit?
category: explainer
date: 2026-01-15
summary: One or two sentences for the list.
---

Your text, in normal Markdown.
```

The file name becomes the address: `what-is-a-qubit.md` is published at `/writing/what-is-a-qubit/`.

## Something published elsewhere

Add a `link` and leave out the text. The entry opens that page in a new tab.

```
---
title: The Quantum Bombe
category: policy
date: Oct 2023
summary: One or two sentences for the list.
link: https://www.brownpoliticalreview.org/world/article/the-quantum-bombe
publication: Brown Political Review
publication_short: BPR
---
```

## Settings

All of them are optional.

| Setting | What it does | If you leave it out |
| --- | --- | --- |
| `title` | The title | Uses the first `# Heading`, or else the file name |
| `category` | `policy`, `explainer`, `tutorial` or `thought` | `thought` |
| `date` | `2026-01-15`, `Jan 2026` or `2026`. Newest pieces come first | No date shown, listed at the top |
| `summary` | Text in the list. `*Asterisks*` make italics | No summary |
| `link` | Address of a piece published elsewhere. Any text in the file is ignored | The file's own text is the piece |
| `publication` | Where it was published | The link's website |
| `publication_short` | Shorter name for the Writing page | `publication` |
| `home` | Also show it on the Home page: `1` is the top spot | Not on the Home page |
| `home_label` | Small label above the title on the Home page | The publication or category |

## Good to know

- A file with no text and no `link` shows as "Coming soon".
- A file whose name starts with `_` is not published, so `_my-draft.md` stays off the site. This repo is public, though, so people can still find it here.
- To use a picture, upload it to this folder too and write `![Description](my-picture.jpg)`. The picture's file name can't have spaces.
- Equations use LaTeX: `$P_r$` in a sentence, or `$$E = aP + bP^3$$` on a line of its own. A mistake in one shows as red text. To write a price, put a backslash first: `\$5`.
- If a change doesn't show up, look at the **Actions** tab. A failed run names the file and the problem, and the site keeps its last working version.
