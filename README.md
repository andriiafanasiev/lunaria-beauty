# Lunaria

Demo website for a fictional beauty salon in Pechersk, Kyiv. English by default with a Ukrainian switch.

**Live:** https://andriiafanasiev.github.io/lunaria-beauty/

## Features

- Dark editorial hero with an arched portrait, rotating booking badge and a full-width wordmark
- Services list with a photo that follows the cursor on desktop
- Team cards, tabbed price list (each row links into booking with the service preselected)
- Four-step online booking: service, stylist, day and time slot, contacts
- EN / UA language switch (`?lang=uk` also works), remembered in localStorage

## Stack

Vite, Tailwind CSS v4, GSAP (ScrollTrigger, SplitText), Lenis. Photos from Unsplash.

```bash
npm install
npm run dev
npm run build
```

Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

This is a portfolio demo: Lunaria, its team and its prices are fictional, and the booking form sends nothing.
