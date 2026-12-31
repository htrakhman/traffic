import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "crowd control barriers" (~5K/mo, High comp 100).
 * Secondary cluster: pedestrian barriers, crowd control barricades, event barriers,
 *   bike rack barricades, French barriers.
 * Format: definitional + commercial buying guide. AEO lead defines the gear and
 * who actually needs it (event ops, parade routes, security perimeters).
 */
export const articleCrowdControlBarriersBuyingGuide: Article = {
  slug: 'crowd-control-barriers-buying-guide',
  title: 'Crowd Control Barriers: Types, Sizes, and What to Buy for Events and Worksites',
  excerpt:
    'Crowd control barriers — also called pedestrian barriers, French barriers, or bike-rack barricades — are the interlocking 8-ft steel panels you see at parades, marathons, concerts, and security perimeters. Here is the size guide and what to actually buy.',
  metaDescription:
    'Crowd control barriers explained: steel vs plastic, 8-ft vs 6-ft panels, weights, when to use, and what to buy for events, worksites, and security perimeters.',
  primaryKeyword: 'crowd control barriers',
  secondaryKeywords: [
    'pedestrian barriers',
    'crowd control barricades',
    'bike rack barricades',
    'event barriers',
    'french barriers',
    'pedestrian barricades',
  ],
  targetVolume: 5000,
  datePublished: '2026-04-30',
  dateModified: '2026-12-27',
  readMinutes: 9,
  heroImage: '/photos/blog/crowd-control-barriers-buying-guide.webp',
  heroAlt: 'Crowd standing behind steel crowd control barriers at a street event',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, 'Crowd control barriers'),
      ' are interlocking metal or plastic panels — typically 40 inches tall and 6 to 8 feet wide — used to channel pedestrians, define security perimeters, and keep spectators out of streets during parades, marathons, festivals, and construction zones. They are sometimes called ',
      h('strong', null, 'pedestrian barriers, French barriers, bike-rack barricades, or crowd control barricades'),
      '. The standard event-grade unit is a galvanized-steel "bike rack" panel, about 8 ft × 43 in and about 33–44 lb, that hooks to its neighbor without tools. Below: when to use steel vs plastic, the size guide, and what to actually buy.',
    ),

    h('h2', null, 'What is a crowd control barrier? (Plain definition)'),
    h(
      'p',
      null,
      'A crowd control barrier is a portable, free-standing panel, usually around hip-to-chest height, designed to be linked into a continuous run. It does two things at once: it separates pedestrians from a hazard or activity, and it makes the boundary obvious so people self-route. It is NOT designed to stop a vehicle or a serious crowd surge. Stopping a vehicle takes a system that was crash tested for it. For pedestrian channeling, the standard panels are exactly right.',
    ),
    h(
      'p',
      null,
      'The MUTCD does not formally define a "crowd control barrier" the way it defines a Type III barricade or a 28-inch traffic cone. They sit in the broader category of pedestrian channelizing devices, used heavily at events, sidewalk closures around construction, and any mixed-use area where you need a continuous physical line.',
    ),

    h('h2', null, 'The three forms you will actually see'),
    h('h3', null, '1. Steel "bike rack" barriers (the event default)'),
    h(
      'p',
      null,
      'The classic 8 ft galvanized steel panel with a flat foot at each end. Connecting hooks let you link panels into a run of any length. Weight is about 33–44 lb per panel — steady enough for a normal line of people, light enough that one person can carry one at a time. A galvanized finish holds up best outdoors. This is the type you see at most parades, marathon courses, and concert venues.',
    ),
    h('h3', null, '2. Plastic interlocking barriers (pedestrian and worksite)'),
    h(
      'p',
      null,
      'Polyethylene panels, usually 6–8 ft long and 40–43 in tall, some with hollow cavities that can be water-ballasted in place. Many weigh about 23–33 lb empty, so one person can carry one. Water adds 8.3 lbs per gallon, so check the fill volume on the spec sheet. High-vis orange or yellow color makes them work in worksite contexts where steel "bike rack" gear would be hard to see. They are easier to transport in volume than steel.',
    ),
    h('h3', null, '3. Retractable belt stanchions (indoor / queue)'),
    h(
      'p',
      null,
      'The theme-park queue gear: chrome posts with retractable nylon belts. Not really a "crowd control barrier" in the outdoor-event sense, but the same keyword pulls in indoor queue management. Standard belt is 6.5 ft, post height 36–40 in. Use indoors only; they tip over in any wind.',
    ),

    h('h2', null, 'Steel vs plastic: which to buy'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Use case'),
            h('th', { className: 'text-left p-2 border-b' }, 'Steel'),
            h('th', { className: 'text-left p-2 border-b' }, 'Plastic'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Parade / marathon / festival'), h('td', { className: 'p-2' }, 'Standard'), h('td', { className: 'p-2' }, 'OK if water-ballasted')),
          h('tr', null, h('td', { className: 'p-2' }, 'Construction sidewalk closure'), h('td', { className: 'p-2' }, 'OK'), h('td', { className: 'p-2' }, 'Better — high-vis color')),
          h('tr', null, h('td', { className: 'p-2' }, 'Concert security line'), h('td', { className: 'p-2' }, 'Required (heavier)'), h('td', { className: 'p-2' }, 'Not enough mass')),
          h('tr', null, h('td', { className: 'p-2' }, 'Indoor queue / venue entry'), h('td', { className: 'p-2' }, 'Overkill'), h('td', { className: 'p-2' }, 'OK; stanchions better')),
          h('tr', null, h('td', { className: 'p-2' }, 'Long-term install (3+ months)'), h('td', { className: 'p-2' }, 'Better: galvanized resists rust'), h('td', { className: 'p-2' }, 'Sun fades and weakens it')),
          h('tr', null, h('td', { className: 'p-2' }, 'High wind exposure'), h('td', { className: 'p-2' }, 'OK if linked'), h('td', { className: 'p-2' }, 'Must be ballasted')),
        ),
      ),
    ),

    h('h2', null, 'How many panels do you need?'),
    h(
      'p',
      null,
      'Math is straightforward: divide the linear footage of the line you need by the panel length. An 8-ft panel covers 8 ft minus the overlap at the connector — call it 7.5 ft of net coverage. So:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Both sides of a one-block parade route (300 ft):'), ' ~80 panels (40 per side).'),
      h('li', null, h('strong', null, 'Concert security line (200 ft):'), ' ~28 panels for a single-line front-of-stage.'),
      h('li', null, h('strong', null, 'Construction sidewalk closure (50 ft):'), ' 8 panels (one side only) plus 2 for a corner return.'),
      h('li', null, h('strong', null, '5K race start line + 100 ft of corral:'), ' ~30 panels including the two corral lanes.'),
    ),
    h('p', null, 'Add 10–15% for spares — connectors break, panels get bent, and you always need an extra at the corners.'),

    h('h2', null, 'What about ADA and pedestrian-route requirements?'),
    h(
      'p',
      null,
      'When crowd control barriers close a sidewalk, plan an accessible pedestrian route around the closure. Check the permit and project spec for the required clear width. If you cannot keep that width on the sidewalk, you have to either route pedestrians into the street with a temporary lane closure (cones + signs) or open a parallel route on the other side. Crowd control barriers only define the corridor; you need to make sure the corridor is wide enough and free of obstacles. See the ',
      h('a', { href: '/blog/temporary-traffic-control-plan-utility-job' }, 'temporary traffic control plan guide'),
      ' for the pedestrian-route rules in the context of a typical utility job.',
    ),

    h('h2', null, 'Buying tips for first-time event ops'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Check the connector style.'), ' "Hook-to-flat" connectors (the most common) link in seconds without tools. "Pin and ring" connectors are stronger but slower. For events you set up and tear down weekly, hook-to-flat saves hours per event.'),
      h('li', null, h('strong', null, 'Foot type matters.'), ' Flat feet sit on any surface and are the standard. Domed feet rock on uneven ground. For grass / cobblestone / mixed surface, ask for flat feet with rubber pads.'),
      h('li', null, h('strong', null, 'Color and signage.'), ' Galvanized silver is invisible at dusk — for any event running into low light, add a reflective banner, branded scrim, or sponsor wrap. Many events buy plain barriers and have local print shops produce zip-tied vinyl scrim.'),
      h('li', null, h('strong', null, 'Storage cubes.'), ' 30 panels stacked flat take up about 4 ft × 8 ft of floor space. If you are storing 100+, a wheeled storage cube saves your crew\'s back. See ', h('a', { href: '/blog/steel-barricade-storage' }, 'how to store, stack and move steel barricades'), '.'),
    ),

  ),
  faqs: [
    {
      q: 'What is the difference between crowd control barriers and traffic barriers?',
      a: 'Crowd control barriers are pedestrian panels (typically about 43 in tall and 6–8 ft long, at about 25–44 lb in steel or 23–33 lb in plastic) designed to channel foot traffic at events, parades, and worksites. A traffic barrier is a system that was crash tested to contain or redirect vehicles, such as tested concrete or steel barrier. Most water-filled plastic units are channelizing devices and do not stop a car either. Do not use crowd control barriers as a vehicle barrier.',
    },
    {
      q: 'How tall are crowd control barriers?',
      a: 'Standard height is 40 inches (about hip-high on most adults). Some heavy-duty event panels run 43–45 inches; indoor stanchion-and-belt setups are typically 36–40 inches. Heights below 36 inches are not effective at deterring people from stepping over.',
    },
    {
      q: 'Are crowd control barriers ADA compliant?',
      a: 'The barriers themselves are neutral. What matters is the corridor they create. If a barrier line narrows the sidewalk below the clear width your permit or project spec requires, provide an alternate accessible route (parallel sidewalk or a temporary lane closure with cones and signs).',
    },
    {
      q: 'What affects the cost of crowd control barriers?',
      a: 'The material (galvanized steel or interlocking plastic), the panel size, the number of panels, and the delivery distance. Measure your perimeter footage before you request a quote, because it sets the panel count.',
    },
    {
      q: 'How many crowd control barriers do I need for a parade?',
      a: 'Rule of thumb: panels needed = (linear feet of route × number of sides being barricaded) ÷ 7.5 ft net coverage per panel. A one-block (300 ft) parade with both sides lined needs about 80 panels. Add 10–15% for spares because connectors break and corners need extras.',
    },
    {
      q: 'Do plastic crowd control barriers work as well as steel?',
      a: 'For pedestrian channeling on events under 4 hours, yes — especially when water-ballasted. For long-term installs, security perimeters, or anywhere a determined person might lean on the line, steel holds up better. Sun also fades and weakens plastic over time, while galvanized steel resists rust.',
    },
  ],
  relatedProducts: [
    { label: 'Pedestrian & Crowd Control', path: '/crowd-control-barricades' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
  ],
  relatedArticles: [
    'jersey-barricades-guide',
    'temporary-traffic-control-plan-utility-job',
    'pedestrian-crosswalk-signs-mutcd',
  ],
}
