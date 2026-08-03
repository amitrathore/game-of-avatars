# Game of Avatars

A self-contained static redesign of the Game of Avatars / Avatars International website, built for GitHub Pages.

Production: [gameofavatars.com](https://gameofavatars.com)

## Run locally

Open `index.html` directly, or serve the directory with any static web server:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Structure

- `index.html` — semantic page content
- `styles.css` — responsive visual system and animation
- `script.js` — progressive reveal and hero interaction
- `assets/images` — locally hosted site imagery
- `assets/fonts` — locally hosted webfonts

There is no build step and no runtime dependency on third-party CDNs.
