<script setup lang="ts">
import { Check, CircleCheck, Eye, EyeOff, TriangleAlert, X } from '@lucide/vue'
import { computed, ref } from 'vue'
import {
  atisFor,
  exampleTurns,
  lessonScripts,
  type Fill,
  type TailInfo,
} from '../../radio/fill'
import type { Airport, LessonStep, RadioCheckContent, Runway } from '../../radio/types'
import RadioLines from './RadioLines.vue'
import RadioScriptCard from './RadioScriptCard.vue'

const props = defineProps<{
  step: LessonStep
  fill: Fill
  airport: Airport
  runway: Runway
  tail: TailInfo
  content: RadioCheckContent
}>()

// Quick check: the option the student picked. Answer ATC: whether the answer is shown.
const picked = ref<number | null>(null)
const answerShown = ref(false)

const phrases = computed(() =>
  props.content.glossary.filter((g) => props.step.w?.includes(g.term)),
)
const scripts = computed(() => lessonScripts(props.step, props.airport, props.runway, props.content))
const atis = computed(() => atisFor(props.airport, props.runway))

// The colored example: each segment number matches a bullet above it.
const segments = computed(() =>
  (props.step.seg ?? []).map((s) => ({ text: props.fill(String(s[0])), key: s[1] ?? null })),
)
const example = computed(() => (Array.isArray(props.step.ex) ? props.step.ex : null))
const readbackExample = computed(() => (typeof props.step.ex === 'string' ? props.step.ex : ''))

function feedback(i: number): string {
  const step = props.step
  if (i === step.a) return props.fill(step.why ?? '')
  return props.fill(step.wx?.[i] ?? 'That is not the best answer.')
}
</script>

<template>
  <!-- Text: paragraphs, bullets and an example call -->
  <div v-if="step.k === 't'" class="rc-step">
    <h3>{{ step.t }}</h3>
    <p v-for="p in step.p" :key="p">{{ fill(p) }}</p>
    <ul v-if="step.b" class="rc-bullets" :class="{ 'is-keyed': segments.length }">
      <li v-for="(b, i) in step.b" :key="b" :class="segments.length ? `seg-${i + 1}` : ''">
        {{ fill(b) }}
      </li>
    </ul>
    <p v-if="segments.length" class="rc-seg">
      <span class="rc-who">You say</span>
      <span>
        <span v-for="(s, i) in segments" :key="i" :class="s.key ? `seg seg-${s.key}` : ''">{{
          s.text
        }}</span>
      </span>
    </p>
    <RadioLines
      v-else-if="example"
      :lines="[[example[0] ?? 'You', example[1] ?? '']]"
      :fill="fill"
    />
  </div>

  <!-- Quick check -->
  <div v-else-if="step.k === 'q'" class="rc-step rc-quiz">
    <h3>{{ step.t }}</h3>
    <p class="rc-question">{{ fill(step.q ?? '') }}</p>
    <div class="rc-options" role="group" :aria-label="fill(step.q ?? '')">
      <button
        v-for="(o, i) in step.o"
        :key="o"
        type="button"
        class="rc-option"
        :class="{ 'is-right': picked === i && i === step.a, 'is-wrong': picked === i && i !== step.a }"
        :aria-pressed="picked === i"
        @click="picked = i"
      >
        <Check v-if="picked === i && i === step.a" aria-hidden="true" />
        <X v-else-if="picked === i" aria-hidden="true" />
        {{ fill(o) }}
      </button>
    </div>
    <p
      v-if="picked !== null"
      class="rc-result"
      :class="picked === step.a ? 'is-right' : 'is-wrong'"
      role="status"
    >
      <strong>{{ picked === step.a ? 'Correct!' : 'Not quite.' }}</strong>
      {{ feedback(picked) }}
      <template v-if="picked !== step.a"> Try another answer.</template>
    </p>
  </div>

  <!-- Phrases from the glossary -->
  <div v-else-if="step.k === 'g'" class="rc-step">
    <h3>{{ step.t }}</h3>
    <div class="rc-words">
      <article v-for="g in phrases" :key="g.term" class="rc-word">
        <h4>{{ g.term }}</h4>
        <p>{{ fill(g.meaning) }}</p>
        <p v-if="g.watch" class="rc-watch">
          <TriangleAlert aria-hidden="true" /><span><strong>Watch out</strong> {{ g.watch }}</span>
        </p>
        <p
          v-for="(turn, i) in exampleTurns(g.example, g.who)"
          :key="i"
          class="rc-line"
          :class="turn.who === 'pilot' ? 'is-pilot' : turn.who === 'atc' ? 'is-atc' : 'is-both'"
        >
          <span class="rc-who">{{
            turn.who === 'pilot' ? 'You say' : turn.who === 'atc' ? 'ATC says' : 'Pilot or ATC says'
          }}</span>
          <span class="rc-said">{{ fill(turn.text) }}</span>
        </p>
      </article>
    </div>
  </div>

  <!-- If you freeze -->
  <div v-else-if="step.k === 'z'" class="rc-step rc-freeze">
    <h3>{{ step.t }}</h3>
    <ol>
      <li v-for="tip in content.freeze" :key="tip">{{ fill(tip) }}</li>
    </ol>
  </div>

  <!-- Your call sign -->
  <div v-else-if="step.k === 'tail'" class="rc-step">
    <h3>{{ step.t }}</h3>
    <dl class="rc-facts">
      <div><dt>Tail number</dt><dd>{{ tail.n }}</dd></div>
      <div><dt>First call</dt><dd>{{ tail.full }}</dd></div>
      <div><dt>After ATC shortens it</dt><dd>{{ tail.short }}</dd></div>
    </dl>
    <p>{{ fill(content.callsignRule) }}</p>
    <p class="rc-hint">Change the tail number at the top of the page to practice with your own.</p>
  </div>

  <!-- Hear the ATIS -->
  <div v-else-if="step.k === 'ai'" class="rc-step">
    <h3>{{ step.t }}</h3>
    <p>Listen to the recording once. Then see how it is written in one short line, in the same order.</p>
    <RadioLines :lines="[['ATIS', atis.text]]" :fill="fill" />
    <p class="rc-hint">Practice ATIS, made-up weather. Information {{ atis.letter }}.</p>
  </div>

  <!-- Write the ATIS fast -->
  <div v-else-if="step.k === 'f'" class="rc-step">
    <h3>{{ step.t }}</h3>
    <p>Write the ATIS in a short line, in the order you hear it. Leave out the time.</p>
    <table class="rc-table">
      <thead><tr><th scope="col">Write down</th><th scope="col">Example</th></tr></thead>
      <tbody>
        <tr v-for="f in content.atisFields" :key="f.id"><td>{{ f.label }}</td><td class="mono">{{ f.example }}</td></tr>
      </tbody>
    </table>
    <table class="rc-table">
      <thead><tr><th scope="col">Shorthand</th><th scope="col">Means</th></tr></thead>
      <tbody>
        <tr v-for="s in content.shorthand" :key="s[0]"><td class="mono">{{ s[0] }}</td><td>{{ s[1] }}</td></tr>
      </tbody>
    </table>
  </div>

  <!-- Clearance marks -->
  <div v-else-if="step.k === 'm'" class="rc-step">
    <h3>{{ step.t }}</h3>
    <table class="rc-table">
      <tbody>
        <tr>
          <td class="rc-mark-cell"><Check role="img" aria-label="check mark" /></td>
          <td><strong>Check mark after the runway</strong></td>
          <td>Cleared to land. Example: 31 then a check mark.</td>
        </tr>
        <tr>
          <td class="rc-mark-cell"><CircleCheck role="img" aria-label="check mark inside a circle" /></td>
          <td><strong>Check mark inside a circle</strong></td>
          <td>Cleared for the option. Example: 31 then a circled check mark.</td>
        </tr>
      </tbody>
    </table>
    <p class="rc-hint">This is only a suggestion. Use any quick way that works for you.</p>
  </div>

  <!-- Non-towered airports -->
  <div v-else-if="step.k === 'nt'" class="rc-step">
    <h3>{{ step.t }}</h3>
    <ul class="rc-bullets">
      <li v-for="x in content.ntLesson" :key="x">{{ x }}</li>
    </ul>
  </div>

  <!-- Scripts -->
  <div v-else-if="step.k === 's'" class="rc-step">
    <h3>{{ step.t }}</h3>
    <RadioScriptCard v-for="s in scripts" :key="s.title" :script="s" :fill="fill" open />
    <p v-if="!scripts.length" class="rc-hint">
      There is no call like this for this airport. Try the other airport.
    </p>
  </div>

  <!-- Answer ATC -->
  <div v-else-if="step.k === 'r'" class="rc-step rc-readback">
    <h3>{{ step.t }}</h3>
    <p v-if="step.prompt" class="rc-prompt">{{ fill(step.prompt) }}</p>
    <RadioLines v-else :lines="[['ATC', step.atc ?? '']]" :fill="fill" />
    <p class="rc-hint">Say your answer out loud first. It should include:</p>
    <ul class="rc-checklist">
      <li v-for="m in step.must" :key="m"><Check aria-hidden="true" /> {{ m }}</li>
    </ul>
    <button type="button" class="rc-reveal" :aria-expanded="answerShown" @click="answerShown = !answerShown">
      <EyeOff v-if="answerShown" aria-hidden="true" /><Eye v-else aria-hidden="true" />
      {{ answerShown ? 'Hide the answer' : 'Show the answer' }}
    </button>
    <div v-if="answerShown" class="rc-answer">
      <RadioLines :lines="[['You', readbackExample]]" :fill="fill" />
      <p v-if="step.why">{{ fill(step.why) }}</p>
    </div>
  </div>
</template>
