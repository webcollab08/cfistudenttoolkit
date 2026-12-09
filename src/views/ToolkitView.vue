<script setup lang="ts">
import { ArrowRight, ArrowUpRight, PlaneTakeoff, RadioTower, Info } from '@lucide/vue'
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import SkyBanner from '../components/SkyBanner.vue'
import SkyHero from '../components/SkyHero.vue'
import { useBooking } from '../booking'
import { vReveal } from '../reveal'
import { radioCheck } from '../data/radioCheck'
import { progress } from '../stores/progress'
import { PATTERN_LESSONS, patternLessonsDone } from '../pattern/progress'

const openBooking = useBooking()
const radioLessons = radioCheck.lessons
const radioDone = computed(
  () => radioLessons.filter((l) => progress.completedRadioLessons.includes(l.id)).length,
)
const radioPercent = computed(() => Math.round((radioDone.value / radioLessons.length) * 100))
const patternPercent = computed(() => Math.round((patternLessonsDone.value / PATTERN_LESSONS) * 100))
</script>

<template>
  <section class="view toolkit-view">
    <SkyHero size="compact">
      <template #eyebrow><PlaneTakeoff aria-hidden="true" /> Free practice tools</template>
      <template #title>Student Pilot <em>Toolkit</em></template>
      Bite-sized practice for the moments before your next lesson. Pick a track and work at your
      own pace. No sign-up needed, and your progress is saved on this device.
    </SkyHero>

    <section class="section-block">
      <div v-reveal class="section-heading">
        <div>
          <p class="eyebrow"><span class="eyebrow-line"></span> CHOOSE A TRACK</p>
          <h2>Where do you want to focus?</h2>
        </div>
        <span class="section-index">01 — 02</span>
      </div>

      <div class="track-grid">
        <RouterLink v-reveal to="/radio" class="track-card radio-card">
          <div class="track-card-top">
            <span class="track-number">TRACK 01</span>
            <span class="round-arrow"><ArrowUpRight aria-hidden="true" /></span>
          </div>
          <div class="track-art radio-art" aria-hidden="true">
            <div class="radio-ring ring-one"></div>
            <div class="radio-ring ring-two"></div>
            <div class="radio-tower"><RadioTower aria-hidden="true" /></div>
            <span class="radio-wave wave-left">)))</span>
            <span class="radio-wave wave-right">(((</span>
          </div>
          <div class="track-info">
            <div class="track-kicker">SPEAK · LISTEN · RESPOND</div>
            <h3>Radio Check: <em>Loud &amp; Clear</em></h3>
            <p>Know what to say, and why. The radio calls one short step at a time, for Palo Alto and San Carlos.</p>
          </div>
          <div class="track-card-bottom">
            <div class="mini-progress">
              <span :style="{ width: `${radioPercent}%` }"></span>
            </div>
            <span>{{ radioDone }}/{{ radioLessons.length }} lessons</span>
          </div>
        </RouterLink>

        <RouterLink v-reveal="100" to="/pattern" class="track-card pattern-card">
          <div class="track-card-top">
            <span class="track-number">TRACK 02</span>
            <span class="round-arrow"><ArrowUpRight aria-hidden="true" /></span>
          </div>
          <div class="track-art pattern-art" aria-hidden="true">
            <svg viewBox="0 0 320 170">
              <path class="pattern-path" d="M63 139V41h198v98H63" />
              <path class="pattern-runway" d="M38 138h49M38 131v14m49-14v14" />
              <path class="pattern-plane" d="m257 91 19-8-6 8 6 8-19-8Z" />
              <circle class="pattern-dot dot-a" cx="63" cy="139" r="4" />
              <circle class="pattern-dot dot-b" cx="63" cy="41" r="4" />
              <circle class="pattern-dot dot-c" cx="261" cy="41" r="4" />
              <circle class="pattern-dot dot-d" cx="261" cy="139" r="4" />
              <text x="75" y="91">UPWIND</text>
              <text x="130" y="34">CROSSWIND</text>
              <text x="210" y="91">DOWNWIND</text>
              <text x="142" y="158">BASE</text>
            </svg>
            <span class="art-caption">A SIMPLE CIRCUIT, ONE STEP AT A TIME</span>
          </div>
          <div class="track-info">
            <div class="track-kicker">ORIENT · REVIEW · REHEARSE</div>
            <h3>Traffic Pattern Trainer</h3>
            <p>Lessons, a leg-by-leg diagram, flow drills and a C172S cockpit view, for Palo Alto and San Carlos.</p>
          </div>
          <div class="track-card-bottom">
            <div class="mini-progress">
              <span :style="{ width: `${patternPercent}%` }"></span>
            </div>
            <span>{{ patternLessonsDone }}/{{ PATTERN_LESSONS }} lessons</span>
          </div>
        </RouterLink>
      </div>
    </section>

    <aside v-reveal class="reminder-card toolkit-reminder">
      <div class="reminder-mark"><Info aria-hidden="true" /></div>
      <div>
        <p class="eyebrow">A QUICK REMINDER</p>
        <p class="reminder-text">
          These exercises are simulated practice, not flight instruction. Verify procedures with
          your instructor and current official sources.
        </p>
      </div>
    </aside>

    <SkyBanner>
      <template #title>Practice on the ground.<br /><em>Fly with confidence.</em></template>
      Want a real instructor in your corner? Start with a free 30-minute intro chat.
      <template #actions>
        <button type="button" class="button button-sky" @click="openBooking('intro')">
          Book a free intro chat <ArrowRight aria-hidden="true" />
        </button>
        <RouterLink to="/contact" class="button button-glass">Ask a question</RouterLink>
      </template>
    </SkyBanner>
  </section>
</template>
