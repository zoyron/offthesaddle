# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Static marketing site for **Off The Saddle**, a small-batch unplated-brass earring studio (Western India). Plain HTML/CSS/vanilla JS — no build, no package manager, no tests, no linter. Deployed as-is to GitHub Pages (branch `main`, root).

- **Run locally:** open `index.html` directly, or `python3 -m http.server` from the repo root.
- **Pages:** `index.html` (home), `projects.html`, `research.html`, `about.html`. Every internal path must stay **relative** (no leading `/`) so the site works under a project-pages sub-path like `/repo-name/`. Pages is case-sensitive.

## Working rule from the owner

The owner's standing instruction: **improve, don't change the core.** Each page has a deliberately different look; keep each one's identity and fix/polish within it rather than redesigning or unifying them.

## Architecture

Each page is self-contained: inline `<style>` and inline `<script>`, no shared stylesheet. Only the cursor is shared:

- `cursor.css` + `cursor.js` — the red ball cursor, loaded by all four pages. `cursor.js` creates the `.red-cursor` element itself (don't add it to markup). Position is written **directly** from `pointermove` with no easing loop — the owner explicitly asked for it to be fast, so don't reintroduce lerp/lag. Only scale (hover/press) animates, on the `::before`. The native cursor is hidden only after the first mouse move (`html.has-ots-cursor`), and the ball never shows on touch. Elements the ball should "open" over are listed in `INTERACTIVE` at the top of `cursor.js` — add new interactive classes there.
- `logo-tight.png` is a trimmed copy of `logo.png` (the original has large transparent margins and renders as a speck). All pages use the tight one; it's shown in its native terracotta everywhere.

Page specifics that aren't obvious from a skim:

- **index** — dark diagonal drag gallery. Tiles come from the `TILES` array (`images/tiles/tile-NN.svg`). Motion is time-based (`dt`-normalised to 60 fps) so it's identical at 120/144 Hz; tile spacing is derived from the CSS-responsive tile width (`GAP_RATIO`). Input: pointer drag with capture (+`touch-action:none`), wheel, arrow keys, clickable minimap.
- **projects** — editorial colour strips + detail view, all driven by the `PROJECTS` array. Each project's `id` is its URL hash (`projects.html#madal-series`); `route()` handles `hashchange`, restores archive scroll on back. Copy supports `*phrase*` → italic via `rich()`. Strips use a staggered entrance delay that is cleared once settled (`.is-settled`) so hover stays instant.
- **research** — single-screen poster. Patch parallax is driven through CSS vars feeding the independent `translate` property, *not* `transform`, so the hover scale/rotate on `.patch-sticker` isn't overridden. Don't switch it back to inline `transform`.
- **about** — scroll story. `.js` is added to `<html>` in the head to gate `.reveal` (content stays visible without JS). Chapter backdrops drift via `--py`; the `.glass-pill` nav toggles `.on-light` while over the paper-coloured pillars section; the menu drawer closes on link click / Esc.

## Conventions worth knowing

- **Typography:** Cormorant Garamond (serif) for headings and all body copy; Inter only for small UI labels, nav and buttons. Emphasis is an italic `<em>` on one key phrase per passage. Copy wording is the owner's — restyle it, don't rewrite it.
- **Nav:** the same four links (Home, Projects, Research, About) are duplicated by hand in each page's own nav (and About's drawer). Change all of them together.
- **Placeholder imagery:** everything in `images/` is a generated on-brand SVG with a small "OTS — IMAGE PLACEHOLDER" caption, meant to be replaced by real photography. Swap by changing the path in the page's data array (`TILES`, `PROJECTS[].stripImage/collage`) or the `<img src>` in `about.html` — no other wiring needed. The generator script is not in this repo.
- **Home header:** the "EN" language pill is decorative (no behaviour).
- **Responsive:** each page has its own breakpoints (≈768px, plus ≤420/400px tweaks on `index`/`research`). Re-check 320px and 390px widths after touching any header, since the logo, nav and counter are tight there.

## Repo hygiene

- The working folder name has a **trailing space** (`offthesaddle website `) — quote paths in shell commands.
- `.gitignore` deliberately excludes unused legacy files that remain on disk: `style.css`, `script.js` (truncated), `logo.png`, and `chronicles ` (old home-page draft, trailing space in its name). No page references them; don't wire them back in.
- `.nojekyll` is intentional (Pages serves files untouched).
