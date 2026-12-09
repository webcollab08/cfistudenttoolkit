<script setup lang="ts">
// Navy closing banner with a small plane crossing it. Used at the end of pages.
// Slots: title (h2 content), default (supporting line), actions.
import { useId } from 'vue'
import { vReveal } from '../reveal'

const titleId = `sky-banner-${useId()}`
</script>

<template>
  <section v-reveal class="sky-banner" :aria-labelledby="titleId">
    <svg class="sky-banner-plane" viewBox="-40 -24 80 48" aria-hidden="true">
      <path
        d="M30 0 c0-2 -3-3 -7-3 h-11 l-10-18 h-5 l5 18 h-10 l-5-6 h-4 l3 9 -3 9 h4 l5-6 h10 l-5 18 h5 l10-18 h11 c4 0 7-1 7-3z"
        fill="currentColor"
      />
    </svg>
    <h2 :id="titleId"><slot name="title" /></h2>
    <p v-if="$slots.default"><slot /></p>
    <div v-if="$slots.actions" class="sky-banner-actions"><slot name="actions" /></div>
  </section>
</template>

<style scoped>
.sky-banner {
  position: relative;
  margin-top: 110px;
  padding: clamp(56px, 8vw, 96px) 32px;
  overflow: hidden;
  border-radius: 32px;
  color: rgb(255 255 255 / 85%);
  background:
    radial-gradient(60% 80% at 85% 0%, rgb(193 133 37 / 35%), transparent 60%),
    radial-gradient(60% 80% at 0% 100%, rgb(50 140 191 / 40%), transparent 60%),
    linear-gradient(160deg, #081a33, #0b3a6b);
  box-shadow: var(--shadow-lift);
  text-align: center;
}

.sky-banner-plane {
  position: absolute;
  top: 18%;
  left: -80px;
  width: 64px;
  color: rgb(255 255 255 / 22%);
  animation: sky-banner-cross 14s linear infinite;
}

.sky-banner h2 {
  margin: 0;
  color: #fff;
  font-size: clamp(32px, 5vw, 60px);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.08;
}

.sky-banner h2 :deep(em) {
  color: var(--gold-light);
  font-weight: 600;
  font-style: normal;
}

.sky-banner p {
  max-width: 520px;
  margin: 20px auto 0;
  font-size: 17px;
  line-height: 1.7;
}

.sky-banner-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
  margin-top: 30px;
}

@keyframes sky-banner-cross {
  to {
    transform: translate(calc(100vw + 160px), -40px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .sky-banner-plane {
    display: none;
  }
}

@media (max-width: 760px) {
  .sky-banner {
    margin-top: 80px;
    padding: 56px 22px;
  }

  .sky-banner-actions :deep(.button) {
    width: 100%;
    justify-content: center;
  }
}
</style>
