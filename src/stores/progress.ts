import { reactive } from 'vue'

const STORAGE_KEY = 'flight-study-progress-v1'

export interface StudyProgress {
  completedRadioLessons: string[]
  reviewedPatternLegs: string[]
  completedPatternRuns: number
}

function blankProgress(): StudyProgress {
  return {
    completedRadioLessons: [],
    reviewedPatternLegs: [],
    completedPatternRuns: 0,
  }
}

function readProgress(): StudyProgress {
  if (typeof window === 'undefined') return blankProgress()

  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (!saved) return blankProgress()

    const value: unknown = JSON.parse(saved)
    if (typeof value !== 'object' || value === null) {
      console.warn('Saved study progress had an unexpected format; starting fresh.')
      return blankProgress()
    }

    const data = value as Record<string, unknown>
    return {
      completedRadioLessons: Array.isArray(data.completedRadioLessons)
        ? data.completedRadioLessons.filter((item): item is string => typeof item === 'string')
        : [],
      reviewedPatternLegs: Array.isArray(data.reviewedPatternLegs)
        ? data.reviewedPatternLegs.filter((item): item is string => typeof item === 'string')
        : [],
      completedPatternRuns:
        typeof data.completedPatternRuns === 'number' && Number.isFinite(data.completedPatternRuns)
          ? Math.max(0, data.completedPatternRuns)
          : 0,
    }
  } catch (error) {
    console.warn('Could not read study progress from this browser.', error)
    return blankProgress()
  }
}

export const progress = reactive<StudyProgress>(readProgress())

function saveProgress() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch (error) {
    console.warn('Could not save study progress in this browser.', error)
  }
}

export function completeRadioLesson(id: string) {
  if (progress.completedRadioLessons.includes(id)) return
  progress.completedRadioLessons.push(id)
  saveProgress()
}

