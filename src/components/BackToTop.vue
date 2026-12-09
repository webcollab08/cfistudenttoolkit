<script setup lang="ts">
import { PlaneTakeoff } from '@lucide/vue'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

// Round button in the bottom-right corner that appears once the visitor has
// scrolled down a bit. A ring around it fills as they read down the page.
// On click: the button pulses, the plane (same as the logo) takes off out of
// it, the page glides to the top, and only then does the button fade away.
const SHOW_AFTER_PX = 400
const TAKEOFF_MS = 700 // matches the plane-takeoff animation below
const RADIUS = 26
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

const scrolledDown = ref(false)
const progress = ref(0) // 0..1, how far down the page
const launching = ref(false)

// Stay on screen during the takeoff even though the page is scrolling past the threshold.
const visible = computed(() => scrolledDown.value || launching.value)
const dashOffset = computed(() => CIRCUMFERENCE * (1 - progress.value))
const percent = computed(() => Math.round(progress.value * 100))

let frame = 0
let planeGone = false
let takeoffTimer: ReturnType<typeof setTimeout> | undefined
let safetyTimer: ReturnType<typeof setTimeout> | undefined

function finishIfLanded() {
  // Hide once the plane has flown off and the page is back near the top.
  if (launching.value && planeGone && window.scrollY < SHOW_AFTER_PX) endLaunch()
}

function endLaunch() {
  clearTimeout(takeoffTimer)
  clearTimeout(safetyTimer)
  launching.value = false
}

function update() {
  frame = 0
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(1, window.scrollY / max) : 0
  scrolledDown.value = window.scrollY > SHOW_AFTER_PX
  finishIfLanded()
}

function onScroll() {
  if (!frame) frame = requestAnimationFrame(update)
}

function toTop() {
  if (launching.value) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  if (reduce) return

  launching.value = true
  planeGone = false
  takeoffTimer = setTimeout(() => {
    planeGone = true
    finishIfLanded()
  }, TAKEOFF_MS)
  // If the visitor interrupts the scroll, don't leave the button stuck mid-launch.
  safetyTimer = setTimeout(endLaunch, 2500)
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  update()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  cancelAnimationFrame(frame)
  clearTimeout(takeoffTimer)
  clearTimeout(safetyTimer)
})
</script>

<template>
  <Transition name="back-to-top">
    <button
      v-if="visible"
      type="button"
      class="back-to-top"
      :class="{ 'is-launching': launching }"
      :aria-label="`Back to top (${percent}% down the page)`"
      @click="toTop"
    >
      <svg class="back-to-top-ring" viewBox="0 0 60 60" aria-hidden="true">
        <circle class="ring-track" cx="30" cy="30" :r="RADIUS" />
        <circle
          class="ring-fill"
          cx="30"
          cy="30"
          :r="RADIUS"
          :stroke-dasharray="CIRCUMFERENCE"
          :stroke-dashoffset="dashOffset"
        />
      </svg>
      <span class="back-to-top-pulse" aria-hidden="true" />
      <PlaneTakeoff class="plane" aria-hidden="true" />
      <span class="back-to-top-tip" aria-hidden="true">Top</span>
    </button>
  </Transition>
</template>

<style scoped>
.back-to-top {
  position: fixed;
  right: max(20px, env(safe-area-inset-right));
  /* Raised to sit above the "Powered by Netlify" badge Netlify places in the bottom-right corner. */
  bottom: calc(max(20px, env(safe-area-inset-bottom)) + 64px);
  z-index: 900;
  display: grid;
  width: 56px;
  height: 56px;
  place-items: center;
  padding: 0;
  border: 0;
  border-radius: 50%;
  color: #fff;
  background: var(--action);
  box-shadow: 0 10px 28px rgb(37 99 235 / 30%);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition:
    background 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease,
    transform 0.15s ease;
}

/* Scroll-progress ring */
.back-to-top-ring {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.ring-track,
.ring-fill {
  fill: none;
  stroke-width: 3;
}

.ring-track {
  stroke: rgb(255 255 255 / 25%);
  transition: stroke 0.2s ease;
}

.ring-fill {
  stroke: #fff;
  stroke-linecap: round;
  transition: stroke-dashoffset 0.15s linear, stroke 0.2s ease;
}

.plane {
  position: relative;
  width: 24px;
  height: 24px;
}

/* Tooltip */
.back-to-top-tip {
  position: absolute;
  right: calc(100% + 10px);
  padding: 5px 9px;
  border-radius: 6px;
  color: #fff;
  background: var(--primary);
  font: 600 12px/1 var(--font-body);
  letter-spacing: 0.04em;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transform: translateX(6px);
  transition: opacity 0.2s ease, transform 0.2s ease;
}

/* Hover (mouse only, so taps on phones don't leave it stuck) */
@media (hover: hover) {
  .back-to-top:not(.is-launching):hover {
    background: var(--action-dark);
    color: #fff;
    box-shadow:
      0 0 0 6px rgb(37 99 235 / 22%),
      0 14px 32px rgb(37 99 235 / 40%);
    transform: translateY(-3px);
  }

  .back-to-top:not(.is-launching):hover .ring-track {
    stroke: rgb(255 255 255 / 20%);
  }

  .back-to-top:not(.is-launching):hover .ring-fill {
    stroke: #fff;
  }

  .back-to-top:not(.is-launching):hover .plane {
    animation: plane-bob 0.9s ease-in-out infinite;
  }

  .back-to-top:not(.is-launching):hover .back-to-top-tip {
    opacity: 1;
    transform: translateX(0);
  }
}

.back-to-top:not(.is-launching):active {
  transform: scale(0.92);
}

.back-to-top:focus-visible {
  outline: 3px solid var(--action);
  outline-offset: 4px;
}

/* ---- Click: takeoff ---- */

.back-to-top.is-launching {
  color: #fff;
  background: var(--action-dark);
  animation: button-press 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.back-to-top.is-launching .ring-track {
  stroke: rgb(255 255 255 / 20%);
}

.back-to-top.is-launching .ring-fill {
  stroke: #fff;
}

/* The plane leaves the button entirely and climbs away up and to the right. */
.back-to-top.is-launching .plane {
  animation: plane-takeoff 0.7s cubic-bezier(0.4, 0, 1, 1) forwards;
}

/* A ring of light ripples out from the button on click. */
.back-to-top-pulse {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  pointer-events: none;
  opacity: 0;
}

.back-to-top.is-launching .back-to-top-pulse {
  animation: pulse 0.6s ease-out;
}

@keyframes button-press {
  0% {
    transform: scale(1);
  }
  30% {
    transform: scale(0.88);
  }
  100% {
    transform: scale(1);
  }
}

/* One continuous takeoff: starts gently and keeps accelerating, nose lifting as it climbs. */
@keyframes plane-takeoff {
  from {
    opacity: 1;
    transform: translate(0, 0) rotate(0) scale(1);
  }
  70% {
    opacity: 1;
  }
  to {
    opacity: 0;
    transform: translate(70px, -90px) rotate(-14deg) scale(0.7);
  }
}

@keyframes plane-bob {
  50% {
    transform: translate(2px, -3px) rotate(-4deg);
  }
}

@keyframes pulse {
  0% {
    opacity: 0.7;
    box-shadow: 0 0 0 0 rgb(37 99 235 / 60%);
  }
  100% {
    opacity: 0;
    box-shadow: 0 0 0 18px rgb(37 99 235 / 0%);
  }
}

/* Appear / disappear */
.back-to-top-enter-active {
  transition:
    opacity 0.3s ease,
    transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.back-to-top-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.back-to-top-enter-from,
.back-to-top-leave-to {
  opacity: 0;
  transform: translateY(16px) scale(0.8);
}

@media (max-width: 560px) {
  .back-to-top {
    width: 50px;
    height: 50px;
  }
}
</style>
