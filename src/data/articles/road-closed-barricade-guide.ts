import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "road closed barricade" (~500/mo, High comp, $15.63 bid).
 * Secondary: road closed sign, road closure barricades, road closed ahead barricade.
 * Decision-tree structure: pick the right barricade for the type of closure
 * (full closure, partial, detour, emergency).
 */
export const articleRoadClosedBarricadeGuide: Article = {
  slug: 'road-closed-barricade-guide',
  title: 'Road Closed Barricade: Which One You Actually Need (Decision Tree)',
  excerpt:
    'There is no single "road closed" barricade. MUTCD specifies different devices for full closures, partial closures, detours, and emergency closures — and the wrong one can confuse drivers. This guide walks the decision tree.',
  metaDescription:
    'Road closed barricade decision tree — Type III, water-filled, drum, and sign-stand combinations under the MUTCD for full, partial, and emergency road closures.',
  primaryKeyword: 'road closed barricade',
  secondaryKeywords: [
    'road closure barricade',
    'road closed sign barricade',
    'road closed ahead barricade',
    'street closed barricade',
    'detour barricade',
    'full road closure barricade',
  ],
  targetVolume: 500,
  datePublished: '2026-05-16',
  readMinutes: 9,
  heroImage: '/photos/blog/road-closed-barricade-guide.webp',
  heroAlt: 'Road closed sign above a red and white striped barricade in the desert',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, 'A "road closed" setup is a system, not a single device.'),
      ' The MUTCD (Section 6K.07, 11th edition) says Type III barricades should be used to close a road. Place them across the travel lanes, mounted with the R11-2 ROAD CLOSED sign or an R11-3a/4 sign with detour information. Add advance-warning signs, channelizing devices, and (after dark) flashing Type B lights. This guide walks you through which combination fits your closure — full, partial, detour, or emergency — so the setup is ready for a DOT or municipal inspection.',
    ),

    h('h2', null, 'Step 1: classify the closure'),
    h(
      'p',
      null,
      'Four closure types, four hardware recipes. Pick the row that matches your job before you load the truck.',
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
            { className: 'border-b' },
            h('th', { className: 'text-left p-2' }, 'Closure type'),
            h('th', { className: 'text-left p-2' }, 'Primary device'),
            h('th', { className: 'text-left p-2' }, 'Sign'),
            h('th', { className: 'text-left p-2' }, 'Typical use'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Full closure'),
            h('td', { className: 'p-2' }, 'Type III barricade across full lane width'),
            h('td', { className: 'p-2' }, 'R11-2 "ROAD CLOSED"'),
            h('td', { className: 'p-2' }, 'Paving, milling, utility cut, slab repair'),
          ),
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Partial / lane closure'),
            h('td', { className: 'p-2' }, 'Channelizing drums or cones (28" minimum at high speed or night) with taper'),
            h('td', { className: 'p-2' }, 'W20-1 + W4-2 (lane closed)'),
            h('td', { className: 'p-2' }, 'Single-lane closure, shoulder work'),
          ),
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Detour'),
            h('td', { className: 'p-2' }, 'Type III + flashers'),
            h('td', { className: 'p-2' }, 'R11-3a or R11-4 with M4-9/10 detour arrows'),
            h('td', { className: 'p-2' }, 'Through-route closed, alternate route signed'),
          ),
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Emergency'),
            h('td', { className: 'p-2' }, 'Type II + flares/cones until Type III arrives'),
            h('td', { className: 'p-2' }, 'R11-2 if printed; flashing arrow board otherwise'),
            h('td', { className: 'p-2' }, 'Crash response, sinkhole, water main break'),
          ),
        ),
      ),
    ),

    h('h2', null, 'Step 2: pick the barricade type'),
    h(
      'p',
      null,
      'MUTCD Section 6K.07 defines three barricade types by rail count. Match the type to the duration and speed of the closure:',
    ),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Type I '),
        '— one striped rail (at least 24 in long). Light duty. Often used for short work on low-speed streets. Not suitable as the primary "ROAD CLOSED" device.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Type II '),
        '— two striped rails (at least 24 in long). Medium duty. The MUTCD points to Type II or III on high-speed roads. Also used across a closed driveway or alley.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Type III '),
        '— three striped rails (at least 48 in long). Heavy duty. ',
        h('strong', null, 'The default device for any full road closure regardless of speed.'),
        ' The MUTCD says Type III should be used to close a road.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Water-filled barriers '),
        '— not a substitute for Type III. Most are channelizing devices, filled or empty, and do not stop vehicles. Where vehicle impact is a real concern, the plan should call for a specific crash-tested barrier installed as tested. See the ',
        h('a', { href: '/blog/water-filled-barriers-buying-guide' }, 'water-filled barrier buying guide'),
        '.',
      ),
    ),

    h('h2', null, 'Step 3: cover the full lane width'),
    h(
      'p',
      null,
      'A single 4-ft Type III barricade does not close a 12-ft travel lane — a driver will steer around it. The lane must be physically blocked across its full width.',
    ),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        'For a 10–12 ft lane: 3 Type III units stacked side-by-side, OR 2 Type III plus drums to close the gap to the curb',
      ),
      h('li', null, 'For a 20–24 ft two-lane local road: 5–6 Type III units shoulder-to-shoulder'),
      h(
        'li',
        null,
        'For wider arterials: add Type III units to cover the full width, and check whether the plan calls for a truck with a TMA',
      ),
    ),

    h('h2', null, 'Step 4: pick the right sign'),
    h(
      'p',
      null,
      'The MUTCD R11-series regulates road-closed signage. Pick by what drivers need to do next:',
    ),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'R11-2 "ROAD CLOSED" '),
        '— 48 in × 30 in standard, white on red. Use when the closure is the end of the line: no through traffic, turn around.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'R11-3a "ROAD CLOSED TO THROUGH TRAFFIC" '),
        '— for closures where local access is still permitted (residents, deliveries). The most common municipal sign because it allows mail/EMS access.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'R11-4 "ROAD CLOSED [arrow] DETOUR" '),
        '— directs traffic to an alternate route. Pair with M4-9/M4-10 detour assemblies at the next intersection.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'R11-2a "BRIDGE OUT" '),
        '— closure caused by a structural failure. Specific to bridge/culvert closures.',
      ),
    ),

    h('h2', null, 'Step 5: advance-warning placement'),
    h(
      'p',
      null,
      'A "ROAD CLOSED" barricade at the closure itself is not enough. Advance warning signs go upstream, farther out on faster roads. The distances below are planning examples. Use the MUTCD Part 6 table and the approved plan for the actual spacing:',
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
            { className: 'border-b' },
            h('th', { className: 'text-left p-2' }, 'Speed limit'),
            h('th', { className: 'text-left p-2' }, 'First warning'),
            h('th', { className: 'text-left p-2' }, 'Second warning'),
            h('th', { className: 'text-left p-2' }, 'Closure'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, '25 mph'),
            h('td', { className: 'p-2' }, '100 ft'),
            h('td', { className: 'p-2' }, '—'),
            h('td', { className: 'p-2' }, 'Closure point'),
          ),
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, '35 mph'),
            h('td', { className: 'p-2' }, '350 ft'),
            h('td', { className: 'p-2' }, '100 ft'),
            h('td', { className: 'p-2' }, 'Closure point'),
          ),
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, '45 mph'),
            h('td', { className: 'p-2' }, '500 ft'),
            h('td', { className: 'p-2' }, '350 ft'),
            h('td', { className: 'p-2' }, 'Closure point'),
          ),
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, '55 mph+'),
            h('td', { className: 'p-2' }, '½ mile'),
            h('td', { className: 'p-2' }, '1500 ft'),
            h('td', { className: 'p-2' }, 'Closure point'),
          ),
        ),
      ),
    ),
    h(
      'p',
      null,
      'Standard upstream sequence: W20-3 "ROAD CLOSED AHEAD" at the first position, W20-2 "DETOUR AHEAD" or W4-2 lane-closed pictogram at the second, then the R11-2 at the barricade itself.',
    ),

    h('h2', null, 'Step 6: night and low-visibility setup'),
    h(
      'p',
      null,
      'After dark or in fog, the closure is invisible without lights. Barricade rails need retroreflective stripes, and the plan may add lights. A typical setup:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Type A or B flashing warning lights on the Type III barricades'),
      h('li', null, 'Type C steady-burn lights on intermediate barricades or drums along a taper'),
      h(
        'li',
        null,
        'Retroreflective orange and white stripes on the barricade rails, with the sheeting type the project spec names',
      ),
      h(
        'li',
        null,
        'An arrow board if the plan calls for one, which is common for lane closures on fast or multi-lane roads',
      ),
    ),

    h('h2', null, 'Decision tree: which combination do I buy?'),
    h(
      'p',
      null,
      'Three jobsite profiles cover most contractor closures. Pick the one closest to your typical job and stock for that:',
    ),
    h(
      'h3',
      null,
      'Profile A: residential / municipal short-duration (low speed, < 1 day)',
    ),
    h(
      'ul',
      null,
      h('li', null, '2× Type III barricades (48" rail)'),
      h('li', null, '1× R11-3a "ROAD CLOSED TO THROUGH TRAFFIC" sign + stand'),
      h('li', null, '1× W20-3 "ROAD CLOSED AHEAD" sign + stand'),
      h('li', null, '12× 28" cones for taper and intersection blocking'),
      h('li', null, '2× Type A flashing lights (night work)'),
    ),
    h(
      'h3',
      null,
      'Profile B — collector / arterial multi-day (35–45 mph, 1–7 days)',
    ),
    h(
      'ul',
      null,
      h('li', null, '4× Type III barricades'),
      h('li', null, '1× R11-4 "ROAD CLOSED DETOUR" sign assembly + M4-9 detour arrows'),
      h('li', null, '2× W20-3 advance warning signs (placed at table distances above)'),
      h('li', null, '20× channelizing drums for the taper'),
      h('li', null, '4× Type B flashing lights, 4× Type C steady-burns'),
      h('li', null, '1× arrow board'),
    ),
    h(
      'h3',
      null,
      'Profile C — emergency closure (any speed, hours-not-days notice)',
    ),
    h(
      'ul',
      null,
      h('li', null, '2× Type II barricades (fastest deployable) + cones'),
      h('li', null, '1× R11-2 "ROAD CLOSED" sign (printed or magnetic-back)'),
      h('li', null, '1× arrow board, deployed first while the rest is set up'),
      h(
        'li',
        null,
        'Flares or LED hazard lights for the first 30 minutes before the full barricade run is in place',
      ),
    ),

    h(
      'p',
      null,
      'Stocking for more than one closure? See ',
      h('a', { href: '/blog/town-barricade-inventory' }, 'what a town should keep in its barricade inventory'),
      '.',
    ),

    h('h2', null, 'Common inspection failures'),
    h(
      'p',
      null,
      'Inspectors often flag the same handful of mistakes on residential closures. Check for these before the walk-through:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Type I or Type II barricade used to close a road where Type III should be used'),
      h('li', null, 'Only one barricade across a full lane width — driver can steer around it'),
      h('li', null, 'No advance-warning signs upstream of the closure'),
      h('li', null, 'No flashing lights after dusk'),
      h('li', null, 'R11-2 "ROAD CLOSED" used when R11-3a "TO THROUGH TRAFFIC" is intended — blocks local access'),
      h(
        'li',
        null,
        'Reflective sheeting that does not match the project spec',
      ),
    ),
  ),
  faqs: [
    {
      q: 'Do I need a Type III barricade for every road closure?',
      a: 'The MUTCD (Section 6K.07, 11th edition) says Type III barricades should be used to close a road. That is guidance at any speed, so treat Type III as the default for a full closure and check the approved plan for anything else.',
    },
    {
      q: 'Can I use water-filled barriers instead of Type III barricades for a road closure?',
      a: 'Not as a like-for-like swap. The MUTCD says Type III barricades should be used to close a road. Most water-filled units, filled or empty, are channelizing devices that guide drivers but do not protect workers or stop vehicles. If the closure needs protection from vehicle impact, use a specific model that was crash-tested, install it exactly as tested, and get its test level and acceptance letter.',
    },
    {
      q: 'What is the difference between R11-2 and R11-3a?',
      a: 'R11-2 ("ROAD CLOSED") means no traffic past this point, period. R11-3a ("ROAD CLOSED TO THROUGH TRAFFIC") allows local residents, deliveries, and emergency vehicles. Most municipal residential closures use R11-3a because it preserves mail and EMS access. R11-2 is for full closures with a hard detour.',
    },
    {
      q: 'How far in advance of the closure do I need the warning signs?',
      a: 'It depends on the road. MUTCD Part 6 has a table of advance warning distances, and the approved plan sets them for the job. Typical planning figures run from about 100 ft on slow streets to ½ mile on fast highways. The W20-3 "ROAD CLOSED AHEAD" sign goes at the first position; closer warnings (W4-2 lane-closed, taper signs) fill in between.',
    },
    {
      q: 'Do I need an arrow board for a road closure?',
      a: 'Arrow boards are used mainly for lane closures on fast or multi-lane roads, to tell drivers to merge. Whether you need one depends on the approved plan and the state DOT standard. For a full closure, check the plan.',
    },
    {
      q: 'What goes in a basic "road closed" kit?',
      a: 'For a residential or municipal closure on a low-speed street that lasts under a day: 2 Type III barricades, 1 R11-3a sign with stand, 1 W20-3 advance sign with stand, 12 28-inch cones, and 2 Type A flashing lights for night work. That is Profile A above.',
    },
  ],
  relatedProducts: [
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Safety Lighting', path: '/traffic-safety-supplies' },
  ],
  relatedArticles: [
    'type-iii-barricade-vs-type-i-type-ii',
    'water-filled-barriers-buying-guide',
    'mutcd-taper-length-formula',
  ],
}
