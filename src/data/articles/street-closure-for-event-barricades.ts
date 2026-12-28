import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

const link = (href: string, text: string) => h('a', { href }, text)

/**
 * ICP: churches, schools, civic groups and small event producers closing a street.
 * Question: what do I need to close a street, and which barricade does which job?
 * General guidance only: no places named. City rules were compared on 2026-12-26.
 */
export const articleStreetClosureForEventBarricades: Article = {
  slug: 'street-closure-for-event-barricades',
  title: 'How to Close a Street for an Event: Permits, Barricades and Layout',
  excerpt:
    'Closing a street takes a permit, road barricades at each end, and a separate plan for the crowd inside. Here is how to work out what you need.',
  metaDescription:
    'How to close a street for a block party, church or school event: permit lead times, which barricades close a road, and which ones only manage the crowd.',
  primaryKeyword: 'street closure for event',
  secondaryKeywords: [
    'block party barricades',
    'street closure barricades',
    'road closed barricade',
    'event barricades',
    'block party permit',
  ],
  targetVolume: 500,
  datePublished: '2026-12-26',
  readMinutes: 6,
  heroImage: '/photos/blog/street-closure-for-event-barricades.webp',
  heroAlt: 'Road closed sign, striped barricades and an orange cone blocking a street',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'To close a street for an event you need three things: ',
      h('strong', null, 'written approval from the town, road barricades with "Road Closed" signs at every point where a car could enter, and a clear lane for emergency vehicles.'),
      ' If a crowd will gather, you also need crowd control barricades inside the closure. Those are a different product, and they cannot do the first job.',
    ),

    h('h2', null, 'Road barricades and crowd barricades are not the same thing'),
    h(
      'p',
      null,
      'These two get mixed up often. The steel "bike rack" panels you see at concerts are made to guide people on foot. They are not crash tested, and some cities state outright that they cannot be used to close a street. Drivers need to see striped road barricades and a sign.',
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
            h('th', { className: 'text-left p-2' }, 'Job'),
            h('th', { className: 'text-left p-2' }, 'What does it'),
            h('th', { className: 'text-left p-2' }, 'Where it goes'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Tell drivers the road is closed'),
            h('td', { className: 'p-2' }, 'Striped Type 1, 2 or 3 barricades with a "Road Closed" sign'),
            h('td', { className: 'p-2' }, 'Each end of the closure and every side street'),
          ),
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Make the closure easier to see'),
            h('td', { className: 'p-2' }, '28 inch cones with reflective collars'),
            h('td', { className: 'p-2' }, 'In front of the barricades'),
          ),
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Guide people on foot'),
            h('td', { className: 'p-2' }, 'Interlocking steel crowd control barricades'),
            h('td', { className: 'p-2' }, 'Stage front, entrances, food lines'),
          ),
          h(
            'tr',
            { className: 'border-b' },
            h('td', { className: 'p-2' }, 'Add weight at a vehicle approach'),
            h('td', { className: 'p-2' }, 'Water-filled barriers, if your police or fire department asks for them'),
            h('td', { className: 'p-2' }, 'Where the approved plan shows them'),
          ),
        ),
      ),
    ),

    h('h2', null, 'Step 1: Ask the town, and ask early'),
    h(
      'p',
      null,
      'Rules are set locally, so the police department or clerk is the first call. Published lead times commonly run from two weeks to a month, and longer when a council has to vote on the closure. Expect some or all of these:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'An application with the exact blocks, date and hours'),
      h('li', null, 'Written notice to residents on the street, or their signatures'),
      h('li', null, 'A site plan showing barricades, signs and the emergency lane'),
      h('li', null, 'A certificate of insurance, more often for organizations and public events'),
    ),
    h('p', null, 'Four questions settle most of what you need to bring:'),
    h(
      'ol',
      null,
      h('li', null, 'Does the town supply barricades, or do I bring my own?'),
      h('li', null, 'Which barricade type and signs does the permit require?'),
      h('li', null, 'How wide does the emergency lane have to be?'),
      h('li', null, 'Is the road ours to close, or does it belong to the county or state?'),
    ),
    h(
      'p',
      null,
      'The last one matters. A town usually cannot approve a closure on a county or state road, so that takes a separate request.',
    ),

    h('h2', null, 'Step 2: Check that you are applying for the right permit'),
    h(
      'p',
      null,
      'A block party permit is usually for neighbors on one street. A church festival or school fair that invites the public often falls under a special event permit, with more review. Expected attendance, vendors, alcohol and amplified music can all move you from one to the other, so describe the event fully when you ask.',
    ),

    h('h2', null, 'Step 3: Count the road barricades'),
    h(
      'p',
      null,
      'Count every place a vehicle could get in: both ends, side streets, and any parking lot that empties onto the block. Then size each opening. These are common starting points; your permit has the final word:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Per opening: '), 'usually 2 to 8 barricades, depending on street width and barricade type, with no gap wide enough for a car.'),
      h('li', null, h('strong', null, 'Quiet residential block: '), 'often two Type 1 barricades at each end, plus a "Street Closed" sign at each end. Add flashing lights after dark.'),
      h('li', null, h('strong', null, 'Busier streets or longer closures: '), 'expect to need Type 3 barricades.'),
    ),
    h(
      'p',
      null,
      'If your permit names Type 3 barricades, do not substitute something else. Our guide to ',
      link('/blog/type-iii-barricade-vs-type-i-type-ii', 'Type 1, Type 2 and Type 3 barricades'),
      ' shows how to tell them apart.',
    ),

    h('h2', null, 'Step 4: Keep a lane open for emergency vehicles'),
    h(
      'p',
      null,
      'A closed street still has to let a fire truck through. A 12-foot lane is one published minimum, and some places require more, so get the number from your permit. An easy way to hold the lane is to set tables, chairs and tents on one side of the street only, and to keep inflatables out of the road.',
    ),
    h(
      'p',
      null,
      'Put an adult at each barricade who can move it fast. Some permits require someone at the barricades the whole time. It is sensible even when they do not.',
    ),

    h('h2', null, 'Step 5: Plan the crowd inside the closure'),
    h(
      'p',
      null,
      'A potluck needs no crowd barricades. A stage, a ticketed entrance or a long food line does. Measure each run in feet, divide by the panel length, and round up.',
    ),
    h(
      'p',
      null,
      h('strong', null, 'Example: '),
      'a church festival has a 40 ft stage front and two 60 ft food lines. That is 160 ft of line. Worked out run by run with 8.5 ft panels, the stage takes 5 panels and each food line takes 8, for 21 in total. Add 2 spares and order 23.',
    ),
    h(
      'p',
      null,
      'The ',
      link('/tools/barricade-calculator', 'barricade calculator'),
      ' does this for you. For tight corners, or if volunteers will carry the panels, look at the shorter ',
      link('/products/steel-crowd-control-barricade-6-5-ft', '6.5 ft steel barricade'),
      '. For long straight runs, the ',
      link('/products/steel-crowd-control-barricade-8-5-ft', '8.5 ft barricade'),
      ' covers the same distance with fewer pieces.',
    ),

    h('h2', null, 'Borrow, rent or buy?'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Borrow '), 'if your town supplies road barricades with the permit. Many do, so ask first.'),
      h('li', null, h('strong', null, 'Rent '), 'for a one-time event, from an event or traffic equipment rental company.'),
      h('li', null, h('strong', null, 'Buy '), 'if you run the same festival, game days or street fair every year and have a dry corner to stack panels in.'),
    ),

    h('h2', null, 'What to include when you request equipment'),
    h(
      'p',
      null,
      'List the event date, delivery ZIP code, the length of each run, and the barricade types on your permit or site plan. Note any delivery window and whether there is a forklift on site.',
    ),
  ),
  faqs: [
    {
      q: 'Can I use bike rack barricades to close a street?',
      a: 'Usually not. Bike rack or crowd control barricades are made to guide pedestrians. Some cities specifically bar event organizers from closing streets with them. Use the striped road barricades and signs named in your permit.',
    },
    {
      q: 'How many barricades do I need to close a street?',
      a: 'It depends on street width and local rules. A common range is 2 to 8 per opening, and two at each end is typical for a quiet residential block. Count every entry point, including side streets, and leave no gap a car could fit through.',
    },
    {
      q: 'Does the town provide barricades for a block party?',
      a: 'Some towns deliver them once the closure is approved. Others expect the host to supply them. Ask before you rent or buy anything.',
    },
    {
      q: 'How far ahead should I apply for a street closure?',
      a: 'Allow at least a month. Published lead times commonly run from two weeks to 30 days, and large public events can take longer.',
    },
  ],
  relatedProducts: [
    { label: 'Crowd control barricades', path: '/crowd-control-barricades' },
    { label: 'Water-filled barriers', path: '/water-filled-barriers' },
    { label: 'Event crowd control', path: '/uses/event-crowd-control' },
    { label: 'Schools and campuses', path: '/uses/schools-and-campuses' },
  ],
  relatedArticles: ['road-closed-barricade-guide', 'bike-rack-barricades-events-guide', 'parade-barricades-guide'],
}
