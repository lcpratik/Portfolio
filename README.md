# Portfolio

A terminal-style personal portfolio that types out a full profile — experience, projects, skills, and contact links — character by character. Click anywhere to skip the animation and jump straight to the full content.

## Features

- Typewriter animation that sequences through every line at human-readable speed
- Click-to-skip instantly renders all content without the animation
- Section headings styled distinctly with a different font and colour
- Project names rendered as clickable links to their GitHub repos
- Contact icons (GitHub, LinkedIn, Email, Instagram) injected after the last section
- Animated floating cursors and crawling bug characters in the background

## Tech Stack

| Layer     | Technology               |
|-----------|--------------------------|
| Structure | HTML5                    |
| Styling   | CSS3, Fira Code (Google Fonts) |
| Logic     | Vanilla JavaScript (ES6) |

## Project Structure

```
portfolio/
├── index.html   # Terminal shell, floating elements, layout
├── script.js    # Typing engine, skip logic, link and icon injection
├── style.css    # Terminal theme, animations, responsive layout
└── images/      # Favicon and contact icon assets
```

## Getting Started

No install needed. Open `index.html` in a browser or deploy to any static host (GitHub Pages, Netlify, Vercel).

## Live

[lcpratik.github.io/Portfolio](https://lcpratik.github.io/Portfolio)

## Author

**Pratik Lamichhane** · [GitHub](https://github.com/lcpratik) · [LinkedIn](https://linkedin.com/in/lcpratik)
