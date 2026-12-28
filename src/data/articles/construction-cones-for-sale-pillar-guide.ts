import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "construction cones for sale" (~5K/mo, High comp, $6.48 bid).
 * Pillar guide structure: covers every angle a buyer might want — sizes,
 * accessories, quantities, logistics, lifecycle — and links out to the
 * narrower commercial pieces.
 */
export const articleConstructionConesForSalePillarGuide: Article = {
  slug: 'construction-cones-for-sale-pillar-guide',
  title: 'Construction Cones for Sale: The 2026 Contractor Buying Pillar Guide',
  excerpt:
    'A complete guide to buying construction cones in 2026 — sizes, reflective grades, cone weights, accessories, order quantities, storage, and the upsells contractors should and should not pay for.',
  metaDescription:
    'Buying construction cones in 2026? Pillar guide covers sizes, reflective grades, cone weights, order quantities, accessories, storage, and what to skip.',
  primaryKeyword: 'construction cones for sale',
  secondaryKeywords: [
    'construction cones',
    'buy construction cones',
    'orange construction cones for sale',
    'bulk construction cones',
    'construction cone accessories',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-19',
  dateModified: '2026-12-28',
  readMinutes: 9,
  heroImage: '/photos/blog/construction-cones-for-sale-pillar-guide.webp',
  heroAlt: 'Orange cone outside a fenced construction site with an excavator',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Construction cones are the most-bought, most-replaced, and most-overlooked piece of traffic-control gear. ',
      h('strong', null, 'Buy for the closures you run at the same time, plus spares, not for a round number.'),
      ' Get the spec wrong and an inspector can make you swap the cones; over-spec and you overspend. Below is the complete buying playbook (every spec choice, every accessory, every order quantity) written for contractors who do not have a procurement team.',
    ),

    h('h2', null, '1. Pick a size before anything else'),
    h(
      'p',
      null,
      'The MUTCD sets minimum cone height by road type and time of day (Section 6K.03 in the 11th edition). Its figure treats 40 mph and below as low speed and 45 mph and above as high speed.',
    ),
    h(
      'div',
      { className: 'overflow-x-auto my-4' },
      h(
        'table',
        { className: 'min-w-full text-sm border-collapse' },
        h(
          'thead',
          null,
          h('tr', null,
            h('th', { className: 'text-left p-2 border-b' }, 'Height'),
            h('th', { className: 'text-left p-2 border-b' }, 'Day use'),
            h('th', { className: 'text-left p-2 border-b' }, 'Night use'),
            h('th', { className: 'text-left p-2 border-b' }, 'Best for'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, '12 in'), h('td', { className: 'p-2' }, 'Not on public roads'), h('td', { className: 'p-2' }, 'Not on public roads'), h('td', { className: 'p-2' }, 'Warehouse hazard marking')),
          h('tr', null, h('td', { className: 'p-2' }, '18 in'), h('td', { className: 'p-2' }, 'Low-speed roads'), h('td', { className: 'p-2' }, 'Not on public roads'), h('td', { className: 'p-2' }, 'Parking lots, valet, low-speed daytime work')),
          h('tr', null, h('td', { className: 'p-2' }, '28 in'), h('td', { className: 'p-2' }, 'Any speed'), h('td', { className: 'p-2' }, 'Any speed'), h('td', { className: 'p-2' }, 'General roadway work')),
          h('tr', null, h('td', { className: 'p-2' }, '36 in'), h('td', { className: 'p-2' }, 'Any speed'), h('td', { className: 'p-2' }, 'Any speed'), h('td', { className: 'p-2' }, 'Optional upgrade for highway and night work')),
        ),
      ),
    ),

    h('h2', null, '2. Reflective collar grade'),
    h(
      'p',
      null,
      'Cones used at night must be retroreflective or lighted. For cones from 28 to 36 inches, the MUTCD pattern is a 6-inch white band 3 to 4 inches from the top, plus a 4-inch white band about 2 inches below it. The MUTCD does not name an ASTM sheeting type for cones, but many project specs call for Type IV high-intensity prismatic or better, so check the spec.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'No collar or single 4-in collar:'), ' Fine for daytime work. Does not match the MUTCD night pattern.'),
      h('li', null, h('strong', null, 'Single 6-in collar:'), ' More visible than a 4-in collar, but still one band short of the MUTCD night pattern.'),
      h('li', null, h('strong', null, 'Double collar (6 + 4 in):'), ' The MUTCD pattern for night use on 28 to 36 in cones, at any speed. The contractor default.'),
      h('li', null, h('strong', null, 'Diamond-grade fluorescent:'), ' Brighter than Type IV. Worth it if your crew does a lot of night or low-visibility work.'),
    ),

    h('h2', null, '3. Cone weight and shape'),
    h(
      'p',
      null,
      'The MUTCD sets no weight for cones, so this is a practical choice. Cone weight decides whether your cones stay upright when a tractor-trailer passes at highway speed.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, '5.5 lb and lighter:'), ' Indoor, event and sheltered lot use. Easily moved by wind and passing trucks.'),
      h('li', null, h('strong', null, '7 lb cones:'), ' Practical starting point for roadway work, best on lower-speed roads.'),
      h('li', null, h('strong', null, '10 lb cones:'), ' A common contractor choice for highway work.'),
      h('li', null, h('strong', null, '12 lb and heavier:'), ' Bridge decks, exposed-corridor highway, very-high-speed work.'),
    ),
    h(
      'p',
      null,
      'Cones that nest save storage space. Look for "stackable" or "nestable" in the spec sheet.',
    ),

    h('h2', null, '4. Material: PVC vs. TPE rubber'),
    h(
      'p',
      null,
      'Most cones sold in the US are PVC. The premium upgrade is TPE rubber (thermoplastic elastomer). Differences:',
    ),
    h(
      'div',
      { className: 'overflow-x-auto my-4' },
      h(
        'table',
        { className: 'min-w-full text-sm border-collapse' },
        h(
          'thead',
          null,
          h('tr', null,
            h('th', { className: 'text-left p-2 border-b' }, 'Property'),
            h('th', { className: 'text-left p-2 border-b' }, 'Virgin PVC'),
            h('th', { className: 'text-left p-2 border-b' }, 'TPE rubber'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Cold tolerance'), h('td', { className: 'p-2' }, 'Gets stiff and can crack in hard cold'), h('td', { className: 'p-2' }, 'Stays more flexible in the cold')),
          h('tr', null, h('td', { className: 'p-2' }, 'Run-over behavior'), h('td', { className: 'p-2' }, 'Cracks or breaks'), h('td', { className: 'p-2' }, 'Pops back up')),
          h('tr', null, h('td', { className: 'p-2' }, 'Wear'), h('td', { className: 'p-2' }, 'Fades and cracks sooner'), h('td', { className: 'p-2' }, 'Takes more hits before it cracks')),
          h('tr', null, h('td', { className: 'p-2' }, 'Color'), h('td', { className: 'p-2' }, 'Fades in the sun'), h('td', { className: 'p-2' }, 'Also fades in the sun; ask about UV protection')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'For any crew working near live traffic, TPE is the better choice because it takes more knocks before it cracks. Whatever the material, replace a cone when the orange looks pale, the body is cracked, or the bands look dull at night.',
    ),

    h('h2', null, '5. Accessories worth buying with the cones'),
    h(
      'p',
      null,
      'Order these in the same PO so you are not paying to ship a single cone bar later.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Cone bars (retro-reflective).'), ' 4-ft or 6-ft bars that snap between two cones. Useful for pedestrian channelization or marking a blocked sidewalk.'),
      h('li', null, h('strong', null, 'Cone-mount lights.'), ' Battery LED flashers for nighttime. Pick steady-burn for tapers, flashing for hazard markers. See the ',
        h('a', { href: '/blog/traffic-cone-lights-guide' }, 'cone lights guide'),
        ' for models that survive the abuse.',
      ),
      h('li', null, h('strong', null, 'Cone-mounted signs.'), ' "ROAD WORK AHEAD," "FLAGGER," "SIDEWALK CLOSED" plates that slot onto the cone tip. Lighter than full sign stands but only visible at short range.'),
      h('li', null, h('strong', null, 'Storage rack.'), ' Wall or truck-bed mount that holds 20–50 cones vertical and dry.'),
      h('li', null, h('strong', null, 'Replacement bases.'), ' Don\'t throw out a cracked-base cone. On two-piece cones, ask whether the base is sold separately.'),
    ),

    h('h2', null, '6. Order quantity'),
    h(
      'p',
      null,
      'Pallet counts differ by maker, height and weight. Published counts for 28-inch cones run from about 100 to more than 300 per pallet, so ask for the count on the exact cone. Then add spares for cones that are hit, lost or faded.',
    ),

    h('h2', null, '7. Storage and inventory management'),
    h(
      'p',
      null,
      'Sunlight fades fluorescent orange, so keep cones out of the sun between jobs. Stack cones upright, indoors or under cover, base-down, in a cone rack. Don\'t stack horizontal — the cone walls flatten and the collars warp.',
    ),
    h(
      'p',
      null,
      'Inventory the cones at the start and end of every season. Retire any cone with: visibly faded orange, peeled or cracked reflective sheeting, cracked body, or a base that no longer sits flat. A retired cone can still serve in your yard for parking spots, just not on a roadway.',
    ),

    h('h2', null, '8. Bigger work zones need more than cones'),
    h(
      'p',
      null,
      'Cones channelize. They do not protect. If you need physical separation between traffic and a work crew on foot, scale up to:',
    ),
    h(
      'ul',
      null,
      h('li', null,
        h('a', { href: '/blog/water-filled-barriers-buying-guide' }, 'Water-filled barriers'),
        ' for medium-duration closures.',
      ),
      h('li', null,
        h('a', { href: '/blog/jersey-barriers-for-sale-near-me' }, 'Jersey barriers (concrete)'),
        ' for long-duration closures and crash protection.',
      ),
      h('li', null,
        h('a', { href: '/blog/traffic-barrels-buying-guide' }, 'Traffic drums (barrels)'),
        ' for higher visibility on taper sections.',
      ),
    ),

    h('h2', null, '9. What to skip'),
    h(
      'p',
      null,
      'Marketing the cone industry would like you to pay for and what is actually worth it:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Skip: '), '"smart" cones with Bluetooth telemetry. The use case for a small contractor does not exist yet.'),
      h('li', null, h('strong', null, 'Skip: '), 'color-matched custom plastic (non-orange). Custom imprint on the collar is fine; non-orange body is not MUTCD-compliant.'),
      h('li', null, h('strong', null, 'Skip: '), '"theft-resistant" cones. A sharpie and your DOT number does the same job.'),
      h('li', null, h('strong', null, 'Worth it: '), 'TPE rubber upgrade, double-collar spec, 10 lb cones, cone-mount lights for night work.'),
    ),

    h('h2', null, 'Where to start'),
    h(
      'p',
      null,
      'For most new contractors, a practical first order is 50 × 28-inch double-collar TPE cones weighing about 10 lb, plus 12 × 36-inch for higher-speed jobs, plus 12 cone-mount lights and a truck-bed rack. Check the cone line in each project spec before you use the set on a DOT job. The full size range is in the ',
      h('a', { href: '/traffic-cones-for-sale' }, 'cone catalog'),
      '.',
    ),
  ),
  faqs: [
    {
      q: 'What is the minimum construction cone spec that is legal for road work?',
      a: 'It depends on the road and the time of day. MUTCD Section 6K.03 sets 18 inches for daytime work on low-speed roads and 28 inches for freeways, other high-speed roads, and all night use. Cones must be predominantly orange, and at night they must be retroreflective or lighted. A 28-inch cone with a 6-inch and a 4-inch white band meets the height and band rules for any road. Agencies can ask for more, so check the project spec.',
    },
    {
      q: 'How many construction cones come in a bulk case?',
      a: 'It varies by maker, height and weight. Published pallet counts for 28-inch cones run from about 100 to more than 300. Ask for the count on the exact cone.',
    },
    {
      q: 'Are there construction cones rated for highway speeds above 65 mph?',
      a: 'The MUTCD has no separate cone size for very high speeds. Its minimum for any freeway or high-speed road is 28 inches. Many contractors choose 36-inch cones weighing about 12 lb there, and use drums or crash-tested barriers where the plan calls for them.',
    },
    {
      q: 'Can I get custom-imprinted construction cones?',
      a: 'Yes — most suppliers will hot-stamp or screen-print your company name or logo on the cone collar at orders of 100+ units. Ask the supplier for the lead time on printed cones.',
    },
    {
      q: 'Should I buy used construction cones at auction?',
      a: 'Only if you can inspect the lot. At surplus municipal auctions (GovDeals, Municibid), expect to reject some of the lot for faded color, cracked bodies, or worn sheeting.',
    },
    {
      q: 'What happens if I show up on a state DOT job with the wrong cones?',
      a: 'The inspector can have you swap the cones before work continues. Repeated problems can affect your standing with the agency.',
    },
  ],
  relatedProducts: [
    { label: 'Traffic Cones (Full Catalog)', path: '/traffic-cones-for-sale' },
    { label: 'Cone Lights & Beacons', path: '/traffic-cones-for-sale' },
    { label: 'Drums & Channelizers', path: '/channelizing-drums' },
    { label: 'Request a Bulk Cone Quote', path: '/contact' },
  ],
  relatedArticles: [
    'road-cones-for-sale-buying-guide',
    'orange-construction-cones-guide',
    'traffic-cones-for-sale-buying-guide',
  ],
}
