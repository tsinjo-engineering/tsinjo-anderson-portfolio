# Tsinjo Anderson — Electronics Engineering Portfolio

Static portfolio for Tsinjo Anderson, an electronics engineer based in Antsirabe, Madagascar. English is the default language; French is available from the header language selector.

The selected language is kept in the URL (`?lang=en` or `?lang=fr`) so it remains selected on reload and when navigating between page sections. English copy is the default in `index.html`; French equivalents are stored in the `data-fr` attributes. Update both when changing visible content.

## Technologies

- HTML, CSS et JavaScript natifs
- Aucune dépendance ni compilation nécessaires
- Publication statique avec GitHub Pages

## Run locally

Open `index.html` in a browser. To run a local server from the project root:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Project structure

```text
index.html                 Portfolio and English/French content
assets/css/style.css       Layout and responsive styles
assets/js/main.js          Language selector, menu, filters and email form
assets/icons/favicon.svg   Typographic favicon
assets/images/             Selected, optimised portraits
assets/projects/           Selected, optimised field-work photos
img/                       Local originals, excluded from Git and deployment
assets/cv/                 Private CV files, excluded from Git and deployment
```

## Update a project

Project cards are edited in `index.html`. Keep the existing filter categories (`embarque`, `automatisme`, `iot`, `energie`, `electronique`), or update both the filter buttons and project cards when adding a category. Include only verified details: context, objective, components, operating principle, measured results, photos and links to code or documentation. Each translatable text node has a French `data-fr` value; update both languages together.

The explanatory technical notes and references are in `#culture`. Detailed technical publications can be added to `#documentation`. Original photos remain in `img/` and are excluded from Git and deployment; only selected, optimised copies are used. A field-work photo with unidentified equipment is captioned accordingly. Photos containing documents and redundant portraits are not published.

## Deployment

The `.github/workflows/deploy.yml` workflow prepares a site directory from `index.html` and an explicit allowlist of the stylesheet, script, favicon and four selected web images. Other source files, original photos in `img/` and private CV files in `assets/cv/` are not deployed. Enable GitHub Pages in the repository settings and select `gh-pages` as the source branch.

## Contact form

The site is static, so the form prepares an email in the visitor's mail application. The website itself does not send or store the message.
