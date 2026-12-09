<script setup lang="ts">
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Briefcase,
  ClipboardCheck,
  CloudFog,
  Compass,
  Crosshair,
  ExternalLink,
  GraduationCap,
  IdCard,
  MapPin,
  Plane,
  PlaneTakeoff,
  Quote,
  Radio,
  ShieldCheck,
  Users,
} from '@lucide/vue'
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useBooking } from '../booking'
import SkyBanner from '../components/SkyBanner.vue'
import SkyHero from '../components/SkyHero.vue'
import { prefersReducedMotion, vReveal } from '../reveal'
import {
  aircraftFlown,
  education,
  experience,
  highlights,
  licenses,
  lifeBeyond,
  milestones,
  owner,
  philosophy,
  trainingGiven,
} from '../data/about'

const openBooking = useBooking()
const philosophyIcons = [ClipboardCheck, Crosshair, ShieldCheck, Users, BookOpen]
const milestoneIcons = { flying: Plane, ground: Briefcase, education: GraduationCap, license: IdCard }

// Credentials newest first. Dates are written like "Sep 2025"; parsed by hand so every browser agrees.
const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
function issuedTime(issued: string) {
  const [month = '', year = '0'] = issued.trim().split(/\s+/)
  return Number(year) * 12 + Math.max(0, MONTHS.indexOf(month.slice(0, 3).toLowerCase()))
}
const licensesNewestFirst = [...licenses].sort((a, b) => issuedTime(b.issued) - issuedTime(a.issued))

const reduceMotion = prefersReducedMotion()

// Point-to-point timeline: the plane flies from waypoint to waypoint as you scroll,
// one hop at a time, so it never skips a point even if you scroll quickly.
// The route fills in only up to the waypoint it has reached.
const HOP_MS = 520 // matches the .ab-path-plane transition
const timeline = ref<HTMLElement | null>(null)
const centers = ref<number[]>([]) // each waypoint's centre, px from the top of the timeline
const targetIndex = ref(-1) // furthest waypoint scrolled past
const activeIndex = ref(-1) // waypoint the plane is on; -1 = still on the ground
let frame = 0
let hopTimer = 0

const route = computed(() => {
  const c = centers.value
  return {
    start: c[0] ?? 0,
    end: c[c.length - 1] ?? 0,
    plane: c[Math.max(0, activeIndex.value)] ?? 0,
  }
})

// Move one waypoint toward the target, wait for the hop to finish, repeat.
function hop() {
  hopTimer = 0
  if (activeIndex.value === targetIndex.value) return
  activeIndex.value += Math.sign(targetIndex.value - activeIndex.value)
  hopTimer = window.setTimeout(hop, HOP_MS)
}

function measure() {
  frame = 0
  const el = timeline.value
  if (!el) return
  const top = el.getBoundingClientRect().top
  centers.value = [...el.querySelectorAll<HTMLElement>('.ab-milestone-dot')].map((dot) => {
    const r = dot.getBoundingClientRect()
    return r.top + r.height / 2 - top
  })
  const count = centers.value.length
  if (!count) return
  if (reduceMotion) {
    targetIndex.value = activeIndex.value = count - 1
    return
  }
  // A waypoint counts as reached once it scrolls above 60% of the screen height.
  const line = window.innerHeight * 0.6 - top
  targetIndex.value = centers.value.filter((y) => y <= line).length - 1
  if (!hopTimer) hop()
}
function onScroll() {
  if (!frame) frame = requestAnimationFrame(measure)
}

function scrollToJourney() {
  document.getElementById('journey')?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
}

let settle = 0
onMounted(() => {
  window.addEventListener('resize', onScroll, { passive: true })
  if (!reduceMotion) window.addEventListener('scroll', onScroll, { passive: true })
  measure()
  // Cards fade up into place (the timeline also re-measures as each one finishes).
  settle = window.setTimeout(measure, 1000)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  cancelAnimationFrame(frame)
  clearTimeout(settle)
  clearTimeout(hopTimer)
})
</script>

<template>
  <section class="view about-view">
    <!-- ================= Hero: above the clouds ================= -->
    <SkyHero>
      <template #eyebrow>
        <PlaneTakeoff aria-hidden="true" /> {{ owner.role }}
        <span aria-hidden="true">·</span>
        <MapPin aria-hidden="true" /> {{ owner.location }}
      </template>
      <template #title>Beyond the Clouds,<br /><em>Driven by Passion.</em></template>
      {{ owner.intro }}
      <template #actions>
        <RouterLink to="/contact" class="button button-sky">
          Contact me <ArrowRight aria-hidden="true" />
        </RouterLink>
        <button type="button" class="button button-glass" @click="openBooking('intro')">
          Book a free intro chat
        </button>
      </template>
      <template #after>
        <button type="button" class="sky-cue" @click="scrollToJourney">
          My story <ArrowDown aria-hidden="true" />
        </button>
      </template>
    </SkyHero>

    <!-- ================= Highlights ================= -->
    <dl v-reveal class="ab-highlights">
      <div v-for="item in highlights" :key="item.label" class="ab-highlight">
        <dt>{{ item.label }}</dt>
        <dd>{{ item.value }}</dd>
      </div>
    </dl>

    <!-- ================= My aviation journey + portrait ================= -->
    <section id="journey" class="ab-section ab-journey" aria-labelledby="journey-title">
      <!-- Hidden on phones so the story comes first. -->
      <figure v-if="owner.photo" v-reveal class="ab-portrait">
        <img :src="owner.photo" :alt="`${owner.fullName}, ${owner.role}`" width="800" height="800" />
        <figcaption class="ab-badge ab-badge-top">
          <PlaneTakeoff aria-hidden="true" />
          <span><strong>Instructing</strong> since 2023</span>
        </figcaption>
        <p class="ab-badge ab-badge-bottom" aria-hidden="true">
          <Plane />
          <span><strong>Former</strong> Part 135 Captain</span>
        </p>
      </figure>

      <div v-reveal class="ab-journey-copy">
        <p class="eyebrow"><span class="eyebrow-line"></span> MY AVIATION JOURNEY</p>
        <h2 id="journey-title">From the terminal <em>to the left seat.</em></h2>
        <p v-for="paragraph in owner.journey" :key="paragraph">{{ paragraph }}</p>
      </div>

      <blockquote v-reveal class="ab-quote">
        <Quote aria-hidden="true" />
        <p>{{ owner.quote }}</p>
        <footer>{{ owner.name }}, {{ owner.role }}</footer>
      </blockquote>
    </section>

    <!-- ================= Milestones: a flight path ================= -->
    <section class="ab-section" aria-labelledby="milestones-title">
      <div v-reveal class="ab-heading">
        <p class="eyebrow">FLIGHT LOG</p>
        <h2 id="milestones-title">Milestones along the way</h2>
      </div>
      <div
        ref="timeline"
        class="ab-timeline"
        @animationend="onScroll"
        :style="{
          '--route-start': `${route.start}px`,
          '--route-end': `${route.end}px`,
          '--plane-y': `${route.plane}px`,
        }"
      >
        <div class="ab-path" aria-hidden="true">
          <span class="ab-path-fill"></span>
        </div>
        <span class="ab-path-plane" :class="{ 'is-parked': activeIndex < 0 }" aria-hidden="true">
          <Plane />
        </span>
        <ol class="ab-milestones">
          <li
            v-for="(m, i) in milestones"
            :key="m.title"
            v-reveal
            class="ab-milestone"
            :class="[
              `is-${m.kind}`,
              i % 2 ? 'is-right' : 'is-left',
              { 'is-reached': i <= activeIndex, 'is-current': i === activeIndex },
            ]"
          >
            <span class="ab-milestone-dot" aria-hidden="true">
              <component :is="milestoneIcons[m.kind]" />
            </span>
            <div class="ab-milestone-card">
              <p class="ab-milestone-date">{{ m.date }}</p>
              <h3>{{ m.title }}</h3>
              <p>{{ m.text }}</p>
            </div>
          </li>
        </ol>
      </div>
    </section>

    <!-- ================= Experience & qualifications ================= -->
    <section class="ab-section" aria-labelledby="quals-title">
      <div v-reveal class="ab-heading">
        <p class="eyebrow">EXPERIENCE &amp; QUALIFICATIONS</p>
        <h2 id="quals-title">Certified, current and ready to teach</h2>
      </div>

      <ul class="ab-licenses">
        <li
          v-for="(license, index) in licensesNewestFirst"
          :key="license.name"
          v-reveal="index * 80"
          class="ab-license"
        >
          <span class="ab-license-icon" aria-hidden="true">
            <IdCard v-if="license.kind === 'certificate'" />
            <CloudFog v-else-if="license.kind === 'rating'" />
            <Radio v-else />
          </span>
          <h3>{{ license.name }}</h3>
          <p class="ab-license-issuer">{{ license.issuer }}</p>
          <p class="ab-license-date">Issued {{ license.issued }}</p>
        </li>
      </ul>

      <div class="ab-quals">
        <div v-reveal class="ab-qual-card">
          <h3><Plane aria-hidden="true" /> Aircraft flown</h3>
          <ul>
            <li v-for="a in aircraftFlown" :key="a">{{ a }}</li>
          </ul>
          <h3 class="ab-qual-sub"><BookOpen aria-hidden="true" /> Training I provide</h3>
          <ul class="ab-tags">
            <li v-for="t in trainingGiven" :key="t">{{ t }}</li>
          </ul>
          <h3 class="ab-qual-sub"><GraduationCap aria-hidden="true" /> Education</h3>
          <p class="ab-edu">
            <strong>{{ education.degree }}</strong>
            {{ education.school }} · {{ education.dates }}
          </p>
        </div>
        <div v-reveal class="ab-qual-card">
          <h3><Briefcase aria-hidden="true" /> Professional experience</h3>
          <ol class="ab-roles">
            <li v-for="item in experience" :key="`${item.organization}-${item.dates}`">
              <span class="ab-role-dates">{{ item.dates }}</span>
              <span class="ab-role-main">
                <strong>{{ item.role }}</strong>
                {{ item.organization }} · {{ item.place }}
              </span>
            </li>
          </ol>
        </div>
      </div>
    </section>

    <!-- ================= Life beyond the cockpit (hidden until filled in) ================= -->
    <section v-if="lifeBeyond.length" class="ab-section" aria-labelledby="life-title">
      <div v-reveal class="ab-heading">
        <p class="eyebrow">LIFE BEYOND THE COCKPIT</p>
        <h2 id="life-title">When I'm not flying</h2>
      </div>
      <div class="ab-life">
        <article v-for="item in lifeBeyond" :key="item.title" v-reveal class="ab-life-card">
          <Compass aria-hidden="true" />
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </section>

    <!-- ================= My philosophy ================= -->
    <section class="ab-section" aria-labelledby="philosophy-title">
      <div v-reveal class="ab-heading">
        <p class="eyebrow">MY PHILOSOPHY</p>
        <h2 id="philosophy-title">What I believe about flying</h2>
      </div>
      <div class="ab-values">
        <article
          v-for="(value, index) in philosophy"
          :key="value.title"
          v-reveal="index * 70"
          class="ab-value"
        >
          <span class="ab-value-icon" aria-hidden="true">
            <component :is="philosophyIcons[index]" />
          </span>
          <h3>{{ value.title }}</h3>
          <p>{{ value.text }}</p>
        </article>
      </div>
    </section>

    <!-- ================= Closing ================= -->
    <SkyBanner>
      <template #title>Every flight tells a story.<br /><em>This is mine.</em></template>
      For lessons, questions, or just to talk airplanes, I'd love to hear from you.
      <template #actions>
        <RouterLink to="/contact" class="button button-sky">
          Contact me <ArrowRight aria-hidden="true" />
        </RouterLink>
        <a
          v-if="owner.linkedin"
          :href="owner.linkedin"
          class="button button-glass"
          target="_blank"
          rel="noopener noreferrer"
        >
          Connect on LinkedIn <ExternalLink aria-hidden="true" />
          <span class="sr-only">(opens in a new tab)</span>
        </a>
      </template>
    </SkyBanner>
  </section>
</template>

<style scoped>
/* ================= Shared ================= */
.ab-section {
  margin-top: 96px;
}

.ab-heading {
  margin-bottom: 32px;
}

.ab-heading h2,
.ab-journey-copy h2 {
  margin: 8px 0 0;
  font-size: clamp(28px, 3.6vw, 42px);
  line-height: 1.1;
}

.ab-journey-copy h2 em {
  color: var(--action);
  font-style: normal;
}

/* ================= Highlights ================= */
.ab-highlights {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  margin: -84px 0 0;
  overflow: hidden;
  border-radius: var(--radius-card);
  background: var(--surface);
  box-shadow: var(--shadow-lift);
}

.ab-highlight {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 6px;
  padding: 28px 26px;
}

.ab-highlight + .ab-highlight {
  border-left: 1px solid var(--hairline);
}

.ab-highlight dd {
  margin: 0;
  color: var(--action);
  font-family: var(--font-heading);
  font-size: clamp(22px, 2.4vw, 30px);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.ab-highlight dt {
  color: var(--text-soft);
  font-size: 14px;
  line-height: 1.45;
}

/* ================= Journey ================= */
.ab-journey {
  display: grid;
  grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
  align-items: center;
  gap: 48px 64px;
  scroll-margin-top: 96px;
}

.ab-journey-copy p:not(.eyebrow) {
  margin: 16px 0 0;
  color: #44516a;
  font-size: 17px;
  line-height: 1.8;
}

.ab-journey-copy h2 + p {
  margin-top: 22px;
}

/* Portrait with a gold frame and floating badges */
.ab-portrait {
  position: relative;
  margin: 0 0 0 14px;
  aspect-ratio: 4 / 5;
}

.ab-portrait::before {
  position: absolute;
  inset: -14px 14px 14px -14px;
  border-radius: 34px;
  background: linear-gradient(150deg, var(--gold), rgb(193 133 37 / 12%) 60%);
  content: '';
}

.ab-portrait img {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 30px;
  object-fit: cover;
  object-position: 50% 30%;
  box-shadow: var(--shadow-lift);
  transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
}

.ab-portrait:hover img {
  transform: scale(1.015) rotate(-0.4deg);
}

.ab-badge {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
  padding: 10px 14px 10px 10px;
  border-radius: 16px;
  color: var(--text-soft);
  background: rgb(255 255 255 / 94%);
  box-shadow: var(--shadow-lift);
  font-size: 13px;
  line-height: 1.25;
  backdrop-filter: blur(8px);
}

.ab-badge svg {
  width: 34px;
  height: 34px;
  padding: 8px;
  flex: 0 0 auto;
  border-radius: 10px;
  color: #fff;
  background: var(--action);
}

.ab-badge strong {
  display: block;
  color: var(--primary);
  font-size: 14px;
}

.ab-badge-top {
  top: 28px;
  left: -28px;
  animation: ab-float 5s ease-in-out infinite;
}

.ab-badge-bottom {
  right: -24px;
  bottom: 36px;
  animation: ab-float 5s ease-in-out 2.5s infinite;
}

.ab-badge-bottom svg {
  color: var(--navy);
  background: var(--gold-light);
}

.ab-quote {
  position: relative;
  grid-column: 1 / -1;
  margin: 0;
  padding: 40px 44px 34px 104px;
  overflow: hidden;
  border-radius: var(--radius-card);
  color: #fff;
  background:
    radial-gradient(circle at 100% 0, rgb(193 133 37 / 30%), transparent 55%),
    linear-gradient(135deg, var(--navy), #054f89);
  box-shadow: var(--shadow-lift);
}

.ab-quote > svg {
  position: absolute;
  top: 34px;
  left: 40px;
  width: 40px;
  height: 40px;
  color: var(--gold-light);
}

.ab-quote p {
  margin: 0;
  font-family: var(--font-heading);
  font-size: clamp(20px, 2.3vw, 27px);
  font-weight: 500;
  line-height: 1.4;
}

.ab-quote footer {
  margin-top: 16px;
  color: var(--gold-light);
  font-size: 14px;
  font-weight: 600;
}

/* ================= Milestone timeline ================= */
.ab-timeline {
  --line-x: 50%;
  position: relative;
}

/* The route runs from the first waypoint to the last: dashed ahead, solid behind the plane */
.ab-path {
  position: absolute;
  top: var(--route-start, 0);
  left: var(--line-x);
  width: 2px;
  height: calc(var(--route-end, 0px) - var(--route-start, 0px));
  translate: -1px 0;
  background: repeating-linear-gradient(180deg, #b9c6d6 0 6px, transparent 6px 14px);
}

.ab-path-fill {
  position: absolute;
  inset: 0 0 auto;
  height: max(0px, calc(var(--plane-y, 0px) - var(--route-start, 0px)));
  background: linear-gradient(180deg, var(--action), var(--gold));
  transition: height 0.5s cubic-bezier(0.65, 0, 0.35, 1);
}

/* The plane parks on the waypoint it has reached, then hops to the next one */
.ab-path-plane {
  position: absolute;
  z-index: 3;
  top: var(--plane-y, 0);
  left: var(--line-x);
  display: grid;
  width: 44px;
  height: 44px;
  place-items: center;
  border-radius: 50%;
  color: #fff;
  background: var(--action);
  box-shadow:
    0 0 0 6px rgb(11 90 156 / 18%),
    0 10px 20px rgb(11 90 156 / 35%);
  translate: -50% -50%;
  transition:
    top 0.5s cubic-bezier(0.65, 0, 0.35, 1),
    opacity 0.3s ease,
    scale 0.3s ease;
}

.ab-path-plane.is-parked {
  opacity: 0;
  scale: 0.6;
}

.ab-path-plane svg {
  width: 21px;
  height: 21px;
  rotate: 135deg;
}

.ab-milestones {
  position: relative;
  display: grid;
  /* standard height: every milestone row matches the tallest one, so the cards are
     all the same size and the waypoints are evenly spaced */
  grid-auto-rows: 1fr;
  margin: 0;
  padding: 40px 0 0;
  list-style: none;
}

.ab-milestone {
  display: grid;
  grid-template-columns: 1fr 64px 1fr;
  align-items: stretch;
  padding: 12px 0;
}

.ab-milestone {
  /* desktop: let alternating cards interlock instead of stacking far apart.
     Every row gets the same pull (the list's padding offsets the first), so all rows stay equal. */
  margin-top: -40px;
}

.ab-milestone-dot {
  position: relative;
  z-index: 1;
  display: grid;
  width: 36px;
  height: 36px;
  grid-column: 2;
  grid-row: 1;
  place-items: center;
  align-self: center;
  justify-self: center;
  border-radius: 50%;
  color: var(--action);
  background: var(--surface);
  box-shadow: 0 0 0 4px var(--shell), var(--shadow-card);
  transition:
    color 0.4s ease,
    background 0.4s ease;
}

.ab-milestone-dot svg {
  width: 17px;
  height: 17px;
}

/* Connector: a short line from each waypoint to its card */
.ab-milestone-dot::after {
  position: absolute;
  z-index: -1;
  top: 50%;
  width: 16px; /* the gap between the waypoint and its card */
  height: 2px;
  background: #c7d1dd;
  content: '';
  translate: 0 -1px;
  transition: background 0.4s ease;
}

.ab-milestone.is-left .ab-milestone-dot::after {
  right: 100%;
}

.ab-milestone.is-right .ab-milestone-dot::after {
  left: 100%;
}

/* Waypoints light up once the plane has reached them */
.ab-milestone.is-reached .ab-milestone-dot {
  color: #fff;
  background: var(--action);
}

.ab-milestone.is-reached.is-flying .ab-milestone-dot {
  color: var(--navy);
  background: var(--gold-light);
}

.ab-milestone.is-reached .ab-milestone-dot::after {
  background: var(--gold);
}

.ab-milestone.is-current .ab-milestone-dot::before {
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  box-shadow: 0 0 0 0 rgb(193 133 37 / 45%);
  content: '';
  animation: ab-waypoint-pulse 2s ease-out infinite;
}

@keyframes ab-waypoint-pulse {
  to {
    box-shadow: 0 0 0 14px rgb(193 133 37 / 0%);
  }
}

.ab-milestone.is-current .ab-milestone-card {
  box-shadow: var(--shadow-lift);
}

.ab-milestone-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  grid-row: 1;
  padding: 20px 22px;
  border-radius: 20px;
  background: var(--surface);
  box-shadow: var(--shadow-card);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.ab-milestone-card:hover {
  box-shadow: var(--shadow-lift);
  transform: translateY(-3px);
}

.ab-milestone.is-left .ab-milestone-card {
  grid-column: 1;
  text-align: right;
}

.ab-milestone.is-right .ab-milestone-card {
  grid-column: 3;
}

.ab-milestone-date {
  margin: 0;
  color: #a86f12;
  font-family: var(--mono);
  font-size: 13px;
  font-weight: 600;
}

.ab-milestone-card h3 {
  margin: 6px 0 4px;
  font-size: 18px;
}

.ab-milestone-card p:last-child {
  margin: 0;
  color: var(--text-soft);
  font-size: 15px;
  line-height: 1.6;
}

/* ================= Experience & qualifications ================= */
.ab-licenses {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.ab-license {
  position: relative;
  padding: 26px 24px;
  overflow: hidden;
  border-radius: var(--radius-card);
  background: var(--surface);
  box-shadow: var(--shadow-card);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease;
}

.ab-license:hover {
  box-shadow: var(--shadow-lift);
  transform: translateY(-3px);
}

.ab-license-icon {
  display: grid;
  width: 46px;
  height: 46px;
  place-items: center;
  border-radius: 14px;
  color: var(--action);
  background: #e3eff7;
}

.ab-license-icon svg {
  width: 22px;
  height: 22px;
}

.ab-license h3 {
  margin: 18px 0 8px;
  font-size: 18px;
  line-height: 1.3;
}

.ab-license-issuer {
  margin: 0;
  color: var(--text-soft);
  font-size: 14px;
}

.ab-license-date {
  margin: 4px 0 0;
  color: #a86f12;
  font-family: var(--mono);
  font-size: 13px;
}

.ab-quals {
  display: grid;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
  gap: 16px;
  margin-top: 16px;
}

.ab-qual-card {
  padding: 28px 28px 24px;
  border-radius: var(--radius-card);
  background: var(--surface);
  box-shadow: var(--shadow-card);
}

.ab-qual-card h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0 0 14px;
  font-size: 17px;
}

.ab-qual-card h3 svg {
  width: 20px;
  height: 20px;
  color: var(--gold);
}

.ab-qual-card h3.ab-qual-sub {
  margin-top: 26px;
}

.ab-qual-card ul {
  margin: 0;
  padding-left: 20px;
  color: #44516a;
  line-height: 1.7;
}

.ab-qual-card ul.ab-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 0;
  list-style: none;
}

.ab-tags li {
  padding: 6px 12px;
  border-radius: 999px;
  color: var(--primary);
  background: var(--surface-soft);
  font-size: 13px;
  font-weight: 600;
}

.ab-edu {
  margin: 0;
  color: var(--text-soft);
  font-size: 14px;
  line-height: 1.5;
}

.ab-edu strong {
  display: block;
  color: var(--primary);
  font-size: 15px;
}

.ab-roles {
  margin: 0;
  padding: 0;
  list-style: none;
}

.ab-roles li {
  display: grid;
  grid-template-columns: 150px 1fr;
  gap: 12px;
  padding: 12px 0;
  border-top: 1px solid var(--hairline);
}

.ab-roles li:first-child {
  padding-top: 0;
  border-top: 0;
}

.ab-role-dates {
  color: var(--text-soft);
  font-family: var(--mono);
  font-size: 12px;
  line-height: 1.9;
}

.ab-role-main {
  color: var(--text-soft);
  font-size: 14px;
  line-height: 1.5;
}

.ab-role-main strong {
  display: block;
  color: var(--primary);
  font-size: 15px;
}

/* ================= Life beyond the cockpit ================= */
.ab-life {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}

.ab-life-card {
  padding: 26px 24px;
  border-radius: var(--radius-card);
  background: var(--surface);
  box-shadow: var(--shadow-card);
}

.ab-life-card svg {
  width: 26px;
  height: 26px;
  color: var(--gold);
}

.ab-life-card h3 {
  margin: 14px 0 6px;
  font-size: 18px;
}

.ab-life-card p {
  margin: 0;
  color: var(--text-soft);
  line-height: 1.6;
}

/* ================= Philosophy ================= */
.ab-values {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 14px;
}

.ab-value {
  padding: 26px 22px;
  border-radius: var(--radius-card);
  background: var(--surface);
  box-shadow: var(--shadow-card);
  transition:
    transform 0.3s ease,
    box-shadow 0.3s ease,
    background 0.3s ease;
}

.ab-value:hover {
  background: linear-gradient(160deg, var(--navy), #054f89);
  box-shadow: var(--shadow-lift);
  transform: translateY(-4px);
}

.ab-value:hover h3 {
  color: #fff;
}

.ab-value:hover p {
  color: #c9d6e6;
}

.ab-value:hover .ab-value-icon {
  color: var(--navy);
  background: var(--gold-light);
}

.ab-value-icon {
  display: grid;
  width: 46px;
  height: 46px;
  place-items: center;
  border-radius: 14px;
  color: var(--action);
  background: #e3eff7;
  transition:
    background 0.3s ease,
    color 0.3s ease;
}

.ab-value-icon svg {
  width: 22px;
  height: 22px;
}

.ab-value h3 {
  margin: 18px 0 8px;
  font-size: 18px;
  transition: color 0.3s ease;
}

.ab-value p {
  margin: 0;
  color: var(--text-soft);
  font-size: 14px;
  line-height: 1.65;
  transition: color 0.3s ease;
}

/* ================= Motion ================= */
@keyframes ab-float {
  50% {
    transform: translateY(-6px);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ab-badge,
  .ab-milestone-dot::before {
    animation: none !important;
  }
}

/* ================= Smaller screens ================= */
@media (max-width: 1100px) {
  .ab-values {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 960px) {
  .ab-highlights {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ab-highlight:nth-child(3) {
    border-left: 0;
  }

  .ab-highlight:nth-child(n + 3) {
    border-top: 1px solid var(--hairline);
  }

  .ab-licenses,
  .ab-quals {
    grid-template-columns: 1fr;
  }

  .ab-badge-top {
    left: -12px;
  }

  .ab-badge-bottom {
    right: -12px;
  }
}

@media (max-width: 760px) {
  .ab-highlight {
    padding: 20px 18px;
  }

  .ab-section {
    margin-top: 72px;
  }

  .ab-journey {
    grid-template-columns: 1fr;
  }

  /* Phones and small tablets: drop the portrait so the story comes first. */
  .ab-portrait {
    display: none;
  }

  .ab-quote {
    padding: 76px 24px 26px;
  }

  .ab-quote > svg {
    top: 26px;
    left: 24px;
  }

  /* Timeline: one column with the path on the left */
  .ab-timeline {
    --line-x: 18px;
  }

  .ab-milestone {
    grid-template-columns: 36px 1fr;
    gap: 14px;
  }

  .ab-milestones {
    padding-top: 0;
  }

  .ab-milestone {
    margin-top: 0;
  }

  .ab-milestone-dot {
    grid-column: 1;
  }

  .ab-milestone.is-left .ab-milestone-card,
  .ab-milestone.is-right .ab-milestone-card {
    grid-column: 2;
    text-align: left;
  }

  /* one column: every connector points right, to its card */
  .ab-milestone.is-left .ab-milestone-dot::after {
    right: auto;
    left: 100%;
  }

  .ab-path-plane {
    width: 40px;
    height: 40px;
  }

  .ab-values {
    grid-template-columns: 1fr;
  }

  .ab-value {
    display: grid;
    grid-template-columns: 46px 1fr;
    gap: 4px 16px;
    padding: 20px;
  }

  .ab-value-icon {
    grid-row: span 2;
  }

  .ab-value h3 {
    margin: 2px 0 0;
  }

  .ab-roles li {
    grid-template-columns: 1fr;
    gap: 2px;
  }

}

@media (max-width: 340px) {
  .ab-highlights {
    grid-template-columns: 1fr;
  }

  .ab-highlight + .ab-highlight {
    border-top: 1px solid var(--hairline);
    border-left: 0;
  }
}
</style>
