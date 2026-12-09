// About page content. Facts come from Aira's LinkedIn profile (exported December 2026);
// nothing here is invented, so anything the profile doesn't cover (flight hours,
// hobbies) is left empty until Aira fills it in.
// Contact details from the profile are deliberately left out: the contact form reaches Aira.

export const owner = {
  name: 'Aira',
  fullName: 'Aira Gabriella Pagcu-Dazo', // used only in the photo's alt text
  role: 'Certified Flight Instructor',
  location: 'Hayward, California',
  intro:
    "I'm a flight instructor and former Part 135 captain who still gets a thrill every time the wheels leave the runway. I teach with patience, fly with precision, and built the Student Pilot Toolkit so you can keep practicing while the airplane is on the ground.",
  // "My aviation journey", one paragraph per entry.
  journey: [
    'My path to the cockpit started on the ground. I helped travelers check in and board in San Francisco, then spent five years at SITA keeping airport systems running, from check-in kiosks to flight information displays. I was surrounded by airplanes every day, and before long I wanted to be the one flying them.',
    'I earned my instrument rating in 2022 and started instructing in 2023 at California Airways in Hayward, training Private and Commercial pilot students.',
    'Then came island flying. As a Part 135 captain with Star Marianas Air, I carried passengers and cargo over open ocean between Saipan, Tinian, Rota and Guam in a Piper PA-32-300.',
    'Today I teach at West Valley Flying Club in Palo Alto, helping the next generation of pilots find their own confidence in the air.',
  ],
  quote:
    'Flying over open water taught me how much good preflight planning and calm decision-making matter. That is what I bring to every lesson.',
  photo: '/images/aira.jpg' as string | null, // file lives in public/images/
  linkedin: 'https://www.linkedin.com/in/aira-gabriella-pagcu-dazo-10940b345/' as string | null,
}

// Total flight time, e.g. '1,200+'. Left empty: the profile doesn't list hours.
export const flightHours: string | null = null

// The highlight strip under the hero. Every figure comes from the profile below.
export const highlights: { value: string; label: string }[] = [
  ...(flightHours ? [{ value: flightHours, label: 'Flight hours logged' }] : []),
  { value: '2023', label: 'Teaching students to fly since' },
  { value: 'Part 135', label: 'Former captain on overwater routes' },
  { value: 'ASEL · AMEL · IR', label: 'Single-engine, multi-engine and instrument' },
  ...(flightHours ? [] : [{ value: '2019', label: 'Working around airports since' }]),
]

export const aircraftFlown = ['Piper PA-32-300 (Part 135 passenger and cargo)']

export const trainingGiven = [
  'Private Pilot certificate',
  'Commercial Pilot certificate',
  'Ground school',
]

// Career milestones, oldest first, for the flight-path timeline.
export interface Milestone {
  date: string
  title: string
  text: string
  kind: 'flying' | 'ground' | 'education' | 'license'
}

export const milestones: Milestone[] = [
  {
    date: '2013 – 2017',
    title: 'A degree in technology',
    text: 'Bachelor of Science in Information Technology, Our Lady of Fatima University.',
    kind: 'education',
  },
  {
    date: '2019',
    title: 'First job at the airport',
    text: 'Helping travelers with check-in, ticketing and boarding in San Francisco.',
    kind: 'ground',
  },
  {
    date: 'Mar 2020',
    title: 'Behind the scenes at SITA',
    text: 'Five years supporting the airport systems that keep terminals running, and training new team members.',
    kind: 'ground',
  },
  {
    date: 'Nov 2022',
    title: 'Instrument rating',
    text: 'Cleared to fly in the clouds, not just above them.',
    kind: 'license',
  },
  {
    date: 'Oct 2023',
    title: 'Became a flight instructor',
    text: 'Teaching Private and Commercial pilot students at California Airways in Hayward.',
    kind: 'flying',
  },
  {
    date: 'Mar 2025',
    title: 'Part 135 captain',
    text: 'Overwater passenger and cargo flights across the Mariana Islands with Star Marianas Air.',
    kind: 'flying',
  },
  {
    date: 'Sep 2025',
    title: 'Commercial pilot, single and multi-engine',
    text: 'FAA Commercial Pilot certificate, Airplane Single and Multi Engine Land.',
    kind: 'license',
  },
  {
    date: 'Dec 2025',
    title: 'FCC radiotelephone permit',
    text: 'The radio license pilots need for flights that leave the country.',
    kind: 'license',
  },
  {
    date: 'Sep 2026',
    title: 'West Valley Flying Club',
    text: 'Instructing in Palo Alto, and building the Student Pilot Toolkit.',
    kind: 'flying',
  },
]

// "My philosophy" cards.
export const philosophy: { title: string; text: string }[] = [
  {
    title: 'Discipline',
    text: 'The checklist is not optional. Good habits on the ground are what keep you calm in the air.',
  },
  {
    title: 'Precision',
    text: 'Fly the numbers, hold the altitude, nail the landing. Small details add up to safe flights.',
  },
  {
    title: 'Responsibility',
    text: 'Every flight carries people who trust the pilot. I take that seriously, and I teach students to do the same.',
  },
  {
    title: 'Teamwork',
    text: 'Instructors, controllers, mechanics and dispatchers: nobody flies alone, and good pilots know it.',
  },
  {
    title: 'Continuous learning',
    text: 'A certificate is a license to keep learning. I still study, still practice and still ask questions.',
  },
]

// "Life beyond the cockpit". The section stays hidden while this list is empty.
// Example: { title: 'Island hopping', text: 'Exploring beaches between flights in Saipan.' }
export const lifeBeyond: { title: string; text: string }[] = []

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
// The About page shows these newest first, sorted by the issued date.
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
