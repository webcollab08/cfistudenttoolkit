<script setup lang="ts">
import { Check, Play, RefreshCw, Square, X } from '@lucide/vue'
import { computed, reactive, ref, watch } from 'vue'
import type { TailInfo } from '../../radio/fill'
import type { PracticeAtis } from '../../radio/practice'
import { canSpeak, speak, speakingKey, speechNotice, stopSpeaking } from '../../radio/speech'
import type { RadioCheckContent, Runway } from '../../radio/types'

const props = defineProps<{
  content: RadioCheckContent
  runway: Runway
  tail: TailInfo
  atis: PracticeAtis
}>()
const emit = defineEmits<{ newAtis: [] }>()

const canHear = canSpeak()
const heard = ref(false)
const replays = ref(false)
const values = reactive<Record<string, string>>({})
const results = ref<Record<string, boolean> | null>(null)
const shown = ref(false)
const exampleForHeard = ref(false)
const replayNote = ref('')

const fields = computed(() => props.content.atisFields.filter((f) => f.id !== 'rmk' || props.atis.short.rmk))
const checked = computed(() => fields.value.filter((f) => props.atis.expect[f.id]))
const written = computed(() => props.atis.short)

const fastRows = computed(() => {
  const p = written.value.parts
  return [
    ['Letter', 'ATIS information letter', p[0]],
    ['Wind', 'from, a dash, then speed. G and the gust speed if gusting', p[1]],
    ['Visibility', 'miles', p[2]],
    ['Sky', 'C = clear. FEW, SCT, BKN or OVC, then the height in hundreds of feet', p[3]],
    ['Temp / dewpoint', 'two numbers with a slash', p[4]],
    ['Altimeter', 'four digits, no decimal', p[5]],
    ['Runway', 'underline it, it is the one you need first', p[6]],
  ]
})
const boxes = computed(() => {
  const p = written.value.parts
  return [['Letter', p[0]], ['Wind', p[1]], ['Vis', p[2]], ['Sky', p[3]], ['Temp/Dew', p[4]], ['Alt', p[5]], ['Rwy', p[6]]]
})

// A new ATIS starts a fresh sheet.
watch(
  () => props.atis.text,
  () => {
    heard.value = false
    results.value = null
    shown.value = false
    exampleForHeard.value = false
    replayNote.value = ''
    for (const k of Object.keys(values)) delete values[k]
  },
)

function listen() {
  if (speakingKey.value === 'atis') {
    stopSpeaking()
    return
  }
  if (heard.value && !replays.value) {
    replayNote.value = 'Already played. Turn on Allow replays to hear it again.'
    return
  }
  replayNote.value = ''
  heard.value = true
  speak(props.atis.text, 'atis', props.tail)
}

function check() {
  const res: Record<string, boolean> = {}
  for (const [k, pattern] of Object.entries(props.atis.expect)) {
    res[k] = new RegExp(pattern, 'i').test((values[k] ?? '').trim())
  }
  results.value = res
}

const listenLabel = computed(() =>
  speakingKey.value === 'atis' ? 'Stop' : heard.value && !replays.value ? 'Played once' : 'Listen to the ATIS',
)
</script>

<template>
  <div class="rc-atis-practice">
    <p class="rc-hint">
      Runway {{ runway.id }} in use. Closed traffic is <strong>{{ runway.ct }}</strong> for runway {{ runway.id }}.
    </p>

    <p class="rc-step-label"><b>1</b> Listen. You get one listen, like on the radio.</p>
    <div class="rc-row">
      <button v-if="canHear" type="button" class="button button-dark" :aria-pressed="speakingKey === 'atis'" @click="listen">
        <Square v-if="speakingKey === 'atis'" aria-hidden="true" /><Play v-else aria-hidden="true" />
        {{ listenLabel }}
      </button>
      <span v-else class="rc-hint">This device cannot read aloud. Tap Show answer and read it to a friend.</span>
      <button type="button" class="rc-link" @click="emit('newAtis')"><RefreshCw aria-hidden="true" /> New ATIS</button>
      <label class="rc-check rc-inline"><input v-model="replays" type="checkbox" /> Allow replays</label>
    </div>
    <p v-if="replayNote || speechNotice" class="rc-hint" role="status">{{ replayNote || speechNotice }}</p>

    <p class="rc-step-label"><b>2</b> Write what you heard. Short is fine.</p>
    <div class="rc-atis-grid">
      <label v-for="f in fields" :key="f.id" class="rc-atis-field">
        <span>{{ f.label }}</span>
        <input v-model="values[f.id]" type="text" autocomplete="off" :placeholder="f.example" />
      </label>
    </div>

    <p class="rc-step-label"><b>3</b> Check it.</p>
    <div class="rc-row">
      <button type="button" class="button button-dark" @click="check">Check</button>
      <button type="button" class="rc-link" @click="shown = !shown">{{ shown ? 'Hide answer' : 'Show answer' }}</button>
    </div>

    <template v-if="results">
      <ul class="rc-marks">
        <li v-for="f in checked" :key="f.id" :class="results[f.id] ? 'is-right' : 'is-wrong'">
          <Check v-if="results[f.id]" aria-hidden="true" /><X v-else aria-hidden="true" />
          <span>{{ f.label }}<strong v-if="!results[f.id]"> (check this one)</strong></span>
        </li>
      </ul>
      <p class="rc-callout is-tip"><span><strong>Weather</strong>{{ atis.note }}</span></p>
    </template>

    <template v-if="shown">
      <p class="rc-line is-atis"><span class="rc-who">ATIS recording</span><span class="rc-said">{{ atis.text }}</span></p>
      <p class="rc-callout is-tip">
        <span>
          <strong>Written fast</strong>
          <span class="mono rc-shortline">
            {{ written.parts.slice(0, 6).join('  ') }} <u>{{ written.parts[6] }}</u>{{ written.rmk ? '  ' + written.rmk : '' }}
          </span>
        </span>
      </p>
    </template>

    <div v-if="exampleForHeard" class="rc-fastcard">
      <p class="rc-fastcard-title">How to write it fast</p>
      <p class="rc-hint">For the ATIS you just heard. Write one line, always in this order, and leave out the time.</p>
      <div class="rc-fastboxes">
        <div v-for="b in boxes" :key="b[0]" class="rc-fastbox" :class="{ 'is-runway': b[0] === 'Rwy' }">
          <span>{{ b[0] }}</span><b class="mono">{{ b[1] }}</b>
        </div>
        <div v-if="written.rmk" class="rc-fastbox"><span>Remark</span><b class="mono">{{ written.rmk }}</b></div>
      </div>
    </div>

    <details class="rc-how">
      <summary>{{ exampleForHeard ? 'Template, key and why' : 'How to write it fast' }}</summary>
      <template v-if="!exampleForHeard">
        <p>Write one line, always in the same order, and leave out the time.</p>
        <p class="mono rc-shortline">T&nbsp; 320-12G16&nbsp; 10&nbsp; C&nbsp; 15/7&nbsp; 3014&nbsp; <u>31</u></p>
      </template>
      <p v-if="heard">
        <button type="button" class="rc-chip" :aria-pressed="exampleForHeard" @click="exampleForHeard = !exampleForHeard">
          {{ exampleForHeard ? 'Show the sample format' : 'Show example for the one I heard' }}
        </button>
      </p>
      <p class="rc-hint">
        Template to copy on your kneeboard:
        <span class="mono">__&nbsp; ___-__G__&nbsp; __&nbsp; __&nbsp; __/__&nbsp; ____&nbsp; __</span>
      </p>
      <table class="rc-table">
        <tbody>
          <tr v-for="r in fastRows" :key="r[0]"><th scope="row">{{ r[0] }}</th><td>{{ r[1] }}</td></tr>
        </tbody>
      </table>
      <p class="rc-hint">
        Practice: listen once, write it, check it. Write your blank line first, then fill in the
        blanks. Say each number to yourself as you write it, for example "three zero one four" for 3014.
      </p>
    </details>

    <details class="rc-how">
      <summary>Shorthand key</summary>
      <table class="rc-table">
        <tbody>
          <tr v-for="s in content.shorthand" :key="s[0]"><td class="mono"><b>{{ s[0] }}</b></td><td>{{ s[1] }}</td></tr>
        </tbody>
      </table>
    </details>
  </div>
</template>
