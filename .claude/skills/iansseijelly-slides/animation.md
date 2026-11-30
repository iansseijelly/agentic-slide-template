# Animation mechanics

How to build click reveals and moving diagrams so they render cleanly. The principles (what to reveal
and when) are in `SKILL.md` under Builds.

## Drawing and revealing

- Reveal a group with `v-click="k"` on a wrapper element or SVG `<g>`.
- Arrows draw themselves: a `DiagramArrow` inside a `v-click` group grows from its source, then shows its
  head. Set `--draw-delay` on an ancestor to start it later (e.g. after boxes finish fading in).
- HTML arrows grow their length: `height` for vertical lines, `background-size` for horizontal ones,
  as in the event-tracing deck's `TracingArchitecture.vue`.
- Heads, labels and dividers appear at once when their line or bar arrives:
  `transition: opacity 0s linear <delay>`.

## Keeping it crisp

- Animate sizes and SVG attributes. Thin lines animated with an opacity fade or `clip-path` are drawn
  on a softer layer and snap to full weight when the animation ends, which reads as a flash.
- Move or resize SVG parts with `useTween` (`src/composables/useTween.ts`) bound to an attribute:
  `:transform="`translate(${x} 0)`"`, `:width="w"`. It starts at its final value, so export shows the
  end state. CSS `px` lengths inside an SVG (`transform: translateX(..px)`, `width: ..px`) misalign
  under browser zoom.
- A component reads the slide's click count with `useSlideContext().$clicks` when a value depends on
  the step (bar width, which stage is current). Something still has to register the clicks: keep
  `v-click` groups for each step.

## Checking

- Step through every click in a test browser and compare what each one reveals. Before loading the deck
  there, set `localStorage['slidev-sync-directions']` to
  `{"viewerSend":false,"viewerReceive":false,"presenterSend":false,"presenterReceive":false}`
  (e.g. with Playwright's `addInitScript`). The test browser then stays out of the dev server's sync
  and leaves the user's open deck where it is.
- `?print` and the PDF export show every slide at its final click. `check-layout.mjs` checks that
  state.
- When a mechanism is new (a new kind of motion, a new arrow), capture frames with the Chrome
  DevTools Protocol screencast (`Page.startScreencast`). Measure the ink per frame: it should only
  grow, with no jump at the end.
