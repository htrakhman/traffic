import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'
import { link, table } from './helpers'

/**
 * ICP: public works directors, road supervisors and police or parks staff who share barricades.
 * Question: what should a town keep in its barricade inventory?
 * Sources checked 2026-12-30: MUTCD 11th edition with Revision 1 (6K.01, 6K.07, 2B road closed sign), ATSSA quality guidelines page,
 * FHWA work zone review page. Counts are a worked example, not a standard.
 */
export const articleTownBarricadeInventory: Article = {
  slug: 'town-barricade-inventory',
  title: 'What Should a Town Keep in Its Barricade Inventory?',
  excerpt:
    'Plan stock around the closures you actually do: enough Type III barricades to close a road at both ends, cones for a lane, crowd panels for events, plus signs, lights and spares.',
  metaDescription:
    'How a town can size its barricade inventory: Type III barricades, cones, crowd panels, signs and lights, with a worked count, storage and inspection tips.',
  primaryKeyword: 'municipal barricades',
  secondaryKeywords: [
    'public works barricades',
    'town barricade inventory',
    'street barricades',
    'road closure equipment',
    'barricades for municipalities',
  ],
  targetVolume: 50,
  datePublished: '2026-12-30',
  readMinutes: 6,
  heroImage: '/photos/blog/town-barricade-inventory.webp',
  heroAlt: 'Striped barricade with a ROAD CLOSED sign standing in flood water',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'A town should keep enough equipment for ',
      h('strong', null, 'the biggest closure it handles on its own, plus one emergency closure at the same time.'),
      ' For most, that means Type III barricades to close a road at both ends, cones for a lane closure, steel panels for crowds, and the signs, lights and sandbags that go with them.',
    ),
    h(
      'p',
      null,
      'No national rule sets the number. The count comes from your own streets and calendar, and this guide shows how to work it out.',
    ),

    h('h2', null, 'What belongs on the list?'),
    table(
      ['Item', 'What it is for', 'Not for'],
      [
        ['Type III barricades', 'Closing a road or a full lane', 'Lining a crowd'],
        ['Type I or II barricades', 'Marking a hazard where traffic keeps moving', 'Closing a whole road'],
        ['Cones, 28 in or taller, reflective', 'Tapers, lane closures and quick response', 'Closures left alone for days'],
        ['Drums', 'Longer jobs and higher-speed roads', 'Tight streets with little room'],
        ['Steel crowd panels', 'Parades, fairs and lines of people on foot', 'Stopping or directing vehicles'],
        ['Signs and stands', 'Warning drivers before they reach the closure', 'Replacing the barricade itself'],
        ['Lights, sandbags and spare batteries', 'Night closures and windy sites', 'Sandbags across striped rails'],
      ],
    ),
    h(
      'p',
      null,
      'The first and fifth rows get mixed up most often. A ',
      link('/products/type-3-barricade', 'Type III barricade'),
      ' has three striped rails and tells drivers a road is closed. A steel crowd panel has no stripes and guides people on foot. Many towns need both, and neither one does the other’s job.',
    ),

    h('h2', null, 'What do the national rules say?'),
    h(
      'p',
      null,
      'The ',
      link('https://mutcd.fhwa.dot.gov/kno_11th_Editionr1.htm', 'Manual on Uniform Traffic Control Devices (MUTCD)'),
      ' covers devices on public roads, and states adopt it with their own changes. The current version is the 11th edition with Revision 1. For stock planning, five points matter:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Type III barricades should be used to close a road. Each is at least 48 in long.'),
      h('li', null, 'Type I and II barricades are meant for places where traffic keeps moving.'),
      h('li', null, 'A ROAD CLOSED sign goes at or near the center of the road, on or above a Type III barricade.'),
      h('li', null, 'Devices used at night need to be retroreflective or lighted.'),
      h('li', null, 'In a taper, the space between cones in feet should be no more than the speed limit in mph. Along the straight part it can be twice that.'),
    ),
    h('p', null, 'Check your state DOT’s supplement before you write a specification, since it may ask for more.'),

    h('h2', null, 'How do you work out the count?'),
    h('p', null, 'List the closures you handled in the last two or three years, then pick three:'),
    h(
      'ol',
      null,
      h('li', null, h('strong', null, 'The biggest planned one, '), 'such as a parade or a street fair.'),
      h('li', null, h('strong', null, 'The usual one, '), 'such as a lane closure for a water main or a patch.'),
      h('li', null, h('strong', null, 'The surprise, '), 'such as a flooded road or a fallen tree at night.'),
    ),
    h('p', null, 'Count the equipment for each. Then ask which two could happen on the same day, and stock for that pair.'),

    h('h2', null, 'Worked example: a small public works department'),
    h(
      'p',
      null,
      'This town has streets 30 ft wide, a 30 mph limit and two crews. It wants to run one planned road closure and one emergency closure at once, two lane closures, and one 200 ft crowd line.',
    ),
    table(
      ['Item', 'How it was counted', 'Total'],
      [
        ['8 ft Type III barricades', '3 across each end with small gaps, 2 ends, 2 closures', '12'],
        ['ROAD CLOSED signs', '1 at each end', '4'],
        ['ROAD CLOSED AHEAD signs and stands', '1 on each approach', '4'],
        ['Barricade lights', '2 on each Type III', '24'],
        ['28 in reflective cones', '15 for each lane closure, 2 crews', '30'],
        ['8.5 ft steel crowd panels', '200 ft divided by 8.5 ft', '24'],
      ],
    ),
    h(
      'p',
      null,
      'The 15 cones come from a 12 ft lane with a 180 ft taper: 7 cones at 30 ft apart, 4 more along a 200 ft work area at 60 ft apart, and 4 for the far end and driveways. The ',
      link('/tools/cone-taper-calculator', 'cone taper calculator'),
      ' does this for other speeds, and the ',
      link('/tools/barricade-calculator', 'barricade calculator'),
      ' handles the crowd line.',
    ),
    h(
      'p',
      null,
      'Add spares on top. One in ten is a simple first guess for cones and panels. After a year, replace it with the number you actually lost or damaged. Detour signs depend on the route, so plan those street by street.',
    ),

    h('h2', null, 'Should you own, borrow or rent?'),
    h(
      'p',
      null,
      'Own what you need without warning. A flooded road at 2 a.m. cannot wait for a loan or a rental counter, so closure barricades, cones, signs and lights belong in your own yard.',
    ),
    h(
      'p',
      null,
      'Crowd panels are different, because events are planned. If you use them once a year, borrowing from a neighboring town or renting is usually the better choice. If parades, fairs and school events add up to several uses a year, owning starts to make sense. Neighbors can also agree on one panel length and hook style, so shared panels link together.',
    ),

    h('h2', null, 'Where should it all live?'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Load an emergency set. '), 'Keep one full road closure together on a trailer or marked rack, so one person can find it in the dark.'),
      h('li', null, h('strong', null, 'Store lights dry. '), 'Take batteries out for long storage and keep a dated box of spares.'),
      h('li', null, h('strong', null, 'Protect the sheeting. '), 'Stack barricades so striped faces do not rub, and keep signs upright with something soft between them.'),
      h('li', null, h('strong', null, 'Use carts for crowd panels. '), 'A ', link('/products/barricade-cart', 'barricade cart'), ' holds about 20 to 30 panels and saves carrying them one by one.'),
      h('li', null, h('strong', null, 'Mark ownership. '), 'Stencil the department name on the frame, never on the reflective stripes.'),
    ),

    h('h2', null, 'How do you know when to replace something?'),
    h(
      'p',
      null,
      'Go by condition, not age. Look at the stripes at night with headlights, because sheeting that looks fine by day can be dull in the dark. The American Traffic Safety Services Association publishes ',
      link('https://www.atssa.com/resource/quality-guidelines/', 'quality guidelines'),
      ' that help crews judge whether signs, barricades, drums, cones and lights are still fit to use.',
    ),
    h('p', null, 'Do a full count and check twice a year, for example before storm season and before event season. Pull anything with:'),
    h(
      'ul',
      null,
      h('li', null, 'Stripes that are faded, torn or covered in tar or paint'),
      h('li', null, 'Cracked rails, bent legs or missing bolts'),
      h('li', null, 'Lights that are dim or do not flash'),
      h('li', null, 'Cones that lean or have lost their collars'),
      h('li', null, 'Crowd panels with bent hooks that no longer link'),
    ),
    h(
      'p',
      null,
      'Watch how sandbags are used too. In the photo above, the bag lies across the top rail. The MUTCD describes placing them on the lower parts of the frame, where they hold the barricade down and leave the stripes clear.',
    ),

    h('h2', null, 'What should the request say?'),
    h(
      'p',
      null,
      'Suppliers can only match what is written down. For each line give the type, length, rail material, sheeting grade your state DOT calls for, sign wording and size, light type, and quantity. Ask for documents showing that road devices meet the crash standard your state DOT requires. Your purchasing office can tell you whether you need several quotes or a bid.',
    ),
    h(
      'p',
      null,
      'If you have a count, or only a list of the closures you handle, the ',
      link('#quote', 'quote form'),
      ' takes either one. For planning a single event, see ',
      link('/blog/street-closure-for-event-barricades', 'how to close a street for an event'),
      '. For a longer closure, see the ',
      link('/blog/road-closed-barricade-guide', 'road closed barricade guide'),
      '.',
    ),
  ),
  faqs: [
    {
      q: 'How many barricades does a town need?',
      a: 'Enough for its biggest planned closure plus one emergency at the same time. Closing a 30 ft street at both ends takes about six 8 ft Type III barricades, so two closures at once take about twelve, plus spares.',
    },
    {
      q: 'What type of barricade is used to close a road?',
      a: 'A Type III barricade, which has three striped rails and is at least 48 in long. The MUTCD says Type III should be used to close a road, with a ROAD CLOSED sign at or near the center.',
    },
    {
      q: 'Can a town use steel crowd control barricades to close a street?',
      a: 'Not as the road closure. They guide people on foot and do not warn or stop vehicles. Use Type III barricades and signs for traffic, and crowd panels for the people inside the closed area.',
    },
    {
      q: 'How often should barricades be inspected?',
      a: 'A full count and check twice a year is a practical habit, such as before storm season and before event season. Also check each device before it goes out, including how the stripes look at night.',
    },
  ],
  relatedProducts: [
    { label: 'Type III barricade', path: '/products/type-3-barricade' },
    { label: 'Type I, II and III barricades', path: '/barricades' },
    { label: 'ROAD CLOSED sign', path: '/products/road-closed-sign' },
    { label: 'Crowd control barricades', path: '/crowd-control-barricades' },
  ],
  relatedArticles: ['road-closed-barricade-guide', 'street-closure-for-event-barricades', 'type-iii-barricade-vs-type-i-type-ii'],
}
