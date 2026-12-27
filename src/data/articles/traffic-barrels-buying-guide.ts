import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "traffic barrels" (~5K/mo, High comp 100).
 * Secondary cluster: traffic drums, channelizer drums, MUTCD drums, orange barrels,
 *   construction barrels, plastic drums.
 * Format: FAQ-heavy AEO. The audience searches "what are those orange barrels" so
 * the article opens with the direct definition then unpacks the MUTCD spec, why
 * they replace cones on freeway tapers, and what to buy.
 */
export const articleTrafficBarrelsBuyingGuide: Article = {
  slug: 'traffic-barrels-buying-guide',
  title: 'Traffic Barrels (Channelizer Drums): What They Are, Why DOTs Use Them, and What to Buy',
  excerpt:
    'Traffic barrels, called drums in the MUTCD, are the orange-and-white striped devices that often replace cones on highway tapers. Here is the MUTCD spec, when crews choose them over cones, and what to actually buy.',
  metaDescription:
    'Traffic barrels (MUTCD drums) explained: 36-inch minimum height, 18-inch minimum width, orange and white stripes, drums vs. cones, and what to buy.',
  primaryKeyword: 'traffic barrels',
  secondaryKeywords: [
    'channelizer drums',
    'traffic drums',
    'orange construction barrels',
    'MUTCD drums',
    'plastic traffic drums',
    'highway barrels',
  ],
  targetVolume: 5000,
  datePublished: '2026-04-30',
  dateModified: '2026-12-27',
  readMinutes: 8,
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, 'Traffic barrels'),
      ' are the orange-and-white striped drums you see on highway work zones. The MUTCD calls them ',
      h('strong', null, '"drums"'),
      ' and covers them in Section 6K.06 of the 11th edition. They are wider and more visible than cones, and many agencies and crews prefer them on freeway tapers and long closures. The MUTCD spec: at least 36 in high and 18 in wide, not metal, with at least two orange and two white stripes and an orange stripe on top. Below: the MUTCD spec, where drums outperform cones, and what to buy for highway work.',
    ),

    h('h2', null, 'Quick definition: what is a traffic barrel?'),
    h(
      'p',
      null,
      'A traffic barrel is a vertical channelizing device — an orange plastic drum with reflective stripes — used to mark lane closures, tapers, shoulder closures, and detours. The MUTCD calls them ',
      h('em', null, 'drums'),
      '. They are not vehicle barriers (you cannot stop a car with one) and they are not the same as barricades (Type I/II/III). They are channelizers — they tell drivers where the lane goes, with maximum visibility from a long distance.',
    ),

    h('h2', null, 'The MUTCD spec for traffic barrels'),
    h('h3', null, 'Dimensions'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Height:'), ' 36 inches minimum. Check the project spec, because an agency can ask for more.'),
      h('li', null, h('strong', null, 'Diameter:'), ' 18 inches minimum width.'),
      h('li', null, h('strong', null, 'Base:'), ' separate, weighted (sand-filled or recycled rubber). Common base weights: 25, 30, and 40 lb.'),
    ),
    h('h3', null, 'Color and reflectivity'),
    h(
      'ul',
      null,
      h('li', null, 'Body color: orange, and not made of metal.'),
      h('li', null, 'Stripes: alternating orange and white, with at least two of each and orange at the top. 4 to 6 inches is a common stripe width.'),
      h('li', null, 'Sheeting: many specs name ASTM Type IV high-intensity prismatic or better. Check the project spec for the type.'),
    ),
    h('h3', null, 'Construction'),
    h(
      'ul',
      null,
      h('li', null, 'Body: blow-molded HDPE (high-density polyethylene). Ask for UV-stabilized plastic, which slows fading.'),
      h('li', null, 'Base: separate piece. Most are filled rubber (recycled tire) for impact tolerance; sand-filled bases are heavier but crack on the first hard hit.'),
      h('li', null, 'Top handle: integrated for one-person carry. Handle should NOT extend above the top of the drum (driver visibility).'),
    ),

    h('h2', null, 'Why crews choose barrels over cones on highways'),
    h(
      'p',
      null,
      'Three reasons:',
    ),
    h(
      'ol',
      null,
      h('li', null, h('strong', null, 'Visibility.'), ' A drum is at least 36 inches high and 18 inches wide, so it shows drivers a much larger target than a cone.'),
      h('li', null, h('strong', null, 'Wind resistance.'), ' A drum on a 40 lb base holds its position far better than a 12 lb cone in crosswinds and in the wake of a tractor-trailer.'),
      h('li', null, h('strong', null, 'Hit-and-recover behavior.'), ' Channelizer drums are designed to deform and pop back up after a glancing hit. Cones tend to stay folded once hit. On a long taper, you do not want to send a worker out after every glancing impact.'),
    ),
    h(
      'p',
      null,
      'The MUTCD does not require drums instead of cones at a set speed. Agencies and project specs can, so check your state DOT\'s standard before you plan a taper with cones. See the ',
      h('a', { href: '/blog/mutcd-taper-length-formula' }, 'MUTCD taper length guide'),
      ' for the spacing math.',
    ),

    h('h2', null, 'Barrels vs. cones vs. vertical panels — when to use each'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Device'),
            h('th', { className: 'text-left p-2 border-b' }, 'Height'),
            h('th', { className: 'text-left p-2 border-b' }, 'Night markings'),
            h('th', { className: 'text-left p-2 border-b' }, 'Best for'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, '28-in cone'), h('td', { className: 'p-2' }, '28 in'), h('td', { className: 'p-2' }, '6 in white band over 4 in white band'), h('td', { className: 'p-2' }, 'Low-speed and high-speed roads, day or night')),
          h('tr', null, h('td', { className: 'p-2' }, '36-in cone'), h('td', { className: 'p-2' }, '36 in'), h('td', { className: 'p-2' }, '6 in white band over 4 in white band'), h('td', { className: 'p-2' }, 'Same uses, with more visibility')),
          h('tr', null, h('td', { className: 'p-2' }, 'Channelizer drum'), h('td', { className: 'p-2' }, '36 in or more'), h('td', { className: 'p-2' }, 'At least two orange and two white stripes'), h('td', { className: 'p-2' }, 'Any speed, long closures, freeway tapers')),
          h('tr', null, h('td', { className: 'p-2' }, 'Vertical panel'), h('td', { className: 'p-2' }, '24–36 in'), h('td', { className: 'p-2' }, 'Check the project spec'), h('td', { className: 'p-2' }, 'Narrow areas, urban tapers')),
        ),
      ),
    ),

    h('h2', null, 'How many traffic barrels do you need for a typical highway taper?'),
    h(
      'p',
      null,
      'The formula is the same as for cones: work out the taper length, then divide by the spacing. At 45 mph or more, the MUTCD merging-taper length is ',
      h('em', null, 'L = W × S'),
      ' where W is the offset in feet (typically a 12 ft lane) and S is speed in mph. So a single-lane closure on a 65 mph freeway: L = 12 × 65 = 780 ft of taper. MUTCD guidance (Section 6K.01) is a maximum spacing of 65 ft in that taper, which works out to 13 drums. Along the buffer and activity area the maximum is twice the speed limit, 130 ft, or about 8 drums per 1,000 ft. With a 2,000 ft buffer and activity area, plus a few drums for the downstream taper and spares, a short closure at maximum spacing runs ',
      h('strong', null, 'about 30 to 35 drums'),
      '. For the full math, see the ',
      h('a', { href: '/blog/how-many-cones-for-lane-closure' }, 'cone-count guide'),
      '. The calculation is identical for drums. Tighter spacing raises the count.',
    ),

    h('h2', null, 'Buying tips for contractors'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Match the base to the road.'), ' One drum maker recommends 25 lb at 45 mph and under, and 35 to 40 lb above 45 mph. Follow the instructions for your exact drum.'),
      h('li', null, h('strong', null, 'Recycled rubber base over sand-filled.'), ' Rubber survives being driven over once or twice; sand-filled cracks immediately and dumps sand on the highway.'),
      h('li', null, h('strong', null, 'ASTM Type V (diamond-grade) sheeting'), ' if the project spec names it or much of your work runs at night. Type IV is a common choice elsewhere.'),
      h('li', null, h('strong', null, 'Stack-friendly design.'), ' Body and base separate so 25 drums fit on a half-pallet (vs barrel-shaped lawn drums that stack one per cubic foot).'),
      h('li', null, h('strong', null, 'Ask for the crash-test documentation'), ' (NCHRP 350 or MASH). It shows how the drum behaves when hit, and many project specs ask for it. It does not mean the drum stops a vehicle.'),
    ),

    h('h2', null, 'Common drum configurations'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Standard 36-in drum:'), ' 25 or 30 lb base, Type IV sheeting.'),
      h('li', null, h('strong', null, '36-in drum, heavier base:'), ' 40 lb rubber base, Type IV sheeting.'),
      h('li', null, h('strong', null, '42-in drum:'), ' 40 lb rubber base, Type V sheeting.'),
      h('li', null, h('strong', null, 'Refurbished / used drums'), ' from municipal surplus auctions: condition is variable.'),
    ),
    h(
      'p',
      null,
      'Practical first-buy for a contractor doing a mix of arterial and freeway work: 30 standard drums (40 lb base, Type IV) and 15 taller drums (42-in, 40 lb base, Type V).',
    ),

    h('h2', null, 'Common failure modes'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Faded orange.'), ' Sunlight fades the body. Faded drums look pink and fail visibility checks.'),
      h('li', null, h('strong', null, 'Peeling reflective stripe.'), ' Sheeting can lift at the seams with weather and hits. A drum with peeling stripes is hard to see at night.'),
      h('li', null, h('strong', null, 'Cracked base.'), ' Sand-filled bases crack on the first impact. Rubber bases handle multiple hits but eventually loosen.'),
      h('li', null, h('strong', null, 'Body separation.'), ' If you store drums upright in a warm yard, the bodies can warp. Store nested or hung from a wall hook.'),
    ),
  ),
  faqs: [
    {
      q: 'What are those orange and white striped barrels on the highway called?',
      a: 'The MUTCD calls them "drums." People also say "channelizer drums," "traffic barrels," or "construction barrels." They are plastic drums at least 36 inches high with alternating orange and white reflective stripes, used to mark lane closures, tapers, and detours.',
    },
    {
      q: 'What is the difference between a traffic barrel and a traffic cone?',
      a: 'A barrel (channelizer drum) is wider (at least 18 in), stands at least 36 in high, and has a heavier base (25–40 lb, against 7–12 lb for a whole cone). The MUTCD allows cones of 28 in or taller on high-speed roads, but many agencies and crews prefer drums on freeway tapers and long closures. Check the project spec.',
    },
    {
      q: 'How tall is a traffic barrel?',
      a: '36 inches is the MUTCD minimum. Agencies can ask for taller drums, so check the project spec.',
    },
    {
      q: 'Why are traffic barrels orange?',
      a: 'Orange has strong contrast against typical roadway backgrounds (asphalt, concrete, grass), and drivers associate it with work zones. The white stripes increase visibility at night when headlights catch the reflective sheeting.',
    },
    {
      q: 'What base weight and sheeting should I order for traffic barrels?',
      a: 'Common bases are 25, 30 and 40 lb. One drum maker recommends 25 lb at 45 mph and under, and 35 to 40 lb above 45 mph. Follow the instructions for your exact drum. For sheeting type and drum height, check the project spec.',
    },
    {
      q: 'Are traffic barrels and channelizer drums the same thing?',
      a: 'Yes. "Drum" is the MUTCD name; "traffic barrel" is the term many people search for. Other synonyms: channelizer drum, construction barrel, orange barrel, highway drum, plastic drum. They all refer to the same orange-and-white striped channelizing device.',
    },
  ],
  relatedProducts: [
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Arrow Boards', path: '/arrow-boards' },
  ],
  relatedArticles: [
    'mutcd-taper-length-formula',
    'how-many-cones-for-lane-closure',
    'road-cones-vs-traffic-cones',
  ],
}
