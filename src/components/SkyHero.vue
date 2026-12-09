<script setup lang="ts">
// Full-width "above the clouds" page hero shared by Home, Toolkit, About and Contact.
// Slots: eyebrow, title (the h1 content), default (lead paragraph), actions, after.
import { onBeforeUnmount, onMounted, ref, useId } from 'vue'
import { prefersReducedMotion } from '../reveal'

withDefaults(defineProps<{ size?: 'full' | 'compact' }>(), { size: 'full' })

const routeId = `sky-route-${useId()}`
const hero = ref<HTMLElement | null>(null)
const shift = ref(0)
let frame = 0

// Parallax: clouds and sun drift at different speeds as the page scrolls.
function measure() {
  frame = 0
  shift.value = Math.min(window.scrollY, 600)
}
function onScroll() {
  if (!frame) frame = requestAnimationFrame(measure)
}

onMounted(() => {
  if (prefersReducedMotion()) {
    hero.value?.querySelector('svg')?.pauseAnimations?.()
    return
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  measure()
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <header ref="hero" class="sky-hero" :class="`is-${size}`" :style="{ '--shift': `${shift}px` }">
    <div class="sky-bg" aria-hidden="true">
      <span class="sky-sun"></span>
      <span class="sky-cloud c1"></span>
      <span class="sky-cloud c2"></span>
      <span class="sky-cloud c3"></span>
      <!-- Dashed flight path with an aircraft flying along it -->
      <svg class="sky-flight" viewBox="0 0 1000 400" preserveAspectRatio="xMidYMid slice">
        <path
          :id="routeId"
          d="M 430 420 C 520 330, 600 290, 700 270 S 900 170, 1060 70"
          fill="none"
          stroke="rgb(255 255 255 / 45%)"
          stroke-width="2"
          stroke-dasharray="2 12"
          stroke-linecap="round"
        />
        <g class="sky-plane">
          <!-- top-down aircraft silhouette, nose pointing along +x -->
          <path
            d="M30 0 c0-2 -3-3 -7-3 h-11 l-10-18 h-5 l5 18 h-10 l-5-6 h-4 l3 9 -3 9 h4 l5-6 h10 l-5 18 h5 l10-18 h11 c4 0 7-1 7-3z"
            fill="#fff"
          />
          <animateMotion dur="16s" repeatCount="indefinite" rotate="auto">
            <mpath :href="`#${routeId}`" />
          </animateMotion>
        </g>
      </svg>
      <span class="sky-cloudbank"></span>
    </div>

    <div class="sky-inner">
      <p v-if="$slots.eyebrow" class="sky-eyebrow"><slot name="eyebrow" /></p>
      <h1><slot name="title" /></h1>
      <p v-if="$slots.default" class="sky-lead"><slot /></p>
      <div v-if="$slots.actions" class="sky-actions"><slot name="actions" /></div>
      <slot name="after" />
    </div>
  </header>
</template>

<style scoped>
.sky-hero {
  position: relative;
  /* full-bleed: break out of the page column, tucked right under the header */
  margin: -40px calc(50% - 50vw) 0;
  overflow: hidden;
  color: #fff;
  isolation: isolate;
}

.sky-hero.is-full {
  min-height: min(720px, 92vh);
}

.sky-bg {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(180deg, transparent calc(100% - 110px), var(--shell) calc(100% - 10px)),
    radial-gradient(120% 80% at 80% 0%, #2f86c2 0%, transparent 60%),
    linear-gradient(180deg, #081a33 0%, #0b3a6b 45%, #2f7fb8 78%, #8fc3e0 100%);
}

.sky-sun {
  position: absolute;
  top: 12%;
  right: 14%;
  width: 260px;
  height: 260px;
  border-radius: 50%;
  background: radial-gradient(circle, rgb(252 223 140 / 85%), rgb(193 133 37 / 25%) 40%, transparent 70%);
  filter: blur(4px);
  translate: 0 calc(var(--shift, 0px) * 0.15);
}

.sky-cloud {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgb(255 255 255 / 75%), rgb(255 255 255 / 0%));
  filter: blur(6px);
  animation: sky-drift 40s ease-in-out infinite alternate;
}

.sky-cloud.c1 {
  top: 22%;
  left: 52%;
  width: 360px;
  height: 90px;
  opacity: 0.55;
  translate: 0 calc(var(--shift, 0px) * -0.1);
}

.sky-cloud.c2 {
  top: 48%;
  left: 70%;
  width: 480px;
  height: 120px;
  opacity: 0.45;
  animation-duration: 55s;
  translate: 0 calc(var(--shift, 0px) * -0.2);
}

.sky-cloud.c3 {
  top: 36%;
  left: -6%;
  width: 420px;
  height: 100px;
  opacity: 0.35;
  animation-duration: 48s;
  animation-direction: alternate-reverse;
  translate: 0 calc(var(--shift, 0px) * -0.15);
}

/* A soft bank of clouds along the bottom, melting into the page */
.sky-cloudbank {
  position: absolute;
  right: -10%;
  bottom: 0;
  left: -10%;
  height: 240px;
  /* first layer is on top: the bank ends in the page colour, so there's no seam */
  background:
    linear-gradient(180deg, transparent 35%, var(--shell) 72%),
    radial-gradient(40% 70% at 10% 60%, #fff 40%, transparent 70%),
    radial-gradient(35% 80% at 35% 70%, #f4f6f9 40%, transparent 70%),
    radial-gradient(40% 70% at 62% 65%, #fff 40%, transparent 70%),
    radial-gradient(35% 80% at 88% 60%, #f4f6f9 40%, transparent 70%);
  filter: blur(10px);
  translate: 0 calc(var(--shift, 0px) * -0.25);
}

.sky-flight {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

.sky-plane path {
  filter: drop-shadow(0 4px 6px rgb(8 26 51 / 35%));
}

.sky-inner {
  position: relative;
  width: min(1180px, 100%);
  margin: 0 auto;
  padding: clamp(96px, 14vh, 150px) 48px 170px;
}

.is-compact .sky-inner {
  padding: 84px 48px 170px;
}

/* Shorter hero: a shallower cloud bank so it stays below the text */
.is-compact .sky-cloudbank {
  height: 150px;
}

.is-compact .sky-bg {
  background:
    linear-gradient(180deg, transparent calc(100% - 80px), var(--shell) calc(100% - 8px)),
    radial-gradient(120% 80% at 80% 0%, #2f86c2 0%, transparent 60%),
    linear-gradient(180deg, #081a33 0%, #0b3a6b 50%, #2f7fb8 85%, #8fc3e0 100%);
}

.sky-eyebrow {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin: 0;
  color: var(--gold-light);
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  animation: sky-rise 0.8s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.sky-eyebrow :deep(svg) {
  width: 16px;
  height: 16px;
}

.sky-hero h1 {
  max-width: 780px;
  margin: 18px 0 0;
  color: #fff;
  font-size: clamp(40px, 6.4vw, 80px);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.04;
  text-shadow: 0 6px 30px rgb(8 26 51 / 35%);
  animation: sky-rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.1s both;
}

.is-compact h1 {
  font-size: clamp(38px, 5.2vw, 64px);
}

.sky-hero h1 :deep(em) {
  color: transparent;
  background: linear-gradient(90deg, #fff 0%, var(--gold-light) 60%, #e4b25a 100%);
  -webkit-background-clip: text;
  background-clip: text;
  font-weight: 600;
  font-style: normal;
}

.sky-lead {
  max-width: 580px;
  margin: 22px 0 0;
  color: rgb(255 255 255 / 88%);
  font-size: clamp(17px, 1.6vw, 19px);
  line-height: 1.7;
  animation: sky-rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.2s both;
}

.sky-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
  animation: sky-rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.3s both;
}

@keyframes sky-rise {
  from {
    opacity: 0;
    transform: translateY(22px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

@keyframes sky-drift {
  to {
    transform: translateX(-60px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .sky-cloud,
  .sky-eyebrow,
  .sky-hero h1,
  .sky-lead,
  .sky-actions {
    animation: none !important;
  }
}

@media (max-width: 760px) {
  .sky-hero {
    margin-top: -28px;
  }

  .sky-hero.is-full {
    min-height: 0;
  }

  .sky-inner,
  .is-compact .sky-inner {
    padding: 56px 20px 150px;
  }

  /* keep the cloud bank below the buttons so the outline button stays readable */
  .sky-cloudbank,
  .is-compact .sky-cloudbank {
    height: 130px;
  }

  .sky-bg,
  .is-compact .sky-bg {
    background:
      linear-gradient(180deg, transparent calc(100% - 70px), var(--shell) calc(100% - 6px)),
      radial-gradient(120% 80% at 80% 0%, #2f86c2 0%, transparent 60%),
      linear-gradient(180deg, #081a33 0%, #0b3a6b 50%, #2f7fb8 85%, #8fc3e0 100%);
  }

  .sky-eyebrow {
    gap: 6px;
    font-size: 11px;
    letter-spacing: 0.1em;
  }

  .sky-eyebrow :deep(svg) {
    width: 14px;
    height: 14px;
  }

  .sky-sun {
    width: 180px;
    height: 180px;
  }

  .sky-flight {
    opacity: 0.55;
  }

  .sky-actions :deep(.button) {
    width: 100%;
    justify-content: center;
  }
}
</style>
