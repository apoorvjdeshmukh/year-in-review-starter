// Everything on the page comes from this file. Change it, save, done.
// These are made-up samples. Ready-made sets are in src/examples/.

export const settings = {
  name: 'Your Name',
  year: '2026',
  tagline: 'My year in {count} moments.',
  theme: 'sunset', // 'sunset' | 'ocean' | 'forest' | 'berry'
  outro: { title: 'Thank you for reading.', line: 'Here’s to an even better 2027.' },
  link: null, // e.g. { label: 'See my portfolio', url: 'https://example.com' }
  madeWith: 'https://github.com/apoorvjdeshmukh/year-in-review-starter', // null to hide
}

// month, title and why are required. Everything else is optional.
//   art:    { emoji, word, note }        a poster, for moments without photos
//   images: [{ src, alt }]  (1 to 3)     shape: 'photo' (default) or 'phone'
//   chips:  up to 3 short floating labels
//   stat:   { value, start, from, decimals, prefix, suffix, label }
//   reveal: { src, alt }                 an image or GIF shown on the back
export const moments = [
  {
    month: 'February',
    title: 'Ran My First 10K',
    why: 'I went from avoiding stairs to finishing a race, one slow morning at a time.',
    art: { emoji: '🏃', word: '10K', note: 'FIRST RACE' },
    stat: { from: '0', value: 10, suffix: ' km', label: 'longest run' },
  },
  {
    month: 'April',
    title: 'Shipped a Side Project',
    why: 'Putting something small into the world taught me more than a year of planning it.',
    images: [
      { src: 'photos/app-1.svg', alt: 'Sample app screen with a list' },
      { src: 'photos/app-2.svg', alt: 'Sample app screen with a chart' },
    ],
    shape: 'phone',
    chips: ['idea', 'build', 'launch'],
    stat: { value: 120, label: 'first users' },
  },
  {
    month: 'July',
    title: 'The Trip We Kept Postponing',
    why: 'We finally went, and the unplanned afternoons became the best part.',
    images: [
      { src: 'photos/trip-1.svg', alt: 'Sample photo of hills at sunset' },
      { src: 'photos/trip-2.svg', alt: 'Sample photo of the sea' },
      { src: 'photos/trip-3.svg', alt: 'Sample photo of a city at night' },
    ],
    chips: ['family', 'mountains', 'sea'],
    stat: { value: 9, label: 'days offline' },
  },
  {
    month: 'September',
    title: 'Twelve Books',
    why: 'Reading before bed replaced scrolling, and I slept better for it.',
    art: { emoji: '📚', word: '12', note: 'BOOKS' },
    stat: { value: 12, label: 'books finished' },
  },
  {
    month: 'November',
    title: 'Learned to Cook for a Crowd',
    why: 'Hosting dinner turned neighbours into friends.',
    art: { emoji: '🍲', word: 'DINNER', note: 'TABLE FOR EIGHT' },
  },
]
