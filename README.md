# Personal Portfolio Website: Amanuel Misganaw

Individual assignment for **Internet Programming I (INSY3061)**, Department of Information Systems, Kombolcha Institute of Technology, Wollo University.

- **Student:** Amanuel Misganaw
- **ID:** 0896
- **GitHub repository:** [https://yofta-amanuel.github.io/Portfolio/](https://yofta-amanuel.github.io/Portfolio/)


## About the project

A responsive personal website with a fixed sidebar menu. It presents my background, skills, projects, education, achievements, and contact details. It is built with HTML5, CSS3, JavaScript, and the **Bootstrap 5** framework.

## Technologies used

| Technology | Use |
|---|---|
| HTML5 | Semantic structure (`aside`, `nav`, `main`, `section`, `article`, `footer`) |
| CSS3 | Dark-blue and cyan theme, sidebar layout, CSS variables for light/dark mode |
| JavaScript (ES6) | All interactions listed below |
| Bootstrap 5.3 (CDN) | Grid, offcanvas sidebar, cards, collapse panels, progress bars, and form styles. Loaded from jsDelivr, so an internet connection is needed. `css/style.css` customizes it. |
| Google Fonts | Space Grotesk (headings) and Inter (text), with system-font fallbacks |

## Features

- Fixed sidebar navigation on large screens that becomes a slide-in menu on phones
- Scrollspy that highlights the current section in the menu
- Dark/light mode saved in `localStorage`
- Greeting that changes with the time of day
- Animated skill bars with percentages that count up
- Project filter (All, Web, Database)
- Expandable project details (Bootstrap collapse)
- Downloadable CV (`files/Amanuel_Misganaw_CV.pdf`)
- Contact form with HTML input types and JavaScript validation
- Scroll progress line at the top of the page
- Accessibility: skip link, labels, `alt` text, visible keyboard focus, `aria` attributes, reduced-motion support

## Profile photo

The profile photo is `images/profile.jpg`. If that file is missing, the site shows `images/placeholder.svg` instead.

## Folder structure

```
Amanuel_Portfolio/
├── index.html
├── css/style.css
├── js/script.js
├── images/profile.jpg
├── images/placeholder.svg
├── files/Amanuel_Misganaw_CV.pdf
└── README.md
```

## How to run

1. Download or clone the repository.
2. Open `index.html` in a modern browser while connected to the internet (Bootstrap loads from a CDN).
3. No installation or server is needed.

## Notes

- The contact form is a front-end demo. It validates input but sends nothing because there is no back end.
- Placeholder to replace: the GitHub link.
