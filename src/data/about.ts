// About page content, taken from Aira's LinkedIn profile (exported December 2026).
// Anything set to null shows as "To add" on the page.
// Contact details from the profile are deliberately left out: the contact form reaches Aira.

export const owner = {
  name: 'Aira',
  fullName: 'Aira Gabriella Pagcu-Dazo',
  role: 'Certified Flight Instructor',
  story:
    "I've been a flight instructor since 2023, first at California Airways in Hayward and now at West Valley Flying Club in Palo Alto, training students for their Private and Commercial pilot certificates. I've also flown as a Part 135 captain with Star Marianas Air, carrying passengers and cargo on overwater flights between Saipan, Tinian, Rota and Guam in a Piper PA-32-300. Those flights taught me how much good preflight planning and calm decision-making matter, and that's what I bring to every lesson." as
    | string
    | null,
  photo: '/images/aira.jpg' as string | null, // file lives in public/images/
  linkedin: 'https://www.linkedin.com/in/aira-gabriella-pagcu-dazo-10940b345/' as string | null,
}

export const ownerFacts: { label: string; value: string | null }[] = [
  {
    label: 'Certificates & ratings',
    value: 'Commercial Pilot, Airplane Single & Multi-Engine Land · Instrument Rating',
  },
  { label: 'Teaching at', value: 'West Valley Flying Club, Palo Alto' },
  { label: 'Instructing since', value: '2023' },
  { label: 'Based in', value: 'Hayward, California' },
]

export const teachingValues = [
  {
    title: 'Lessons built around you',
    text: 'Personalized lesson plans tailored to how you learn best, always within FAA rules and club safety procedures.',
  },
  {
    title: 'Safety first, always',
    text: 'Thorough preflight checks and sound decision-making, so you feel ready for busy Bay Area airspace, solo flights and cross-countries.',
  },
  {
    title: 'Clear, honest feedback',
    text: 'Regular progress checks so you always know where you stand on the way to your checkride.',
  },
]

export interface ExperienceItem {
  role: string
  organization: string
  place: string
  dates: string
  summary: string
  aviation: boolean
}

export const experience: ExperienceItem[] = [
  {
    role: 'Certified Flight Instructor',
    organization: 'West Valley Flying Club',
    place: 'Palo Alto, California',
    dates: 'Sep 2026 – Present',
    summary:
      'Training students for Private and Commercial pilot certificates, in ground school and in the air.',
    aviation: true,
  },
  {
    role: 'Part 135 Captain',
    organization: 'Star Marianas Air',
    place: 'Saipan, Northern Mariana Islands',
    dates: 'Mar 2025 – Apr 2026',
    summary:
      'Flew the PA-32-300 on overwater passenger and cargo flights between Saipan, Tinian, Rota and Guam.',
    aviation: true,
  },
  {
    role: 'Certified Flight Instructor',
    organization: 'California Airways',
    place: 'Hayward, California',
    dates: 'Oct 2023 – Sep 2026',
    summary:
      'Taught Private and Commercial pilot students with individualized lesson plans and a focus on safety.',
    aviation: true,
  },
  {
    role: 'Senior Tech Lead',
    organization: 'SITA',
    place: 'San Francisco, California',
    dates: 'Mar 2020 – Feb 2025',
    summary:
      'Supported airport systems such as check-in kiosks and flight information displays, and trained new team members.',
    aviation: false,
  },
  {
    role: 'Customer Service',
    organization: 'CLEAR and Prospect Airport Services',
    place: 'San Francisco, California',
    dates: '2019 – 2020',
    summary: 'Helped travelers with check-in, ticketing and boarding.',
    aviation: false,
  },
]

export const education = {
  school: 'Our Lady of Fatima University',
  degree: 'Bachelor of Science, Information Technology',
  dates: '2013 – 2017',
}

export interface License {
  name: string
  issuer: string
  issued: string
  kind: 'rating' | 'certificate' | 'radio'
}

// From the Licenses & certifications section of Aira's LinkedIn profile.
export const licenses: License[] = [
  {
    name: 'Commercial Pilot License, Airplane Single and Multi Engine Land',
    issuer: 'Federal Aviation Administration',
    issued: 'Sep 2025',
    kind: 'certificate',
  },
  {
    name: 'Instrument Rating',
    issuer: 'Federal Aviation Administration',
    issued: 'Nov 2022',
    kind: 'rating',
  },
  {
    name: 'FCC Restricted Radiotelephone Operator Permit',
    issuer: 'Federal Communications Commission',
    issued: 'Dec 2025',
    kind: 'radio',
  },
]
