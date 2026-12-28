import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'
import { link, table } from './helpers'

/**
 * ICP: event producers, towns, schools and civic groups running a parade.
 * Search Console (Dec 2026): "parade barricades", "parade barricade", "parade barriers" at about position 20.
 * Panel lengths come from catalog.ts. Counts are route feet divided by panel length, rounded up.
 */
export const articleParadeBarricadesGuide: Article = {
  slug: 'parade-barricades-guide',
  title: 'Parade Barricades: Types, Sizes and How Many You Need',
  excerpt:
    'Most parades use interlocking steel barricades for the crowd and striped road barricades for the side streets. Here is how to choose a size, count panels and plan the gaps.',
  metaDescription:
    'What barricades are used for parades, which panel length to choose, and how many you need per block or mile. Includes a count table and a worked example.',
  primaryKeyword: 'parade barricades',
  secondaryKeywords: [
    'parade barricade',
    'parade barriers',
    'crowd control parade barricade',
    'street fair barriers',
    'festival barricades',
    'parade route barricades',
  ],
  targetVolume: 500,
  datePublished: '2026-05-17',
  dateModified: '2026-12-28',
  readMinutes: 6,
  heroImage: '/photos/blog/parade-barricades-guide.webp',
  heroAlt: 'Parade drummers marching past a steel barricade',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Parade barricades are the interlocking steel panels, often called bike rack barricades, that keep spectators off the route. ',
      h('strong', null, 'To count them, divide the feet of route you want to line by the panel length, round up, then double it if you are lining both sides.'),
      ' With 8 ft panels, that is 13 per 100 ft of curb. Side streets need separate striped road barricades, because crowd panels do not stop or direct vehicles.',
    ),

    h('h2', null, 'What type of barricade is used for a parade?'),
    h('p', null, 'Most routes need the first two kinds in this table, and each does one job.'),
    table(
      ['Barricade', 'Job at a parade', 'What it cannot do'],
      [
        [link('/crowd-control-barricades', 'Interlocking steel panels'), 'Hold a continuous line between spectators and the route', 'Stop or direct vehicles'],
        [link('/blog/road-barricades-explained', 'Striped Type 3 road barricades'), 'Close side streets and the ends of the route to traffic, with a "Road Closed" sign', 'Hold back a crowd, or physically stop a car'],
        [link('/water-filled-barriers', 'Water-filled plastic barriers'), 'Mark a staging area, a vehicle lane or a closed driveway', 'Protect people from vehicles, unless that exact model is crash tested and installed as tested'],
        [link('/products/a-frame-parade-barricade', 'A-frame parade barricades'), 'Mark a line or a closed street with one long rail on two folding legs', 'Hold back a crowd that leans or pushes, or stop a car'],
        ['Cones and rope or tape', 'Mark a quiet stretch where few people gather', 'Hold a line if people lean or push'],
      ],
    ),
    h(
      'p',
      null,
      'Where a vehicle getting onto the route is a real concern, ask the police or a security professional what each approach needs. That is a different kind of barrier, and it should be chosen for the specific risk.',
    ),

    h('h2', null, 'Which parade barricade size should you choose?'),
    h(
      'p',
      null,
      'Steel crowd panels usually stand about 40 to 43 inches tall, so length is the main choice. Longer panels mean fewer pieces on a straight street. Shorter panels are easier to carry and follow corners better.',
    ),
    table(
      ['Panel', 'Per 100 ft, one side', 'Per 500 ft, one side', 'Per mile, one side', 'Suits'],
      [
        [link('/products/steel-crowd-control-barricade-6-5-ft', '6.5 ft'), '16', '77', '813', 'Corners, entrances, small crews'],
        [link('/products/steel-crowd-control-barricade-7-ft-bridge-feet', '7 ft, bridge feet'), '15', '72', '755', 'Grass, uneven ground, cable runs'],
        [link('/products/steel-crowd-control-barricade-7-5-ft', '7.5 ft'), '14', '67', '704', 'Mixed pavement and grass'],
        [link('/products/steel-crowd-control-barricade-8-ft', '8 ft'), '13', '63', '660', 'Long, straight, busy stretches'],
        [link('/products/steel-crowd-control-barricade-8-5-ft', '8.5 ft'), '12', '59', '622', 'Long, straight routes'],
      ],
    ),
    h(
      'p',
      null,
      'Looking for a 6 ft parade barricade? There are three close options: a ',
      link('/products/steel-crowd-control-barricade-6-5-ft', '6.5 ft steel panel'),
      ', a ',
      link('/products/plastic-crowd-control-barricade', 'plastic panel'),
      ' that covers 6 ft when linked, and an ',
      link('/products/a-frame-parade-barricade', 'A-frame with a 6 ft rail'),
      ' for marking a line without a crowd against it. If you are adding to panels you already own, compare the hook spacing and height first, because panels from different makers do not always connect.',
    ),

    h('h2', null, 'Flat feet or bridge feet?'),
    h(
      'p',
      null,
      'Flat feet lie close to the ground, so they are harder to trip on where people stand right against the line. Bridge feet arch up, which helps on grass and uneven ground and leaves room for a cable run. For a paved street with a dense crowd, flat feet are usually the better fit.',
    ),

    h('h2', null, 'How many barricades does a parade need?'),
    h('p', null, 'You rarely need to line the whole route. Mark up a map in this order:'),
    h(
      'ol',
      null,
      h('li', null, h('strong', null, 'Mark the busy stretches.'), ' The main street, the reviewing stand, performance spots and the finish usually draw the most people.'),
      h('li', null, h('strong', null, 'Measure each side separately.'), ' One side of a street may be a park or a wall and need nothing.'),
      h('li', null, h('strong', null, 'Take out the gaps.'), ' Leave openings for crosswalks, driveways, hydrants and emergency access. Ask the police and fire departments where they want them and how wide.'),
      h('li', null, h('strong', null, 'Divide by the panel length and round up'), ' for each separate run.'),
      h('li', null, h('strong', null, 'Add spares.'), ' About 5 percent is a practical starting point for corners, changes on the day and damaged panels.'),
    ),
    h('h3', null, 'Worked example: four blocks, both sides'),
    h(
      'p',
      null,
      'Say you are lining four 300 ft blocks on both sides, with one 16 ft crossing on each side of each block. Every block side needs 284 ft of line. Divided by 8 ft panels, that is 35.5, so 36 panels. Eight block sides come to 288 panels, and 5 percent spare brings the total to 303.',
    ),
    h(
      'p',
      null,
      'The ',
      link('/tools/barricade-calculator', 'barricade calculator'),
      ' does this for your own lengths. If you already have a map, you can put the measurements in the ',
      link('#quote', 'quote form'),
      '.',
    ),

    h('h2', null, 'Planning the side streets'),
    h(
      'p',
      null,
      'Every side street, alley and driveway that meets the route is a place where a car could turn in. List them all, then agree with the town on what goes at each one. The national sign manual says Type 3 barricades should be used to close a road, with the "Road Closed" sign at or near the center. The steps are in ',
      link('/blog/street-closure-for-event-barricades', 'how to close a street for an event'),
      '.',
    ),

    h('h2', null, 'A setup checklist for the day'),
    h(
      'ul',
      null,
      h('li', null, 'Drop panels along the curb in the right quantities before the crew starts hooking them together.'),
      h('li', null, 'Hook every panel to the next one. A single loose panel is the one that tips.'),
      h('li', null, 'Keep hydrants, ramps and marked emergency openings clear, and post a volunteer at each opening.'),
      h('li', null, 'Walk the line before the crowd arrives and look for feet sticking out into walkways.'),
      h('li', null, 'Have spare panels at two or three points along the route instead of all in one place.'),
      h('li', null, 'Plan the pickup too, since the street usually cannot reopen until the panels are out.'),
    ),
    h(
      'p',
      null,
      'For the wider plan, the national associations for cities, counties and their managers publish a short list of ',
      link('https://icma.org/sites/default/files/306319_Parade%20safety%20guide.pdf', '12 things to include in a parade safety plan'),
      '. It covers permits, the route map, drivers, viewing areas and insurance.',
    ),

    h('h2', null, 'Should you buy or borrow?'),
    h(
      'p',
      null,
      'For one parade a year, renting or borrowing is often simpler. Ask the town first, since public works or the police may already have panels. Owning makes more sense when several events a year use the same stock and you have somewhere to store it.',
    ),
  ),
  faqs: [
    {
      q: 'What are parade barricades called?',
      a: 'They go by several names: crowd control barricades, bike rack barricades, French barricades and police barricades. All of these usually mean interlocking steel panels, about 40 to 43 inches tall, that hook together end to end.',
    },
    {
      q: 'How many parade barricades do I need per mile?',
      a: 'With 8 ft panels, 660 for one side of a mile, or 1,320 for both sides. With 6.5 ft panels it is 813 per side. Most parades only line the busiest stretches, so measure those instead of the full route.',
    },
    {
      q: 'Can parade barricades stop a car?',
      a: 'No. Steel crowd panels guide people on foot and are not crash tested. Close side streets the way your permit or traffic plan says, and ask the police or a security professional if an approach needs a vehicle-rated barrier.',
    },
    {
      q: 'What size is a parade barricade?',
      a: 'Steel panels commonly run from 6.5 to 8.5 ft. Plastic panels cover about 6 ft each when linked. Most steel panels stand about 40 to 43 inches tall. Longer panels cover a straight street with fewer pieces. Shorter ones are easier to carry and turn corners better.',
    },
    {
      q: 'Do I need barricades along the whole parade route?',
      a: 'Usually not. Start with the places where people gather: the main street, the reviewing stand, performance spots and the finish. Your permit may set its own requirements, so check it before you count.',
    },
  ],
  relatedProducts: [
    { label: 'Crowd control barricades', path: '/crowd-control-barricades' },
    { label: 'A-frame parade barricade', path: '/products/a-frame-parade-barricade' },
    { label: 'Event crowd control planning', path: '/uses/event-crowd-control' },
    { label: 'Barricade calculator', path: '/tools/barricade-calculator' },
  ],
  relatedArticles: [
    'street-closure-for-event-barricades',
    'bike-rack-barricades-events-guide',
    'event-barricades-buying-guide',
  ],
}
