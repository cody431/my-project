# HolyGrade — landing site

A single-page, static landing site for **HolyGrade**, a PowerGrade pack for
DaVinci Resolve. No backend — checkout is a Lemon Squeezy overlay. The
signature element is a full-width, touch-friendly **before/after slider**.

```
index.html      — the page (all copy + structure)
styles.css      — design system (palette, type, layout)
main.js         — slider, banner, scroll-reveal (vanilla, no deps)
assets/         — swappable media (see assets/README.md)
netlify.toml    — Netlify config (optional)
vercel.json     — Vercel config (optional)
```

## Run locally

It's static — open `index.html`, or serve it (recommended, so fonts/Lemon.js
behave like production):

```bash
npx serve .
# or
python3 -m http.server 8000   # then open http://localhost:8000
```

## Deploy

Zero build step.

- **Vercel** — `vercel` (or import the repo). No framework preset needed; it's
  detected as a static site. `vercel.json` is included.
- **Netlify** — drag the folder into the Netlify dashboard, or connect the repo.
  `netlify.toml` sets publish dir to `.` with no build command.

## Before you go live — the 3 things that matter

1. **Checkout URL.** Every buy button currently points at the placeholder
   `__CHECKOUT_URL__`. Find-and-replace it across `index.html` with your Lemon
   Squeezy product URL, e.g.
   `https://YOURSTORE.lemonsqueezy.com/checkout/buy/XXXXXXXX`.
   The buttons already carry `class="lemonsqueezy-button"` and Lemon.js is
   included, so the overlay works automatically — and still works as a normal
   link if the script fails to load. The $350 resource-bundle upsell is
   configured **inside** Lemon Squeezy (order bump / post-purchase), so the page
   doesn't mention it.
2. **Media.** Drop your real files into `/assets` using the exact names in
   `assets/README.md`. The slider component is finished and tested — real images
   are a drag-and-drop replacement.
3. **Launch banner** (off by default). In `index.html` near the top of
   `<body>` change
   `setAttribute('data-banner', 'off')` → `'on'` and edit the banner text.

## Placeholders I filled in (confirm or correct these)

These were `[BRACKET]` values in the brief. I used sensible defaults — **check
each against your real product/policy:**

- **Accent colour** `#E8A54B` (warm amber) — assumed a warm filmic look. If the
  grade is teal/cooler, change `--accent` in `styles.css`.
- **Resolve versions** — "18+" (hero fine print, "What you get", FAQ).
- **Guarantee** — "14-day money-back guarantee, no questions asked."
- **Log profiles tested** — Sony, Canon, Blackmagic, iPhone.
- **What's in the pack** — "8 PowerGrade files", `.cube` LUT exports, free
  updates for life.
- **Social proof** — no testimonials supplied, so a personal credibility block
  is in place with `[YOUR NAME]` / years / audience placeholders still to fill.
- **Contact / footer** — `cody@paraflix.com.au`, "© 2026 Paraflix", Terms &
  Privacy links are `#` stubs — point them at real pages.
- **Checkout URL** — placeholder (see above).

## Notes

- Fully responsive to 360px; mobile-first. Slider works on touch, mouse and
  keyboard (focus the handle, use arrow keys; Home/End jump to edges).
- Respects `prefers-reduced-motion`, lazy-loads below-fold media, semantic HTML,
  visible focus states, alt text throughout.
- No cookie banners, popups or exit-intent — nothing between the visitor and the
  slider.
