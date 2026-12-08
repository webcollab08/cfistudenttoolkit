<script setup lang="ts">
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Eye,
  EyeOff,
  GraduationCap,
  Info,
  LifeBuoy,
  MessagesSquare,
  Printer,
  Radio,
  Search,
  X,
} from '@lucide/vue'
import { computed, nextTick, onBeforeUnmount, reactive, ref, watch } from 'vue'
import RadioAtisPractice from '../components/radio/RadioAtisPractice.vue'
import RadioFlashcards from '../components/radio/RadioFlashcards.vue'
import RadioLines from '../components/radio/RadioLines.vue'
import RadioPrintSheet from '../components/radio/RadioPrintSheet.vue'
import RadioScriptCard from '../components/radio/RadioScriptCard.vue'
import RadioStep from '../components/radio/RadioStep.vue'
import { radioCheck as content } from '../data/radioCheck'
import { lessonSteps, makeFill, scriptsFor, tailInfo } from '../radio/fill'
import { newAtis, type PracticeAtis } from '../radio/practice'
import { stopSpeaking } from '../radio/speech'
import type { Airport, PrintChoice, Runway } from '../radio/types'
import { completeRadioLesson, progress } from '../stores/progress'

type Tab = 'lessons' | 'practice' | 'scripts' | 'readbacks' | 'glossary' | 'tips'

const SETTINGS_KEY = 'radio-check-settings-v1'

const tabs: { id: Tab; label: string; count: number }[] = [
  { id: 'lessons', label: 'Lessons', count: content.lessons.length },
  { id: 'practice', label: 'Practice', count: content.cards.list.length },
  { id: 'scripts', label: 'Scripts', count: content.airports[0]!.scripts.length },
  { id: 'readbacks', label: 'Read back', count: content.drills.length },
  { id: 'glossary', label: 'Glossary', count: content.glossary.length },
  { id: 'tips', label: 'Tips', count: content.freeze.length },
]

// Airport, runway and tail number are remembered on this device.
const saved = readSettings()
const airportId = ref(saved.airport ?? content.airports[0]!.id)
const runwayIds = reactive<Record<string, string>>(saved.runways ?? {})
const tailInput = ref(saved.tail ?? content.tail.n)

const activeTab = ref<Tab>('lessons')
const lessonIndex = ref(0)
const glossaryQuery = ref('')
const glossaryCategory = ref('All')
const drillsShown = reactive<Record<number, boolean>>({})
const practiceMode = ref<'cards' | 'atis'>('cards')


// A phrase chip on a flashcard opens it in the Glossary.
function showPhrase(term: string) {
  stopSpeaking()
  glossaryCategory.value = 'All'
  glossaryQuery.value = term
  activeTab.value = 'glossary'
  nextTick(() => document.querySelector('.tool-tabs')?.scrollIntoView({ block: 'start', behavior: 'smooth' }))
}
watch(activeTab, () => stopSpeaking())

const airport = computed<Airport>(
  () => content.airports.find((a) => a.id === airportId.value) ?? content.airports[0]!,
)
function runwayFor(a: Airport): Runway {
  return a.runways.find((r) => r.id === runwayIds[a.id]) ?? a.runways[0]!
}
const runway = computed(() => runwayFor(airport.value))
const tail = computed(() => tailInfo(tailInput.value, content))
const fill = computed(() => makeFill(airport.value, runway.value, tail.value))
const scripts = computed(() => scriptsFor(airport.value, runway.value))

// Practice uses a made-up ATIS, new for each airport and runway, like the radio.
const practiceAtisBy = reactive<Record<string, PracticeAtis>>({})
const atisKey = computed(() => `${airport.value.id}:${runway.value.id}`)
function freshAtis() {
  practiceAtisBy[atisKey.value] = newAtis(airport.value, runway.value)
}
watch(atisKey, (key) => {
  if (!practiceAtisBy[key]) freshAtis()
}, { immediate: true })
const practiceAtis = computed(() => practiceAtisBy[atisKey.value]!)
const frequencies = computed(() =>
  airport.value.freqs.filter((f) => /^(ATIS|Ground|Tower)/.test(f[0] ?? '')),
)

const lesson = computed(() => content.lessons[lessonIndex.value]!)
const steps = computed(() => lessonSteps(lessonIndex.value, airport.value, content))
const lessonDone = computed(() => progress.completedRadioLessons.includes(lesson.value.id))
const lessonsDone = computed(
  () => content.lessons.filter((l) => progress.completedRadioLessons.includes(l.id)).length,
)

const categories = computed(() => ['All', ...new Set(content.glossary.map((g) => g.category))])
const glossaryShown = computed(() => {
  const q = glossaryQuery.value.trim().toLowerCase()
  return content.glossary.filter(
    (g) =>
      (glossaryCategory.value === 'All' || g.category === glossaryCategory.value) &&
      (!q || `${g.term} ${g.meaning} ${g.example}`.toLowerCase().includes(q)),
  )
})

watch(
  [airportId, runwayIds, tailInput],
  () => {
    try {
      window.localStorage.setItem(
        SETTINGS_KEY,
        JSON.stringify({ airport: airportId.value, runways: runwayIds, tail: tailInput.value }),
      )
    } catch (error) {
      console.warn('Could not save Radio Check settings in this browser.', error)
    }
  },
  { deep: true },
)

function readSettings(): { airport?: string; runways?: Record<string, string>; tail?: string } {
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY)
    const value: unknown = raw ? JSON.parse(raw) : null
    if (typeof value !== 'object' || value === null) return {}
    const data = value as Record<string, unknown>
    const runways: Record<string, string> = {}
    if (typeof data.runways === 'object' && data.runways !== null) {
      for (const [k, v] of Object.entries(data.runways)) if (typeof v === 'string') runways[k] = v
    }
    return {
      airport: typeof data.airport === 'string' ? data.airport : undefined,
      tail: typeof data.tail === 'string' ? data.tail : undefined,
      runways,
    }
  } catch (error) {
    console.warn('Could not read Radio Check settings from this browser.', error)
    return {}
  }
}

function openLesson(index: number) {
  lessonIndex.value = index
  nextTick(() => document.getElementById('rc-lesson')?.scrollIntoView({ block: 'start', behavior: 'smooth' }))
}

// Printing: choose what to print, then the browser's print window opens.
const printDialog = ref<HTMLDialogElement | null>(null)
const printing = ref(false)
const printChoice = reactive<PrintChoice>({
  airports: content.airports.map((a) => a.id),
  flightFollowing: true,
  glossary: true,
  lesson: null,
})
const printLesson = ref(false)
const nothingToPrint = computed(
  () =>
    !printChoice.airports.length &&
    !printChoice.flightFollowing &&
    !printChoice.glossary &&
    !printLesson.value,
)

function openPrint() {
  printLesson.value = activeTab.value === 'lessons'
  printDialog.value?.showModal()
}

function stopPrinting() {
  printing.value = false
}

async function printNow() {
  if (nothingToPrint.value) return
  printChoice.lesson = printLesson.value ? lessonIndex.value : null
  printDialog.value?.close()
  printing.value = true
  await nextTick()
  window.addEventListener('afterprint', stopPrinting, { once: true })
  window.print()
}

onBeforeUnmount(() => window.removeEventListener('afterprint', stopPrinting))
</script>

<template>
  <section class="view tool-view radio-check">
    <div class="tool-heading">
      <div>
        <p class="eyebrow"><span class="eyebrow-line"></span> TRACK 01 · COMMUNICATION</p>
        <h1>Radio Check: <em>Loud &amp; Clear</em></h1>
        <p class="hero-copy">
          Know what to say, and why. The radio calls one short step at a time, for Palo Alto and
          San Carlos.
        </p>
      </div>
      <div class="rc-heading-actions">
        <div class="tool-badge"><Radio aria-hidden="true" /> LISTEN &amp; SPEAK</div>
        <button type="button" class="button button-quiet rc-print-button" @click="openPrint">
          <Printer aria-hidden="true" /> Print the study sheet
        </button>
      </div>
    </div>

    <!-- Airport, runway and tail number fill in every script. -->
    <div class="rc-settings">
      <div class="rc-setting">
        <span class="rc-setting-label" id="rc-airport-label">Airport</span>
        <div class="rc-segmented" role="group" aria-labelledby="rc-airport-label">
          <button
            v-for="a in content.airports"
            :key="a.id"
            type="button"
            :aria-pressed="a.id === airportId"
            @click="airportId = a.id"
          >
            {{ a.name.replace(/\s*\(.*\)$/, '') }} <small>{{ a.id }}</small>
          </button>
        </div>
      </div>
      <div class="rc-setting">
        <span class="rc-setting-label" id="rc-runway-label">Runway in use</span>
        <div class="rc-segmented" role="group" aria-labelledby="rc-runway-label">
          <button
            v-for="r in airport.runways"
            :key="r.id"
            type="button"
            :aria-pressed="r.id === runway.id"
            @click="runwayIds[airport.id] = r.id"
          >
            {{ r.id }}
          </button>
        </div>
      </div>
      <label class="rc-setting rc-tail">
        <span class="rc-setting-label">Tail number</span>
        <input v-model="tailInput" type="text" maxlength="6" autocomplete="off" spellcheck="false" />
      </label>
      <p class="rc-meta">
        <span v-for="f in frequencies" :key="f[0]">{{ (f[0] ?? '').split(/[ /]/)[0] }} <strong>{{ f[1] }}</strong></span>
        <span>First call <strong>{{ tail.full }}</strong></span>
      </p>
    </div>

    <div class="tool-tabs" role="tablist" aria-label="Radio Check sections">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        class="tool-tab"
        :class="{ 'is-selected': activeTab === tab.id }"
        role="tab"
        :aria-selected="activeTab === tab.id"
        @click="activeTab = tab.id"
      >
        <span class="tab-count">{{ String(tab.count).padStart(2, '0') }}</span>
        {{ tab.label }}
      </button>
    </div>

    <!-- Lessons -->
    <div v-if="activeTab === 'lessons'" class="lesson-layout rc-lessons">
      <aside class="lesson-list">
        <p class="list-caption">COURSE OUTLINE</p>
        <button
          v-for="(l, index) in content.lessons"
          :key="l.id"
          class="lesson-choice"
          :class="{ 'is-current': lessonIndex === index }"
          :aria-current="lessonIndex === index ? 'step' : undefined"
          @click="openLesson(index)"
        >
          <span class="lesson-choice-number">{{ String(index + 1).padStart(2, '0') }}</span>
          <span class="lesson-choice-copy">
            <strong>{{ l.title }}</strong>
            <small>{{ progress.completedRadioLessons.includes(l.id) ? 'COMPLETED' : l.blurb }}</small>
          </span>
          <span v-if="progress.completedRadioLessons.includes(l.id)" class="lesson-check"><Check aria-hidden="true" /></span>
        </button>
        <div class="lesson-progress-note">
          <span class="progress-ring">{{ lessonsDone }}/{{ content.lessons.length }}</span>
          <span>lessons<br />completed</span>
        </div>
      </aside>

      <article id="rc-lesson" class="lesson-panel rc-lesson">
        <div class="lesson-panel-top">
          <span class="panel-eyebrow">LESSON {{ String(lessonIndex + 1).padStart(2, '0') }} OF {{ content.lessons.length }}</span>
          <span class="panel-minutes">{{ steps.length }} STEPS</span>
        </div>
        <h2>{{ lesson.title }}</h2>
        <p class="lesson-intro">{{ lesson.blurb }}.</p>
        <div class="lesson-divider"></div>

        <RadioStep
          v-for="(step, i) in steps"
          :key="`${lesson.id}-${airport.id}-${i}`"
          :step="step"
          :fill="fill"
          :airport="airport"
          :runway="runway"
          :tail="tail"
          :content="content"
        />

        <div class="lesson-actions">
          <button v-if="!lessonDone" class="button button-dark" @click="completeRadioLesson(lesson.id)">
            Mark lesson complete <Check aria-hidden="true" />
          </button>
          <span v-else class="completed-label"><Check aria-hidden="true" /> Lesson completed</span>
          <button v-if="lessonIndex > 0" class="button button-quiet" @click="openLesson(lessonIndex - 1)">
            <ArrowLeft aria-hidden="true" /> Previous
          </button>
          <button
            v-if="lessonIndex < content.lessons.length - 1"
            class="button button-quiet"
            @click="openLesson(lessonIndex + 1)"
          >
            Next lesson <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </article>
    </div>

    <!-- Practice -->
    <section v-else-if="activeTab === 'practice'" class="rc-section" aria-labelledby="rc-practice-title">
      <div class="rc-section-head">
        <h2 id="rc-practice-title">Practice</h2>
        <p>Flashcards where you answer ATC out loud, and an ATIS to copy.</p>
      </div>
      <div class="rc-subtabs" role="group" aria-label="Practice tools">
        <button type="button" class="rc-pill" :aria-pressed="practiceMode === 'cards'" @click="practiceMode = 'cards'">Flashcards</button>
        <button type="button" class="rc-pill" :aria-pressed="practiceMode === 'atis'" @click="practiceMode = 'atis'">Write the ATIS</button>
      </div>
      <RadioFlashcards
        v-if="practiceMode === 'cards'"
        :content="content"
        :airport="airport"
        :runway="runway"
        :tail="tail"
        :atis="practiceAtis"
        @phrase="showPhrase"
      />
      <RadioAtisPractice
        v-else
        :content="content"
        :runway="runway"
        :tail="tail"
        :atis="practiceAtis"
        @new-atis="freshAtis"
      />
    </section>

    <!-- Scripts -->
    <section v-else-if="activeTab === 'scripts'" class="rc-section" aria-labelledby="rc-scripts-title">
      <div class="rc-section-head">
        <h2 id="rc-scripts-title">{{ airport.name }} scripts</h2>
        <p>
          Runway {{ runway.id }} in use. Closed traffic is {{ runway.ct }}. Tap a call to open it.
          ATC lines are plain, your lines are shaded.
        </p>
      </div>
      <div class="rc-airport">
        <table class="rc-table">
          <caption>Frequencies</caption>
          <tbody>
            <tr v-for="f in airport.freqs" :key="f[0]">
              <th scope="row">{{ f[0] }}</th><td class="mono">{{ f[1] }}</td><td>{{ f[2] }}</td>
            </tr>
          </tbody>
        </table>
        <ul class="rc-bullets">
          <li v-for="fact in airport.facts" :key="fact">{{ fact }}</li>
        </ul>
      </div>
      <RadioScriptCard v-for="s in scripts" :key="s.title" :script="s" :fill="fill" />

      <h2 class="rc-subhead">Flight following</h2>
      <RadioScriptCard v-for="s in content.flightFollowing" :key="s.title" :script="s" :fill="fill" />
    </section>

    <!-- Read back -->
    <section v-else-if="activeTab === 'readbacks'" class="rc-section" aria-labelledby="rc-drills-title">
      <div class="rc-section-head">
        <h2 id="rc-drills-title">Read it back</h2>
        <p>Read each call from ATC, then say your readback out loud before you check it.</p>
      </div>
      <div class="rc-drills">
        <article v-for="(d, i) in content.drills" :key="d.title" class="rc-drill">
          <h3><span class="rc-drill-number">{{ String(i + 1).padStart(2, '0') }}</span> {{ d.title }}</h3>
          <RadioLines :lines="[['ATC', d.atc]]" :fill="fill" />
          <p class="rc-hint">Your readback should include:</p>
          <ul class="rc-checklist">
            <li v-for="m in d.must" :key="m"><Check aria-hidden="true" /> {{ m }}</li>
          </ul>
          <button type="button" class="rc-reveal" :aria-expanded="!!drillsShown[i]" @click="drillsShown[i] = !drillsShown[i]">
            <EyeOff v-if="drillsShown[i]" aria-hidden="true" /><Eye v-else aria-hidden="true" />
            {{ drillsShown[i] ? 'Hide the answer' : 'Show the answer' }}
          </button>
          <RadioLines v-if="drillsShown[i]" :lines="[['You', d.example]]" :fill="fill" />
        </article>
      </div>
    </section>

    <!-- Glossary -->
    <section v-else-if="activeTab === 'glossary'" class="rc-section" aria-labelledby="rc-glossary-title">
      <div class="rc-section-head">
        <h2 id="rc-glossary-title">Glossary</h2>
        <p>Every word, what it means, and what you say.</p>
      </div>
      <div class="rc-glossary-tools">
        <label class="rc-search">
          <Search aria-hidden="true" />
          <span class="sr-only">Search the glossary</span>
          <input v-model="glossaryQuery" type="search" placeholder="Search, for example hold short" />
        </label>
        <div class="rc-chips" role="group" aria-label="Glossary topic">
          <button
            v-for="c in categories"
            :key="c"
            type="button"
            class="rc-chip"
            :aria-pressed="glossaryCategory === c"
            @click="glossaryCategory = c"
          >
            {{ c }}
          </button>
        </div>
      </div>
      <p class="rc-hint" role="status">{{ glossaryShown.length }} of {{ content.glossary.length }} terms</p>
      <div class="rc-words">
        <details v-for="g in glossaryShown" :key="g.term" class="rc-word rc-word-entry">
          <summary>
            <span><strong>{{ g.term }}</strong><small>{{ g.category }}</small></span>
            <span class="rc-word-meaning">{{ fill(g.meaning) }}</span>
          </summary>
          <p class="rc-said-example">{{ fill(g.example) }}</p>
          <p>{{ fill(g.more) }}</p>
          <p v-if="g.watch" class="rc-watch"><strong>Watch out</strong> {{ g.watch }}</p>
        </details>
        <p v-if="!glossaryShown.length" class="rc-hint">
          No terms match. Try a shorter word or choose "All".
        </p>
      </div>
    </section>

    <!-- Tips -->
    <section v-else class="rc-section rc-tips" aria-labelledby="rc-tips-title">
      <div class="rc-section-head">
        <h2 id="rc-tips-title">Tips</h2>
        <p>Short tips for when the radio feels hard.</p>
      </div>
      <div class="rc-tip-grid">
        <article class="rc-tip-card rc-freeze">
          <h3><LifeBuoy aria-hidden="true" /> If you freeze on the radio</h3>
          <ol>
            <li v-for="tip in content.freeze" :key="tip">{{ fill(tip) }}</li>
          </ol>
        </article>
        <article class="rc-tip-card">
          <h3><GraduationCap aria-hidden="true" /> Good habits</h3>
          <ul class="rc-bullets">
            <li v-for="h in content.habits" :key="h">{{ h }}</li>
          </ul>
        </article>
      </div>
      <article class="rc-tip-card">
        <h3><MessagesSquare aria-hidden="true" /> Magic words</h3>
        <table class="rc-table">
          <tbody>
            <tr v-for="m in content.magic" :key="m.word">
              <th scope="row">{{ m.word }}</th><td>{{ m.meaning }}</td><td class="mono">{{ fill(m.example) }}</td>
            </tr>
          </tbody>
        </table>
      </article>
      <article class="rc-tip-card">
        <h3><BookOpen aria-hidden="true" /> Write it fast</h3>
        <table class="rc-table">
          <tbody>
            <tr><td class="rc-mark-cell"><Check role="img" aria-label="check mark" /></td><td><strong>Check mark after the runway</strong></td><td>Cleared to land. Example: 31 then a check mark.</td></tr>
            <tr><td class="rc-mark-cell"><span class="rc-circle"><Check role="img" aria-label="check mark inside a circle" /></span></td><td><strong>Check mark inside a circle</strong></td><td>Cleared for the option. Example: 31 then a circled check mark.</td></tr>
          </tbody>
        </table>
        <p class="rc-hint">This is only a suggestion. Use any quick way that works for you.</p>
      </article>
    </section>

    <div class="rc-print-bar">
      <button type="button" class="button button-quiet" @click="openPrint">
        <Printer aria-hidden="true" /> Print the study sheet
      </button>
    </div>

    <div class="disclaimer">
      <span class="disclaimer-icon"><Info aria-hidden="true" /></span>
      <p>
        <strong>Practice tool.</strong> This is for student pilots to practice with, not an official
        source. The ATIS and weather here are made up. Phraseology, frequencies and procedures can
        differ, so always follow your instructor, the current charts and ATC. {{ content.note }}
      </p>
    </div>

    <dialog ref="printDialog" class="rc-print-dialog" aria-labelledby="rc-print-title">
      <form method="dialog" @submit.prevent="printNow">
        <div class="rc-dialog-head">
          <h2 id="rc-print-title">What to print</h2>
          <button type="button" class="booking-close" aria-label="Close" @click="printDialog?.close()">
            <X aria-hidden="true" />
          </button>
        </div>
        <label v-if="activeTab === 'lessons'" class="rc-check">
          <input v-model="printLesson" type="checkbox" />
          Lesson {{ lessonIndex + 1 }}: {{ lesson.title }}
        </label>
        <label v-for="a in content.airports" :key="a.id" class="rc-check">
          <input v-model="printChoice.airports" type="checkbox" :value="a.id" />
          {{ a.name }} scripts (one page each)
        </label>
        <label class="rc-check">
          <input v-model="printChoice.flightFollowing" type="checkbox" /> Flight following scripts
        </label>
        <label class="rc-check">
          <input v-model="printChoice.glossary" type="checkbox" /> Glossary (separate page)
        </label>
        <p class="rc-hint">
          Each airport prints on its own page, with the runway you picked for it. ATC lines are plain
          and pilot lines are shaded. It uses your tail number ({{ tail.n }}).
        </p>
        <p v-if="nothingToPrint" class="rc-hint is-error" role="alert">Tick something to print.</p>
        <div class="rc-dialog-actions">
          <button type="submit" class="button button-dark" :disabled="nothingToPrint">
            <Printer aria-hidden="true" /> Print selected
          </button>
          <button type="button" class="button button-quiet" @click="printDialog?.close()">Cancel</button>
        </div>
      </form>
    </dialog>

    <Teleport to="body">
      <RadioPrintSheet
        v-if="printing"
        :content="content"
        :choice="printChoice"
        :tail="tail"
        :runway-for="runwayFor"
        :lesson-airport="airport"
      />
    </Teleport>
  </section>
</template>
