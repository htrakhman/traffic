import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'
import { link, table } from './helpers'

/**
 * ICP: event producers, race directors, schools, churches, towns. Search Console (Dec 2026): "bike rack barricades", "festival
 * barricades", "concert barricade", "what event fencing do i need for a 5k", "best crowd control equipment for concerts". Rewritten
 * 2026-12-28. Stage barrier point from UK HSE. Counts: length / panel length, rounded up, plus 10 percent spares rounded up. Weights
 * match seo/standards-facts.md.
 */
export const articleEventBarricadesBuyingGuide: Article = {
  slug: 'event-barricades-buying-guide',
  title: 'Event Barricades: Which Type and How Many You Need',
  excerpt:
    'Steel bike rack barricades suit most events, but stage fronts, streets and entry lines need different equipment. Here is what to use where, and how to count panels.',
  metaDescription:
    'Event barricades for parades, races, concerts and festivals: which type goes where, how many panels you need, and what to check before you order.',
  primaryKeyword: 'event barricades',
  secondaryKeywords: ['barricades for events', 'bike rack barricades', 'festival barricades', 'concert barricade', 'parade barricades', 'crowd control barricades', 'race barricades'],
  targetVolume: 500,
  datePublished: '2026-05-12',
  dateModified: '2027-01-01',
  readMinutes: 6,
  heroImage: '/photos/blog/event-barricades-buying-guide.webp',
  heroAlt: 'Runner crossing a finish area lined with steel barricades',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, 'Most events use steel bike rack barricades, the interlocking panels about 8 ft long and 43 in tall.'),
      ' They line routes, shape queues and mark off areas. They are not right for everything. The front of a concert stage, a closed street and an indoor line each need different equipment.',
    ),

    h('h2', null, 'Which barricade goes where?'),
    table(
      ['Spot', 'What to use', 'Why'],
      [
        ['Parade or race route', 'Steel bike rack barricades', 'Panels hook together into a long line'],
        ['Entry and ticket lines, outdoors', 'Steel or plastic crowd barricades', 'Short runs that can be moved'],
        ['Lines indoors', 'Belt stanchions', 'Small footprint on a hard floor'],
        ['Front of a concert stage', 'Stage barrier made for crowd pressure', 'Bike rack panels are not built for it'],
        ['Street closed to cars', 'Devices named in the traffic plan', 'Crowd barricades do not stop vehicles'],
        ['Ticketed edge of a festival', 'Temporary fence panels', 'Taller and harder to climb'],
      ],
    ),

    h('h2', null, 'How many event barricades do you need?'),
    h('p', null, 'Divide the length of the line by the panel length and round up. Then add about 10% for gates, corners and damage. With 8 ft panels:'),
    table(
      ['Layout', 'Line length', 'Panels', 'With 10% spare'],
      [
        ['One side, 100 ft', '100 ft', '13', '15'],
        ['Finish chute, 200 ft, both sides', '400 ft', '50', '55'],
        ['Parade block, 500 ft, both sides', '1,000 ft', '125', '138'],
        ['Closed area, 100 x 200 ft', '600 ft', '75', '83'],
      ],
    ),
    h(
      'p',
      null,
      'Standard 8 ft steel panels weigh about 33 to 44 lb each. That makes 138 panels roughly 4,600 to 6,100 lb, so plan the truck and the crew. Try your own numbers in the ',
      link('/tools/barricade-calculator', 'barricade calculator'),
      '.',
    ),

    h('h2', null, 'What fencing do you need for a 5K or road race?'),
    h(
      'p',
      null,
      h('strong', null, 'Barricade the start, the finish and the busy crossings, not the whole course.'),
      ' A 5K is about 16,400 ft long, so lining both sides would take more than 4,000 panels. Most races use:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Start and finish: '), 'steel barricades on both sides, with a gap for medical staff.'),
      h('li', null, h('strong', null, 'Turns and split points: '), 'short barricade runs or ', link('/traffic-cones-for-sale', 'cones'), ' with a volunteer.'),
      h('li', null, h('strong', null, 'Road crossings: '), 'signs and devices from the approved traffic plan.'),
    ),

    h('h2', null, 'What do you need for a parade or street fair?'),
    h(
      'p',
      null,
      'Put barricades where crowds are thickest: the start, the reviewing area, corners and the end. Leave marked crossing points so people do not climb over. The ',
      link('/blog/parade-barricades-guide', 'parade barricade guide'),
      ' covers the layout, and the ',
      link('/blog/street-closure-for-event-barricades', 'street closure guide'),
      ' covers the traffic side.',
    ),

    h('h2', null, 'Can you use bike rack barricades at a concert?'),
    h(
      'p',
      null,
      'Yes, for entry lines, walkways and marking off areas. ',
      h('strong', null, 'Not where a crowd can push toward the stage.'),
      ' A stage barrier has an A-shaped frame, so the crowd stands on its base plate and helps hold it down. The UK safety regulator says these barriers are normally used ',
      link('https://www.hse.gov.uk/event-safety/stage-barriers.htm', 'where there is a risk of crowd pressure'),
      '. Have a qualified person choose and lay out the stage front.',
    ),

    h('h2', null, 'Steel or plastic barricades?'),
    table(
      ['', 'Steel', 'Plastic'],
      [
        ['Weight per panel', 'About 33 to 44 lb for 8 ft', 'About 23 to 33 lb'],
        ['Look', 'Galvanized, or powder-coated in color', 'Molded in color'],
        ['Rust', 'Can rust where the coating is damaged', 'Does not rust'],
        ['Suits', 'Long runs, frequent use', 'Schools, churches, lighter setups'],
      ],
    ),
    h(
      'p',
      null,
      'The ',
      link('/compare/steel-vs-plastic-crowd-control-barricades', 'steel vs plastic comparison'),
      ' goes further. Many events use both.',
    ),

    h('h2', null, 'What should you check before ordering?'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Hooks. '), 'Styles differ between makers. If you already own panels, send a photo of the connection.'),
      h('li', null, h('strong', null, 'Feet. '), 'Flat feet suit pavement where people walk close by. Bridge feet suit grass and cable runs, but have a raised bar people can trip on. See ', link('/blog/barricade-feet-flat-or-bridge', 'flat feet or bridge feet'), '.'),
      h('li', null, h('strong', null, 'Exits and access. '), 'Agree on gates, exits and emergency lanes with the venue and the fire official before you count panels.'),
      h('li', null, h('strong', null, 'Room to pass. '), 'Accessible routes need at least 36 in of clear width, and more at tight turns.'),
      h('li', null, h('strong', null, 'Banners. '), 'Covers and mesh catch wind. Ask the maker before you hang them.'),
      h('li', null, h('strong', null, 'Moving them. '), 'Ask how many panels fit on a cart or pallet.'),
    ),

    h('h2', null, 'What to put in a quote request'),
    h(
      'p',
      null,
      'Give the event type, the length of line, the ground (pavement or grass) and the date you need the panels. A rough sketch helps. See the sizes on the ',
      link('/crowd-control-barricades', 'crowd control barricades page'),
      ', or use the ',
      link('#quote', 'quote form'),
      ' here. For entry lines, the ',
      link('/blog/event-queue-line-barricade-layout', 'queue layout guide'),
      ' shows how to size each lane.',
    ),
  ),
  faqs: [
    {
      q: 'What are event barricades called?',
      a: 'The steel panels are called bike rack barricades, bike rack barriers, French barriers or crowd control barricades. They all mean the same interlocking panel.',
    },
    {
      q: 'How many barricades do I need for a 500 ft parade route?',
      a: 'With 8 ft panels on both sides, 125. Adding 10% for gates, corners and damage makes 138.',
    },
    {
      q: 'What fencing do I need for a 5K?',
      a: 'Steel barricades at the start, the finish and busy spots, with cones and volunteers at turns. Road crossings follow the approved traffic plan. Most races do not line the whole course.',
    },
    {
      q: 'Can bike rack barricades be used in front of a stage?',
      a: 'Not where the crowd can push forward. Use a stage barrier made for crowd pressure, chosen and laid out by a qualified person.',
    },
    {
      q: 'Do event barricades stop cars?',
      a: 'No. Crowd barricades guide people on foot. Where vehicles are a risk, use the devices named in the traffic or security plan.',
    },
    {
      q: 'How heavy is an event barricade?',
      a: 'A standard 8 ft steel panel is about 33 to 44 lb. A plastic crowd panel is about 23 to 33 lb.',
    },
  ],
  relatedProducts: [
    { label: 'Crowd control barricades', path: '/crowd-control-barricades' },
    { label: '8 ft steel barricade', path: '/products/steel-crowd-control-barricade-8-ft' },
    { label: 'Plastic crowd barricade', path: '/products/plastic-crowd-control-barricade' },
    { label: 'Barricade calculator', path: '/tools/barricade-calculator' },
  ],
  relatedArticles: ['bike-rack-barricades-events-guide', 'event-queue-line-barricade-layout', 'street-closure-for-event-barricades'],
}
