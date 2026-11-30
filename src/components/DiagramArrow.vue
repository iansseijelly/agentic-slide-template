<script setup lang="ts">
// The one arrow for SVG diagrams: a 2px line with square bends, ending in a
// small, sharp filled head. `points` are [x, y] pairs in the diagram's
// coordinates, drawn in order; the head's tip lands on the last point. Branches that
// share a stem each start at the stem's source, so they draw out of it together.
// Inside a v-click group the arrow draws itself from its source, then shows its head;
// set --draw-delay on an ancestor to start the drawing later.
// HTML diagrams use the same head and dashes through --arrowhead and --arrow-dash in style.css.
import { computed, useId } from 'vue'

const props = withDefaults(defineProps<{
  points: number[][]
  tone?: 'muted' | 'accent'
  dashed?: boolean
}>(), { tone: 'muted', dashed: false })

const LENGTH = 10
const HALF_WIDTH = 4.5

const maskId = `diagram-arrow-${useId()}`

const shape = computed(() => {
  const p = props.points
  const [x1, y1] = p[p.length - 2]
  const [x2, y2] = p[p.length - 1]
  const d = Math.hypot(x2 - x1, y2 - y1) || 1
  const ux = (x2 - x1) / d
  const uy = (y2 - y1) / d
  const tx = x2
  const ty = y2
  const bx = tx - ux * LENGTH
  const by = ty - uy * LENGTH
  const head = `M ${tx} ${ty} L ${bx - uy * HALF_WIDTH} ${by + ux * HALF_WIDTH} L ${bx + uy * HALF_WIDTH} ${by - ux * HALF_WIDTH} Z`
  // End the line inside the head so no cap shows past its base.
  const line = `${p.slice(0, -1).map(([x, y], k) => `${k ? 'L' : 'M'} ${x} ${y}`).join(' ')} L ${bx + ux * 2} ${by + uy * 2}`
  // The mask's region must cover the arrow itself; its default is relative to the viewBox origin.
  const xs = p.map(q => q[0])
  const ys = p.map(q => q[1])
  const box = { x: Math.min(...xs) - 10, y: Math.min(...ys) - 10, width: Math.max(...xs) - Math.min(...xs) + 20, height: Math.max(...ys) - Math.min(...ys) + 20 }
  return { head, line, box }
})
</script>

<template>
  <g class="diagram-arrow" :class="tone">
    <!-- A solid copy of the line, revealed along its length, masks the visible (maybe dashed) line. -->
    <mask :id="maskId" maskUnits="userSpaceOnUse" v-bind="shape.box">
      <path :d="shape.line" pathLength="1" class="reveal" />
    </mask>
    <path :d="shape.line" class="line" :class="{ dashed }" :mask="`url(#${maskId})`" />
    <path :d="shape.head" class="head" />
  </g>
</template>

<style scoped>
.diagram-arrow { --arrow-colour: var(--deck-muted); }
.diagram-arrow.accent { --arrow-colour: var(--deck-accent); }
.line { fill: none; stroke: var(--arrow-colour); stroke-width: 2; stroke-linecap: round; stroke-linejoin: miter; }
.line.dashed { stroke-dasharray: 4 7; }
.head { fill: var(--arrow-colour); }

.reveal {
  fill: none; stroke: white; stroke-width: 8; stroke-linecap: square;
  stroke-dasharray: 1 1; stroke-dashoffset: 0;
  transition: stroke-dashoffset 0.5s cubic-bezier(0.4, 0, 0.2, 1) var(--draw-delay, 0s);
}
/* The head appears at once when the line is drawn; a fade would put it on a softer layer. */
.head { transition: opacity 0s linear calc(var(--draw-delay, 0s) + 0.5s); }
</style>

<style>
/* Unscoped: the hidden class sits on a v-click ancestor outside this component. */
.slidev-vclick-hidden .diagram-arrow .reveal { stroke-dashoffset: 1; transition: none; }
.slidev-vclick-hidden .diagram-arrow .head { opacity: 0; transition: none; }
</style>
