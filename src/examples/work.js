// A work year. Copy this file over src/moments.js and make it yours.
export const settings = {
  name: 'Your Name',
  year: '2026',
  tagline: 'My year at work, in {count} moments.',
  theme: 'ocean',
  outro: { title: 'Thanks for reading.', line: 'Open to what comes next.' },
  link: { label: 'Connect with me', url: 'https://www.linkedin.com/' },
  madeWith: 'https://github.com/apoorvjdeshmukh/year-in-review-starter',
}

export const moments = [
  {
    month: 'January',
    title: 'Took Ownership',
    why: 'Leading my first project showed me that clear notes beat long meetings.',
    art: { emoji: '🧭', word: 'LEAD', note: 'FIRST PROJECT' },
  },
  {
    month: 'March',
    title: 'Faster for Everyone',
    why: 'A small fix removed a daily frustration for the whole team.',
    art: { emoji: '⚡', word: '3x', note: 'FASTER' },
    stat: { from: '6h', start: 6, value: 2, suffix: 'h', label: 'weekly report time' },
  },
  {
    month: 'June',
    title: 'Launch Day',
    why: 'Shipping with real users taught me what our plans had missed.',
    art: { emoji: '🚀', word: 'LIVE', note: 'VERSION ONE' },
    stat: { value: 500, label: 'sign-ups in week one' },
  },
  {
    month: 'September',
    title: 'Helped Someone Grow',
    why: 'Mentoring a new joiner sharpened my own thinking.',
    art: { emoji: '🌱', word: 'GROW', note: 'MENTORING' },
  },
  {
    month: 'November',
    title: 'Said It Out Loud',
    why: 'My first talk was scary, and worth it for the conversations after.',
    art: { emoji: '🎤', word: 'TALK', note: 'ON STAGE' },
    stat: { value: 80, label: 'people in the room' },
  },
]
