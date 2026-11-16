# Lunaria · beauty salon website

Two-page website for a fictional beauty salon in Kyiv. Built mobile first as a portfolio piece for small-business sites.

**Live:** https://andriiafanasiev.github.io/lunaria-beauty/

## Pages

- **Home** (`index.html`): hero with an animated wordmark, services, lookbook, team, online booking, reviews, gift certificates
- **Prices** (`prices.html`): full price list with sticky category navigation and instant search

## Highlights

- Four-step online booking: service, master, date and time slots, contacts. Can be opened pre-filled from the price page (`?service=`) or from a team card
- Pinned horizontal lookbook on desktop, native swipe rows on phones
- Services list with a floating photo preview that follows the cursor
- Gift certificate card that reacts to the chosen amount
- Smooth scrolling (Lenis), line-by-line heading reveals and scroll-scrubbed text (GSAP + SplitText)
- Sticky booking button on phones, full-screen animated menu
- Accessible tabs and forms, visible focus, `prefers-reduced-motion` respected

## Stack

Vite (multi-page), Tailwind CSS v4, GSAP, Lenis, vanilla JS modules. Fonts: Unbounded and Manrope. Photos: Unsplash.

```
src/
  data.js       services, prices and team
  booking.js    booking flow
  main.js       home page
  prices.js     price page
  lib/          shared motion and UI helpers
```

## Run locally

```bash
npm install
npm run dev
```

`npm run build` outputs a static site to `dist/`. Every push to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.

## Notes

The brand, team, reviews and prices are made up. Forms do not send data anywhere. Content is in Ukrainian.
