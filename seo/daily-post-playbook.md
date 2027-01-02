# Daily post playbook

One article a day for the people who buy from us: event producers, facilities teams, schools, churches, towns and
contractors. Each post is there to inform the reader, not to sell.

## Rules

- **No prices.** No dollar figures for products, rental, freight or labor, and no "starting at". We sell by quote.
- **One question per post.** If an existing article answers it, improve that article instead. No new general cone guides:
  the blog has about 48 that overlap.
- **Answer first.** The first paragraph answers the question in 2 or 3 sentences that make sense if quoted alone.
- **Check every fact.** Read an official or manufacturer page the same day. Link national sources; do not name or link cities. No invented
  statistics, customers, projects, quotes or experience. Product facts come from `src/data/catalog.ts` only.
- **No locations.** No states, cities, counties, roads or state agencies. National standards (MUTCD, OSHA, ADA, FAA) are fine.
  Say "check with your town" or "your state DOT" instead.
- **No promises and no pitch.** Nothing about delivery speed, stock, turnaround, discounts, guarantees or why to buy from
  us. The quote form and two calls to action are added to every article automatically (`src/components/buyer/ArticleCta.tsx`).
  Check that the middle one fits the topic, and add a topic there if it doesn't. In the text itself, one plain sentence may
  point to the form (`#quote`) where a reader would naturally be ready, such as after a count or a layout. Say plainly when borrowing or renting is the better choice.
- Steel crowd barricades are for pedestrians. Never present them as a way to stop or direct vehicles.
- Plain words, short sentences, a real worked example, one table if it helps. 700 to 1,300 words.
- No customer or lead names.
- **Every post needs its own photo.** A real, professional photo that shows the topic; never a drawing, a generated image or
  one another article uses (the build fails on a missing or repeated photo). Use Pexels or Unsplash licenses, look at the
  photo before using it, and skip ones with recognizable places, logos or a person as the main subject. Files: crop to 16:9
  as `public/photos/blog/<slug>.webp` (1200x675) and `<slug>-640.webp` (640x360), set `heroImage` and a plain `heroAlt`
  that says what the photo shows, and add the source to `docs/photo-credits.md`. Pexels files download from
  `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&w=1600`. Unused ones already looked at:
  35138560 and 37772239 (airport terminals), 19760978 (school bus), 17467601 (fairground), 41346950 (race start),
  31903677 (street work barrier, maker logo on sign), 34862849 (stacked steel barricades).
  Do not use 37772239 or 4064147: both show an airport's name.

## Steps

Check rules against `seo/standards-facts.md` first; add to it when you verify something new.

1. Take the first unchecked topic below, unless a new quote request or Search Console query points to a better one.
2. Search the existing slugs and titles for overlap. Look up the keyword in `seo/keywords.json`. Volumes there are broad
   buckets; topics without a listed keyword are chosen from buyer questions.
3. Write `src/data/articles/<slug>.ts` (model: `street-closure-for-event-barricades.ts`) and add it at the top of the
   `articles` array. Title under 60 characters where possible, meta description under 160.
4. Link to 1 or 2 products, 1 category or solution page, 1 tool and 2 or 3 related articles. Add a link to the new post
   from one older article on a nearby topic.
5. `npm run build` (fails on a missing quote form, call to action or photo, a price, a location, a delivery promise or a broken link), then look at the page on desktop and phone.
   Commit the updated `public/rss.xml` with a new post.
6. Check the topic off here with the date and slug.

## Topics

- [x] How do I close a street for an event? (churches, schools, civic groups) 2026-12-26 `street-closure-for-event-barricades`
- [x] How do I lay out a queue line with barricades? (event producers, venues) 2026-12-27 `event-queue-line-barricade-layout`
- [x] What does a graduation or game day crowd plan need? (schools) 2026-12-28 `graduation-game-day-crowd-plan`
- [x] How do I block off an area inside an airport, station or terminal project? (facilities contractors) 2026-12-29 `terminal-construction-area-barricades`
- [x] What should a town keep in its barricade inventory? (public works) 2026-12-30 `town-barricade-inventory`
- [x] How do I store, stack and move steel barricades? (all owners) 2026-12-31 `steel-barricade-storage`
- [x] Flat feet or bridge feet: which barricade base is right? (event, city sidewalks) 2027-01-01 `barricade-feet-flat-or-bridge`
- [x] How do I keep a pedestrian detour accessible around sidewalk work? (contractors) 2027-01-02 `accessible-pedestrian-detour-sidewalk-work`
- [ ] How much does a filled water barrier weigh, and how do I fill and drain it? (contractors)
- [ ] Can I use water-filled barriers in freezing weather? (contractors)
- [ ] How do I plan a church festival or carnival layout? (churches)
- [ ] How do I set up a school pickup and drop-off lane? (schools)
- [ ] What fence does a construction site need along a sidewalk? (contractors)
- [ ] How do I plan barricades for a 5K or road race? (race directors, towns)
- [ ] What should a barricade purchase order or bid spec say? (towns, schools)
- [ ] Hot-dip galvanized, pre-galvanized or powder-coated: which finish lasts outdoors? (all)
- [ ] How do I receive a freight delivery of barricades without a loading dock? (all)
- [ ] How do I control access to a loading dock or gate? (facilities)
- [ ] How do I set up a farmers market street layout? (towns, market managers)
- [ ] How do I separate cars and people in a parking lot event? (churches, dealerships, schools)
