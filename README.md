# abdulrazakucc.github.io

Personal portfolio of **Abdul Razak, PhD**, Staff Data Scientist in AI and Machine Learning Research.

Live site: <https://abdulrazakucc.github.io/>

This is a one-page static site built with vanilla HTML, CSS and a small JavaScript file. Visitors scroll through every section on one page. On phones and on desktop, a round button appears at the bottom right once they scroll down. It opens a "Go to section" menu with Back to top, the six sections (the one in view is highlighted) and the CV. There is no build step. GitHub Pages serves the files exactly as they appear in this repository.

## Structure

```
.
├── index.html           The whole site, in six sections: #top (Home), #about,
│                        #practice, #research, #patents and #contact
├── about.html, work.html, research.html, patents.html, contact.html
│                        Redirects from the old page addresses to their section,
│                        so existing links keep working
├── cv/                  The CV (LaTeX source and the two-page PDF)
├── assets/
│   ├── css/style.css    Theme tokens (light and dark), layout, typography,
│   │                    the floating button and the section menu
│   └── js/main.js       Theme toggle, scroll reveal, footer year, section menu
│                        and current-section highlight
├── .nojekyll            Tells GitHub Pages to serve files as-is
└── README.md
```

## Local preview

Any static server works. The simplest option is the Python standard library:

```bash
python3 -m http.server 8080
```

Then open <http://localhost:8080/>.

## Deploying changes

This repository is named `abdulrazakucc.github.io`, which is the special name GitHub Pages recognises for a "user site". As a result, any push to the `main` branch is built automatically and served at the root URL within about a minute.

```bash
git add .
git commit -m "Describe the change"
git push origin main
```

The Pages build status is available at <https://github.com/abdulrazakucc/abdulrazakucc.github.io/deployments>.

## Customising

- **Copy edits.** Open `index.html` and find the section (`<div class="part" id="...">`). All content is plain HTML.
- **Colours and typography.** Open `assets/css/style.css` and adjust the CSS custom properties at the top of the file. The block under `:root` controls the light theme, the block under `html[data-theme="dark"]` controls the dark theme.
- **Adding a section.** Add a `<div class="part" id="..." data-title="...">` block inside `<main>` in `index.html`, and add a link to it in the topbar `nav` and the footer `foot-nav`. The section menu builds itself from the `data-title` of each part.
- **Adding a publication card.** Copy any `<article class="card pub">` block in the Research section of `index.html`.
- **Adding a patent card.** Copy any `<article class="card">` block inside one of the three groups in the Patents section of `index.html`, or add a new group with the `patent-group` markup.

## Licence

Content (biography, descriptions, photographs) is the property of Abdul Razak, PhD. The site source (HTML, CSS, JavaScript scaffold) is free to reuse under the MIT licence.
