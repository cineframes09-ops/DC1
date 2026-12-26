# Project memory

## Product intent & audience

- Single-page marketing site for **DESI CLUTCH PAID SCRIMS**, a Free Fire paid scrims community (owner: Rishav Sharma; contact: 7009812915, tel:+917009812915).
- Goal: feel like a high-budget esports org site, driving visitors to join the WhatsApp channel (primary CTA, opens in new tab: https://whatsapp.com/channel/0029Vb9RyyAAO7RG50LwBT2M).
- Other official links: Instagram (desiclutch_br01) and Discord — all external links must open in new tabs.
- Audience: competitive Free Fire players in India.

## Brand personality & voice

- Premium, competitive, futuristic esports tone.
- Uppercase, bold headlines ("DOMINATE THE LOBBY. OWN THE CLUTCH."; footer tagline "BUILT FOR COMPETITION. DRIVEN BY CLUTCH.").

## Visual design & UX direction

- Strict black-and-white identity: #050505 backgrounds, white type, subtle grey gradients, glassmorphism, glowing white borders.
- Sections: loader (logo animation) → sticky glass navbar (darkens on scroll, animated mobile hamburger) → fullscreen hero with particles/moving gradients → **Achievements ("OUR ACHIEVEMENTS", below hero)** → marquee → About → Scrims cards → Lobby cards (5) + detail modal → Why Choose (4 cards) → Social cards (WhatsApp card largest) → Owner profile card → Footer + back-to-top.
- Achievements section: 3 animated counters (1K+ COMMUNITY, 200+ LOBBIES COMPLETED, ₹30K+ PRIZE POOL DISTRIBUTED) with icons, glow borders, count-up on scroll-into-view; exactly these 3 stats, no invented extras; numbers easy to update via config.
- Lobby section: exactly 5 cards (Solo Per Kill, Duo Per Kill, Solo Survival, Duo Survival, Squad Lobby), numbered 01–05, unique Lucide gaming icons per card, animated glow borders, hover lift. "VIEW LOBBY" opens a responsive modal showing lobby name, entry fee, per-kill price, prize pool, timing, map, room ID, room password, rules — all sourced from a single editable config list; each modal has a large JOIN WHATSAPP button (new tab). Responsive: 3-col desktop grid, 2-col tablet, 1-col mobile.
- Interactions: Framer Motion scroll reveals, staggered entrances, card lift/glow hovers, magnetic-style buttons, pulse on WhatsApp CTA; lightweight, no excessive effects.
- Logo: official white DESI CLUTCH logo (cropped from user-provided screenshot, wide format) used across nav, hero, loader, About, owner card, footer — replacing the earlier in-code "DC" monogram.
- React + Vite + Tailwind + Framer Motion + lucide-react; `@/` path alias; `cn` utility in `src/lib`; clean reusable components; semantic HTML, SEO metadata, no horizontal overflow.

## Decisions, constraints & rationale

- All lobby details (entry fees, per-kill prices, prize pools, timings, room IDs, passwords, rules) intentionally left as editable placeholders showing "CHECK OUR WHATSAPP CHANNEL" — no invented values; centralized in one config list for easy admin updates. Keep credentials out of any committed/demo values.
- Old lobby info board replaced by the 5-card layout; position/styling kept consistent with the rest of the site.
- Exactly 5 lobby categories required — do not add or remove categories.
- Existing sections, logo, brand identity, and links must remain untouched when extending the site.
- Logo was delivered as a screenshot; cropped to clean artwork (white mark on black) rather than adding an image-processing dependency.
- No extra UI/icon packages beyond the default stack (per `.bolt/prompt` instructions).
- Single-page layout with anchor quick links (Home, About Us, Scrims, Lobby, Contact) in footer nav; routing not used.
- Build and typecheck pass; all buttons/links verified working.

## Open questions & assumptions

- Real lobby details (fees, prices, prizes, timings, room IDs/passwords, rules) will be provided later to fill the config.
- 2026 copyright year assumed per request; confirm no additional pages/routes needed.
- If a higher-resolution/vector version of the logo becomes available, it could replace the cropped screenshot asset.
- Confirm the exact grid layout for lobby cards on desktop (initially built as a professional grid; exact column count flexible).