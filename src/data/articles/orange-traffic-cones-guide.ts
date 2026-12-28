import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "orange traffic cones" (~5K/mo, High comp).
 * Definitional / what-is structure. Explains WHY orange, what the MUTCD says,
 * and which orange-cone variant to buy for which job.
 */
export const articleOrangeTrafficConesGuide: Article = {
  slug: 'orange-traffic-cones-guide',
  title: 'Orange Traffic Cones: What They Are, Why They Exist, and Which One to Buy',
  excerpt:
    'Orange traffic cones are the default channelizing device in U.S. work zones — but the right height and reflective bands depend on speed and time of day. Here is what the color means, what to buy, and what to skip.',
  metaDescription:
    'Why are traffic cones orange? Buying guide for MUTCD-compliant orange traffic cones by height, cone weight, and reflective grade, plus a starter kit list.',
  primaryKeyword: 'orange traffic cones',
  secondaryKeywords: [
    'orange cones',
    'orange safety cones',
    'orange road cones',
    'orange construction cones',
    'safety cone orange',
    'orange cones for sale',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-13',
  dateModified: '2026-12-27',
  readMinutes: 7,
  heroImage: '/photos/blog/orange-traffic-cones-guide.webp',
  heroAlt: 'Orange traffic cone with white reflective collars beside a wall',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'An orange traffic cone is a fluorescent-orange channelizing device — usually PVC with a rubber base — used to mark hazards, close lanes, and route traffic around work zones. ',
      h('strong', null, 'The orange is not aesthetic; it is the work-zone color set by the MUTCD.'),
      ' Any cone you see on a U.S. road work zone is orange because the Manual on Uniform Traffic Control Devices says it has to be. Below: what the spec actually requires, which orange cones meet it, and what to buy for a typical contractor truck.',
    ),

    h('h2', null, 'Why orange? (And why the color is non-optional)'),
    h(
      'p',
      null,
      'The MUTCD requires cones used in work zones to be predominantly orange. Fluorescent orange sits at the high-contrast end of the visible spectrum against the three backgrounds a driver scans — gray concrete, black asphalt, green/brown shoulder — and stays visible through dusk and low-sun glare. Substitute colors (yellow, red, green, blue) exist for private-property work but do not meet that rule in a road work zone.',
    ),
    h(
      'p',
      null,
      'You may also see fluorescent ',
      h('strong', null, 'pink'),
      ' at incident scenes run by fire, EMS, and police. Planned construction stays orange, so most contractors will never need pink cones.',
    ),

    h('h2', null, 'What makes a cone "MUTCD orange"'),
    h(
      'p',
      null,
      'Two things to check:',
    ),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Color.'),
        ' The cone has to be predominantly orange. Most road cones are fluorescent orange because it stands out by day. A cone that has faded toward pink is harder to see and should be replaced.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Reflective bands.'),
        ' For night use the cone must be retroreflective or lighted. On 28 to 36 inch cones the MUTCD (Section 6K.03) calls for a 6-inch white band 3 to 4 inches from the top and a 4-inch white band about 2 inches below it. It does not name a sheeting type, so check the project spec.',
      ),
    ),

    h('h2', null, 'Orange cone heights — what each one is actually for'),
    h(
      'div',
      { className: 'overflow-x-auto my-4' },
      h(
        'table',
        { className: 'min-w-full text-sm border-collapse' },
        h(
          'thead',
          null,
          h('tr', null, h('th', { className: 'text-left p-2 border-b' }, 'Height'), h('th', { className: 'text-left p-2 border-b' }, 'Use case'), h('th', { className: 'text-left p-2 border-b' }, 'MUTCD road use'), h('th', { className: 'text-left p-2 border-b' }, 'Typical base')),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, '12 in'), h('td', { className: 'p-2' }, 'Indoor / sports / kids'), h('td', { className: 'p-2' }, 'NOT for roadway'), h('td', { className: 'p-2' }, '1–2 lb')),
          h('tr', null, h('td', { className: 'p-2' }, '18 in'), h('td', { className: 'p-2' }, 'Parking lot, valet, yard'), h('td', { className: 'p-2' }, 'Low-speed roads (40 mph and below), daytime'), h('td', { className: 'p-2' }, '3 lb')),
          h('tr', null, h('td', { className: 'p-2' }, '28 in'), h('td', { className: 'p-2' }, 'Road work default'), h('td', { className: 'p-2' }, 'Any speed; night with 6 in + 4 in bands'), h('td', { className: 'p-2' }, '7 lb')),
          h('tr', null, h('td', { className: 'p-2' }, '36 in'), h('td', { className: 'p-2' }, 'Highway, nighttime'), h('td', { className: 'p-2' }, 'Any speed; not required by the MUTCD, some specs ask for it'), h('td', { className: 'p-2' }, '10–12 lb')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'For a full size-by-application breakdown, see the ',
      h('a', { href: '/blog/road-cones-vs-traffic-cones' }, 'road cones vs. traffic cones guide'),
      '.',
    ),

    h('h2', null, 'The orange-cone variants you will see for sale'),
    h('h3', null, 'Standard PVC orange cone (the default)'),
    h(
      'p',
      null,
      'Bright orange PVC body, separate or molded-in rubber base, one or two reflective collars. The workhorse. 28-inch is the usual contractor size. Sunlight usually fades the orange before the body wears out.',
    ),
    h('h3', null, 'Collapsible / spring orange cone'),
    h(
      'p',
      null,
      'Cones with a coil spring inside that lets them fold flat for storage. Useful for pickup-truck operators who need 30+ cones but limited bed space. Not as durable under repeated vehicle strikes as a one-piece PVC cone. See the ',
      h('a', { href: '/blog/collapsible-traffic-cones-guide' }, 'collapsible cones guide'),
      ' for tradeoffs.',
    ),
    h('h3', null, 'Heavy-duty / kettle-base orange cone'),
    h(
      'p',
      null,
      'Recessed-base design that accepts a sandbag for extra ballast. A good choice for freeway-speed and high-wind jobs.',
    ),
    h('h3', null, 'Custom-printed orange cones'),
    h(
      'p',
      null,
      'Cones with a company logo or "NO PARKING" decal printed on the body. Safety performance is identical to a standard cone. See the ',
      h('a', { href: '/blog/custom-traffic-cones-buying-guide' }, 'custom traffic cones guide'),
      '.',
    ),

    h('h2', null, 'What goes in a small-shop orange cone kit'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, '20× 28-inch, about 7 lb total, double collar:'), ' the general-purpose contractor size.'),
      h('li', null, h('strong', null, '6× 36-inch, about 10 lb total, double collar.')),
      h('li', null, h('strong', null, '6× 18-inch, about 3 lb total.')),
    ),
    h(
      'p',
      null,
      'If the project spec names an ASTM sheeting type for the collars, match it.',
    ),

    h('h2', null, 'When NOT to buy orange cones'),
    h(
      'p',
      null,
      'Counter-intuitively, orange is the wrong call in three specific scenarios:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Private parking-lot striping where the cone is permanent.'), ' Faded orange looks abandoned. Buy yellow or pure-orange (non-fluorescent) cones for long-term placement; the UV failure is slower because there is no fluorescent dye to degrade.'),
      h('li', null, h('strong', null, 'Indoor warehouse routing.'), ' Orange is overkill indoors and the cones get dirty fast. Yellow indoor-rated cones read just as well under fluorescent lighting.'),
      h('li', null, h('strong', null, 'Sports / training / agility drills.'), ' 9-inch or 12-inch soft cones in mixed colors are the right product. Roadway-grade cones are too heavy and too tall for athletic use.'),
    ),

    h('h2', null, 'How orange cones fail (and what to look for)'),
    h(
      'p',
      null,
      'Cones get rejected for four common reasons. None of them are obvious from across a parking lot:',
    ),
    h(
      'ol',
      null,
      h('li', null, 'Faded color — the orange has shifted toward pink or pale. Replace immediately.'),
      h('li', null, 'Peeling reflective collar — sheeting lifting at the edges. The cone is night-blind even if it looks fine at noon.'),
      h('li', null, 'Cracked body — water gets in, the cone gets bottom-heavy, balance shifts. Common after a vehicle strike.'),
      h('li', null, 'Wrong size for the posted speed — 18-inch cones on a high-speed road or at night fall below the MUTCD minimum of 28 inches.'),
    ),

    h('h2', null, 'How many orange cones do you need?'),
    h(
      'p',
      null,
      'For a single-lane closure on a 40 mph road, the rule-of-thumb is 20–30 cones (taper + buffer + activity area). For a parking-lot job, 1 cone every 8–10 ft of channelized path. The exact math (taper length, spacing by speed limit, and spares) lives in the ',
      h('a', { href: '/blog/how-many-cones-for-lane-closure' }, 'lane-closure cone-count guide'),
      ', and the ',
      h('a', { href: '/tools/cone-taper-calculator' }, 'SiteMapPlanner tool'),
      ' can estimate it from a job description.',
    ),
  ),
  faqs: [
    {
      q: 'Why are traffic cones orange?',
      a: 'Fluorescent orange has the highest visual contrast against typical roadway backgrounds (asphalt, concrete, shoulder vegetation) and stays visible in low light. The MUTCD requires cones in work zones to be predominantly orange.',
    },
    {
      q: 'Are orange traffic cones required to be a certain shade of orange?',
      a: 'The MUTCD requires cones in work zones to be predominantly orange. Most road cones are fluorescent orange for visibility, and a project spec may ask for that. A cone that looks pink or pale has faded and should be replaced.',
    },
    {
      q: 'What is the difference between an orange traffic cone and an orange safety cone?',
      a: 'Functionally none — the terms are interchangeable in the trade. "Safety cone" tends to refer to smaller indoor or parking-lot units; "traffic cone" implies a road-rated 28-inch or 36-inch cone with reflective collars. The MUTCD calls all of them "traffic cones."',
    },
    {
      q: 'Can I use non-orange cones on a road work zone?',
      a: 'Not for work zones. The MUTCD requires cones there to be predominantly orange. Yellow, red, green, blue, and white cones exist for private property, sports, and indoor use.',
    },
    {
      q: 'How long do orange traffic cones last outdoors?',
      a: 'There is no fixed number. Sun, storage and vehicle hits decide it. Fading usually comes before the body fails, so replace a cone when it looks pink or pale. Storing cones out of direct sun slows the fading.',
    },
    {
      q: 'Do I need orange cones or orange drums for highway work?',
      a: 'Some agencies prefer channelizing drums over cones for high-speed tapers. The MUTCD allows cones at least 28 inches tall there; drums are more visible and harder to knock over. Check the project spec. A common rig uses drums on the taper and cones in the activity area.',
    },
  ],
  relatedProducts: [
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Safety Lighting', path: '/traffic-safety-supplies' },
    { label: 'Flares, Markers & Flags', path: '/work-zone-signs' },
  ],
  relatedArticles: [
    'road-cones-vs-traffic-cones',
    'how-many-cones-for-lane-closure',
    'orange-cones-explained',
  ],
}
