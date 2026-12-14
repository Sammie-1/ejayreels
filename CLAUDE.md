# ejayreels website

Astro static site for ejayreels, a team of wedding and event content videographers
(Lagos, Ibadan, Oyo, Ilorin, Ogbomosho, Osun).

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
