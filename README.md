# leevenq school

One-page website for a sewing school in Gudermes, Russia. The interface is in Russian.

**Live site:** https://sololotus.github.io/leevenq/

![Desktop view](docs/screenshots/desktop-hero.png)

![Gallery of students' work](docs/screenshots/desktop-gallery.png)

![Phone: home, menu and photo viewer](docs/screenshots/mobile.png)

## Built with

- React 19, TypeScript (strict), Vite 8, Tailwind CSS 4
- Static pre-rendering: the page is readable before JavaScript runs
- Responsive AVIF and WebP photos, self-hosted Cyrillic fonts
- Accessible menu, FAQ and photo viewer (keyboard, swipe, focus handling)
- Unit tests (Vitest, Testing Library) and browser tests (Playwright, axe-core)
- GitHub Actions for checks and automatic publishing to GitHub Pages

## Folders

| Path                 | What is inside                                        |
| -------------------- | ----------------------------------------------------- |
| `src/config/`        | **All texts, prices, schedule and contacts**          |
| `src/sections/`      | Page sections: Hero, About, Course, Program and so on |
| `src/components/`    | Header, footer and reusable parts                     |
| `src/hooks/`         | Scrolling, menu and viewer behaviour                  |
| `src/lib/`           | Small tested helper functions                         |
| `photos/`            | Source photos                                         |
| `public/`            | Files copied to the site as they are                  |
| `build/`, `scripts/` | SEO tags, pre-rendering and photo resizing            |
| `e2e/`               | Browser tests                                         |

## Run it

```bash
npm install
npm run dev      # local site
npm run check    # types, lint, tests
npm run build    # production build in dist/
```

After adding or replacing a photo in `photos/`, run `npm run images`.

## Publishing

Every push to `main` builds the site and publishes it to GitHub Pages.
Work on a separate branch, open a pull request, and merge it when the checks pass.

A step-by-step guide in Russian: [docs/GUIDE.ru.md](docs/GUIDE.ru.md).
