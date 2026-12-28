import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'
import { link, table } from './helpers'

/**
 * ICP: contractors and town public works.
 * Search Console (Dec 2026): "road barricade(s)", "traffic barricades", "barricade types", "type 3 barricade mutcd".
 * Rules read on 2026-12-26 in the MUTCD barricade section (6F.68 in the 2009 edition, 6K.07 in the 11th).
 */
export const articleRoadBarricadesExplained: Article = {
  slug: 'road-barricades-explained',
  title: 'Road Barricade Types: Type 1, 2 and 3 Compared',
  excerpt:
    'Road barricades come in three types, told apart by the number of striped rails. Here is what each one is for, the sizes and stripes the MUTCD calls for, and how many it takes to close a road.',
  metaDescription:
    'Road barricade types compared: Type 1, 2 and 3 rails, sizes, stripes and uses under the MUTCD, plus which type closes a road and how many you need.',
  primaryKeyword: 'road barricades',
  secondaryKeywords: [
    'road barricade',
    'traffic barricades',
    'barricade types',
    'type 3 barricade mutcd',
    'type 1 vs type 2 barricade',
    'road closed barricade',
    'street closure barriers',
  ],
  targetVolume: 500,
  datePublished: '2026-05-08',
  dateModified: '2026-12-28',
  readMinutes: 6,
  heroImage: '/photos/blog/road-barricades-explained.webp',
  heroAlt: 'Striped road barricade with a detour arrow and sandbags on its feet',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Road barricades are portable frames with orange and white striped rails that close, narrow or mark part of a road. ',
      h('strong', null, 'Type 1 has one rail, Type 2 has two and Type 3 has three. Types 1 and 2 are for places where traffic keeps moving. Type 3 is the one that should be used to close a road.'),
      ' All three warn and direct drivers. None of them physically stops a vehicle.',
    ),

    h('h2', null, 'Road barricade types compared'),
    table(
      ['', 'Type 1', 'Type 2', 'Type 3'],
      [
        ['Rails', '1', '2', '3'],
        ['Min. rail length', '24 in', '24 in', '48 in'],
        ['Rail width', '8 to 12 in', '8 to 12 in', '8 to 12 in'],
        ['Traffic', 'Keeps moving', 'Keeps moving', 'Closed or partly closed'],
        ['Roads', 'City streets, ordinary roads', 'Any, even high-speed', 'Any, even high-speed'],
        ['Jobs', 'Marking a hazard, small jobs', 'Marking a hazard on faster roads', 'Closing a road, lane or ramp'],
      ],
    ),
    h(
      'p',
      null,
      'The numbers come from the MUTCD, the national manual for traffic signs and devices. You will find barricades in Section 6K.07 of the 11th edition, and in ',
      link('https://mutcd.fhwa.dot.gov/htm/2009/part6/part6f.htm', 'Section 6F.68 of the 2009 edition'),
      '. Some makers write the types as I, II and III. They mean the same thing.',
    ),

    h('h2', null, 'Which type do you need?'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Closing a road: '), 'Type 3.'),
      h('li', null, h('strong', null, 'Closing part of a road: '), 'Type 3 at the closed part, usually with cones or drums guiding traffic around it.'),
      h('li', null, h('strong', null, 'Marking a hazard on a high-speed road: '), 'Type 2 or 3.'),
      h('li', null, h('strong', null, 'Marking a hazard on a town street: '), 'Type 1 or 2.'),
      h('li', null, h('strong', null, 'Guiding people on foot: '), 'none of these. Use ', link('/crowd-control-barricades', 'interlocking crowd control barricades'), '.'),
    ),
    h(
      'p',
      null,
      'Your traffic control plan or project spec comes first. If it names a type, a size or a sheeting grade, use that. For more on each one, see the ',
      link('/blog/type-1-barricade-guide', 'Type 1 guide'),
      ', the ',
      link('/blog/type-2-barricade-guide', 'Type 2 guide'),
      ' and the ',
      link('/blog/type-iii-barricade-vs-type-i-type-ii', 'Type 3 comparison'),
      '.',
    ),

    h('h2', null, 'Type 1 vs Type 2: which one?'),
    h(
      'p',
      null,
      'Both mark a hazard where traffic keeps moving. Type 2 has a second striped rail, so it gives drivers more to see. Choose Type 1 for town streets and small jobs. Choose Type 2 for faster roads, where the MUTCD says Type 2 or 3 should be used.',
    ),

    h('h2', null, 'How many barricades does it take to close a road?'),
    h(
      'p',
      null,
      'Divide the width of the pavement by the barricade length and round up, then do the same at every place traffic can enter. The MUTCD allows Type 3 barricades to run completely across the road, from curb to curb.',
    ),
    table(
      ['Road width', '4 ft units per end', '6 ft units per end', '8 ft units per end'],
      [
        ['20 ft', '5', '4', '3'],
        ['24 ft', '6', '4', '3'],
        ['30 ft', '8', '5', '4'],
        ['36 ft', '9', '6', '5'],
      ],
    ),
    h(
      'p',
      null,
      h('strong', null, 'Example: '),
      'a 24 ft wide street closed at both ends with 8 ft barricades takes 3 at each end, so 6 in total. One side street of the same width in between adds 3 more.',
    ),
    h(
      'p',
      null,
      'This is a full-width count. Where local traffic or work vehicles still need to get in, barricades usually do not cover the whole road, so follow the layout in your plan.',
    ),

    h('h2', null, 'Signs that go with a closure'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'ROAD CLOSED (R11-2): '), 'goes at or near the center of the road, on or above a Type 3 barricade. It is not for a road where some lanes stay open.'),
      h('li', null, h('strong', null, 'ROAD CLOSED TO THRU TRAFFIC (R11-4): '), 'used where local drivers can still go as far as the closure.'),
      h('li', null, h('strong', null, 'Advance warning and detour signs: '), 'should go with the closure so that drivers know before they reach it. Your plan sets the wording and distances.'),
    ),
    h('p', null, 'Signs are ordered separately from most barricades. See ', link('/work-zone-signs', 'work zone signs'), ' for the common types.'),

    h('h2', null, 'Stripes, reflectivity and wind'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Stripes '), 'are orange and white, 6 inches wide, at 45 degrees. Rails under 36 inches long may use 4 inch stripes.'),
      h('li', null, h('strong', null, 'Direction matters. '), 'Stripes slope down toward the side drivers should pass on.'),
      h('li', null, h('strong', null, 'Rails must be retroreflective '), 'so they show up in headlights. On high-speed roads, each barricade needs at least 270 square inches of reflective area facing traffic.'),
      h('li', null, h('strong', null, 'Sandbags '), 'can go on the lower frame where wind could tip a barricade. Keep them off the striped rails.'),
      h('li', null, h('strong', null, 'Sidewalks '), 'still need a clear path. Keep barricade legs out of the walking route.'),
    ),

    h('h2', null, 'Road barricade, barrier or crowd barricade?'),
    h('p', null, 'The names get mixed up, and ordering the wrong one is an easy mistake.'),
    table(
      ['Name', 'What it does', 'Stops a vehicle?'],
      [
        ['Road barricade (Type 1, 2 or 3)', 'Warns drivers and marks a closure', 'No'],
        [link('/water-filled-barriers', 'Plastic or water-filled barrier'), 'Marks a line for drivers or people on foot', 'Not unless that exact model is crash tested and installed as tested'],
        ['Concrete or steel traffic barrier', 'Redirects vehicles', 'Only up to its tested level'],
        [link('/crowd-control-barricades', 'Crowd control barricade'), 'Guides people on foot', 'No'],
      ],
    ),

    h('h2', null, 'Before you order'),
    h('p', null, 'These details save a round of questions:'),
    h(
      'ul',
      null,
      h('li', null, 'Type, rail length and quantity.'),
      h('li', null, 'The sheeting grade, if the spec names one.'),
      h('li', null, 'Whether the spec asks for crash-test paperwork. If it does, ask for the document for the exact model.'),
      h('li', null, 'Signs, lights and sandbags, listed separately.'),
    ),
    h(
      'p',
      null,
      'If you are not sure of the type, describe the road and the closure in the ',
      link('#quote', 'quote form'),
      '. For an event, start with ',
      link('/blog/street-closure-for-event-barricades', 'how to close a street for an event'),
      '.',
    ),
  ),
  faqs: [
    {
      q: 'What is the difference between Type 1, Type 2 and Type 3 barricades?',
      a: 'The number of striped rails: one, two or three. Type 1 and 2 rails are at least 24 inches long and are meant for places where traffic keeps moving. Type 3 rails are at least 48 inches long, and Type 3 should be used to close or partly close a road.',
    },
    {
      q: 'Which type of barricade should a Road Closed sign go on?',
      a: 'A Type 3 barricade. The MUTCD says the ROAD CLOSED (R11-2) sign should be at or near the center of the roadway, on or above a Type 3 barricade that closes the road.',
    },
    {
      q: 'How many barricades do I need to close a road?',
      a: 'Divide the road width by the barricade length and round up, for each end and each side street. A 24 ft wide street takes three 8 ft barricades per end, or six for both ends. Your traffic control plan may call for a different layout.',
    },
    {
      q: 'On which roads can Type 1 barricades be used?',
      a: 'Conventional roads and city streets. On freeways, expressways and other high-speed roads, the MUTCD says Type 2 or Type 3 should be used.',
    },
    {
      q: 'Will a road barricade stop a car?',
      a: 'No. It is a warning device, and a vehicle can push through it. If the job needs to physically stop or redirect vehicles, the plan should name a crash-tested barrier.',
    },
    {
      q: 'Do road barricades need lights at night?',
      a: 'The rails must be retroreflective. Warning lights are added where the traffic control plan or project spec calls for them, so check both before a night job.',
    },
  ],
  relatedProducts: [
    { label: 'Type III barricade', path: '/products/type-3-barricade' },
    { label: 'Type I barricade', path: '/products/type-1-barricade' },
    { label: 'Work zone signs', path: '/work-zone-signs' },
    { label: 'Sidewalk and street closures', path: '/uses/sidewalk-and-street-closures' },
  ],
  relatedArticles: [
    'type-iii-barricade-vs-type-i-type-ii',
    'street-closure-for-event-barricades',
    'plastic-traffic-barriers-guide',
  ],
}
