<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { useRouter } from 'vue-router'

// A slim bar across the top on every page change. It stays at least
// MIN_VISIBLE_MS so it is seen even when the page is already loaded, and
// longer when a page really is being fetched (Pattern and Cockpit).
const MIN_VISIBLE_MS = 450

const router = useRouter()
const visible = ref(false)
const progress = ref(0)
let startedAt = 0
let showTimer: ReturnType<typeof setTimeout> | undefined
let trickleTimer: ReturnType<typeof setInterval> | undefined
let hideTimer: ReturnType<typeof setTimeout> | undefined

function start() {
  clearTimeout(hideTimer)
  clearTimeout(showTimer)
  clearInterval(trickleTimer)
  startedAt = performance.now()
  progress.value = 10
  visible.value = true
  trickleTimer = setInterval(() => {
    // Creep toward 90% without ever reaching it.
    progress.value += (90 - progress.value) * 0.2
  }, 100)
}

function done() {
  if (!visible.value) return
  const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - startedAt))
  clearTimeout(showTimer)
  showTimer = setTimeout(() => {
    clearInterval(trickleTimer)
    progress.value = 100
    hideTimer = setTimeout(() => {
      visible.value = false
      progress.value = 0
    }, 300)
  }, wait)
}

const removeBefore = router.beforeEach((to, from) => {
  if (to.path !== from.path) start()
})
const removeAfter = router.afterEach(done)
const removeError = router.onError(done)

onBeforeUnmount(() => {
  removeBefore()
  removeAfter()
  removeError()
  clearTimeout(showTimer)
  clearTimeout(hideTimer)
  clearInterval(trickleTimer)
})
</script>

<template>
  <div
    class="route-progress"
    :class="{ 'is-visible': visible }"
    role="progressbar"
    aria-label="Loading page"
    :aria-hidden="!visible"
    :aria-valuenow="Math.round(progress)"
    aria-valuemin="0"
    aria-valuemax="100"
  >
    <div class="route-progress-bar" :style="{ transform: `scaleX(${progress / 100})` }" />
  </div>
</template>

<style scoped>
.route-progress {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  height: 3px;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.route-progress.is-visible {
  opacity: 1;
}

.route-progress-bar {
  height: 100%;
  background: linear-gradient(90deg, var(--action), var(--accent));
  box-shadow: 0 0 8px rgba(56, 189, 248, 0.6);
  transform-origin: left center;
  transition: transform 0.2s ease;
}
</style>
