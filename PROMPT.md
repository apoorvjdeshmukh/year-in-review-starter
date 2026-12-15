# Prompts

Prompt 1 works in any AI chat. Prompts 2 and 3 need a coding assistant that can edit files, such as Claude Code.

## 1. Find your moments

Inspired by Handshake's "Create Your 2026 Year in Review" challenge.

```text
Help me make my own "2026 Wrapped": wins and milestones I'm grateful for,
from work, life or both.

Interview me like a curious friend. One question per message, then wait.
Begin with what I'm already proud of. When I stall, nudge me from a new angle:
something I shipped, a first, a habit that stuck, a new place, a skill,
someone I helped, a community I joined.

For each thing I pick, find out why it still matters to me and whether
there's a number behind it.

Once we have 5 to 9, give me one copy-ready block, ordered by what matters
most to me rather than by date. Each card gets:
- a title of a few words
- the month, or just 2026
- why: one warm, professional line in my voice
- a number and label, only if I gave one
- a simple idea for the card art

Never make up facts or numbers. No code until I say "build it".
```

## 2. Build it from this starter

```text
Clone https://github.com/apoorvjdeshmukh/year-in-review-starter and make it mine.
Don't build anything yet. First ask me, one question at a time:
1. My moments, if I haven't pasted them below.
2. Which moments have photos, and which folder I should drop them in. Moments
   without photos get an emoji and one big word.
3. Which theme: sunset, ocean, forest or berry, or my own colours.
4. The title and one-line description for the link preview.

Then build it:
- Put my moments into src/moments.js. Keep my order and my wording.
  Don't invent numbers or facts.
- Copy my photos to public/photos and remove location data.
- Apply the theme. Update the title, description and link preview in
  index.html and public/og.jpg.
- Run it and check every card at phone and desktop width.
Show me screenshots and wait for my OK before going further.

Then walk me through putting it online, one step at a time, using
docs/HOSTING.md. Ask where I'd like it: GitHub Pages, Netlify, Vercel,
Cloudflare, or nowhere (private). Do what you can yourself. For the rest, tell
me exactly what to click. Once it's live, put the live address in index.html,
redeploy so link previews work, and give me the link to share.

My moments:
[paste the list from prompt 1, or leave this empty and ask me]
```

## 3. Or add it to a website you already have

```text
Add a /2026 page to my website. Use
https://github.com/apoorvjdeshmukh/year-in-review-starter as the reference for
how it behaves. Match my site's colours and fonts.
- A title screen, one full screen per moment in my order, then a thank-you.
- Each moment is a card: title and art in front; why it mattered and any
  number on the back.
- Scrolling snaps one screen at a time. A card flips only when it's in the middle.
- Flip by tap, right-to-left swipe or keyboard. Vertical swipes still scroll.
- The flip is smooth, and the front never shows once the back is facing.
- Month is small, at the bottom. The flip hint stays pinned to the bottom.
- Text is readable on a phone. Respect reduced motion.
Show me screenshots before publishing anything.

My moments:
[paste the list from prompt 1]
```

## 4. Refine

One prompt won't finish it. Open it on your phone and say what bothers you:

- "These cards look plain. Make them warmer, with gradient backgrounds only."
- "The month is the first thing I see. Put it somewhere quieter."
- "The flip feels laggy."
- "This text is too small on my phone."
- "Draw custom art for this card instead of an emoji."
