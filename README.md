# Personal website: Akhlaque Ahmad

A static site with no build step: plain HTML, CSS and JavaScript.

## Files

- `index.html`: page structure and the fixed text (hero, about, news, contact).
- `js/data.js`: **edit this to update content**: research themes, publications, jobs, education.
- `js/graph.js`: the full-page live graph in the background. Each section (`data-bg` on the section) switches it to a scene: random graph, communities, lattice, spatial join, dense core.
- `js/matrix.js`: the live adjacency matrix in the Research section. Each research card switches it to a scene
  (densest block, GPU tiles, out-of-core page band, active-learning queries); captions live in `js/data.js`.
- `js/main.js`: renders the content, publication filters, scroll reveals and matrix scene switching.
- `css/style.css`: all styling. Colours and fonts are variables at the top.
- `assets/`: portrait and favicon.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and visit http://localhost:8000.

## Publish on GitHub Pages

Option A, replace the current site: copy these files into the `akhlaqueak.github.io` repository
(remove the old Jekyll files first, or work on a new branch), commit and push.

Option B, try it first: push this folder to a new repository, then enable
Settings → Pages → Deploy from branch → `main` / root. It will appear at
`https://akhlaqueak.github.io/<repository-name>/`.
