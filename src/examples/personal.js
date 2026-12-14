// A personal year. Copy this file over src/moments.js and make it yours.
export const settings = {
  name: 'Your Family',
  year: '2026',
  tagline: 'Our year in {count} moments.',
  theme: 'berry',
  outro: { title: 'That was our year.', line: 'Here’s to more of the good days.' },
  link: null,
  madeWith: 'https://github.com/apoorvjdeshmukh/year-in-review-starter',
}

export const moments = [
  {
    month: 'January',
    title: 'A New Home',
    why: 'Boxes everywhere, takeout on the floor, and it already felt like ours.',
    art: { emoji: '🏡', word: 'HOME', note: 'NEW KEYS' },
  },
  {
    month: 'April',
    title: 'Someone New Joined Us',
    why: 'Our mornings start earlier now, and we would not change it.',
    art: { emoji: '🐶', word: 'WOOF', note: 'BEST FRIEND' },
    stat: { value: 6, label: 'chewed shoes' },
  },
  {
    month: 'June',
    title: 'Graduation',
    why: 'Years of late nights ended with one very loud cheer.',
    art: { emoji: '🎓', word: 'DONE', note: 'CLASS OF 2026' },
  },
  {
    month: 'August',
    title: 'Grew Our Own Food',
    why: 'The first tomato was small, and we photographed it like a trophy.',
    art: { emoji: '🍅', word: 'GARDEN', note: 'FIRST HARVEST' },
    stat: { value: 43, label: 'tomatoes' },
  },
  {
    month: 'October',
    title: 'Called Home More',
    why: 'A weekly call became the part of the week we look forward to.',
    art: { emoji: '📞', word: 'SUNDAYS', note: 'EVERY WEEK' },
    stat: { value: 40, suffix: '+', label: 'calls' },
  },
]
