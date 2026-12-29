import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'
import { link, table } from './helpers'

/**
 * ICP: facilities contractors and building managers working in terminals, stations and other busy public buildings.
 * Question: how do I block off an area inside an airport, station or terminal project?
 * Sources read 2026-12-29: OSHA 1910.37 and 1926.34, US Access Board guides to ADA chapters 3 and 4, 28 CFR 35.133 and 36.211,
 * FAA AC 150/5370-2G (scope only).
 */
export const articleTerminalConstructionAreaBarricades: Article = {
  slug: 'terminal-construction-area-barricades',
  title: 'How to Block Off a Work Area Inside a Terminal',
  excerpt:
    'Match the barrier to the hazard, keep every exit clear, leave a walking route wide enough for wheelchairs and luggage, and put a low edge where a cane can find it.',
  metaDescription:
    'How to block off a work area inside an airport, station or terminal: which barrier to use, exits, wheelchair and cane access, and a worked panel count.',
  primaryKeyword: 'indoor construction barricades',
  secondaryKeywords: [
    'terminal construction barricades',
    'indoor safety barricades',
    'airport terminal construction barriers',
    'block off work area inside building',
    'indoor crowd control barriers',
  ],
  targetVolume: 50,
  datePublished: '2026-12-29',
  readMinutes: 6,
  heroImage: '/photos/blog/terminal-construction-area-barricades.webp',
  heroAlt: 'Indoor moving walkway closed off with orange tape in a glass-walled building',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'To block off an area inside a terminal, ',
      h('strong', null, 'choose the barrier by what is behind it, keep every exit route clear, and leave a walking route wide enough for a wheelchair.'),
      ' Belt posts suit a wet floor or a short repair. Linked panels suit open work that lasts days. Dust and demolition call for a solid wall, and a floor opening needs a guardrail or a secured cover.',
    ),
    h(
      'p',
      null,
      'This guide covers the public side of a building: concourses, ticket halls, platform entrances and lobbies. Work out where aircraft move has its own FAA rules, covered in our guide to ',
      link('/blog/low-profile-airport-barricades-guide', 'low profile airport barricades'),
      '.',
    ),

    h('h2', null, 'Which barrier fits the job?'),
    h('p', null, 'Start with the hazard, then think about how long it will be there.'),
    table(
      ['What is behind it', 'What usually fits', 'Watch for'],
      [
        ['Wet floor, a spill, a closed counter', 'Belt posts or a folding gate', 'The belt is too high for a cane to find'],
        ['Tile, seating or fixture work over several days', 'Linked plastic or steel crowd panels', 'Feet that stick out into the walkway'],
        ['Work beside a busy walking route', 'Pedestrian barricades with a low solid edge', 'Gaps between sections'],
        ['Dust, noise, demolition or tools left out', 'A solid temporary wall with a locked door', 'Fire rules for the wall material'],
        ['A floor opening or a drop', 'A guardrail or a secured cover, planned by the contractor', 'Crowd panels are not fall protection'],
      ],
    ),
    h(
      'p',
      null,
      'Crowd panels and belts tell people where not to go. They do not hold back someone who falls against them, and they do not stop carts or vehicles.',
    ),

    h('h2', null, 'How do you keep the exits clear?'),
    h(
      'p',
      null,
      'Mark the exits on the plan before you draw the barrier line. ',
      link('https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.37', 'OSHA rule 1910.37'),
      ' says exit routes must be free and unobstructed, with nothing placed in them even temporarily. During repairs or alterations, employees may not occupy the workplace unless the required exit routes are available and the existing fire protection is maintained, or replaced with something equally safe.',
    ),
    h('p', null, 'On site, that means checking four things:'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Doors. '), 'No panel stands in front of an exit door or in the space where it swings.'),
      h('li', null, h('strong', null, 'Signs. '), 'People can still see the exit sign over or around the barrier. If the way out changes, new signs point to it.'),
      h('li', null, h('strong', null, 'Dead ends. '), 'The barrier does not turn a corridor into a pocket with no way out.'),
      h('li', null, h('strong', null, 'Equipment. '), 'Extinguishers, hose cabinets, alarm pulls and sprinklers are not covered or boxed in.'),
    ),
    h(
      'p',
      null,
      'If the only sensible layout touches an exit route, stop and take the drawing to the fire official and the building operator. An alternate exit has to be agreed before the panels go up. Ask them about temporary walls too, since the wall material and any effect on sprinklers are often reviewed.',
    ),

    h('h2', null, 'How wide should the walking route be?'),
    h(
      'p',
      null,
      'The accessible route needs at least 36 in of clear width, according to the ',
      link('https://www.access-board.gov/ada/guides/chapter-4-accessible-routes/', 'U.S. Access Board guide to the ADA Standards'),
      '. It can narrow to 32 in at a single point, such as a doorway, for no more than 24 in. On a long narrow route, there must be a 60 by 60 in passing space at least every 200 ft.',
    ),
    h(
      'p',
      null,
      'Those are minimums for one person. A terminal has people with luggage, strollers and carts going both ways, so leave as much as the work allows. Measure from the feet of the barricade, not from the panel.',
    ),
    h(
      'p',
      null,
      'If the work closes an elevator, a ramp or the step-free route, plan the replacement route first and sign it from the point where people have to choose. ADA rules allow ',
      link('https://www.law.cornell.edu/cfr/text/28/36.211', 'isolated or temporary interruptions'),
      ' for maintenance or repairs. That is not a reason to leave someone without a way through.',
    ),

    h('h2', null, 'Can a person who is blind find the barrier?'),
    h(
      'p',
      null,
      'This is the point most layouts miss. A cane finds things that are 27 in from the floor or lower. The belt on a typical post is well above that, so someone can walk into it without warning.',
    ),
    h(
      'p',
      null,
      'The Access Board’s ',
      link('https://www.access-board.gov/ada/guides/chapter-3-protruding-objects/', 'guide to protruding objects'),
      ' sets 27 in as the highest a leading edge can be and still be within cane sweep. It adds that something as low as a curb can be mistaken for a step, so taller barriers are a better choice. Along a walking route:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Use a barrier with a continuous low edge. A ', link('/products/pedestrian-barricade', 'pedestrian barricade'), ' has a detection plate near the floor for this.'),
      h('li', null, 'Close the gaps, so the edge does not lead into the work area.'),
      h('li', null, 'Keep signs, pipes and scaffold parts from sticking out over the route at head height. The minimum headroom is 80 in.'),
    ),

    h('h2', null, 'Worked example: a floor repair on a concourse'),
    h(
      'p',
      null,
      'A contractor is replacing tile along one wall of a concourse that is 30 ft wide. The work area is 40 ft long and reaches 12 ft out from the wall. The wall closes one side, so the barrier has three sides: 12 + 40 + 12 = 64 ft.',
    ),
    table(
      ['Side', 'Length', '6 ft panels'],
      [
        ['Left end', '12 ft', '2'],
        ['Long side', '40 ft', '7'],
        ['Right end', '12 ft', '2'],
        ['Spares', '', '2'],
        ['Total', '64 ft', '13'],
      ],
    ),
    h(
      'p',
      null,
      'The long side needs 7 panels because 6 would only cover 36 ft. This uses ',
      link('/products/plastic-crowd-control-barricade', 'plastic crowd barricades'),
      ', which cover about 6 ft each when linked. About 18 ft of the concourse stays open, less the width of the feet.',
    ),
    h(
      'p',
      null,
      'For a one-night job with no open hazard, ',
      link('/products/retractable-belt-stanchion', 'belt posts'),
      ' with 10 ft belts could mark the same line: 2 belts, 4 belts and 2 belts, which takes 9 posts. The ',
      link('/tools/barricade-calculator', 'barricade calculator'),
      ' gives the panel count for any single run. With the three lengths written down, you have what the ',
      link('#quote', 'quote form'),
      ' asks for.',
    ),
    h(
      'p',
      null,
      'Check the building’s own stock first. Many terminals already have belt posts and panels, and a short job may not need anything new.',
    ),

    h('h2', null, 'What changes indoors?'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Floors. '), 'Metal feet can scratch stone and terrazzo. Look for rubber or plastic feet, or put pads under them, and carry panels instead of dragging them.'),
      h('li', null, h('strong', null, 'Weight. '), 'Ask what the floor can carry before bringing in anything heavy. Water-filled barriers are rarely the answer indoors, because of the weight and the draining.'),
      h('li', null, h('strong', null, 'Moving it. '), 'Panels have to fit the freight elevator and the doors. An ', link('/products/expandable-steel-safety-barricade-8-ft', 'expandable gate'), ' on casters folds down to a narrow stack.'),
      h('li', null, h('strong', null, 'Sight lines. '), 'Keep barriers and signs from hiding cameras, staff counters or direction signs.'),
      h('li', null, h('strong', null, 'Security. '), 'Ask the operator about badges, escorts, delivery times and where tools can be stored. Each building has its own rules.'),
    ),

    h('h2', null, 'What should you check each day?'),
    h(
      'ol',
      null,
      h('li', null, 'Walk the public route from both directions, at the busiest time you can.'),
      h('li', null, 'Close any gap and straighten any foot that has moved into the walkway.'),
      h('li', null, 'Open each exit door near the work and look for the exit signs.'),
      h('li', null, 'Clear dust, cords and tools from the public side.'),
      h('li', null, 'Take the barrier down when the hazard is gone, so people keep paying attention to the ones that matter.'),
    ),
    h(
      'p',
      null,
      'If the line closes off a queue as well, our guide to ',
      link('/blog/event-queue-line-barricade-layout', 'laying out a queue line'),
      ' shows lane widths and turns.',
    ),
  ),
  faqs: [
    {
      q: 'What barricades are used for indoor construction?',
      a: 'Belt posts or folding gates suit wet floors and short repairs. Linked plastic or steel crowd panels suit open work lasting several days. Dust, demolition and tools left out call for a solid temporary wall, and floor openings need a guardrail or secured cover.',
    },
    {
      q: 'Can you block an exit during construction?',
      a: 'No. OSHA rule 1910.37 says exit routes must be free and unobstructed, even temporarily. If work affects a required exit, an alternate has to be agreed with the fire official and building operator before the barrier goes up.',
    },
    {
      q: 'How wide does a walkway around indoor construction need to be?',
      a: 'An accessible route needs at least 36 in of clear width, measured from the barricade feet. It can narrow to 32 in at a point for up to 24 in. Leave more in a terminal, where people pass both ways with luggage.',
    },
    {
      q: 'Are belt stanchions enough to close off a work area?',
      a: 'Only for low hazards, such as a wet floor. The belt sits above the 27 in height a cane can find, and it does not hold anyone back. Beside a walking route, use a barrier with a continuous low edge.',
    },
  ],
  relatedProducts: [
    { label: 'Retractable belt stanchions', path: '/products/retractable-belt-stanchion' },
    { label: 'Plastic crowd barricades', path: '/products/plastic-crowd-control-barricade' },
    { label: 'Pedestrian barricades', path: '/products/pedestrian-barricade' },
    { label: 'Crowd control barricades', path: '/crowd-control-barricades' },
  ],
  relatedArticles: ['low-profile-airport-barricades-guide', 'event-queue-line-barricade-layout', 'expandable-barricade-guide'],
}
