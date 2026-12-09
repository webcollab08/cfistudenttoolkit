<script setup lang="ts">
import { ArrowLeft, Menu as MenuIcon, PlaneTakeoff, X } from '@lucide/vue'
import { provide, ref, watch } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import BookingDialog from './components/BookingDialog.vue'
import RouteProgress from './components/RouteProgress.vue'
import BackToTop from './components/BackToTop.vue'
import { openBookingKey } from './booking'
import type { SessionId } from './data/offers'

const route = useRoute()

// The toolkit menu item stays highlighted on its own page and on the tools inside it.
function isActive(to: string) {
  return to === '/toolkit' ? route.meta.toolkit === true : route.path === to
}
const menuOpen = ref(false)
const booking = ref<InstanceType<typeof BookingDialog> | null>(null)

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/toolkit', label: 'Student Pilot Toolkit' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

function openBooking(session: SessionId = 'intro', topicIds: string[] = []) {
  menuOpen.value = false
  booking.value?.open(session, topicIds)
}

provide(openBookingKey, openBooking)

watch(
  () => route.fullPath,
  () => {
    menuOpen.value = false
  },
)
</script>

<template>
  <div class="site">
    <RouteProgress />
    <header class="site-header">
      <div class="site-header-inner">
        <RouterLink class="site-brand" to="/" aria-label="CFI Aira home. Confidence before takeoff.">
          <span class="site-brand-mark" aria-hidden="true">
            <PlaneTakeoff />
          </span>
          <span class="site-brand-copy">
            <strong>CFI AIRA</strong>
            <small>STUDENT PILOT TOOLKIT</small>
          </span>
        </RouterLink>

        <button
          type="button"
          class="menu-toggle"
          :aria-expanded="menuOpen"
          aria-controls="site-nav"
          @click="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" aria-hidden="true" /><MenuIcon v-else aria-hidden="true" />
          Menu
        </button>

        <nav id="site-nav" class="site-nav" :class="{ 'is-open': menuOpen }" aria-label="Main">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="site-nav-link"
            :class="{ 'is-active': isActive(link.to) }"
            :aria-current="isActive(link.to) ? 'page' : undefined"
          >
            {{ link.label }}
          </RouterLink>
          <button type="button" class="button button-dark site-nav-cta" @click="openBooking()">
            Book a lesson
          </button>
        </nav>
      </div>
    </header>

    <main class="page-content">
      <RouterLink v-if="route.meta.toolkit && route.path !== '/toolkit'" to="/toolkit" class="back-link">
        <ArrowLeft aria-hidden="true" /> Student Pilot Toolkit
      </RouterLink>
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" />
        </Transition>
      </RouterView>
    </main>

    <footer class="site-footer">
      <div class="site-footer-inner">
        <div>
          <strong>CFI AIRA</strong>
          <p class="site-footer-tagline">Confidence before takeoff.</p>
          <p>Friendly, self-paced practice for student pilots, from an instructor who flies.</p>
        </div>
        <nav class="site-footer-links" aria-label="Footer">
          <RouterLink to="/toolkit">Student Pilot Toolkit</RouterLink>
          <RouterLink to="/about">About</RouterLink>
          <RouterLink to="/contact">Contact</RouterLink>
          <RouterLink to="/terms">Terms of Use</RouterLink>
        </nav>
      </div>
      <p class="site-footer-note">
        Practice tool. This is for student pilots to practice with, not an official source. Always
        follow your instructor, current charts and ATC.
        <span class="site-footer-copy">
          © 2026 C172 Traffic Pattern Simulator. All rights reserved.
        </span>
      </p>
    </footer>

    <BackToTop />
    <BookingDialog ref="booking" />
  </div>
</template>
