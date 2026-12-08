// Fills the {PLACEHOLDERS} in Radio Check content for the chosen airport, runway and tail number.
// The rules follow the original Radio Check page.

import type { Airport, LessonStep, RadioCheckContent, RadioLine, RadioScript, Runway } from './types'

export interface TailInfo {
  /** Tail number, for example N123SP. */
  n: string
  /** The tail number without the N, for example 123SP. */
  rest: string
  model: string
  /** First-call form, for example "Cessna 123SP". */
  full: string
  /** Short form, used only after ATC shortens it first, for example "3SP". */
  short: string
}

export function tailInfo(raw: string, content: RadioCheckContent): TailInfo {
  const fallback = content.tail.n
  let n = raw.toUpperCase().replace(/[^A-Z0-9]/g, '')
  if (!/^N[0-9][0-9A-Z]{0,4}$/.test(n)) n = fallback
  const rest = n.slice(1)
  return {
    n,
    rest,
    model: content.tail.model,
    full: `${content.tail.type} ${rest}`,
    short: rest.slice(-3),
  }
}

/** The practice ATIS for an airport, adjusted to the runway in use. */
export function atisFor(airport: Airport, runway: Runway): { letter: string; text: string } {
  const letter = /information (\w+)/.exec(airport.atis)?.[1] ?? 'Echo'
  const text = airport.atis
    .replace(/Wind \d{3}/, `Wind ${String(runway.wind).padStart(3, '0')}`)
    .replace(/runway \d+[LRC]?/g, `runway ${runway.id}`)
  return { letter, text }
}

export type Fill = (text: string) => string

/**
 * Fill for one airport, runway and tail number. Pass `atis` to use a different practice ATIS
 * (Practice makes up a new one each time). Pass `withCallSign: false` to leave {CS} and {CS3}.
 */
export function makeFill(
  airport: Airport,
  runway: Runway,
  tail: TailInfo,
  atis: { letter: string; text: string } = atisFor(airport, runway),
  withCallSign = true,
): Fill {
  const values: Record<string, string> = {
    MODEL: tail.model,
    RWY: runway.id,
    CTU: runway.ct.charAt(0).toUpperCase() + runway.ct.slice(1),
    CT: runway.ct,
    DEPWHAT: runway.depwhat ?? '',
    DEP: runway.dep ?? '',
    ROUTE: runway.route ?? '',
    OUTMOVE: runway.outmove ?? runway.route ?? '',
    OUTSUG: runway.outsug ?? '',
    RAMPMOVE: runway.rampmove ?? runway.ramproute ?? '',
    RAMPSUG: runway.rampsug ?? '',
    RAMPROUTE: runway.ramproute ?? '',
    BACKROUTE: runway.backroute ?? '',
    HOLDROUTE: runway.holdroute ?? runway.route ?? '',
    TURN: runway.turn ?? '',
    APT: airport.name.replace(/\s*\(.*\)$/, ''),
    INFO: atis.letter,
    ATIS: atis.text,
    ...(withCallSign ? { CS3: tail.short, CS: tail.full } : {}),
  }
  return (text) => String(text).replace(/\{([A-Z0-9]+)\}/g, (match, key: string) => values[key] ?? match)
}

/** Scripts that apply to the runway in use. */
export function scriptsFor(airport: Airport, runway: Runway): RadioScript[] {
  return airport.scripts.filter((s) => !s.rwys || s.rwys.includes(runway.id))
}

/** The scripts a lesson step points to. */
export function lessonScripts(
  step: LessonStep,
  airport: Airport,
  runway: Runway,
  content: RadioCheckContent,
): RadioScript[] {
  if (step.ff) return content.flightFollowing
  const names = step.sc ?? []
  return scriptsFor(airport, runway).filter((s) =>
    names.some((n) => (/maneuvers/i.test(s.title) ? s.title === n : s.title.includes(n))),
  )
}

/** Steps of a lesson. The last lesson depends on the airport. */
export function lessonSteps(
  lessonIndex: number,
  airport: Airport,
  content: RadioCheckContent,
): LessonStep[] {
  const lesson = content.lessons[lessonIndex]
  if (!lesson) return []
  return lesson.steps.length ? lesson.steps : content.flight[airport.id] ?? []
}

/**
 * After "cleared to land" or "cleared for the option", add a note on how to copy it fast.
 * [chk] stands for a check mark and [opt] for a check mark inside a circle.
 */
export function withCopyNotes(lines: RadioLine[]): RadioLine[] {
  const out: RadioLine[] = []
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]!
    out.push(line)
    if (line[0] === 'ATC' && /cleared to land|cleared for the option/i.test(line[1])) {
      const option = /cleared for the option/i.test(line[1])
      const next = lines[i + 1]
      if (next && next[0] === 'You' && !next[1].startsWith('(')) {
        out.push(next)
        i++
      }
      out.push([
        'You',
        option
          ? '(Copy: runway {RWY} then a check mark inside a circle: [opt] means cleared for the option.)'
          : '(Copy: runway {RWY} then a check mark: [chk] means cleared to land.)',
      ])
    }
  }
  return out
}

/** A line in parentheses is a note to the pilot, not something to say. */
export function isNote(text: string): boolean {
  return /^\([^)]*\)$/.test(text)
}

/** Glossary examples can hold both sides: `You: ... ATC: ...`. Split them into turns. */
export function exampleTurns(example: string, who: string): { who: 'atc' | 'pilot' | 'both'; text: string }[] {
  const turns: { who: 'atc' | 'pilot' | 'both'; text: string }[] = []
  const pattern = /\b(You|ATC):\s*/g
  let current: 'atc' | 'pilot' | 'both' = who === 'atc' ? 'atc' : who === 'pilot' ? 'pilot' : 'both'
  let last = 0
  let match: RegExpExecArray | null
  while ((match = pattern.exec(example))) {
    const before = example.slice(last, match.index).trim()
    if (before) turns.push({ who: current, text: before })
    current = match[1] === 'You' ? 'pilot' : 'atc'
    last = pattern.lastIndex
  }
  const rest = example.slice(last).trim()
  if (rest) turns.push({ who: current, text: rest })
  return turns
}
