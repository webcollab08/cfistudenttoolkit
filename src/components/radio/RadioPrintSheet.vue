<script setup lang="ts">
import { computed } from 'vue'
import {
  atisFor,
  lessonScripts,
  lessonSteps,
  makeFill,
  scriptsFor,
  type TailInfo,
} from '../../radio/fill'
import type { Airport, GlossaryEntry, PrintChoice, RadioCheckContent, Runway } from '../../radio/types'
import RadioLines from './RadioLines.vue'

const props = defineProps<{
  content: RadioCheckContent
  choice: PrintChoice
  tail: TailInfo
  /** Runway in use for each airport id. */
  runwayFor: (airport: Airport) => Runway
  /** Airport used for lesson scripts. */
  lessonAirport: Airport
}>()

const tailNote = computed(
  () =>
    `Tail ${props.tail.n}: first call "${props.tail.full}", then "${props.tail.short}" only after ATC shortens it. ATC lines are plain. Pilot lines are shaded and bold. [Brackets] are blanks to fill in.`,
)

// Glossary terms that appear in an airport's scripts, for the "Phrases explained" box.
function termsIn(texts: string[]): GlossaryEntry[] {
  const all = texts.join(' ').toLowerCase()
  return props.content.glossary.filter((g) => all.includes(g.term.toLowerCase()))
}

const airportPages = computed(() =>
  props.content.airports
    .filter((a) => props.choice.airports.includes(a.id))
    .map((airport) => {
      const runway = props.runwayFor(airport)
      const scripts = scriptsFor(airport, runway)
      return {
        airport,
        runway,
        scripts,
        fill: makeFill(airport, runway, props.tail),
        atis: atisFor(airport, runway),
        terms: termsIn(scripts.flatMap((s) => s.lines.filter((l) => !l[1].startsWith('(')).map((l) => l[1]))),
      }
    }),
)

const lessonPage = computed(() => {
  const index = props.choice.lesson
  if (index === null) return null
  const lesson = props.content.lessons[index]
  if (!lesson) return null
  const airport = props.lessonAirport
  const runway = props.runwayFor(airport)
  const steps = lessonSteps(index, airport, props.content).filter((s) => ['s', 'g', 't', 'm'].includes(s.k))
  return {
    number: index + 1,
    lesson,
    fill: makeFill(airport, runway, props.tail),
    steps: steps.map((step) => ({
      step,
      scripts: step.k === 's' ? lessonScripts(step, airport, runway, props.content) : [],
      words: step.k === 'g' ? props.content.glossary.filter((g) => step.w?.includes(g.term)) : [],
    })),
  }
})

const defaultFill = computed(() => {
  const airport = props.content.airports[0]!
  return makeFill(airport, props.runwayFor(airport), props.tail)
})

const categories = computed(() => [...new Set(props.content.glossary.map((g) => g.category))])
</script>

<template>
  <div class="rc-print" aria-hidden="true">
    <section v-if="lessonPage" class="rc-page">
      <h2>Lesson {{ lessonPage.number }}: {{ lessonPage.lesson.title }}</h2>
      <p class="rc-pnote">{{ tailNote }}</p>
      <template v-for="(part, i) in lessonPage.steps" :key="i">
        <template v-if="part.step.k === 's'">
          <template v-for="s in part.scripts" :key="s.title">
            <h3>{{ s.title }}</h3>
            <RadioLines :lines="s.lines" :fill="lessonPage.fill" />
          </template>
        </template>
        <template v-else-if="part.step.k === 'g'">
          <h3>{{ part.step.t }}</h3>
          <div class="rc-pcols">
            <p v-for="g in part.words" :key="g.term"><strong>{{ g.term }}.</strong> {{ lessonPage.fill(g.meaning) }}</p>
          </div>
        </template>
        <template v-else-if="part.step.k === 't'">
          <h3>{{ part.step.t }}</h3>
          <p v-for="p in part.step.p" :key="p" class="rc-pnote">{{ lessonPage.fill(p) }}</p>
          <ul v-if="part.step.b">
            <li v-for="b in part.step.b" :key="b">{{ lessonPage.fill(b) }}</li>
          </ul>
        </template>
        <template v-else-if="part.step.k === 'm'">
          <h3>{{ part.step.t }}</h3>
          <p class="rc-pnote">
            A check mark after the runway means cleared to land. A check mark inside a circle after
            the runway means cleared for the option.
          </p>
        </template>
      </template>
    </section>

    <section v-for="page in airportPages" :key="page.airport.id" class="rc-page">
      <h2>{{ page.airport.name }} radio scripts</h2>
      <p class="rc-pnote">{{ tailNote }}</p>
      <p class="rc-pnote">
        <strong>Runway in use {{ page.runway.id }}.</strong> Practice ATIS: information
        {{ page.atis.letter }}, made-up weather. Closed traffic is {{ page.runway.ct }}.
      </p>
      <table class="rc-table">
        <tbody>
          <tr v-for="f in page.airport.freqs" :key="f[0]">
            <td><strong>{{ f[0] }}</strong></td><td>{{ f[1] }}</td><td>{{ f[2] }}</td>
          </tr>
        </tbody>
      </table>
      <template v-for="s in page.scripts" :key="s.title">
        <h3>{{ s.phase }}: {{ s.title }}</h3>
        <RadioLines :lines="s.lines" :fill="page.fill" />
      </template>
      <h3>Phrases explained</h3>
      <div class="rc-pcols">
        <p v-for="g in page.terms" :key="g.term"><strong>{{ g.term }}.</strong> {{ page.fill(g.meaning) }}</p>
      </div>
    </section>

    <section v-if="choice.flightFollowing" class="rc-page">
      <h2>Flight following scripts</h2>
      <p class="rc-pnote">{{ tailNote }}</p>
      <template v-for="s in content.flightFollowing" :key="s.title">
        <h3>{{ s.title }}</h3>
        <RadioLines :lines="s.lines" :fill="defaultFill" />
      </template>
    </section>

    <section v-if="choice.glossary" class="rc-page">
      <h2>Radio phrases and terms</h2>
      <p class="rc-pnote">Confirm every term in the AIM Pilot/Controller Glossary and Chapter 4.</p>
      <div class="rc-pcols">
        <template v-for="c in categories" :key="c">
          <h3>{{ c }}</h3>
          <p v-for="g in content.glossary.filter((x) => x.category === c)" :key="g.term">
            <strong>{{ g.term }}.</strong> {{ defaultFill(g.meaning) }}
            <em>{{ defaultFill(g.example) }}</em>
          </p>
        </template>
      </div>
    </section>

    <p class="rc-pnotice">
      <strong>Practice tool.</strong> This is for student pilots to practice with, not an official
      source. Phraseology, frequencies and procedures can differ, so always follow your instructor,
      the current charts and ATC. Spot something wrong? Tell your instructor.
    </p>
  </div>
</template>
