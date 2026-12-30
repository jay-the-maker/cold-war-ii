# Cold War II

A work-in-progress history of the second Cold War, built from public sources.

Live site: https://jay-the-maker.github.io/cold-war-ii/

Mostly written by AI from public sources, steered by Jay. Check the links.

## How the site is built

The pages are Markdown files, built with Jekyll (the builder GitHub Pages runs by default).

- `index.html`: front page (with `_includes/front-map.html`)
- `chapters/chapter-1.md` to `chapters/chapter-7.md`: the chapters, each a working draft
- `chapters.md`: chapter list
- `timeline.md`: echoes between the first and second Cold War, taken from the chapters
- `sources.md` and `_data/sources.json`: the bibliography and the open questions
- `notebook.md`: dated notebook entries
- `about.md`: how this is made and the truth-seeking standard
- `_layouts/default.html`, `assets/`: layout, newspaper style, dark-mode toggle, source filter

Each chapter's commit history is its changelog.

## Publishing

Make edits and commit them to `main`. The `gh-pages` branch is the live branch served by GitHub Pages. On every push to `main`, `.github/workflows/publish.yml` fast-forwards `gh-pages` to `main` and requests a Pages build. Do not edit `gh-pages` directly.

## Font

The masthead wordmark is drawn as SVG outlines from Saira Semi Condensed 800, under the SIL Open Font License 1.1. See `assets/fonts/OFL-SairaSemiCondensed.txt`.

## Corrections

Open an issue with the correction or suggested source, or use the link at the bottom of any page.
