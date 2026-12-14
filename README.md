# Haile Negash — Portfolio

A fast, dependency-free personal portfolio for **Haile Negash** (Mogle Studio) —
web, Flutter, and game developer. Built with plain HTML, CSS, and JavaScript —
no build step required.

## Live site

Once GitHub Pages is enabled:
`https://liokingo2024-prog.github.io/haile-negash-portfolio/`

## Structure

```
index.html   # All content — edit text, projects, and links here
styles.css   # Design system (colors via CSS variables at the top)
script.js    # Mobile nav, scroll reveals, active section highlighting
```

## Customizing

1. **Text & projects** — open `index.html` and replace everything marked
   `PLACEHOLDER`.
   - Projects live in `<section id="work">` — duplicate a `<article class="card">`.
   - Contact links live in `<section id="contact">`.
2. **Colors / fonts** — edit the custom properties at the top of `styles.css`
   (`--accent`, `--accent-2`, `--gradient`, `--bg`, …).
3. **Portrait** — add an image at `assets/portrait.jpg`, then in
   `index.html` replace the `<span>HN</span>` inside `.portrait-frame`
   with `<img src="assets/portrait.jpg" alt="Haile Negash" />`.
4. **Project art** — swap the gradient `div.card-art` for
   `<img src="assets/project-1.jpg" alt="..." />` (keep the card border radius).

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploying

### GitHub Pages (free)

1. Push this repo to GitHub (already done if you cloned it from there).
2. Repo → **Settings → Pages**.
3. Under **Build and deployment**, source: **Deploy from a branch**,
   branch: **main**, folder: **/ (root)** → **Save**.
4. The site goes live at `https://<username>.github.io/<repo>/` in ~1 minute.

Every push to `main` redeploys automatically.

### Alternatives

- **Netlify / Vercel** — drag-and-drop the folder or connect the repo.
  No config needed; it's a static site.
