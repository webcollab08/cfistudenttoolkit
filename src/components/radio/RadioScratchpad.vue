<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, watch } from 'vue'

// A small drawing area to jot a clearance down before reading it back.
// Draw with a finger, a pencil or the mouse.

const props = defineProps<{ open?: boolean; hint?: string }>()

interface Stroke {
  width: number
  points: [number, number][]
}

const canvas = ref<HTMLCanvasElement | null>(null)
const isOpen = ref(!!props.open)
const lines = ref(false)
const strokes: Stroke[] = []
let current: Stroke | null = null
let ctx: CanvasRenderingContext2D | null = null
let size = { w: 0, h: 0 }

watch(
  () => props.open,
  (value) => {
    if (value) isOpen.value = true
  },
)

watch(isOpen, async (value) => {
  if (!value) return
  await nextTick()
  setup()
})

function setup() {
  const cv = canvas.value
  if (!cv || !cv.clientWidth) return
  const dpr = window.devicePixelRatio || 1
  size = { w: cv.clientWidth, h: cv.clientHeight }
  cv.width = Math.round(size.w * dpr)
  cv.height = Math.round(size.h * dpr)
  ctx = cv.getContext('2d')
  if (!ctx) return
  ctx.scale(dpr, dpr)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  redraw()
}

function draw(s: Stroke) {
  if (!ctx || !s.points.length) return
  ctx.strokeStyle = '#1f2937'
  ctx.lineWidth = s.width
  ctx.beginPath()
  s.points.forEach(([x, y], i) => (i ? ctx!.lineTo(x, y) : ctx!.moveTo(x, y)))
  if (s.points.length === 1) ctx.lineTo(s.points[0]![0] + 0.1, s.points[0]![1])
  ctx.stroke()
}

function redraw() {
  if (!ctx) return
  ctx.clearRect(0, 0, size.w, size.h)
  strokes.forEach(draw)
}

function point(e: PointerEvent): [number, number] {
  const box = canvas.value!.getBoundingClientRect()
  return [e.clientX - box.left, e.clientY - box.top]
}

function down(e: PointerEvent) {
  e.preventDefault()
  if (!ctx) setup()
  try {
    canvas.value?.setPointerCapture(e.pointerId)
  } catch {
    // Some browsers do not support capture here.
  }
  current = { width: e.pointerType === 'pen' ? 1.5 + (e.pressure || 0.5) * 2 : 2.6, points: [point(e)] }
  strokes.push(current)
  redraw()
}

function move(e: PointerEvent) {
  if (!current) return
  e.preventDefault()
  current.points.push(point(e))
  redraw()
}

function up() {
  current = null
}

function undo() {
  strokes.pop()
  redraw()
}

function clear() {
  strokes.length = 0
  redraw()
}

function onResize() {
  if (isOpen.value) setup()
}

window.addEventListener('resize', onResize)
onBeforeUnmount(() => window.removeEventListener('resize', onResize))
</script>

<template>
  <details class="rc-pad" :open="isOpen" @toggle="isOpen = ($event.target as HTMLDetailsElement).open">
    <summary>Scratchpad</summary>
    <div class="rc-pad-body">
      <p v-if="hint" class="rc-hint">{{ hint }}</p>
      <canvas
        ref="canvas"
        class="rc-pad-canvas"
        :class="{ 'has-lines': lines }"
        aria-label="Scratchpad. Draw with your finger or a pencil."
        @pointerdown="down"
        @pointermove="move"
        @pointerup="up"
        @pointercancel="up"
      ></canvas>
      <div class="rc-row">
        <button type="button" class="rc-chip" @click="undo">Undo</button>
        <button type="button" class="rc-chip" @click="clear">Clear</button>
        <button type="button" class="rc-chip" :aria-pressed="lines" @click="lines = !lines">Lines</button>
      </div>
    </div>
  </details>
</template>
