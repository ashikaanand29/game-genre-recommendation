# Game Genre Recommender — Website

An interactive, scroll-driven site built to match your original design exactly
(all art/text assets cropped pixel-for-pixel from your PNG), with the requested
animations and a working quiz wired to the real trained decision-tree model.

## Run it locally

```bash
cd game-genre-site
npm install
npm run dev
```

Then open the local URL it prints (usually `http://localhost:5173`).

## What's implemented

- **Section 1 (hero):** "HEY THERE!" does a Nintendo-style blocky typewriter
  reveal; all the pixel icons toss in "scrapbook style" (rotated, offset,
  settling into place) then gently float in place afterward.
- **Scroll:** snap-scrolling between the 4 sections; each section's icons
  shift slightly (parallax) as you scroll through it, then icons re-enter
  with the same toss+float animation, synced with the typewriter text.
- **Section 3 (quiz):** all 5 characters are the same size. Hover (or tap) a
  character to pop its speech bubble open bigger, showing that character's
  question with clickable answers right inside the bubble. A checkmark
  appears on answered characters. Once all 5 are answered, a "See my result"
  button appears.
- **Section 4 (result):** "DRRRUMMMROLLLLL PLEASEEE" typewriters in, then a
  short pause, then your recommended genre + a few popular titles in that
  genre appear, with a clickable link (styled with your original cursor
  asset) to that genre's Steam page.
- **Model logic:** `src/lib/genreLogic.js` is a direct port of the actual
  trained `DecisionTreeClassifier` from `game.py` (same thresholds, same
  classes) — not a re-guess, the real thing running in the browser.
- **Supabase:** every completed quiz (answers + resulting genre) is saved to
  a `quiz_responses` table, so you can accumulate real user data over time
  and retrain the Python model later with more rows.

## Connecting Supabase

1. Create a Supabase project (or reuse one).
2. In the SQL editor, run `supabase/migration.sql` to create the table.
3. Create a `.env` file in the project root with your project's URL + anon key:
   ```
   VITE_SUPABASE_URL=https://xxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=xxxxxxxx
   ```
4. Restart `npm run dev`. Without these set, the site still works fully —
   it just skips saving (logs a warning to the console).

## One assumption to double check

I mapped each quiz character to a question, left to right:
**wizard -> fast-paced, mushroom-person -> story, frog -> team play, knight ->
competitive, ninja -> strategy.** If you had a different pairing in mind, tell
me and I'll swap it — it's a one-line change in `src/lib/layout.js`.

## Building for deployment

```bash
npm run build
```
Outputs a static `dist/` folder — deployable to GitHub Pages, Netlify,
Vercel, etc.
