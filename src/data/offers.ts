// Concept-preview content for the Phase 1 homepage.
// Amounts, notes and prices are placeholders for the instructor to adjust.

export interface SupportAmount {
  value: number
  note: string
}

export const supportAmounts: SupportAmount[] = [
  { value: 5, note: 'Buys a coffee for a late-night lesson write-up.' },
  { value: 10, note: 'Roughly a gallon of avgas, give or take the airport.' },
  { value: 15, note: 'Helps keep the toolkit online for another month.' },
  { value: 25, note: 'Helps fund a brand-new radio practice scenario.' },
  { value: 50, note: 'Helps map a new airport for the pattern trainer.' },
]

export const SUPPORT_MIN = 1
export const SUPPORT_MAX = 500

export interface FocusTopic {
  id: string
  label: string
}

export const focusTopics: FocusTopic[] = [
  { id: 'radio', label: 'Radio calls' },
  { id: 'pattern', label: 'Traffic patterns' },
  { id: 'ground', label: 'Ground knowledge' },
  { id: 'checkride', label: 'Checkride prep' },
  { id: 'unsure', label: 'Not sure yet' },
]

export type SessionId = 'intro' | 'coaching'

export interface SessionOption {
  id: SessionId
  title: string
  length: string
  price: string
  blurb: string
  badge?: string
}

export const sessionOptions: SessionOption[] = [
  {
    id: 'intro',
    title: 'Intro chat',
    length: '30 min',
    price: 'Free',
    blurb: 'Say hello, share where you are in training and see if coaching is a fit.',
    badge: 'Great first step',
  },
  {
    id: 'coaching',
    title: 'Coaching session',
    length: '60 min',
    price: '$59',
    blurb: 'Focused one-on-one ground prep, radio coaching and feedback on your goals.',
  },
]

export type ContactTopicId = 'general' | 'lessons' | 'feedback' | 'school' | 'other'

export const contactTopics: { id: ContactTopicId; label: string }[] = [
  { id: 'general', label: 'A general question' },
  { id: 'lessons', label: 'Lessons or coaching' },
  { id: 'feedback', label: 'Feedback on the toolkit' },
  { id: 'school', label: 'Flight school partnership' },
  { id: 'other', label: 'Something else' },
]

export const contactRoles = [
  'Student pilot',
  'Thinking about learning to fly',
  'Licensed pilot',
  'Parent or family member',
  'Flight school or instructor',
  'Other',
]
