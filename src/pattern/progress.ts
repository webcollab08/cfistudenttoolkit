import { ref } from 'vue'

/** Lessons in the Traffic Pattern Trainer course (see coLessons in app.js). */
export const PATTERN_LESSONS = 4

function readDone(): number {
  try {
    const done = JSON.parse(localStorage.getItem('pao-course2') || '{}').done
    return done && typeof done === 'object' ? Object.keys(done).length : 0
  } catch {
    return 0
  }
}

/** Finished pattern lessons, saved by the trainer under 'pao-course2'. */
export const patternLessonsDone = ref(readDone())

export function refreshPatternProgress() {
  patternLessonsDone.value = readDone()
}
