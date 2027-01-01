import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "steel barricades" (~500/mo, High comp, $41.91 bid).
 * Decision-tree format: walks the buyer through steel vs. aluminum vs.
 * plastic depending on use, climate, and storage.
 */
export const articleSteelBarricadesGuide: Article = {
  slug: 'steel-barricades-guide',
  title: 'Steel Barricades: When the Heavier Option Pays Back',
  excerpt:
    'Steel barricades usually weigh more than plastic. They also hold up better to rough handling and do not turn brittle in the sun. Here is the decision tree on when steel is the right buy.',
  metaDescription:
    'Steel barricades vs aluminum and plastic — weight, rust, wear signs, and the decision tree for when steel is the right purchase.',
  primaryKeyword: 'steel barricades',
  secondaryKeywords: [
    'steel barricade',
    'metal barricades',
    'galvanized barricades',
    'steel crowd control barriers',
    'steel pedestrian barricades',
    'bike rack barricades',
  ],
  targetVolume: 500,
  datePublished: '2026-05-11',
  dateModified: '2027-01-01',
  readMinutes: 7,
  heroImage: '/photos/blog/steel-barricades-guide.webp',
  heroAlt: 'Steel barricades linked together along a paved plaza',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Steel barricades are the heavyweight choice in the barricade catalog. ',
      h('strong', null, 'Galvanized steel takes rough handling and sun better; plastic is lighter and does not rust.'),
      ' That difference matters most in a few use cases: high-use municipal fleets, event-staging companies, military and federal installations, and any deployment where the barricade will be loaded, unloaded, and abused thousands of times over its life. Here is the decision tree.',
    ),

    h('h2', null, 'The decision tree, top to bottom'),
    h('h3', null, 'Step 1 — How many deploy-days per year?'),
    h(
      'p',
      null,
      'For a few uses a year, plastic is usually enough. If the barricades go out most weeks, steel\'s durability starts to matter more. In between, it depends on what kind of abuse the barricade sees (next step).',
    ),
    h('h3', null, 'Step 2 — What kind of abuse?'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Crowd loading (people leaning, pushing):'), ' Steel handles it without bending. Plastic flexes and develops permanent set after enough cycles.'),
      h('li', null, h('strong', null, 'Vehicle strikes (rare but inevitable on event work):'), ' Galvanized steel barricades typically survive a low-speed nudge with minor cosmetic damage. Plastic units crack or shatter.'),
      h('li', null, h('strong', null, 'Stacking and transport drops:'), ' Steel takes drops; plastic chips at the corners.'),
      h('li', null, h('strong', null, 'Salt-air or chemical exposure:'), ' Galvanized steel resists salt; uncoated steel rusts fast. In coastal areas, only buy hot-dipped galvanized or aluminum.'),
    ),
    h('h3', null, 'Step 3 — Where is it stored?'),
    h(
      'p',
      null,
      'Bare or chipped steel rusts when it is stored outdoors. Steel that was galvanized before welding can rust at the welds. If you cannot store under cover, you are looking at either hot-dipped galvanized steel or anodized aluminum — both hold up far better outdoors.',
    ),
    h('h3', null, 'Step 4 — Indoor or outdoor color requirements?'),
    h(
      'p',
      null,
      'Most steel barricades come in galvanized (silver) or powder-coated finishes. Powder coat lets you specify color (orange, yellow, red, black) but chips over time. Galvanized is bulletproof for outdoor use but reads "construction" rather than "event-clean." For weddings, concerts, hospitality venues — powder-coated black or white is the standard.',
    ),

    h('h2', null, 'Steel barricade subtypes'),
    h('h3', null, 'Bike-rack / pedestrian barricades'),
    h(
      'p',
      null,
      'The most common steel barricade — flat-faced, horizontal-bar rectangles that interlock end-to-end. Typically 42 in tall × 6.5–8 ft long. Used for crowd control at events, queue management, and pedestrian-vehicle separation. Sometimes called "French barriers" or "police barricades." See the ',
      h('a', { href: '/blog/crowd-control-barriers-buying-guide' }, 'crowd-control barriers buying guide'),
      ' for the head-to-head against plastic and aluminum.',
    ),
    h('h3', null, 'A-frame Type I and Type II'),
    h(
      'p',
      null,
      'Steel versions of standard MUTCD Type I and Type II construction barricades. Heavier and more durable than plastic A-frames; same reflective sheeting requirements. The right pick for municipal fleets that redeploy daily. The ',
      h('a', { href: '/blog/a-frame-barricades-guide' }, 'A-frame barricades guide'),
      ' has the spec details.',
    ),
    h('h3', null, 'Expandable / accordion'),
    h(
      'p',
      null,
      'Hinged steel barricades that fold compact for storage and stretch to 6–12 ft when deployed. Heavier than aluminum versions but more durable on the hinges. See the ',
      h('a', { href: '/blog/expandable-barricade-guide' }, 'expandable barricade guide'),
      '.',
    ),
    h('h3', null, 'Heavy industrial / blast'),
    h(
      'p',
      null,
      'Specialty steel barricades used at federal facilities, military bases, and high-security venues. Reinforced rails, deep base plates, sometimes anchored to the ground. Out of scope for most contractor and event buyers — typically procured directly from manufacturers.',
    ),

    h('h2', null, 'How each material wears'),
    h(
      'p',
      null,
      'No one can give a reliable number of years for a barricade, because storage and handling decide it. What you can compare is how each material holds up and what to look for on a pedestrian or bike-rack panel:',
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
          h(
            'tr',
            null,
            h('th', { className: 'text-left p-2 border-b' }, 'Material'),
            h('th', { className: 'text-left p-2 border-b' }, 'Strong points'),
            h('th', { className: 'text-left p-2 border-b' }, 'Check for'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Plastic'), h('td', { className: 'p-2' }, 'Does not rust, light to carry'), h('td', { className: 'p-2' }, 'Cracks, pale or brittle areas, broken connectors')),
          h('tr', null, h('td', { className: 'p-2' }, 'Aluminum'), h('td', { className: 'p-2' }, 'Does not rust, lighter than steel'), h('td', { className: 'p-2' }, 'Dents, bent tubes, cracked welds')),
          h('tr', null, h('td', { className: 'p-2' }, 'Steel (galvanized)'), h('td', { className: 'p-2' }, 'Takes knocks, zinc coating protects the steel'), h('td', { className: 'p-2' }, 'Rust at welds and deep scratches, bent feet')),
          h('tr', null, h('td', { className: 'p-2' }, 'Steel (powder-coat)'), h('td', { className: 'p-2' }, 'Takes knocks, comes in colors'), h('td', { className: 'p-2' }, 'Chips with rust under the finish')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'For high-use buyers, galvanized steel is usually the strongest choice because it takes rough handling and resists rust. Plastic suits lighter use and crews that need less weight to carry. Pull any panel with a cracked weld, a sharp edge or hooks that no longer lock.',
    ),

    h('h2', null, 'Galvanized vs. powder-coated — pick one'),
    h(
      'p',
      null,
      'Galvanized steel is dipped in molten zinc — the coating is bonded into the metal surface and protects the steel from rust for a long time. Powder-coated steel has a baked-on plastic finish — pretty, color-customizable, but chips and exposes raw steel to weather over time. The rule of thumb: outdoor / heavy-use → galvanized. Indoor / hospitality / color-matched → powder coat. Many event-staging companies own both fleets for different jobs.',
    ),

    h('h2', null, 'Storage and handling — the part people forget'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Flat or upright both work.'), ' Take loose feet off first and strap the stack so it cannot tip. Ask the maker how many panels of your model can go in one stack.'),
      h('li', null, h('strong', null, 'Let panels dry and keep them off the ground.'), ' Water trapped between galvanized panels leaves a white powder.'),
      h('li', null, h('strong', null, 'Plan trucks by weight as well as space.'), ' Thirty panels at 45 lb weigh 1,350 lb before you add a cart.'),
      h('li', null, h('strong', null, 'Repair or replace.'), ' Bolt-on feet can be swapped. A bent frame or cracked weld needs a qualified welder, and the repaired spot needs its coating restored.'),
      h('li', null, 'The full method is in ', h('a', { href: '/blog/steel-barricade-storage' }, 'how to store, stack and move steel barricades'), '.'),
    ),

    h('h2', null, 'What goes in a steel-barricade kit'),
    h(
      'p',
      null,
      'For a small event-staging or municipal contractor outfitting a working fleet:',
    ),
    h(
      'ul',
      null,
      h('li', null, '30× 8-ft galvanized steel bike-rack barricades'),
      h('li', null, '4× 8-ft steel A-frame Type II construction barricades'),
      h('li', null, 'A barricade cart or rack rated for 30 panels'),
      h('li', null, 'Hot-dip touch-up paint and bolt-replacement kit'),
    ),
    h(
      'p',
      null,
      'The 30 steel panels cover 240 ft of perimeter.',
    ),

    h('h2', null, 'When NOT to buy steel'),
    h(
      'p',
      null,
      'Skip steel if any of these are true: you only use them a few days a year, your storage is exposed coastal air without a galvanized option, your truck capacity is the constraint (steel is heavier per load), or you need crashworthy positive protection on a road work zone (use a crash-tested barrier installed as tested, not steel barricades or untested water-filled units). For roadway use specifically, see the ',
      h('a', { href: '/blog/water-filled-barriers-buying-guide' }, 'water-filled barriers guide'),
      ' instead.',
    ),
  ),
  faqs: [
    {
      q: 'Are steel barricades worth it over plastic?',
      a: 'For buyers who use them often, usually yes. Galvanized steel takes handling and drops without cracking, and sun does not make it brittle. If you use barricades a few times a year, that extra durability goes unused and plastic can be the better choice.',
    },
    {
      q: 'How heavy is a steel barricade?',
      a: 'A standard 8-ft galvanized steel pedestrian / bike-rack barricade weighs about 33–44 lb. A folding Type II barricade with steel legs weighs about 15–19 lb. Security-rated units weigh much more. Plan two-person handling for anything above ~40 lb.',
    },
    {
      q: 'Do steel barricades rust?',
      a: 'Uncoated steel rusts quickly outdoors. Hot-dip galvanized steel resists rust for a long time, though deep scratches and salt shorten that. Powder-coated steel rusts wherever the coating chips and exposes raw metal. For outdoor use, buy galvanized.',
    },
    {
      q: 'Steel vs. aluminum barricades — which is better?',
      a: 'Aluminum is lighter and does not rust. Steel is heavier and takes dents and drops better. For event teams loading and unloading constantly, aluminum is easier on the back; for municipal fleets storing on racks, steel stands up to rough use.',
    },
    {
      q: 'Can I use steel barricades on a road work zone?',
      a: 'Steel Type I, II, and III barricades can be used for road work when the rails and stripes meet MUTCD Section 6K.07: rails 8 to 12 in wide with orange and white retroreflective stripes. Check the project spec for the sheeting type and ballast. Steel pedestrian / bike-rack barricades are not appropriate for vehicle-speed roadway work — they are sized and shaped for crowd control, not traffic channelization.',
    },
    {
      q: 'How long do steel barricades last?',
      a: 'There is no fixed number. Coating, storage and handling decide it. Hot-dip galvanized steel lasts longest outdoors. Powder-coated steel lasts until chips let rust in. Retire a panel when a weld cracks, a foot is bent, or the hooks no longer lock.',
    },
  ],
  relatedProducts: [
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Crowd Control Barriers', path: '/barricades' },
    { label: 'Pedestrian Barriers', path: '/barricades' },
    { label: 'Request a quote', path: '/contact' },
  ],
  relatedArticles: [
    'metal-barricades-buying-guide',
    'crowd-control-barriers-buying-guide',
    'a-frame-barricades-guide',
  ],
}
