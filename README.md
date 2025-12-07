# Portfolio Web Application

This is a multipage portfolio website built with HTML, CSS, and JavaScript. It includes a Home page, Resume, and Bio-Data pages. Features:

- Responsive design (mobile-first)
- Theme Toggle (Light/Dark) with Local Storage persistence
- JavaScript-driven page transitions
- Mobile navigation with hamburger menu that auto-closes on selection
- Resume page with Skills, Experience, Projects/Certifications
- Bio-Data page with personal details and education table

## Files

- `index.html` — Home
- `resume.html` — Resume
- `biodata.html` — Bio-Data
- `css/styles.css` — Styles (glassmorphism, gradients, responsive)
- `js/app.js` — Theme toggle, nav, page loader
- `assets/avatar.svg` — Placeholder avatar

## Run locally (Windows PowerShell)

Open a terminal in the project root (the folder containing `index.html`) and run a simple static server or open `index.html` in the browser.

To quickly serve using Python (if installed):

```powershell
# Python 3
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

Or just double-click `index.html` to open in your default browser.

## Notes

- The theme preference is stored in `localStorage` under the key `theme`.
- Navigation links annotated with `data-link` use a small fade-out animation before navigating.

If you'd like I can:

- Add jQuery (you mentioned jQuery) and convert a couple of interactions to jQuery,
- Add more realistic sample content for Experience and Projects,
- Bundle/minify CSS and JS or add a build step.
