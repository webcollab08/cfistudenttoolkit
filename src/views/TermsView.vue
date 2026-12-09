<script setup lang="ts">
import {
  ArrowRight,
  Ban,
  BookMarked,
  Check,
  Copyright,
  FileText,
  Lock,
  TriangleAlert,
} from '@lucide/vue'
import { RouterLink } from 'vue-router'
import SkyBanner from '../components/SkyBanner.vue'
import SkyHero from '../components/SkyHero.vue'
import { prefersReducedMotion, vReveal } from '../reveal'

// The permission section links to the Contact page, so it is written in the template.
const sections = [
  {
    id: 'ownership',
    title: 'Ownership',
    icon: Copyright,
    text: 'The text, scripts, explanations, animations, code and design on this site are © 2026 The Student Pilot Toolkit. All rights reserved.',
  },
  {
    id: 'allowed',
    title: 'What you may do',
    icon: Check,
    text: 'Use this site for your own learning. Share the link with other student pilots. Print pages for your own use.',
  },
  {
    id: 'permission',
    title: 'What you may not do without written permission',
    icon: Ban,
    text: 'Copy, repost, sell or redistribute the content or code, put it inside another website or app, or use it for a flight school or paid course.',
  },
  {
    id: 'others',
    title: "Other people's material",
    icon: BookMarked,
    text: 'FAA publications such as the AIM and charts are public domain and belong to the FAA. Anything credited to another source belongs to that source. These terms cover only the original work on this site.',
  },
  {
    id: 'practice',
    title: 'Practice only',
    icon: TriangleAlert,
    text: 'These are practice and study tools, not official sources. Phraseology, frequencies, routes and procedures can differ or change, and the diagrams and animations are simplified. Always confirm with current charts, the chart supplement and the AIM, and follow your flight instructor and ATC. You are responsible for your own flying.',
  },
  {
    id: 'privacy',
    title: 'Privacy',
    icon: Lock,
    text: 'This site has no accounts and no tracking. Settings such as your airport choice, and your practice progress, stay in your own browser. If you send a message through the contact form, we receive what you type. The form uses a Cloudflare security check to stop spam, which Cloudflare runs on its own service.',
  },
]

function jumpTo(id: string) {
  document.getElementById(id)?.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: 'start',
  })
}
</script>

<template>
  <section class="view terms-view">
    <SkyHero size="compact">
      <template #eyebrow><FileText aria-hidden="true" /> Terms</template>
      <template #title>Terms of <em>Use.</em></template>
      Student Pilot Toolkit: Radio Check and the Traffic Pattern Trainer.
    </SkyHero>

    <div class="tm-layout">
      <nav v-reveal class="tm-nav" aria-label="On this page">
        <p class="eyebrow">ON THIS PAGE</p>
        <ol>
          <li v-for="(s, i) in sections" :key="s.id">
            <a :href="`#${s.id}`" @click.prevent="jumpTo(s.id)">
              <span class="tm-nav-num">{{ String(i + 1).padStart(2, '0') }}</span>
              {{ s.title }}
            </a>
          </li>
        </ol>
      </nav>

      <div class="tm-body">
        <section
          v-for="(s, i) in sections"
          :id="s.id"
          :key="s.id"
          v-reveal="i * 60"
          class="tm-card"
          :class="{ 'is-caution': s.id === 'practice' }"
        >
          <span class="tm-icon" aria-hidden="true"><component :is="s.icon" /></span>
          <div>
            <p class="tm-num">{{ String(i + 1).padStart(2, '0') }}</p>
            <h2>{{ s.title }}</h2>
            <p>
              {{ s.text }}
              <template v-if="s.id === 'permission'">
                To ask for permission, use the form on the
                <RouterLink to="/contact">Contact</RouterLink> page.
              </template>
            </p>
          </div>
        </section>
      </div>
    </div>

    <SkyBanner>
      <template #title>Questions about <em>these terms?</em></template>
      Ask about permissions, partnerships or anything else, and Aira will get back to you.
      <template #actions>
        <RouterLink to="/contact" class="button button-sky">
          Contact me <ArrowRight aria-hidden="true" />
        </RouterLink>
      </template>
    </SkyBanner>
  </section>
</template>

<style scoped>
.tm-layout {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: 260px minmax(0, 1fr);
  align-items: start;
  gap: 24px;
  /* the cards rise into the bottom of the hero, as on Contact */
  margin-top: -96px;
}

/* ---------- On this page ---------- */
.tm-nav {
  position: sticky;
  top: 100px;
  padding: 24px 22px;
  border-radius: var(--radius-card);
  background: var(--surface);
  box-shadow: var(--shadow-card);
}

.tm-nav .eyebrow {
  margin-bottom: 12px;
}

.tm-nav ol {
  display: grid;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.tm-nav a {
  display: flex;
  gap: 10px;
  padding: 8px 10px;
  border-radius: 12px;
  color: var(--text);
  font-size: 14px;
  line-height: 1.4;
  text-decoration: none;
  transition: background 0.2s ease, color 0.2s ease;
}

.tm-nav a:hover {
  color: var(--action);
  background: #e3eff7;
}

.tm-nav-num {
  flex: 0 0 auto;
  color: var(--gold-text);
  font-family: var(--mono);
  font-size: 12px;
  line-height: 1.75;
}

/* ---------- Sections ---------- */
.tm-body {
  display: grid;
  gap: 16px;
}

.tm-card {
  display: grid;
  grid-template-columns: 46px minmax(0, 1fr);
  gap: 18px;
  padding: 28px 30px;
  border-radius: var(--radius-card);
  background: var(--surface);
  box-shadow: var(--shadow-card);
  scroll-margin-top: 100px;
  transition: box-shadow 0.25s ease;
}

.tm-card:hover {
  box-shadow: var(--shadow-lift);
}

.tm-icon {
  display: grid;
  width: 46px;
  height: 46px;
  place-items: center;
  border-radius: 14px;
  color: var(--action);
  background: #e3eff7;
}

.tm-icon svg {
  width: 22px;
  height: 22px;
}

.tm-card.is-caution .tm-icon {
  color: var(--navy);
  background: var(--gold-light);
}

.tm-num {
  margin: 0;
  color: var(--gold-text);
  font-family: var(--mono);
  font-size: 12px;
  font-weight: 600;
}

.tm-card h2 {
  margin: 4px 0 10px;
  font-size: clamp(19px, 2vw, 22px);
  line-height: 1.3;
}

.tm-card p:last-child {
  margin: 0;
  color: #44516a;
  font-size: 16px;
  line-height: 1.75;
}

.tm-card a {
  color: var(--action);
  font-weight: 600;
}

/* ---------- Smaller screens ---------- */
@media (max-width: 900px) {
  .tm-layout {
    grid-template-columns: 1fr;
  }

  /* the cards are short enough to read straight through on small screens */
  .tm-nav {
    display: none;
  }
}

@media (max-width: 760px) {
  .tm-layout {
    margin-top: -80px;
  }

  .tm-card {
    grid-template-columns: 1fr;
    gap: 14px;
    padding: 22px 20px;
  }
}
</style>
