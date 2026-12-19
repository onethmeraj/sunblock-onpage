# Sunblock Property one page site

Next.js (App Router) build of the approved one page design.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. For production: `npm run build` then `npm start`, or deploy to Vercel.

## Where things are

- `components/Landing.jsx` : the whole page (nav, hero video, sections, footer) and its copy
- `lib/content.js` : client reviews and FAQs
- `lib/site.js` : site URL, book a call link, page title and meta description
- `app/globals.css` : animations, hover states and the hero video framing
- `app/page.js` : FAQ and business structured data for search
- `app/layout.js` : meta tags, Open Graph and fonts
- `public/media/` : the hero loop, the full video and the photos

## Before launch

- Replace the summarised reviews in `lib/content.js` with the exact client reviews.
- Confirm with Kaushi: the "$35,000 to $50,000" commission figure, "licensed buyer's agent", "finance and mortgage broker", "12+ years" and the no commission fee model.
- Add the logo file and a favicon (`app/icon.png`). The wordmark is text for now.
- If this replaces the current site on the same domain, point `BOOK_URL` at wherever the booking page will live.
