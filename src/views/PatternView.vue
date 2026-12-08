<script setup lang="ts">
import markup from '../pattern/markup.html?raw'
import css from '../pattern/pattern.css?raw'
import { mountPattern } from '../pattern/app.js'
import { refreshPatternProgress } from '../pattern/progress'
import { useEmbedded } from '../pattern/useEmbedded'

const root = useEmbedded({ styleId: 'ptn-css', css, markup, path: '/pattern', mount: mountPattern, onLeave: refreshPatternProgress })
</script>

<template>
  <section ref="root" class="ptn-app" data-cv="home" aria-label="Traffic Pattern Trainer"></section>
</template>
