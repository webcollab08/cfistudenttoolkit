// Practice: flashcards and "Write the ATIS". The rules here follow the original Radio Check
// page, so answers are checked and ATIS reports are made up the same way.

import { makeFill, type Fill, type TailInfo } from './fill'
import type { Airport, Flashcard, FlashcardSet, PerAirport, Runway } from './types'

export const NATO: Record<string, string> = {
  A: 'alpha', B: 'bravo', C: 'charlie', D: 'delta', E: 'echo', F: 'foxtrot', G: 'golf',
  H: 'hotel', I: 'india', J: 'juliet', K: 'kilo', L: 'lima', M: 'mike', N: 'november',
  O: 'oscar', P: 'papa', Q: 'quebec', R: 'romeo', S: 'sierra', T: 'tango', U: 'uniform',
  V: 'victor', W: 'whiskey', X: 'xray', Y: 'yankee', Z: 'zulu',
}
/** How digits are spoken on the radio. */
const DIG = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'niner']
/** How digits may be written in an answer. */
const DIGW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine']

export const spell = (s: string) =>
  s.split('').map((c) => (/\d/.test(c) ? DIG[+c] : NATO[c] ?? c)).join(' ')

export const pickOne = <T>(list: T[]): T => list[Math.floor(Math.random() * list.length)]!
const rnd = (lo: number, hi: number) => lo + Math.floor(Math.random() * (hi - lo + 1))

/** A card value can differ by airport. */
export function pickAp<T>(value: PerAirport<T> | undefined, airportId: string): T | undefined {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    const byAirport = value as Record<string, T>
    return byAirport[airportId] ?? byAirport['*']
  }
  return value as T | undefined
}

export const slotFill = (text: string, vals: Record<string, string>) =>
  String(text).replace(/\{([A-Z]+)\}/g, (m, k: string) => vals[k] ?? m)

/* ---------- answer checking ---------- */

const rxEsc = (s: string) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const digRx = (s: string) =>
  String(s).replace(/[^0-9]/g, '').split('').map((c) => `(${c}|${DIGW[+c]})`).join('[ ,.-]*(point[ ]*)?')

function rwRx(id: string) {
  const m = String(id).match(/^(\d+)([LRC]?)$/i)
  return m ? `(${m[1]}|${m[1]!.split('').map((c) => DIGW[+c]).join('[ -]?')})` : rxEsc(String(id).toLowerCase())
}

function altRx(v: string) {
  const n = +String(v).replace(/,/g, '')
  const th = Math.floor(n / 1000)
  return `(${n}|${th},${String(n % 1000).padStart(3, '0')}|${DIGW[th]} thousand)`
}

const rxList = (s: string) =>
  String(s).toLowerCase().split(/,\s*/).filter(Boolean)
    .map((w) => rxEsc(w).replace(/ (\d)/g, (_m, d: string) => ` ?(${d}|${DIGW[+d]})`))
    .join('.*')

/** Your call sign, said in full or short, with digits or words. */
export function callRegex(tail: TailInfo) {
  const dig = (x: string) =>
    x.split('').map((c) => (/\d/.test(c) ? `(${c}|${DIG[+c]})` : `(${c}|${NATO[c] ?? c})`)).join('[ ,-]*')
  return `(${dig(tail.rest)}|${dig(tail.short)})`
}

/** Turn a card's "must" pattern into a regular expression source for this card. */
export function cardRx(
  src: string,
  vals: Record<string, string>,
  ctx: { tail: TailInfo; runway: Runway; fillRw: Fill },
) {
  const { tail, runway, fillRw } = ctx
  return String(src)
    .replace(/\{ADVRX\}/g, () => (vals.ADV ?? '').trim().toLowerCase() || 'advise|wilco')
    .replace(/\{SEQRX\}/g, () => ({ '2': '(two|2)', '3': '(three|tree|3)' })[vals.SEQ as '2' | '3'] ?? '(two|2)')
    .replace(/\{MODELRX\}/g, () => {
      const d = tail.model.replace(/[^0-9]/g, '')
      return d ? `(${digRx(d)}|skyhawk|skylane|c ?\\d{3})` : rxEsc(tail.model.toLowerCase())
    })
    .replace(/\{CALL\}/g, callRegex(tail))
    .replace(/\{RWY\}/g, rwRx(runway.id))
    .replace(/\{NTRW\}/g, rwRx(vals.NTRW ?? ''))
    .replace(/\{NTAPT\}/g, () =>
      vals.NTAPT === 'Half Moon Bay' ? 'half moon( bay)?' : rxEsc(String(vals.NTAPT ?? '').toLowerCase()),
    )
    .replace(/\{X:(\w+)\}/g, (_m, k: string) => rxList(fillRw(`{${k}}`)))
    .replace(/\{D:(\w+)\}/g, (_m, k: string) => digRx(vals[k] ?? ''))
    .replace(/\{ALTRX:(\w+)\}/g, (_m, k: string) => altRx(vals[k] ?? ''))
    .replace(/\{([A-Z]+)\}/g, (m, k: string) => {
      if (k in vals) return rxEsc(String(vals[k]).toLowerCase())
      const r = fillRw(m)
      return r === m ? m : rxEsc(r.toLowerCase())
    })
}

/** Lower case, no punctuation, single spaces, 1,500 as 1500. */
export const normAns = (t: string) =>
  String(t ?? '').toLowerCase().replace(/(\d),(\d)/g, '$1$2').replace(/[.,;:!?]/g, ' ')
    .replace(/-/g, ' ').replace(/\s+/g, ' ').trim()

/** Why each part matters, shown when it is missing from an answer. */
export const MISSING_REASON: Record<string, string> = {
  'Airport name and traffic': 'Start with the airport name and "traffic" so pilots know the call is for this airport.',
  'The airport name at the end': 'Say the airport name again at the end, so a pilot who tuned in late knows where you are.',
  'Your call sign': 'Say who you are, so others know who is talking.',
  'The runway': 'Say the runway so others know where you are going.',
  'Where you are': 'Say where you are, so others can find you.',
  'Your altitude': 'Say your altitude, so others know how high you are.',
  'Staying in the pattern': 'Say left or right closed traffic if you are staying, so others know your next move.',
  'Full stop': 'Say full stop so others know you will exit the runway.',
  'Straight-in': 'Say straight-in so pilots in the pattern know you are not joining downwind.',
  'Going around': 'Tell everyone you are going around.',
  'Closed traffic direction': 'Say left or right closed traffic, so ATC knows where you will go.',
  'Cleared to land': 'Read back the landing clearance.',
  'Cleared for takeoff': 'Read back the takeoff clearance.',
  'Hold short': 'Always read back a hold short.',
  'Squawk code': 'The code is the one number you must get right.',
}

/* ---------- writing it fast ---------- */

export const FAST_KEYS: Record<string, string> = {
  HS: 'hold short', SUG: 'suggested', RU: 'run-up', LUAW: 'line up and wait',
  CTO: 'cleared for takeoff', CTL: 'cleared to land', OPT: 'cleared for the option',
  OTG: 'on the go', CT: 'closed traffic', SQ: 'squawk', RAMP: 'to the ramp',
  ALT: 'altimeter', FOL: 'follow',
}

const TWY = (s: string) =>
  String(s).trim().replace(
    /\b(Alpha|Bravo|Charlie|Delta|Echo|Foxtrot|Golf|Hotel|India|Juliet|Kilo|Lima|Mike|November|Oscar|Papa|Quebec|Romeo|Sierra|Tango|Uniform|Victor|Whiskey|X-?ray|Yankee|Zulu)\b\s*(\d)?/gi,
    (_m, w: string, n?: string) => w[0]!.toUpperCase() + (n ?? ''),
  )

function taxiShort(t: string) {
  const rw = (t.match(/runway (\d{1,2}[LRC]?)/i) ?? [])[1] ?? ''
  let route = ((t.match(/taxi via (.*?)(?:\.|$)/i) ?? [])[1] ?? '')
    .replace(/,?\s*advise run-?up complete/i, '')
    .replace(/,?\s*monitor \w+/i, '')
  const sug = ((route.match(/,?\s*suggest (.*)$/i) ?? [])[1] ?? '').replace(/\s+to the ramp.*$/i, '')
  route = route.replace(/,?\s*suggest .*$/i, '')
  const hs = (route.match(/hold short of (.*)$/i) ?? [])[1] ?? ''
  route = route.replace(/,?\s*hold short of .*$/i, '')
  const tw = (x: string) => x.split(/,\s*/).filter(Boolean).map(TWY).join(' ')
  const extra = [hs ? 'HS ' + tw(hs) : '', sug ? 'SUG ' + tw(sug) : '', /run-?up/i.test(t) ? 'RU' : '']
    .filter(Boolean).join(' ')
  return { rw, route: tw(route), extra }
}

/** How a clearance could be written fast on a kneeboard. */
export function fastOf(t: string): { line: string; keys: string[] } | null {
  const rw = (t.match(/runway (\d{1,2}[LRC]?)/i) ?? [])[1] ?? ''
  const ct = /right closed traffic/i.test(t) ? 'R CT' : /left closed traffic/i.test(t) ? 'L CT' : ''
  let m: RegExpExecArray | null
  if (/taxi via/i.test(t)) {
    const hsr = /hold short runway (\d{1,2}[LRC]?)/i.exec(t)
    const s = taxiShort(t.replace(/,?\s*hold short runway \d{1,2}[LRC]?/i, ''))
    const extra = [hsr ? 'HS ' + hsr[1] : '', s.extra].filter(Boolean).join(' ')
    const ex2 = [extra, /to the ramp/i.test(t) ? 'RAMP' : ''].filter(Boolean).join(' ')
    return {
      line: [s.rw || rw, s.route, ex2].filter(Boolean).join(' · '),
      keys: ['HS', 'SUG', 'RU', 'RAMP'].filter((k) => new RegExp('\\b' + k + '\\b').test(ex2)),
    }
  }
  if (/line up and wait/i.test(t)) return { line: `${rw} LUAW`, keys: ['LUAW'] }
  if (/cleared for takeoff/i.test(t)) return { line: `${rw} CTO${ct ? ' · ' + ct : ''}`, keys: ['CTO', ...(ct ? ['CT'] : [])] }
  if (/cleared for the option/i.test(t)) {
    const otg = /on the go/i.test(t)
    return {
      line: `${rw} OPT${otg ? ' · OTG' : ''}${ct ? ' · ' + ct : ''}`,
      keys: ['OPT', ...(otg ? ['OTG'] : []), ...(ct ? ['CT'] : [])],
    }
  }
  if (/follow/i.test(t) && /cleared to land/i.test(t)) return { line: `#2 FOL · ${rw} CTL`, keys: ['FOL', 'CTL'] }
  if (/cleared to land/i.test(t)) return { line: `${rw} CTL`, keys: ['CTL'] }
  if ((m = /squawk (\d{4})/i.exec(t))) return { line: `SQ ${m[1]}`, keys: ['SQ'] }
  if ((m = /altimeter ([\d.]+)/i.exec(t))) return { line: `ALT ${m[1]}`, keys: ['ALT'] }
  if ((m = /contact .*? on (\d{3}\.\d+)/i.exec(t))) return { line: m[1]!, keys: [] }
  return null
}

/* ---------- dealing flashcards ---------- */

export interface DealtCard {
  card: Flashcard
  index: number
  /** Random fill-ins for this card. */
  vals: Record<string, string>
  /** Position in the deck, for "Card 3 of 11". */
  pos: number
  of: number
}

/** Remembers which cards were seen, so a deck goes through every card before repeating. */
export interface DealMemory {
  seen: Record<string, number[]>
  lastNtAirport: string
}

export function dealCard(
  set: FlashcardSet,
  airportId: string,
  deck: string,
  memory: DealMemory,
  previous: number,
): DealtCard | null {
  const all = set.list.filter((c) => c.deck === deck && (!c.airports || c.airports.includes(airportId)))
  if (!all.length) return null
  const key = `${deck}|${airportId}`
  const idx = (c: Flashcard) => set.list.indexOf(c)
  let seen = (memory.seen[key] ?? []).filter((i) => all.some((c) => idx(c) === i))
  let pool = all.filter((c) => !seen.includes(idx(c)))
  if (!pool.length) {
    seen = []
    pool = all.length > 1 ? all.filter((c) => idx(c) !== previous) : all
  }
  const card = pickOne(pool)
  seen.push(idx(card))
  memory.seen[key] = seen

  const vals: Record<string, string> = {}
  for (const k of Object.keys(set.slots)) vals[k] = pickOne(set.slots[k]!)
  const others = set.ntAirports.filter((a) => a.name !== memory.lastNtAirport)
  const apt = pickOne(others.length ? others : set.ntAirports)
  memory.lastNtAirport = apt.name
  const nt = pickOne(apt.rws)
  Object.assign(vals, {
    NTAPT: apt.name, NTID: apt.id, NTCTAF: apt.ctaf, NTRW: nt.id, NTCT: nt.ct, NTINFO: apt.info,
    SQ: Array.from({ length: 4 }, () => Math.floor(Math.random() * 8)).join(''),
  })
  return { card, index: idx(card), vals, pos: seen.length, of: all.length }
}

/* ---------- a made-up ATIS ---------- */

export interface PracticeAtis {
  /** The letter as a word, for example Echo. */
  word: string
  letter: string
  text: string
  /** Pattern each ATIS sheet field must match. */
  expect: Record<string, string>
  /** What kind of weather this is. */
  note: string
  /** The ATIS written fast: letter, wind, vis, sky, temp/dew, altimeter, runway. */
  short: { parts: string[]; rmk: string }
}

/** A made-up ATIS, different every time, in realistic ranges. Mostly VFR, sometimes marginal, rarely below VFR. */
export function newAtis(airport: Airport, runway: Runway): PracticeAtis {
  const letter = pickOne(Object.keys(NATO))
  const word = NATO[letter]![0]!.toUpperCase() + NATO[letter]!.slice(1)
  const now = new Date()
  let h = now.getUTCHours()
  if (now.getUTCMinutes() < 53) h = (h + 23) % 24
  const time = String(h).padStart(2, '0') + '53'
  const dir = String((runway.wind + rnd(-4, 4) * 10 + 360) % 360).padStart(3, '0')
  const spd = rnd(3, 14)
  const gust = spd >= 8 && Math.random() < 0.25 ? spd + rnd(5, 9) : null
  const r = Math.random()
  const cat = r < 0.7 ? 'VFR' : r < 0.92 ? 'MVFR' : 'IFR'
  let vis: number
  let wx = ''
  let skyType: string
  let skyH: number | null = null
  const temp = rnd(9, 24)
  let dew: number
  if (cat === 'VFR') {
    vis = 10
    skyType = pickOne(['clear', 'few', 'few', 'sct'])
    if (skyType !== 'clear') skyH = rnd(7, 18) * 500
    dew = Math.max(0, temp - rnd(4, 10))
  } else if (cat === 'MVFR') {
    vis = pickOne([5, 6, 7])
    wx = pickOne(['haze', 'mist'])
    skyType = pickOne(['bkn', 'bkn', 'ovc'])
    skyH = pickOne([1500, 2000, 2500, 3000])
    dew = temp - rnd(2, 4)
  } else {
    vis = pickOne([2, 3])
    wx = pickOne(['mist', 'fog'])
    skyType = 'ovc'
    skyH = pickOne([600, 800, 900])
    dew = temp - rnd(0, 2)
  }
  const fmt = (n: number) => (n >= 1000 ? Math.floor(n / 1000) + ',' + String(n % 1000).padStart(3, '0') : String(n))
  const sky =
    skyType === 'clear' ? 'Sky clear'
      : skyType === 'few' ? `Few clouds at ${fmt(skyH!)}`
        : skyType === 'sct' ? `Scattered clouds at ${fmt(skyH!)}`
          : skyType === 'bkn' ? `Ceiling ${fmt(skyH!)} broken`
            : `Ceiling ${fmt(skyH!)} overcast`
  const alt = rnd(2985, 3025)
  const notam = Math.random() < 0.25
    ? pickOne(['birds in the vicinity of the airport', 'construction crews working near the ramp (practice)'])
    : null
  const windTxt = `${dir} at ${spd}` + (gust ? `, gusting ${gust}` : '')
  const name = airport.atisName || airport.name
  const text = `${name} information ${word}. Time ${time} Zulu. Wind ${windTxt}. Visibility ${vis}${wx ? ', ' + wx : ''}. ${sky}. Temperature ${temp}, dewpoint ${dew}. Altimeter ${alt}. Landing and departing runway ${runway.id}.${notam ? ' Notice to air missions: ' + notam + '.' : ''} Advise on initial contact you have information ${word}.`
  const tw = ({ few: '(few|fw)', sct: '(sct|scat)', bkn: '(bkn|brok)', ovc: '(ovc|overcast)' } as Record<string, string>)[skyType] ?? ''
  const hv = skyH ? `(${skyH}|${fmt(skyH)}|${String(skyH / 100).padStart(3, '0')}|${skyH / 100})` : ''
  const expect: Record<string, string> = {
    info: `^(${letter.toLowerCase()}|${word.toLowerCase()})$`,
    wind: `(${dir}|${+dir}).*${spd}` + (gust ? `.*g.*${gust}` : ''),
    vis: `^${vis}`,
    sky: skyType === 'clear' ? '^c$|clear|clr|skc' : `${tw}.*${hv}`,
    temp: `^${temp}$`,
    dew: `^${dew}$`,
    alt: `${alt}|${String(alt).slice(0, 2)}\\.${String(alt).slice(2)}`,
    rwy: runway.id,
  }
  if (notam) expect.rmk = /bird/.test(notam) ? 'bird' : 'construction|crew|constr'
  const skyShort = skyType === 'clear'
    ? 'C'
    : `${({ few: 'FEW', sct: 'SCT', bkn: 'BKN', ovc: 'OVC' } as Record<string, string>)[skyType]} ${skyH! / 100}`
  const note =
    cat === 'VFR' ? 'This one is good VFR.'
      : cat === 'MVFR' ? 'This one is marginal VFR (low visibility or a low ceiling). Would you go? Talk it over with your instructor.'
        : 'This one is below VFR minimums. Would you fly? The answer is no, so talk it over with your instructor.'
  return {
    word,
    letter,
    text,
    expect,
    note,
    short: {
      parts: [letter, `${dir}-${spd}${gust ? 'G' + gust : ''}`, String(vis), skyShort, `${temp}/${dew}`, String(alt), runway.id],
      rmk: notam ? (/bird/.test(notam) ? 'birds' : 'constr') : '',
    },
  }
}

/** Fill-ins for a flashcard: slots first, then airport, runway, ATIS and call sign. */
export function cardFills(
  airport: Airport,
  runway: Runway,
  tail: TailInfo,
  atis: PracticeAtis,
  vals: Record<string, string>,
) {
  const a = { letter: atis.word, text: atis.text }
  const fill = makeFill(airport, runway, tail, a)
  const fillRw = makeFill(airport, runway, tail, a, false)
  return {
    /** Text to show. */
    text: (t: string) => fill(slotFill(t, vals)),
    /** Text for the voice. Keeps {CS} so it can be spelled out. */
    voice: (t: string) => fillRw(slotFill(t, vals)),
    fillRw,
  }
}

/* ---------- reading aloud ---------- */

/** How a line sounds on the radio: digits one by one, call sign spelled, "niner". */
export function spoken(text: string, tail: TailInfo): string {
  let t = String(text)
    .replace(/\{MODEL\}/g, tail.model)
    .replace(/\{CS3\}/g, spell(tail.short))
    .replace(/\{CS\}/g, `${tail.full.split(' ')[0]} ${spell(tail.rest)}`)
    .replace(/\[([^\]]*)\]/g, '$1')
  t = t
    .replace(/\b(\d{1,2}),(\d{3})\b/g, (_m, th: string, rest: string) => {
      const hh = Math.floor(+rest / 100)
      return `${th.split('').map((c) => DIG[+c]).join(' ')} thousand${hh ? ' ' + DIG[hh] + ' hundred' : ''}`
    })
    .replace(/Ceiling (\d)00\b/g, (_m, d: string) => `Ceiling ${DIG[+d]} hundred`)
  t = t.replace(/\d+(?:\.\d+)?/g, (m) => m.split('').map((c) => (c === '.' ? 'point' : DIG[+c])).join(' '))
  return t.replace(/\bATIS\b/g, 'A T I S').replace(/\s+/g, ' ')
}

/** Long text is read in short pieces, because some browsers stop partway through long ones. */
export function speechChunks(text: string): string[] {
  const parts = text.match(/[^.!?]+[.!?]*/g) ?? [text]
  const out: string[] = []
  let cur = ''
  for (const p of parts) {
    if ((cur + p).length > 160 && cur) {
      out.push(cur.trim())
      cur = p
    } else cur += p
  }
  if (cur.trim()) out.push(cur.trim())
  return out.length ? out : [text]
}
