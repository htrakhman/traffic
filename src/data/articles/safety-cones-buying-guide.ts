import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "safety cones" (~5K/mo, High comp, ci=100) — pillar buying guide
 * for the safety-cone family (workplace, parking lot, school, valet, road).
 * Sister to traffic-safety-cones-pillar-guide (broader) and parking-cones-buying-guide
 * (parking lot specific). This page anchors the workplace/non-roadway buying intent.
 */
export const articleSafetyConesBuyingGuide: Article = {
  slug: 'safety-cones-buying-guide',
  title: 'Safety Cones: Sizes, Colors, and What to Buy for Workplace, Parking Lot, and Road Use',
  excerpt:
    'Safety cones are the catch-all term for any cone used to mark a hazard. The right one depends on whether you are protecting a wet floor, a parking valet line, or a 45 mph lane closure. Here is the size, color, and base-weight breakdown — plus what to buy.',
  metaDescription:
    'Safety cones for workplace, parking lot, and roadway use. Size by road and time of day, color meanings, base weights, reflective collars, and what to buy for each use.',
  primaryKeyword: 'safety cones',
  secondaryKeywords: [
    'safety cones for sale',
    'orange safety cones',
    'small safety cones',
    'large safety cones',
    'safety cone sizes',
    'workplace safety cones',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-02',
  readMinutes: 9,
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, 'Safety cones are the umbrella term for any cone-shaped hazard marker — and the right size depends entirely on where it lives.'),
      ' For interior wet-floor and warehouse routing, an 18-inch yellow or orange cone is plenty. For exterior parking lots and valet lanes, use 18 or 28 inches. On public roads, the MUTCD sets 18 inches as the minimum for daytime low-speed work and 28 inches for high-speed roads and all night work. Below is the size-by-application matrix, the color-code rules most buyers ignore, and a working stock list for each use case.',
    ),

    h('h2', null, 'What counts as a "safety cone"'),
    h(
      'p',
      null,
      '"Safety cone" is a catch-all retail term. The federal MUTCD calls these devices "traffic cones" when they are used in a roadway work zone, but in workplace safety, OSHA, ANSI, and ASTM all refer to the broader family as safety cones. The difference is mostly context, not construction:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Workplace safety cones'), ' — typically yellow, often paired with "Caution / Wet Floor" wording, used indoors to mark a slip hazard.'),
      h('li', null, h('strong', null, 'Parking-lot safety cones'), ' — orange, 18-28 in, used to channel cars at events, valets, schools, or temporary closures.'),
      h('li', null, h('strong', null, 'Road / construction safety cones'), ' — fluorescent orange, 28-36 in, with reflective collars, used in a TCP-compliant work zone.'),
    ),
    h(
      'p',
      null,
      'A 28-inch fluorescent orange cone with a 7-lb rubber base and double reflective collar passes as a "safety cone" in every one of those contexts — that is why it is the most common size on contractor trucks. The lighter "wet floor" cones are not the same product.',
    ),

    h('h2', null, 'Color-code: what each safety cone color actually means'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Color'),
            h('th', { className: 'text-left p-2 border-b' }, 'Use case'),
            h('th', { className: 'text-left p-2 border-b' }, 'Standard reference'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Orange'), h('td', { className: 'p-2' }, 'Standard work zone, construction, lane closure'), h('td', { className: 'p-2' }, 'MUTCD Section 6K.03')),
          h('tr', null, h('td', { className: 'p-2' }, 'Fluorescent pink-orange'), h('td', { className: 'p-2' }, 'Sold for incident scenes'), h('td', { className: 'p-2' }, 'Check the agency spec')),
          h('tr', null, h('td', { className: 'p-2' }, 'Yellow'), h('td', { className: 'p-2' }, 'Indoor wet floor, slip hazard, caution'), h('td', { className: 'p-2' }, 'ANSI Z535 (caution)')),
          h('tr', null, h('td', { className: 'p-2' }, 'Red'), h('td', { className: 'p-2' }, 'Restricted area, no-entry, fire lane'), h('td', { className: 'p-2' }, 'ANSI Z535 (danger)')),
          h('tr', null, h('td', { className: 'p-2' }, 'Green'), h('td', { className: 'p-2' }, 'Safe egress, first-aid station marking'), h('td', { className: 'p-2' }, 'ANSI Z535 (safety)')),
          h('tr', null, h('td', { className: 'p-2' }, 'Blue'), h('td', { className: 'p-2' }, 'Mandatory action, equipment notice'), h('td', { className: 'p-2' }, 'ANSI Z535 (notice)')),
          h('tr', null, h('td', { className: 'p-2' }, 'Lime / fluorescent green'), h('td', { className: 'p-2' }, 'Pedestrian and private-site use'), h('td', { className: 'p-2' }, 'Not a work-zone cone color')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'For most buyers — contractors, facility managers, school maintenance, parking-lot operators — the right answer is fluorescent orange. Yellow has its place indoors for slip hazards but does not pass any roadway visibility check.',
    ),

    h('h2', null, 'Sizes: pick by where the cone will sit'),
    h('h3', null, '12-inch — the indoor mini-cone'),
    h(
      'p',
      null,
      '12-inch cones (sometimes called "agility cones" when sold to gyms) work for tabletop training, drill markers, and very-low-traffic interior signage. They are not safety cones in the OSHA sense — they are too small to stop foot traffic at any reasonable distance. Skip them unless you specifically need a training cone.',
    ),
    h('h3', null, '18-inch — small safety cones for indoor and parking lots'),
    h(
      'p',
      null,
      'The 18-inch cone is the workhorse for indoor warehouse routing, valet operations, churches, schools, parking lots, and wet-floor marking. Lightweight (typically 1.5-3 lb) and easy to stack on a single hand truck. On public roads, the MUTCD allows them only for daytime work on low-speed roads (40 mph and below). Light versions blow over easily near traffic.',
    ),
    h('h3', null, '28-inch — the all-purpose contractor cone'),
    h(
      'p',
      null,
      'The 28-inch fluorescent orange cone with a 7-lb rubber base and double reflective collar is one of the most common cones on job sites. It meets the MUTCD minimum height for any road speed, day or night, as long as it has the two white bands for night use. If you only buy one cone size, this is the one.',
    ),
    h('h3', null, '36-inch: large safety cones for more visibility'),
    h(
      'p',
      null,
      '36-inch cones with 10-12 lb bases are easier to see at a distance. The MUTCD does not require them at any speed, but many crews choose them on highways and some project specs ask for them. Some projects call for channelizing drums instead of cones for freeway tapers, so check your state DOT\'s standard and see the ',
      h('a', { href: '/blog/traffic-barrels-buying-guide' }, 'channelizer drum guide'),
      ' for the spec difference.',
    ),

    h('h2', null, 'Base weight — the silent failure point'),
    h(
      'p',
      null,
      'A cone that blows over is worse than no cone at all because it gives a false sense of coverage. The base weight has to match the application:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, '4 lb:'), ' indoor / parking-lot only. Calm-air environments. They do not stay upright in any real wind.'),
      h('li', null, h('strong', null, '7 lb:'), ' general road work. A common contractor choice.'),
      h('li', null, h('strong', null, '10 lb:'), ' faster roads and open, windy sites.'),
      h('li', null, h('strong', null, '12 lb (or kettle-style with sandbag cavity):'), ' freeways, bridge decks, and gust-prone locations. Add a sandbag if the cones still move.'),
    ),

    h('h2', null, 'Reflectivity: what the collar has to do'),
    h(
      'p',
      null,
      'The reflective collar is what makes a cone visible at night. The MUTCD requires cones used at night to be retroreflective or lighted. It does not name an ASTM sheeting type for cones, but many project specs do, often Type IV (high-intensity prismatic). Plain fluorescent paint reflects almost nothing in headlights.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Single collar:'), ' fine for parking lots and daytime work. It does not match the two-band pattern for 28- to 36-inch cones at night.'),
      h('li', null, h('strong', null, 'Double collar (6-inch over 4-inch):'), ' the MUTCD night pattern for 28- to 36-inch cones, with the top band 3 to 4 inches from the top and the second about 2 inches below it.'),
      h('li', null, h('strong', null, 'Diamond-grade prismatic:'), ' brighter than Type IV. Some project specs ask for it.'),
    ),

    h('h2', null, 'How many safety cones to buy'),
    h('h3', null, 'Small business / facility starter set'),
    h(
      'ul',
      null,
      h('li', null, '6× 18-inch yellow "wet floor" cones for janitorial use'),
      h('li', null, '6× 18-inch fluorescent orange cones for parking-lot and exterior staging'),
      h('li', null, 'Optional: 4× 28-inch fluorescent orange cones if you ever close a driveway or single lane'),
    ),
    h(
      'p',
      null,
      'Order the orange cones with reflective collars.',
    ),
    h('h3', null, 'Road contractor working set'),
    h(
      'ul',
      null,
      h('li', null, '20× 28-inch fluorescent orange cones, 7-lb base, double reflective collar (covers most jobs, day or night)'),
      h('li', null, '6× 36-inch fluorescent orange cones, 10-lb base, for specs that ask for a taller cone'),
      h('li', null, '6× 18-inch cones for parking-lot / yard / staging-area work'),
      h('li', null, 'Cone storage rack for the truck (cones stay clean and last 2-3x longer)'),
    ),
    h(
      'p',
      null,
      'For a custom set sized to a specific job — taper length, lane width, daytime vs nighttime — use the ',
      h('a', { href: '/tools/cone-taper-calculator' }, 'site map planner'),
      ' to model the layout and the cone count is calculated automatically.',
    ),

    h('h2', null, 'Where safety cones fail (and how to spot the problem early)'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Faded color.'), ' UV exposure fades fluorescent orange in 18-36 months. Once they look pale or pink, they fail visibility and need to be replaced.'),
      h('li', null, h('strong', null, 'Peeling reflective collar.'), ' If the sheeting is lifting at the edges, the cone fails the nighttime check even if it looks fine in daylight.'),
      h('li', null, h('strong', null, 'Cracked PVC.'), ' Cones driven over enough times crack at the cone-to-base seam. Water gets in, base balance shifts, the cone walks in wind.'),
      h('li', null, h('strong', null, 'Wrong size for the road.'), ' Common examples are 18-inch cones at night or on a road posted at 45 mph or more, where the minimum is 28 inches.'),
      h('li', null, h('strong', null, 'Wrong color for context.'), ' Yellow indoor "wet floor" cones used to close an exterior driveway will not stop a driver who is not specifically trained to read yellow as a barrier.'),
    ),

  ),
  faqs: [
    {
      q: 'What is the difference between a safety cone and a traffic cone?',
      a: 'Same product family, different context. "Traffic cone" is the MUTCD term used in roadway work zones. "Safety cone" is the broader retail term that includes workplace, parking-lot, and roadway use. A 28-inch fluorescent orange cone with a 7-lb base passes as either.',
    },
    {
      q: 'What size safety cone do I need for a parking lot?',
      a: '18-inch fluorescent orange cones work for low-speed channeling, valets, and event setups. For closing off a section of lot or a driveway entrance, 28-inch cones are more visible and harder for drivers to overlook.',
    },
    {
      q: 'Are yellow safety cones OSHA-compliant?',
      a: 'OSHA does not approve cones by color or brand. Yellow with caution wording follows ANSI Z535 color practice for indoor hazards such as wet floors. Yellow cones do not meet the MUTCD color rule for a road work zone, where cones must be predominantly orange.',
    },
    {
      q: 'How heavy should a safety cone base be?',
      a: 'The MUTCD sets no base weight, so this is practical advice. 4 lb is fine for indoor and calm-air parking lots. 7 lb is a common choice for road work. 10 lb helps on faster roads and windy sites. Use 12 lb plus a sandbag for freeways and high-wind sites.',
    },
    {
      q: 'How long do safety cones last?',
      a: 'A well-cared-for orange safety cone lasts 3-5 years outdoors. UV fades the color in 18-36 months. Reflective collars usually need replacement before the cone body wears out — check the sheeting condition each season and replace any cone that looks pale, has lifted sheeting, or is cracked at the base seam.',
    },
  ],
  relatedProducts: [
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Safety Vests & Hi-Vis', path: '/traffic-safety-supplies' },
  ],
  relatedArticles: [
    'traffic-safety-cones-pillar-guide',
    'parking-cones-buying-guide',
    'road-cones-vs-traffic-cones',
  ],
}
