# Lunaria

Demo website for a fictional beauty salon in Pechersk, Kyiv. English by default with a Ukrainian switch.

**Live:** https://andriiafanasiev.github.io/lunaria-beauty/

## Features

- Light powder palette with a Didone serif (Prata) and Jost for text
- Hero masthead: the name set edge to edge with an arched portrait set into it
- Statement paragraph with small photos inside the line
- Services as an accordion: each category opens into its price list, and every row links into booking with the service preselected; on desktop a photo follows the cursor
- Team row with "book with" shortcuts, work grid, visit details
- Four-step online booking: service, stylist, day and time slot, contacts
- EN / UA language switch (`?lang=uk` also works), remembered in localStorage

## Stack

Vite, Tailwind CSS v4, GSAP (ScrollTrigger, SplitText), Lenis. Type: Prata and Jost. Photos from Unsplash.

```bash
npm install
npm run dev
npm run build
```

Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

This is a portfolio demo: Lunaria, its team and its prices are fictional, and the booking form sends nothing.
