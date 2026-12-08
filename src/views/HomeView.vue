<script setup lang="ts">
import { ArrowRight, ArrowDown, ArrowUpRight, Check, Plus, PlaneTakeoff, RadioTower, Route, BookOpen, GraduationCap, Info } from '@lucide/vue'
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import SupportCard from '../components/SupportCard.vue'
import { useBooking } from '../booking'
import { radioCheck } from '../data/radioCheck'
import { progress } from '../stores/progress'
import { PATTERN_LESSONS, patternLessonsDone } from '../pattern/progress'

const INTEREST_KEY = 'flight-study-ground-school-interest'

const openBooking = useBooking()
const groundSchoolVote = ref(readVote())

const radioLessons = radioCheck.lessons
const radioDone = computed(
  () => radioLessons.filter((l) => progress.completedRadioLessons.includes(l.id)).length,
)
const radioPercent = computed(() => Math.round((radioDone.value / radioLessons.length) * 100))
const patternPercent = computed(() => Math.round((patternLessonsDone.value / PATTERN_LESSONS) * 100))
const totalPractice = computed(
  () => radioDone.value + patternLessonsDone.value,
)

function readVote() {
  try {
    return window.localStorage.getItem(INTEREST_KEY) === 'yes'
  } catch {
    return false
  }
}

function toggleVote() {
  groundSchoolVote.value = !groundSchoolVote.value
  try {
    if (groundSchoolVote.value) window.localStorage.setItem(INTEREST_KEY, 'yes')
    else window.localStorage.removeItem(INTEREST_KEY)
  } catch (error) {
    console.warn('Could not save Ground School interest in this browser.', error)
  }
}

function scrollToSupport() {
  document.getElementById('support')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <section class="view home-view">
    <div class="hero-row">
      <div>
        <p class="eyebrow"><span class="eyebrow-line"></span> THE STUDENT PILOT TOOLKIT</p>
        <h1>Confidence<br /><em>before takeoff.</em></h1>
        <p class="hero-copy">
          Master radio communications, practice traffic patterns and prepare for your next flight
          lesson at your own pace.
        </p>
        <div class="hero-actions">
          <RouterLink to="/toolkit" class="button button-dark">
            Start free training <ArrowRight aria-hidden="true" />
          </RouterLink>
          <button type="button" class="button button-outline" @click="openBooking('intro')">
            Book a lesson
          </button>
          <button type="button" class="button button-quiet" @click="scrollToSupport">
            Support the toolkit <ArrowDown aria-hidden="true" />
          </button>
        </div>
      </div>
      <div class="hero-stamp" aria-label="Study, reflect, repeat">
        <span class="stamp-top">STUDY</span>
        <span class="stamp-symbol"><PlaneTakeoff aria-hidden="true" /></span>
        <span class="stamp-bottom">REPEAT</span>
      </div>
    </div>

    <section class="section-block">
      <div class="section-heading">
        <div>
          <p class="eyebrow">YOUR VIRTUAL FLIGHT TRAINING TOOLKIT</p>
          <h2>Where would you like to start?</h2>
        </div>
        <span class="section-index">01 — 04</span>
      </div>

      <div class="feature-grid">
        <RouterLink to="/radio" class="feature-card">
          <div class="track-card-top">
            <span class="track-number">FREE</span>
            <span class="round-arrow"><ArrowUpRight aria-hidden="true" /></span>
          </div>
          <div class="feature-icon radio-icon" aria-hidden="true"><RadioTower /></div>
          <h3>Radio Check: <em>Loud &amp; Clear</em></h3>
          <p>Build confidence communicating with ATC.</p>
          <div class="feature-foot">
            <div class="mini-progress"><span :style="{ width: `${radioPercent}%` }"></span></div>
            <span>{{ radioDone }}/{{ radioLessons.length }} lessons</span>
          </div>
          <span class="feature-link">Start practicing <ArrowRight aria-hidden="true" /></span>
        </RouterLink>

        <RouterLink to="/pattern" class="feature-card">
          <div class="track-card-top">
            <span class="track-number">FREE</span>
            <span class="round-arrow"><ArrowUpRight aria-hidden="true" /></span>
          </div>
          <div class="feature-icon pattern-icon" aria-hidden="true">
            <Route />
          </div>
          <h3>Traffic Pattern Trainer</h3>
          <p>Visualize and practice your next flight.</p>
          <div class="feature-foot">
            <div class="mini-progress"><span :style="{ width: `${patternPercent}%` }"></span></div>
            <span>{{ patternLessonsDone }}/{{ PATTERN_LESSONS }} lessons</span>
          </div>
          <span class="feature-link">Explore trainer <ArrowRight aria-hidden="true" /></span>
        </RouterLink>

        <div class="feature-card is-soon">
          <div class="track-card-top">
            <span class="track-number">IN THE WORKS</span>
          </div>
          <div class="feature-icon ground-icon" aria-hidden="true"><BookOpen /></div>
          <h3>Ground School</h3>
          <p>Structured lessons and knowledge checks.</p>
          <button
            type="button"
            class="vote-button"
            :class="{ 'is-on': groundSchoolVote }"
            :aria-pressed="groundSchoolVote"
            @click="toggleVote"
          >
            <Check v-if="groundSchoolVote" aria-hidden="true" /><Plus v-else aria-hidden="true" />
            {{ groundSchoolVote ? 'Thanks for the vote!' : 'I’d use this' }}
          </button>
          <span class="feature-link muted">
            {{ groundSchoolVote ? 'It helps decide what gets built next.' : 'Votes shape what comes next.' }}
          </span>
        </div>

        <button type="button" class="feature-card is-coaching" @click="openBooking('coaching')">
          <div class="track-card-top">
            <span class="track-number">ONE-ON-ONE</span>
            <span class="round-arrow"><ArrowUpRight aria-hidden="true" /></span>
          </div>
          <div class="feature-icon coach-icon" aria-hidden="true"><GraduationCap /></div>
          <h3>Personal Coaching</h3>
          <p>One-on-one training with a flight instructor. Free 30-minute intro chat.</p>
          <span class="feature-link">Book a session <ArrowRight aria-hidden="true" /></span>
        </button>
      </div>
    </section>

    <section class="bottom-grid">
      <div class="continue-card">
        <div class="continue-icon"><ArrowUpRight aria-hidden="true" /></div>
        <div class="continue-copy">
          <p class="eyebrow">PICK UP WHERE YOU LEFT OFF</p>
          <h2>{{ totalPractice ? 'Keep your momentum.' : 'Start with one small step.' }}</h2>
          <p>
            {{
              totalPractice
                ? `${totalPractice} learning milestone${totalPractice === 1 ? '' : 's'} completed on this device.`
                : 'Try a radio lesson or walk through the pattern at your own pace.'
            }}
          </p>
        </div>
        <RouterLink to="/radio" class="text-link">Open radio practice <ArrowRight aria-hidden="true" /></RouterLink>
      </div>

      <aside class="reminder-card">
        <div class="reminder-mark"><Info aria-hidden="true" /></div>
        <div>
          <p class="eyebrow">A QUICK REMINDER</p>
          <p class="reminder-text">
            These exercises are simulated practice, not flight instruction. Verify procedures with
            your instructor and current official sources.
          </p>
        </div>
      </aside>
    </section>

    <SupportCard />

  </section>
</template>
