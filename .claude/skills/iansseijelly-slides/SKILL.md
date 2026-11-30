---
name: iansseijelly-slides
description: Content, styling, builds and workflow rules for Slidev decks on the iansseijelly slide template. Use for any slide work in this repository — writing or rewording slides, laying out code or diagrams, adding click builds, or preparing PDFs and commits — so the deck reads as a person's talk.
---

# iansseijelly slides

Goal: slides people read for their content. An audience that thinks "an agent made this" stops reading
charitably. The rules come from revising a real talk (object-centric event tracing, Nov 2026); slide
numbers and file names in examples refer to that deck.

## Styling: compose from the API, grow it from recurring patterns

The API is documented at the top of `src/style.css`; that comment is the source of truth.

- Position everything through the frame (title on top, body centred under it), `.cols` and `.fit`.
- Build content from the documented classes: `pre.trace`, `.note` (the slide's one point), `.lead`,
  `.presenter`, `.label`, `.accent`, tables with `<b>` row headers, `ol.agenda` with `li.dim`.
- A slide-specific class is fine when the API doesn't fit; keep it small and next to the rest of the CSS.
- When the same fix appears on a second slide, turn it into an API piece: generalize it, replace the
  one-offs, and document it in the `style.css` comment.

Visual rules built into the theme; keep them in new components and diagrams:

- Apple neutrals on white or black, green accent. The accent marks only what the slide stresses;
  bullets, numbers and structure stay in the text colour.
- Filled boxes without outlines, rounded corners. An accent outline marks one highlighted box.
- Inter for text, Source Code Pro for code.
- Code is one size and wraps; keep lines short enough to fit on one line.

## Diagrams

- Lay out with HTML/CSS (grid, flex, padding) where possible, so boxes size to their text. Use SVG for
  geometric figures such as timelines.
- In SVG, derive every position from a few layout constants (column start, width, gap), so changing one
  keeps everything aligned (`TickToObjectView.vue`).
- Keep a label in one group with the line or box it labels, so they move together.
- Arrows: `<DiagramArrow>` in SVG, `--arrowhead` and `--arrow-dash` in HTML. One style: 2px line,
  square bends, small sharp filled head.
- A split from one source is a shared stem and bar with square corners, each branch starting at the
  source (as in Apple's WWDC and Machine Learning Research figures).
- A figure or log completes the story the slide tells: slide 11's typed log ends with #42 waiting on
  #41 through `blocker=instruction#41`, matching the diagram's "blocked by" arrow.

## Builds

Before writing a build or animating a diagram, read `animation.md` in this folder: drawing, crisp
rendering and how to step through clicks safely.

- Reveal parts in the order you will speak about them, one idea per click.
- Every click changes something visible.
- Things appear in place, fading in or drawing themselves: slide 11's instructions fade in where they
  sit.
- For a process, advance one step per click and show its latest state at full strength, with history
  greyed. Slide 16 crosses one clock edge per click: the edge marker moves, the arrow draws, the object
  bar grows, and earlier stages turn grey.
- Every element on a build slide advances the argument; drop the rest (the squash marker on the
  reference waterfall went).
- For a talk whose parts are listed up front, bring the list back before each part with the next part
  at full strength and the others `li.dim` (`PropertyList.vue`).

## Content

**Over-explaining is the biggest tell.** Each label, caption, note and footer earns its place only if
the slide fails without it; what the code, highlight or diagram shows, the presenter says aloud.
Typical cuts:

- Captions above code blocks ("Add a field to the pipeline bundle").
- Source footers ("Sodor: dpath.scala, simplified").
- A note restating the figure ("Branch #40 squashes #41 and #42 at cycle 108.").
- Side notes walking through code line by line; keep the one point.
- Sub-labels under diagram row names that repeat the takeaway.
- Prose beyond one sentence per slide; that sentence goes in `.note`.

**Rhythm tells** to recognise and rewrite:

- Lists of exactly three by reflex; count items by the content.
- Two-line contrasting takeaways and chiasmus ("its stage changes, its identity does not"); say it once,
  plainly.
- Title Case mini-headings and "X: Y" colon labels on everything.

**Wording:**

- Plain, concrete words over abstract ones: "uses" for "leverages"; name the actual thing: "EventTrace
  Architecture" (was "A Semantic Object Layer").
- Titles are plain topic labels: "Desirable Trace Properties" (replacing the punchy "What a Printf
  Trace Lacks"). Topic titles are preferred to claim-style sentence titles.
- Notes say concretely what we can do, naming the things: "We can statically declare objects, their
  fields, and the properties of each field." (was "The object type describes the state the runtime
  keeps.")
- Name things fully: "`i.fetch` accepts only a Fetch object".
- Table headers are short noun phrases: "Challenges Today" (was "Why this is hard today").
- Labels that belong together are grammatically parallel ("capture sinks (SystemVerilog)", "site
  handlers (C++)", "manifest (JSON)").
- Join label parts with "in" or a comma: "Strong Typing in EventTrace".
- One name per thing everywhere: "Strong Typing" in the property list, titles and notes.

**Structure:**

- Open with why the topic matters, and set up what is missing before showing the solution.
- Transitions between parts are a section divider or one bridging slide.
- Keep the existing narrative order; retitling is fine.
- Each concept gets the number of slides and the layout it needs.

## Working with the user

- Before building new material, list in bullets what the slides should cover and agree it.
- Before wording edits, list the exact changes (old → new, per slide) and wait for approval; offer a
  few options when the wording is open.
- Make changes one at a time when asked.
- The user reviews in the dev server. Use `check-layout.mjs` for mechanical checks, and a screenshot
  only to verify a new visual mechanism.
- Speaker notes are low priority; fix visible content.
- For design references, look at polished work (WWDC session slides, Apple Machine Learning Research
  and security.apple.com figures).
- Ask before committing. Before committing visible changes, regenerate both PDFs with the export
  scripts in `package.json`, and read `git diff`: the user edits slides too, so include their edits
  and say which ones you found.

## Checks

With the dev server running, from the repository root:

```sh
node .claude/skills/iansseijelly-slides/check-layout.mjs [base-url] [slide-count]
```

- Reports, at each slide's final click: code or traces that scroll or wrap, content taller than the
  slide, and anything past the side margins.
- Run it after layout or content changes, fix what it reports through the shared rules, then tell the
  user which slides changed so they can look.
