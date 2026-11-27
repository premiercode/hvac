# Kestrel Comfort Air: homepage design preview

Design preview prepared by Premier Code Inc.

**Preview:** https://hvac.premiercodeinc.com/

Kestrel Comfort Air is a fictional residential heating and air conditioning company based in
Arlington, TX. It was made to show Dallas-Fort Worth HVAC companies three directions for their
homepage. Every company detail (name, phone, email, license number, hours, prices, offers,
reviews) is a labeled sample. Nothing on the page is functional and the forms send nothing.

## The three options

| Option | Concept | Look first at |
|---|---|---|
| [Option A](https://hvac.premiercodeinc.com/option-a/) | **Cool relief.** Slate, rust and buff taken from the kestrel itself. A drawn thermostat dial winds the indoor reading from 88° with the AC out down to 72° as you scroll, and the hero cools from rust to slate. | The hero dial as you scroll, then the repair-or-replace age gauge. |
| [Option B](https://hvac.premiercodeinc.com/option-b/) | **Hometown service pro.** Bold red and navy, built to make the phone ring: sticky call and booking buttons, a plain trust strip (license, 24/7 line, warranty), a Comfort Club comparison table and clip-and-mention coupon cards. | The header and hero on a phone, then the trust strip and the coupon cards. |
| [Option C](https://hvac.premiercodeinc.com/option-c/) | **Comfort living.** Calm and editorial in spruce and white: a living room paired with the outdoor unit that cools it, a DFW 100°F calendar strip, a repair-or-replace age chart and a printed-style price list. | The headline and photo pair, then the calendar strip and the age chart. |

Switch between them with the Option A / B / C control at the bottom-left of every page.
Photo credits: https://hvac.premiercodeinc.com/credits.html

## Confirm with the client (PLACEHOLDER)

Each item below is marked `<!-- PLACEHOLDER -->` in the HTML. A real client must supply or
confirm it before launch.

| Item | Sample value now | Where |
|---|---|---|
| Company name | Kestrel Comfort Air (fictional) | All options, everywhere |
| Phone | (817) 555-0165 (reserved fictional number) | Header, hero, booking section, footer (A, B, C) |
| Email | hello@example.com | Footer (A, C) and footer contact (B) |
| TDLR ACR contractor license | TACLA00000000C (sample) | Footer (A, B, C); trust strip (B). Texas requires the real number on advertising (16 TAC §75.71(h)) |
| Same-day AC repair claim and cut-off | "Same-day AC repair available" | Hero (A, B, C); AC repair service (A, B, C) |
| 24/7 emergency line, and whether a person answers | "24/7 emergency line" | Hero (A, C); booking section (A, C); header and trust strip (B) |
| Scheduled hours | Mon–Sat, 7 a.m.–7 p.m. | Hero and booking section (A, B, C) |
| Flat-rate pricing policy | "You approve the price before work starts" | Hero (A, B); services (A, C) |
| Licensed and insured, licensed technicians | Claimed | Booking credentials (A); trust strip (B) |
| Repair warranty terms | 1-year parts and labor on repairs, see written warranty | AC repair service (A); trust strip (B) |
| "Compare repair vs. replacement quote" service | Offered | Repair-or-replace guide (A, B, C) |
| Membership club name, tiers, prices and benefits | Kestrel Comfort Club: $12 / $21 / $33 per month | Club section (A, B, C) |
| Financing lender and wording | "Financing available for qualified buyers…" (no terms) | Financing band (A, B, C). Any rate, term or payment amount needs Reg Z disclosures |
| Seasonal offers and their terms | $74 AC tune-up; $60 off repairs over $400; free second opinion | Specials (A, B, C) |
| Reviews | Three invented reviews labeled "Sample review" | Reviews (A, B, C). Replace with real, permissioned reviews (FTC 16 CFR Part 465) |
| Service area cities | Arlington, Grand Prairie, Mansfield, Kennedale, Euless, Bedford, Hurst | Booking section (A, B, C) |
| Preferred-time windows on the form | First available / morning / midday / afternoon | Form (A, B, C) |
| Photos | Royalty-free stock, credited | All options. Replace with the client's own team, trucks and jobs |

Trade and climate facts on the pages (DOE SEER2 minimums, ENERGY STAR replacement ages and
maintenance advice, EPA filter and humidity guidance, NWS climate normals) were checked against
their sources in November 2026. Re-check them at launch; the EPA refrigerant rule is under court
challenge.

## Remove at launch

- [ ] The option switcher: the block between `<!-- REMOVE AT LAUNCH: option switcher -->` and
      `<!-- /REMOVE AT LAUNCH -->` at the end of each option page.
- [ ] The two options the client did not choose, and the root redirect in `index.html`.
- [ ] `<meta name="robots" content="noindex, nofollow">` on every page.
- [ ] The `Disallow: /` block in `robots.txt`.
- [ ] The "Design preview" bar at the top of each page and every "Sample" label, once the real
      details replace the samples.
- [ ] Wire the form to a real endpoint with reCAPTCHA v3 (placeholder comment in each form) and
      keep the honeypot field.
