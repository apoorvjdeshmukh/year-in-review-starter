# Host it

First put your own copy of this project in a GitHub repository. Each service below has a free plan; check its current terms.

## Netlify

- **From GitHub:** add a new project, import your repo, deploy. `netlify.toml` holds the settings.
- **No Git:** run `npm run build`, then drag the `dist` folder onto [Netlify Drop](https://app.netlify.com/drop).

## Vercel

Add a new project, import your repo, deploy. Vercel detects Vite.

## GitHub Pages

1. In your repo: **Settings > Pages > Source: GitHub Actions**.
2. **Actions > Deploy to GitHub Pages > Run workflow** (enable Actions first if asked).
3. Your page is at `https://USERNAME.github.io/REPO/`.

On the free GitHub plan the repo must be public.

## Cloudflare Pages

**Workers & Pages > Create application > Pages > Import from an existing Git repository.** Build command `npm run build`, output directory `dist`.

## After the first deploy

Put your live address in place of `https://YOUR-SITE.example` in `index.html`, then deploy again. This makes link previews work.

## Keeping it private

Don't host it. Run `npm run dev` on your computer and show it in person, or send a screen recording.
