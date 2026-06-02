# Ashstone Studios React Posts

Responsive React posts page built with Vite for the Ashstone Studios test task.

## Features

- Responsive post grid with 3 desktop columns, 2 tablet columns, and 1 mobile column
- Sticky desktop navigation that hides while scrolling down and returns while scrolling up
- Mobile drawer navigation with overlay close, close button, body scroll lock, and accessible attributes
- CSS-only dropdown submenus
- Header search icon that expands into an animated post search input
- Post details modal with outside-click close, Escape close, and background scroll lock
- Retina-ready post images using `srcSet`
- Loading, error, and empty states
- Local `data.json` fetch source
- Favicon and provided `Logotype.png` header logo
- Vite production build with explicit Rollup tree-shaking

## Requirements

- Node.js 20 or newer
- npm 10 or newer

## Commands

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

## Deployment

The project is ready for Vercel, Netlify, or GitHub Pages. Vercel and Netlify configs are included, and Vite uses a relative base path so the build can also work from a GitHub Pages repository path.

## Data

Posts are loaded from `data.json`, which mirrors the supplied test endpoint data and includes 1x and 2x image URLs.
