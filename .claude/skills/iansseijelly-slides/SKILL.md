---
name: iansseijelly-slides
description: Content rules, styling API use and workflow for Slidev decks built on the iansseijelly slide template. Use whenever writing, revising, restyling or reviewing slides in this repository — adding a slide, rewording, cutting, laying out code or figures, or preparing the PDFs — so the deck reads as a person's talk and not as generated text.
---

# iansseijelly slides

Goal: slides people read for their content. An audience that thinks "an agent made this" stops reading
charitably, so the deck must not show the habits agents fall into. The rules below come from revising a
real talk (object-centric event tracing, Nov 2026); each names the habit and the fix.

## Styling: prefer the API, grow it from recurring patterns

The API is documented at the top of `src/style.css`. Compose slides from it when possible:

- Frame: a slide is a title plus a body. The body is centred vertically under the title automatically.
  Avoid margins, spacers or `margin-top` offsets to position things.
- Layout: `.cols` for side-by-side blocks (`style="--cols: 3fr 2fr"` for uneven widths), `.fit` to shrink
  a block to its content. Columns stack their own children.
- Content: fenced code, `pre.trace` for output, `.note` for the slide's point, `.lead` under a title,
  `.presenter` on the title slide, `.label` for a rare caption, `.accent` for one highlight, plain tables
  with `<b>` row headers, `ol.agenda`.
- Layouts: `default`, `section` (title alone, or title + lead + presenter), `full-image` (light and dark
  screenshot plus `p.full-image-caption`).

When the API doesn't fit, a slide-specific class or style is fine; keep it small and next to the rest of
the CSS, not a margin hack to nudge one element. When the same kind of fix shows up on more than one slide,
turn it into a common API piece: generalize it, replace the one-off versions, and document it in the
comment block at the top of `style.css`. Prefer fixing a shared rule over overriding it on one slide.

Visual rules already built into the theme; keep them when adding components or diagrams:

- Apple neutrals on white or black; green accent. Accent marks only what the slide stresses. Bullets,
  list numbers and structure stay in the text colour.
- Filled boxes have no outline; corners are rounded. An accent outline marks a single highlighted box.
- Inter for all non-code text, Source Code Pro for code. No display or typewriter fonts.
- Arrows: `<DiagramArrow>` in SVG diagrams, `--arrowhead` and `--arrow-dash` in HTML diagrams; no
  hand-made markers. One style: a 2px line, square bends, a small sharp filled head. A split from one
  source is a shared stem and bar with square corners; each branch starts at the source. Revealed on a
  click, an arrow draws itself from its source.
- Lay out diagrams with HTML/CSS (grid, flex, padding) where possible so boxes size to their text.
  Hand-placed SVG coordinates are for genuinely geometric figures such as timelines.
- Code is one size and wraps; it never scrolls. Keep lines short enough that they don't wrap.

## Content: what makes a deck read as generated

**Over-explaining (the biggest one).** Agents drizzle small explanations everywhere. For every label,
caption, note or footer ask: does the slide fail without it? If the code, highlight or diagram already
shows it, cut it; the presenter says it aloud.

- A caption above every code block ("Add a field to the pipeline bundle", "Log processing in Python"):
  cut. The code shows it.
- Source footers ("Sodor: dpath.scala, simplified"): cut.
- A note restating the figure ("Branch #40 squashes #41 and #42 at cycle 108." under a trace that shows
  the squash): cut.
- Side notes walking through code line by line ("RTL Condition / Collection Queries / Blocked By"): cut to
  the one point, or nothing.
- Small sub-labels under diagram row names that repeat the takeaway: cut.
- Keep at most one sentence of prose per slide in `.note`.

**Rhythm tells.**

- Lists of exactly three by reflex, and three side notes, three arrows, three summary bullets. Count
  items by the content.
- Two-line contrasting takeaways ("RTL describes how state changes each tick. / Software is structured
  around objects that persist.") and chiasmus ("its stage changes, its identity does not"). Say it once,
  plainly.
- Title Case mini-headings and "X: Y" colon labels on everything.

**Wording.**

- Plain words over abstract ones: not "a semantic object layer", not "leverages".
- Titles are plain labels, not punchy hooks: "Desirable Trace Properties", not "What a Printf Trace
  Lacks".
- Too many words is a failure even when each is correct; cut before polishing.
- Labels that belong together are grammatically parallel (e.g. "capture sinks (SystemVerilog)",
  "site handlers (C++)", "manifest (JSON)").
- No "·" separators in labels; write "in" ("Strong Typing in EventTrace", "Declare the type in Chisel")
  or a comma.

**Structure.**

- Open with why the topic matters, and set up what is missing before showing the solution.
- Add transitions between parts: a section divider or one bridging slide, not a sentence on every slide.
- Do not reorder an existing narrative; the order usually serves a purpose. Retitling is fine.
- Not every concept needs the same number of slides or the same slide template.

## Working with the user

- Before building new material, list in bullets what the slides should cover and agree it.
- Before wording edits, list the exact changes (old → new, per slide) and wait for approval.
- Make changes one at a time when the user asks for that; don't batch unrelated rewrites.
- Don't render slides to inspect them yourself; it is slow. The user reviews in the dev server
  (`npm run dev`). Use `check-layout.mjs` for mechanical checks instead.
- Speaker notes are low priority; fix visible content.
- Ask before committing. Regenerate the PDFs (`npm run export:light`, `npm run export:dark`) before
  committing visible changes.

## Checks

With the dev server running, from the repository root:

```sh
node .claude/skills/iansseijelly-slides/check-layout.mjs [base-url] [slide-count]
```

It reports code or traces that scroll or wrap, content taller than the slide, and anything sticking out
past the side margins. Run it after layout or content changes; fix what it reports through the shared
rules, then tell the user which slides changed so they can look.
