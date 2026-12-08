<script setup lang="ts">
import {
  ArrowRight,
  BadgeCheck,
  ChevronDown,
  CloudFog,
  ExternalLink,
  GraduationCap,
  IdCard,
  Plane,
  Radio,
} from '@lucide/vue'
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useBooking } from '../booking'
import {
  education,
  experience,
  licenses,
  owner,
  ownerFacts,
  teachingValues,
} from '../data/about'

const openBooking = useBooking()
const storyOpen = ref(false)
</script>

<template>
  <section class="view about-view">
    <div class="about-hero">
      <div class="about-photo" :class="{ 'has-photo': owner.photo }">
        <img
          v-if="owner.photo"
          :src="owner.photo"
          :alt="`${owner.fullName}, ${owner.role}`"
          width="800"
          height="800"
        />
        <template v-else>
          <span class="about-initial" aria-hidden="true">{{ owner.name.charAt(0) }}</span>
          <span class="to-add">Photo to add</span>
        </template>
      </div>

      <p class="eyebrow about-eyebrow"><span class="eyebrow-line"></span> ABOUT</p>

      <div class="about-intro">
        <h1>Hi, I'm {{ owner.name }}. <em>Owner and pilot.</em></h1>
        <p class="about-name">
          <BadgeCheck aria-hidden="true" />
          <span><strong>{{ owner.fullName }}</strong> · {{ owner.role }}</span>
        </p>
        <p class="hero-copy">
          I run the Student Pilot Toolkit and I'm the flight instructor behind it. I built these
          tools for the time between lessons, when you want to keep practicing but the airplane is
          on the ground.
        </p>
        <template v-if="owner.story">
          <p id="about-story" class="about-story" :class="{ 'is-clamped': !storyOpen }">
            {{ owner.story }}
          </p>
          <button
            type="button"
            class="read-more"
            aria-controls="about-story"
            :aria-expanded="storyOpen"
            @click="storyOpen = !storyOpen"
          >
            {{ storyOpen ? 'Read less' : 'Read more' }}
            <ChevronDown :class="{ 'is-flipped': storyOpen }" aria-hidden="true" />
          </button>
        </template>
        <p v-else class="about-story placeholder">
          Aira's story to add: how you started flying and why you love teaching (2–3 sentences).
        </p>
        <div class="hero-actions">
          <button type="button" class="button button-dark" @click="openBooking('intro')">
            Say hello: free intro chat <ArrowRight aria-hidden="true" />
          </button>
          <RouterLink to="/contact" class="button button-outline">Send a message</RouterLink>
          <a
            v-if="owner.linkedin"
            :href="owner.linkedin"
            class="button button-quiet"
            target="_blank"
            rel="noopener noreferrer"
          >
            Connect on LinkedIn <ExternalLink aria-hidden="true" />
            <span class="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>
    </div>

    <dl class="fact-grid">
      <div v-for="fact in ownerFacts" :key="fact.label" class="fact-card">
        <dt>{{ fact.label }}</dt>
        <dd v-if="fact.value">{{ fact.value }}</dd>
        <dd v-else class="to-add">To add</dd>
      </div>
    </dl>

    <section class="section-block" aria-labelledby="licenses-title">
      <div class="section-heading">
        <div>
          <p class="eyebrow">CREDENTIALS</p>
          <h2 id="licenses-title">Licenses &amp; certifications</h2>
        </div>
      </div>
      <ul class="license-grid">
        <li v-for="license in licenses" :key="license.name" class="license-card">
          <span class="license-icon" aria-hidden="true">
            <IdCard v-if="license.kind === 'certificate'" />
            <CloudFog v-else-if="license.kind === 'rating'" />
            <Radio v-else />
          </span>
          <h3>{{ license.name }}</h3>
          <p class="license-issuer">{{ license.issuer }}</p>
          <p class="license-issued">Issued {{ license.issued }}</p>
        </li>
      </ul>
    </section>

    <section class="section-block">
      <div class="section-heading">
        <div>
          <p class="eyebrow">HOW I TEACH</p>
          <h2>What you can expect</h2>
        </div>
      </div>
      <div class="value-grid">
        <article v-for="(value, index) in teachingValues" :key="value.title" class="value-card">
          <span class="value-number">0{{ index + 1 }}</span>
          <h3>{{ value.title }}</h3>
          <p>{{ value.text }}</p>
        </article>
      </div>
    </section>

    <section class="section-block" aria-labelledby="experience-title">
      <div class="section-heading">
        <div>
          <p class="eyebrow">EXPERIENCE</p>
          <h2 id="experience-title">From the airport to the left seat</h2>
        </div>
      </div>
      <ol class="timeline">
        <li
          v-for="item in experience"
          :key="`${item.organization}-${item.dates}`"
          class="timeline-item"
          :class="{ 'is-aviation': item.aviation }"
        >
          <span class="timeline-dot" aria-hidden="true">
            <Plane v-if="item.aviation" />
            <Radio v-else />
          </span>
          <div class="timeline-body">
            <p class="timeline-dates">{{ item.dates }}</p>
            <h3>{{ item.role }}</h3>
            <p class="timeline-org">{{ item.organization }} · {{ item.place }}</p>
            <p class="timeline-summary">{{ item.summary }}</p>
          </div>
        </li>
      </ol>

      <div class="about-extra">
        <div class="extra-card">
          <GraduationCap aria-hidden="true" />
          <div>
            <p class="extra-label">Education</p>
            <p class="extra-main">{{ education.degree }}</p>
            <p class="extra-sub">{{ education.school }} · {{ education.dates }}</p>
          </div>
        </div>
      </div>
    </section>
  </section>
</template>
