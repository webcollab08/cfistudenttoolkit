<script setup lang="ts">
import markup from '../pattern/cockpit.html?raw'
import css from '../pattern/cockpit.css?raw'
import { mountCockpit } from '../pattern/cockpit.js'
import { useEmbedded } from '../pattern/useEmbedded'

const root = useEmbedded({ styleId: 'ck-css', css, markup, path: '/pattern/cockpit', mount: mountCockpit })
</script>

<template>
  <section ref="root" class="ck-app pg-home" aria-label="Cockpit View"></section>
</template>
