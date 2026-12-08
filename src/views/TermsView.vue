<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="view terms-view">
    <div class="page-hero">
      <p class="eyebrow"><span class="eyebrow-line"></span> TERMS</p>
      <h1>Terms of <em>Use.</em></h1>
      <p class="hero-copy">
        Student Pilot Toolkit: Radio Check and the Traffic Pattern Trainer.
      </p>
    </div>

    <div class="terms-body">
      <section>
        <h2>Ownership</h2>
        <p>
          The text, scripts, explanations, animations, code and design on this site are © 2026 The
          Student Pilot Toolkit. All rights reserved.
        </p>
      </section>

      <section>
        <h2>What you may do</h2>
        <p>
          Use this site for your own learning. Share the link with other student pilots. Print pages
          for your own use.
        </p>
      </section>

      <section>
        <h2>What you may not do without written permission</h2>
        <p>
          Copy, repost, sell or redistribute the content or code, put it inside another website or
          app, or use it for a flight school or paid course. To ask for permission, use the form on
          the <RouterLink to="/contact">Contact</RouterLink> page.
        </p>
      </section>

      <section>
        <h2>Other people's material</h2>
        <p>
          FAA publications such as the AIM and charts are public domain and belong to the FAA.
          Anything credited to another source belongs to that source. These terms cover only the
          original work on this site.
        </p>
      </section>

      <section>
        <h2>Practice only</h2>
        <p>
          These are practice and study tools, not official sources. Phraseology, frequencies, routes
          and procedures can differ or change, and the diagrams and animations are simplified. Always
          confirm with current charts, the chart supplement and the AIM, and follow your flight
          instructor and ATC. You are responsible for your own flying.
        </p>
      </section>

      <section>
        <h2>Privacy</h2>
        <p>
          This site has no accounts and no tracking. Settings such as your airport choice, and your
          practice progress, stay in your own browser. If you send a message through the contact
          form, we receive what you type. The form uses a Cloudflare security check to stop spam,
          which Cloudflare runs on its own service.
        </p>
      </section>
    </div>

    <div class="disclaimer">
      <p>
        <strong>Practice tool.</strong> This is for student pilots to practice with, not an official
        source. Always follow your instructor, current charts and ATC.
      </p>
    </div>
  </section>
</template>
