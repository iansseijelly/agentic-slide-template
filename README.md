# iansseijelly slide template

## Setup

Requires Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Open the local URL printed by Slidev. Edit the Markdown files in `src/slides/`
for content. `src/slides.md` sets deck options and assembles those files in order
using `src:` entries. Put images in `src/assets/figures/` and reference them
relative to the slide file, e.g. `<img src="../assets/figures/example_light.svg" alt="Description" />`.

The starter slides are a gallery of the styling API with placeholder text.
Replace them with your own.

## Styling

`src/style.css` starts with the styling API: the slide frame, the layout classes
(`.cols`, `.fit`) and the content classes (`.note`, `.lead`, `.presenter`, `.label`,
`pre.trace`, and others). Compose slides from these where possible, and turn
recurring one-off styles into shared ones. The palette follows Apple's light and dark neutrals with a
green accent; code uses GitHub's classic colours (`src/setup/shiki.ts`).

## Writing slides with Claude Code

`.claude/skills/iansseijelly-slides/` is a project skill with the content rules
and workflow for decks built on this template, plus a layout check script.

## Generate

Build the HTML presentation into `dist/`:

```sh
npm run build
```

Install Chromium and its system libraries once for PDF export on Linux
(the system-library step may ask for sudo):

```sh
npx playwright install --with-deps chromium
```

On macOS or Windows, use `npx playwright install chromium`.

Generate light and dark PDFs in `exports/`:

```sh
npm run export:light
npm run export:dark
```

Choose a filename (add `--dark` for the dark theme):

```sh
npm run export -- --output exports/my-talk.pdf
npm run export -- --dark --output exports/my-talk-dark.pdf
```

Set `exportFilename` in `src/slides.md` to change the default for `npm run export`.
The `export:light` and `export:dark` shortcuts keep their fixed filenames.
