# Year in Review Starter

Turn your year into a page of flip cards. Work, personal life, or both.

![Sample cards](docs/preview.png)

**Try the demo:** [apoorvjdeshmukh.github.io/year-in-review-starter](https://apoorvjdeshmukh.github.io/year-in-review-starter/), with sample moments.

**See one in use:** [apoorvdeshmukh.netlify.app/2026](https://apoorvdeshmukh.netlify.app/2026). It has custom artwork. This starter uses your photos or emoji posters.

## What it does

<img src="docs/flip.gif" width="300" align="right" alt="A card flipping and its number counting up">

- Snaps one moment at a time to the middle of the screen
- Flips the centred card by tap, right-to-left swipe or keyboard
- Counts numbers up when a card turns
- Shows photos, app screenshots or emoji posters
- Comes in four colour themes, with light and dark mode
- Ends with confetti, share and replay
- Respects reduced motion
- Needs no backend, account or analytics

<br clear="right">

## Start

You need [Node.js](https://nodejs.org) 22 (20.19 or later also works).

```bash
git clone https://github.com/apoorvjdeshmukh/year-in-review-starter.git
cd year-in-review-starter
npm install
npm run dev
```

## Make it yours

1. Edit `src/moments.js`. It holds every word on the page.
2. Put photos in `public/photos/`.
3. Pick a theme: `sunset`, `ocean`, `forest` or `berry`.
4. Update the link preview in `index.html` and `public/og.jpg`.

Want a head start? Copy `src/examples/work.js` or `src/examples/personal.js` over `src/moments.js`.

| Field | What it is | Needed |
|---|---|---|
| `month`, `title`, `why` | The card's text | Yes |
| `art` | `{ emoji, word, note }` poster | No |
| `images` | 1 to 3 photos, `{ src, alt }`. Add `shape: 'phone'` for app screens | No |
| `chips` | Up to 3 floating labels | No |
| `stat` | `{ value, start, from, decimals, prefix, suffix, label }` | No |
| `reveal` | Image or GIF on the back | No |

Keep `why` to one or two sentences so it fits on a phone.

## Guides

- [Prompts](PROMPT.md): find your moments and build the page with AI
- [Host it](docs/HOSTING.md)
- [Share it](docs/SHARING.md)

## Built with

| Repo | Used for | License |
|---|---|---|
| [React](https://github.com/facebook/react) | The page | MIT |
| [Vite](https://github.com/vitejs/vite) and [its React plugin](https://github.com/vitejs/vite-plugin-react) | Build | MIT |
| [Motion](https://github.com/motiondivision/motion) | Flip, swipe, scroll | MIT |
| [NumberFlow](https://github.com/barvian/number-flow) | Counting numbers | MIT |
| [canvas-confetti](https://github.com/catdad/canvas-confetti) | Finale | ISC |

Fonts: DM Sans, DM Mono and Source Serif 4 from [Google Fonts](https://fonts.google.com).

## What else you can make

- A birthday or anniversary timeline
- A trip or wedding recap
- A child's or pet's first year (keep it private)
- A team retro or club season
- A school or graduation year
- A product launch story
- A monthly or quarterly recap
- An "about me" timeline for a portfolio

## Before you publish

- Anyone with the link can see your site, and anything in a public repo.
- Ask people before you add them. Leave out addresses, schools, children's faces and private work data.
- Phone photos can carry your location. Remove it first.
- Git keeps deleted files in its history.

## Created by [Apoorv Jain Deshmukh]

- (https://apoorvdeshmukh.netlify.app)
  
## License

[MIT](LICENSE). Use it, change it, share it.
