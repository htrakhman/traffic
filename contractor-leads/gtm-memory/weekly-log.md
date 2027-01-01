# Weekly Log

*Each Friday's performance review appends a new section here. Keeps the
history of what we tried, what worked, what didn't.*

---

## Week of 2026-04-13 → 2026-04-18 (Week 0 — setup)

### Wins
- GTM system scaffolded: memory files, scheduled tasks, scraper, outreach templates
- Site audited; P0 blockers identified
- Business profile defined (TrafficKit, Central NJ)
- Content calendar seeded with 7 posts for first 4 weeks

### Losses / blockers
- Site is localhost-only — cannot rank or run paid traffic to it
- No Google Places API key yet — scraper can't run
- No Google Business Profile yet

### Next week's focus
- Harold: deploy site to a real domain, get Places API key, create GBP
- Me (scheduled): Monday SEO run = deep crawl of site + ship first blog post outline
- Me (scheduled): daily outreach prep starting whenever scraper has data

### Metrics snapshot
- Leads in DB: 0
- Messages sent: 0
- Replies: 0
- Ranked keywords: 0
- Monthly organic sessions: 0
- Quote requests: 0

---

*2026-04-24 — No review this week; last review was 6 days ago. Next full bi-weekly review on 2026-05-08.*

---

## 2026-12-26: SEO/AEO baseline and first fixes

*The business is now nationwide wholesale and retail sales, led by steel crowd control barricades and
water-filled barriers. Older notes in this folder about rental, TrafficKit and Central NJ only are out of date.*

### Baseline
- Google clicks per 28 days (Search Console emails): 15 (Nov 8), 30 (Nov 22), 40 (Nov 30), 60 (Dec 10), 90 (Dec 21)
- Real quote requests from the site: 3 (Nov 30, Dec 10, Dec 24), all from steel barricade product pages
- 192 pages in the sitemap, all returning 200. 116 blog posts, about 48 on cones with heavy overlap

### Shipped on branch (live only after merge)
- Quote form names the missing field instead of failing with a generic error
- "How did you hear about us?" plus automatic capture of referrer, UTM tags and first page
- Lead email warns when the buyer got no confirmation email
- Panel-count tables on barricade and barrier pages, size comparison on their category pages
- Related products and articles matched by topic; every article linked from at least one other
- Blog FAQ answers present in the static HTML
- `SITE_PHONE` in `src/config/site.ts` turns the phone number on across the site

### Waiting on Harold
- Phone number to publish, and whether to show starting prices
- Verify the domain in Resend and set `CHECKOUT_EMAIL_FROM` in Vercel
- Search Console access (Windsor.ai) and HubSpot `marketing.aeo.read`

### Next candidates
1. Product schema `offers` once real prices are approved (Search Console flags it as missing)
2. Merge overlapping cone articles; needs Search Console data to pick which to keep
3. Real photos per barricade size (six products share one image)
4. NJ, NY and PA barricade content for facilities, schools, churches and towns

## 2026-12-26, later the same day

- Harold's decisions: no prices anywhere on the site (drop the "starting prices" idea above), a quote form on every
  page, and one article a day published automatically. Rules and topics: `seo/daily-post-playbook.md`.
- Product pricing removed from 97 articles. The build now fails on a price or on a page with no quote form.
- First daily article: `/blog/street-closure-for-event-barricades`.
- Harold: no locations, no same-day delivery, no promises anywhere; articles are purely informational. State and city delivery
  pages retired (redirect to `/shipping-and-delivery`), location articles retired or renamed, build check added.
- Product pages: 3 questions each, specs in Product schema, links to guides. Still needed: real photos for each model.

**Safety-rule corrections (same day):** checked cone, spacing, taper, barricade and barrier claims against the official text and
fixed them across the articles and shop pages. Verified facts live in `seo/standards-facts.md`. Main errors removed: "MUTCD
requires 36 in cones" at speed or at night, class-wide crash ratings for water-filled barriers, and unsupported "NCHRP-350 crash
tested" labels on our cones and barricades. Still unverified in older articles: FAA airport details, advance-warning distances,
ASTM bollard ratings.

**Search Console connected through Windsor.ai (30-day trial, read only).** Baseline 2026-11-28 to 2026-12-24: 104 clicks; about
1,100 to 1,500 impressions a day over the last four days. Main product pages average position 47 to 54, guides rank much better.

**Three guides rewritten from that data (Harold approved).** Before (28 days): parade barricades 282 impressions, 0 clicks, position
14.5; road barricades 1,116, 3 clicks, 15.7; plastic traffic barriers 370, 2 clicks, 17.5. New titles, direct answers, size and count
tables, links to product pages. Removed unsourced crew speeds, crowd densities and fade times, and a wrong concrete weight. Compare
again from late January 2027.

## 2026-12-27: daily review

- New quote requests since the last review: none.
- Search Console, Dec 19 to 25 against Dec 12 to 18: 29 clicks (was 30), 7,130 impressions (was 5,735). Includes the holiday.
- Google AI features plus Discover, Nov 29 to Dec 25: 32 clicks. Most shown: orange cone meaning 253, traffic barrels 223, taper length 200.
- `/wholesale`: 127 impressions in 14 days, position 10, 0 clicks; 98 AI impressions in 28 days. Appears for full questions such as
  "can i get wholesale pricing on work zone traffic safety equipment" (2.8) and "how do municipalities and dot contractors buy
  traffic cones in bulk" (7.7). Suggested next improvement.
- Crawl: all 259 sitemap URLs return 200 with a form, h1 and canonical; no duplicate titles, prices, places or promises found.
- Web search stand-in for AI answers: "where to buy steel crowd control barricades wholesale" we were 7th; "how much does a water
  filled barrier weigh when full" 3rd; "how many crowd control barricades do I need for an event" not in the top 10.
- Published `/blog/event-queue-line-barricade-layout`.

**Wholesale page rebuilt (Harold approved).** Before (28 days): about 170 impressions, 0 clicks. Best queries were full questions at positions
2.6 to 7.4, which look like AI-assistant searches, so impressions there may never turn into many clicks. Compare again late January 2027.


## 2026-12-28: weekly review
- New quote requests since the last review: none. Dec 21 to 27: one (steel barricade product, Dec 24).
- Search Console Dec 20 to 26 vs Dec 13 to 19: 31 clicks (28), 7,491 impressions (5,668).
- Google AI features plus Discover, last 28 days: 33 clicks. Most shown: orange cone meaning 265, traffic barrels 222, taper length 199.
- Water-filled category page plus six barrier product pages: 723 impressions in the week, 0 clicks, positions 33 to 53.
- /crowd-control-barricades position 40.8 (was 55.0). /blog/road-barricades-explained 11.0 (16.9). /blog/parade-barricades-guide 12.3 (15.2).
- 15 buyer questions through web search: not listed for any. On Dec 27 we were 7th and 3rd for two of them.
- Crawl: 260 URLs clean. Published /blog/graduation-game-day-crowd-plan.

**Water-filled barriers page rebuilt (Harold approved).** Before (Dec 20 to 26): 154 impressions, 0 clicks, position 53.4. Added a size and weight
table, sizing, weight, set-up and winter sections, 8 questions, and links from 11 barrier guides that never linked to it. Compare late January 2027.

**Sign and speed bump articles corrected (Harold approved, 2026-12-28).** Unsourced years of service removed from seven articles, wrong sign codes and sheeting
claims fixed, speed bump guide rewritten to match our product sizes.

**Missed lifespan figures removed (Harold approved, 2026-12-28).** Barricades for sale, steel barricades, plastic vs concrete jersey, construction cones and custom
cones. Earlier passes missed them because tables use "yr" and "yrs". Search for yr, yrs, year, season and month when checking.

**Five low-click articles improved (Harold approved, 2026-12-28).** Rewritten: traffic barrels, safety cones, concrete barriers. Light additions: road barricades, parade
barricades (both rebuilt Dec 26, so their Dec numbers show the old versions). Baseline Nov 28 to Dec 26 (views, clicks, position): barrels 917, 3, 9.9; safety cones
536, 0, 18.0; concrete 671, 3, 18.6; road barricades 1,193, 3, 15.5; parade 312, 0, 14.3. At least 109 barrel views are a flagger test question, so judge barrels
on buyer searches. Compare in late January.

**Every article has its own photo (Harold asked, 2026-12-28).** All 116 articles now carry a unique, licensed photo on the blog cards, the article page and link
previews; before, 106 had none, 4 shared one and one loaded an image from another company's site. The build now fails on a missing or repeated photo, and the daily post
playbook covers sourcing. Dates were not changed, since the text did not.

**Homepage headline and search listing, header, three guides (2026-12-28).** Old headline "Crowd control barricades and water-filled barriers for sale" left out
the words Google shows the homepage for. Nov 29 to Dec 27 (views, position): traffic control barricades 25, 31.4; traffic barricades for sale 22, 27.5; wholesale
barricades 16, 17.3; "where can i buy traffic control barricades in bulk..." 14, 8.7; traffic control supplies 11, 15.2. Homepage clicks across listed queries: 1.
Headline, title, description, first paragraph and one FAQ now use them. Header bar made solid and automatic hyphens removed from all headings.
Rewritten: delineators (623 views, 4 clicks, position 13.7), pedestrian signs (606, 6, 19.0; had wrong sign codes), event barricades (193, 3, 24.6). Compare late January.

**New logo (Harold chose the TCS lettermark, 2026-12-28).** The old file said "Traffic Control Rental" and was the tab icon and the logo in structured data. Now in the
header, footer, tab icon, default link preview and structured data (same URL as before). Files are in public/brand/. Logo orange #ff5a00, dark #141c26.

## 2026-12-29: daily review
- Leads: one new (Dec 28), police department, 100 powder-coated steel barricades in orange, needed ASAP. Source direct or unknown; landed on the powder-coated product page.
- Search Console Dec 21 to 27 vs Dec 14 to 20: 28 clicks (31), 7,817 impressions (5,601). AI features plus Discover, last 7 days: 3 clicks.
- /crowd-control-barricades 145 views, position 39.2; /water-filled-barriers 136, 52.6; /wholesale 44, 9.2; parade guide 97, 11.8; road barricades 301, 10.8. All 0 clicks.
- Web search stand-in: not listed for bulk municipal barricades or indoor terminal barricades.
- Crawl: 261 URLs clean. Published /blog/terminal-construction-area-barricades. Homepage Shop by category redesigned with photos (PR 37).
- Open: airport barricades guide has unverified FAA figures.

## 2026-12-30: daily review
- Leads: none new. The Dec 28 request (100 orange powder-coated barricades) has no reply visible in Gmail.
- Search Console Dec 22 to 28 vs Dec 15 to 21: 23 clicks (40), 8,124 impressions (5,822). Christmas week. Dec 28: 7 clicks, 1,509 impressions, the most in the 28-day window.
- Homepage 3 clicks, 68 views, position 17.3. /crowd-control-barricades 143, 37.8. /water-filled-barriers 141, 52.8. "crowd control barricades" 50.8.
- Google AI features plus Discover: no clicks on the five most-shown pages; taper length guide 31 views, orange cone meaning 64.
- Web search stand-in: not listed for orange powder-coated barricades (Zoro, Tapco, Global Industrial listed) or for town barricade stock. Orange is a standard color at two makers.
- Crawl: 262 URLs clean. Published /blog/town-barricade-inventory.

## 2026-12-31: daily review
- Leads: none new. The Dec 28 request still has no reply visible in Gmail.
- Search Console Dec 23 to 29 vs Dec 16 to 22: 28 clicks (40), 8,387 impressions (6,376). Dec 29: 11 clicks, 1,725 impressions, the most impressions in the 28-day window.
- Homepage 7 clicks, 92 impressions, position 14.4. /crowd-control-barricades 38.8, /water-filled-barriers 52.8. "parade barricades" 19.4, "parade barricade" 17.4.
- Google AI features plus Discover: 4 clicks (blue cones, traffic barrels, Type 2 barricade, about page).
- Web search stand-in: not listed for "where to buy water filled barriers" (mostly UK and Australian suppliers) or "how to store and stack steel crowd control barricades" (Uline, Zoro, Tapco, Crowd Control Warehouse); our article went up the same day.
- Crawl: 263 URLs clean. Published /blog/steel-barricade-storage. steel-barricades-guide storage section conflicts with it and has unsourced trailer counts.

**Catalog expansion (approved by Harold 2027-01-01).** 35 new product pages and two new categories (tarps and sheeting; rope, cable and tie-downs), plus more sizes and colors on 13 existing products. No supplier names, brands or part numbers on the site.

## 2027-01-01: daily review
- Leads: none new. The Dec 28 request still has no reply visible in Gmail.
- Search Console Dec 24 to 30 vs Dec 17 to 23: 37 clicks (42), 8,824 impressions (6,716). Dec 30: 14 clicks, the most in the 28-day window. Google's own email: 120 clicks in 28 days.
- Homepage 9 clicks, 122 views, position 17.4. /crowd-control-barricades 196, 38.0. /water-filled-barriers 184, 52.8. "parade barricades" 19.3. "water-filled barricades vs plastic jersey barriers" 6.0.
- Google AI features plus Discover: 2 clicks on the traffic barrels guide among the five most-shown pages; taper length guide 103 views.
- Web search stand-in: not listed for flat or bridge feet (article went up the same day) or for bulk powder-coated barricades (Crowd Control Warehouse, Traffic Cones For Less, Zoro).
- Crawl: 264 URLs clean. Published /blog/barricade-feet-flat-or-bridge. Older pages say bridge feet stick out further; published widths are often close.
- Changed (approved): powder-coated barricade page now names orange and the other colors; foot wording corrected on the category page, bridge feet product and event guide; unsourced stack and trailer counts removed from steel-barricades-guide.
