// Shapes of the Radio Check content in src/data/radioCheck.ts.

/** One line of a radio exchange: who speaks, then what they say. */
export type RadioLine = [speaker: string, text: string]

export interface Runway {
  id: string
  /** Closed traffic direction: "left" or "right". */
  ct: string
  wind: number
  route?: string
  outmove?: string
  outsug?: string
  ramproute?: string
  rampmove?: string
  rampsug?: string
  backroute?: string
  holdroute?: string
  turn?: string
  dep?: string
  depwhat?: string
}

export interface RadioScript {
  phase?: string
  title: string
  lines: RadioLine[]
  tip?: string
  why?: string
  /** Only shown when one of these runways is in use. */
  rwys?: string[]
}

export interface Airport {
  id: string
  name: string
  atisName: string
  freqs: string[][]
  facts: string[]
  runways: Runway[]
  scripts: RadioScript[]
  /** A made-up practice ATIS for this airport. */
  atis: string
}

export interface GlossaryEntry {
  term: string
  category: string
  meaning: string
  example: string
  more: string
  who: string
  watch?: string
}

/**
 * One step of a lesson. `k` says what kind:
 * t text, q quick check, g phrases, z freeze tips, tail call sign, ai hear the ATIS,
 * f write the ATIS fast, s scripts, r answer ATC, m clearance marks, nt non-towered.
 */
export interface LessonStep {
  k: string
  t: string
  p?: string[]
  b?: string[]
  ex?: string | string[]
  seg?: (string | number)[][]
  q?: string
  o?: string[]
  a?: number
  wx?: (string | null)[]
  why?: string
  w?: string[]
  sc?: string[]
  ff?: boolean
  atc?: string
  prompt?: string
  must?: string[]
}

export interface RadioLesson {
  id: string
  title: string
  blurb: string
  /** Empty for the last lesson, whose steps depend on the airport (see `flight`). */
  steps: LessonStep[]
}

export interface RadioCheckContent {
  note: string
  tail: { n: string; type: string; model: string }
  callsignRule: string
  habits: string[]
  freeze: string[]
  magic: { word: string; meaning: string; example: string }[]
  glossary: GlossaryEntry[]
  airports: Airport[]
  flightFollowing: RadioScript[]
  drills: { title: string; atc: string; must: string[]; example: string }[]
  atisFields: { id: string; label: string; example: string }[]
  shorthand: string[][]
  ntLesson: string[]
  cards: FlashcardSet
  lessons: RadioLesson[]
  /** Steps of "Put it together", per airport id. */
  flight: Record<string, LessonStep[]>
}

/** What the student chose to print. */
export interface PrintChoice {
  /** Airport ids whose scripts to print, one page each. */
  airports: string[]
  flightFollowing: boolean
  glossary: boolean
  /** Index of a lesson to print, or null. */
  lesson: number | null
}

/** A value that can differ by airport: either one value, or one per airport id ("*" for the rest). */
export type PerAirport<T> = T | Record<string, T>

export interface FlashcardStep {
  /** "readback": ATC speaks and you read it back. "call": you make the call. */
  kind: string
  say?: PerAirport<string>
  prompt?: PerAirport<string>
  /** What the answer must include: [label, pattern]. */
  must?: PerAirport<string[][]>
  ex?: PerAirport<string>
  why?: PerAirport<string>
}

export interface Flashcard {
  deck: string
  /** Only for these airports, if set. */
  airports?: string[]
  title: string
  steps: FlashcardStep[]
  /** More details: what is happening, who is talking, phrases, common mistake. */
  more?: { s: string; w: string; g?: string[]; m: string }
}

export interface FlashcardSet {
  decks: { id: string; name: string; blurb: string }[]
  /** Random fill-ins, picked fresh for each card: traffic, positions, altitudes and so on. */
  slots: Record<string, string[]>
  ntAirports: { name: string; id: string; ctaf: string; rws: { id: string; ct: string }[]; info: string }[]
  list: Flashcard[]
}
