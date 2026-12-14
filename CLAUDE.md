# ejayreels website

Astro static site for ejayreels, a team of wedding and event content videographers
(Lagos, Ibadan, Oyo, Ilorin, Ogbomosho, Ogun, Osun; five states: Lagos, Ogun, Oyo, Osun, Kwara).

- **Design rules:** follow `UNVIBE.md` for every design or copy change, and run its audit and
  finish checklist before calling work done.
- **Quality line:** feels like the reel playing at the reception, and a couple in Ibadan can go
  from a clip to a WhatsApp quote in under a minute on a mid-range Android on mobile data.
- **Booking:** no backend. `/book` builds a WhatsApp message and opens `wa.me`. Number and
  service list live in `src/data/site.ts`.
- **Clips:** listed in `src/data/clips.ts`. A clip with a `file` plays a local MP4 from
  `public/clips/`; without one it loads TikTok's own player after the visitor taps play.
- **Tokens:** all colours, type sizes, spacing and radii are CSS custom properties in
  `src/styles/global.css`. No raw hex inside components. Run `npm run contrast` after changing
  a colour.
- **Political work:** kept low-key. Listed only as "public events", never named or featured.

Commands: `npm run dev`, `npm run build`, `npm run contrast`.

## Samples on the services page

- `src/data/samples.ts` maps each service and each kind of video to its sample clips, and lists the review reels. `src/data/reviews.ts` holds the written client reviews (clients' own words, emoji removed, typos fixed).
- `scripts/samples/links.txt` is the list of TikTok and Instagram links the team supplied, by group. Downloads go to `source-clips/new/` (not committed) with yt-dlp.
- `scripts/samples/build_samples.py <download-dir> <site-dir> scripts/samples/spec.txt` makes the site files. Sound is always kept. A clip longer than 65 seconds becomes its first 30 seconds with a fade and is marked `excerpt: true`, so its caption links to the full video.
- Burial covers: choose a calm frame (procession, pallbearers, the hall). No close-ups of people crying and no children.
- Booking terms: a booking is confirmed only after the deposit is paid. The deposit amount is not published; it comes with the quote.

## Logo and type

- The logo is `public/logo.png` (the client's artwork on a transparent ground; the untouched original is in `source-clips/logo/`). `Wordmark.astro` draws it as a mask in the current text colour, so it works on the off-white page and the black sections.
- Fonts: DM Sans (bold, tight tracking) for headings and big figures, Inter for everything else. Both self-hosted variable fonts.
- Phones use a full-screen menu (a `dialog` in `Header.astro`); from 768px up the links sit in the header.

## Name

- Always write the brand as **EJAYreels** in visible text (client instruction, December 2026). Keep lowercase only in links and handles (`@ejayreels`, `instagram.com/ejayreels`).
