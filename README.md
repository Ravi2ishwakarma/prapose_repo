# A Little World Made Just for You 🌸
Pure HTML / CSS / JavaScript. No build step, no dependencies.

## Run locally
Open `index.html` in a browser, or serve the folder: `python3 -m http.server 8000` → http://localhost:8000

## Add your Hindi romantic song 🎶
1. Get an MP3 you have the right to use (your own copy, or a royalty-free track).
2. Save it as `assets/music/song.mp3` (or change `src` on `<audio id="song">` in `index.html`).
3. Optional: change `data-title` on that tag. The ♪ button (top right) plays/pauses it; the choice and position are remembered. Music never autoplays - it starts only after a tap.

## Change the words
Edit `COMPLIMENTS`, `QUOTES`, `MESSAGE` and each flower's `msg` at the top of `js/script.js`.

## Use your own photos / flower images
Flowers are drawn as SVG (no external images, so nothing can break). To use photos:
- Put files in `assets/images/`.
- In `js/script.js`, inside `grid.innerHTML`, replace `${svg(k)}` with `<img src="assets/images/rose.jpg" alt="${f.name}" loading="lazy" data-fallback="assets/images/fallback.jpg">`.
- For a full-screen photo background, add in `css/style.css`: `#home{background:url(../assets/images/bg.jpg) center/cover}`.

## Deploy (free)
- **GitHub Pages:** push the folder to a repo → Settings → Pages → deploy from `main` / root.
- **Netlify:** drag the `romantic-website` folder onto app.netlify.com/drop.
- **Vercel:** `npm i -g vercel`, then run `vercel` inside the folder (framework: Other).
