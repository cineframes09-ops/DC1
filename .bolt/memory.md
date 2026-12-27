# Project memory

## Product intent & audience

- Single-page marketing site for **DESI CLUTCH PAID SCRIMS**, a Free Fire paid scrims community (owner: Rishav Sharma; contact tel:+917009812915).
- Goal: feel like a high-budget esports org site, driving visitors to join the WhatsApp channel (primary CTA, opens in new tab: https://whatsapp.com/channel/0029Vb9RyyAAO7RG50LwBT2M).
- Other official links: Instagram (desiclutch_br01) and Discord — all external links must open in new tabs.
- Audience: competitive Free Fire players in India.
- Deployed to GitHub Pages under a repository subpath (not domain root).

## Brand personality & voice

- Premium, competitive, futuristic esports tone.
- Uppercase, bold headlines ("DOMINATE THE LOBBY. OWN THE CLUTCH."; footer tagline "BUILT FOR COMPETITION. DRIVEN BY CLUTCH.").

## Visual design & UX direction

- Strict black-and-white identity: #050505 backgrounds, white type, subtle grey gradients, glassmorphism, glowing white borders.
- Sections: loader (logo animation) → sticky glass navbar (darkens on scroll, animated mobile hamburger) → fullscreen hero with particles/moving gradients → **Achievements ("OUR ACHIEVEMENTS")** → marquee → About → Scrims cards → Lobby cards (5) + detail modal → Why Choose (4 cards) → Social cards (WhatsApp card largest) → Owner profile card → Footer + back-to-top.
- Achievements: exactly 3 animated counters (1K+ COMMUNITY, 200+ LOBBIES COMPLETED, ₹30K+ PRIZE POOL DISTRIBUTED), count-up on scroll-into-view, numbers editable via config; no invented extras.
- Lobby section: exactly 5 cards (Solo Per Kill, Duo Per Kill, Solo Survival, Duo Survival, Squad Lobby), numbered 01–05, unique Lucide icons, glow borders, hover lift. "VIEW LOBBY" opens a modal with lobby name, entry fee, per-kill price, prize pool, timing, map, room ID/password, rules — all from a single editable config list; modal has a large JOIN WHATSAPP button (new tab). Responsive: 3-col desktop, 2-col tablet, 1-col mobile.
- Interactions: Framer Motion scroll reveals, staggered entrances, card lift/glow hovers, magnetic-style buttons, pulse on WhatsApp CTA; lightweight, no excessive effects.
- Logo: official white DESI CLUTCH logo (cropped from user-provided screenshot) used across nav, hero, loader, About, owner card, footer, and now as favicon; replaces earlier in-code "DC" monogram.
- React + Vite + Tailwind + Framer Motion + lucide-react; `@/` path alias; `cn` utility in `src/lib`; semantic HTML, SEO metadata, no horizontal overflow.

## Decisions, constraints & rationale

- All lobby details intentionally left as editable placeholders showing "CHECK OUR WHATSAPP CHANNEL" — no invented values; centralized in one config list. Keep room IDs/passwords out of committed/demo values.
- GitHub Pages white-screen 404s fixed by switching to portable relative asset paths (scripts, favicon, logo) since the site is served under a repo subpath; user must republish for fixes to take effect.
- Exactly 5 lobby categories required — do not add or remove.
- Existing sections, logo, brand identity, and links must remain untouched when extending the site.
- No extra UI/icon packages beyond the default stack (per `.bolt/prompt` instructions).
- Single-page layout, anchor quick links in footer nav; routing not used.
- Build and typecheck pass; all buttons/links verified working.

## Open questions & assumptions

- Real lobby details (fees, prices, prizes, timings, room IDs/passwords, rules) to be provided later to fill the config.
- Confirm no additional pages/routes needed; 2026 copyright year assumed.
- Higher-resolution/vector logo could replace the cropped screenshot asset if available.
- Verify the fix resolves GitHub Pages 404s after user republishes; base-path config may need revisiting if issues persist.