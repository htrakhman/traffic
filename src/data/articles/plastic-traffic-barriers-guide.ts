import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'
import { link, table } from './helpers'

/**
 * ICP: contractors, facilities teams and event producers.
 * Search Console (Dec 2026): "plastic traffic barriers", "plastic barriers", "plastic construction barriers".
 * Sizes come from catalog.ts. Water weight is gallons x 8.3 lb. Concrete is about 400 lb per foot (precast spec sheets).
 */
export const articlePlasticTrafficBarriersGuide: Article = {
  slug: 'plastic-traffic-barriers-guide',
  title: 'Plastic Traffic Barriers: Types, Sizes and Uses',
  excerpt:
    'Plastic traffic barriers are hollow sections that link together and take water for weight. Here are the common sizes, what each is used for, how many you need, and when the job calls for concrete instead.',
  metaDescription:
    'Plastic traffic barriers explained: 32 and 42 inch sizes, water weight, how many per 100 ft, and when a job needs a crash-tested or concrete barrier.',
  primaryKeyword: 'plastic traffic barriers',
  secondaryKeywords: [
    'plastic barriers',
    'plastic construction barriers',
    'plastic road barriers',
    'plastic jersey barriers',
    'plastic barriers for construction',
    'traffic barriers plastic',
  ],
  targetVolume: 500,
  datePublished: '2026-05-11',
  dateModified: '2026-12-26',
  readMinutes: 6,
  heroImage: '/photos/blog/plastic-traffic-barriers-guide.webp',
  heroAlt: 'Orange and white plastic barriers with fence panels on top',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Plastic traffic barriers are hollow polyethylene sections that link end to end and can be filled with water so they stay put. ',
      h('strong', null, 'They mark lanes, close sidewalks and outline work areas. Most of them, full or empty, do not protect workers or stop a vehicle.'),
      ' If the job needs protection from traffic, the plan should name a crash-tested barrier.',
    ),

    h('h2', null, 'Plastic barrier sizes and what each is for'),
    table(
      ['Barrier', 'Length', 'Height', 'Often used for'],
      [
        [link('/products/low-profile-water-filled-barrier-8-ft', 'Low-profile'), '8 ft', 'about 20 in', 'Airfields, parking lanes, places where drivers need to see over it'],
        [link('/products/stackable-water-filled-barrier-32x48', 'Stackable, 32 in'), '4 ft', '32 in', 'Sidewalk closures, driveways, tight curves'],
        [link('/products/water-filled-barrier-32x72', 'Water wall, 32 in'), '6 ft', '32 in', 'Marking traffic lanes and parking areas'],
        [link('/products/water-filled-barrier-42-inch', 'Interlocking, 42 in'), '6 ft', '42 in', 'Keeping people out of an area, or as a base for fence panels'],
        [link('/products/plastic-jersey-barrier-42x72', 'Plastic jersey, 42 in'), '6 ft', '42 in', 'Yards, campus roads and lane separation'],
      ],
    ),
    h(
      'p',
      null,
      h('strong', null, '32 or 42 inches? '),
      'Choose 32 inches when drivers and people need a clear view across the line. Choose 42 inches to discourage people from climbing over, or when you plan to add a ',
      link('/products/water-filled-barrier-with-fence-panel', 'fence panel on top'),
      '.',
    ),

    h('h2', null, 'Do plastic barriers stop cars?'),
    h(
      'p',
      null,
      'Do not plan on it. The national manual for traffic devices, the MUTCD, treats linked plastic sections as longitudinal channelizing devices. That means they show people where to go. It says they should not be used to shield obstacles or protect workers unless they have been tested and accepted as a barrier.',
    ),
    h(
      'p',
      null,
      'Water does not change that. It makes a section harder to move, but it does not make it a crash barrier. Some specific models have been crash tested. Those count only when they are installed exactly as tested, including the fill level, connectors and length. If your plan asks for one, get the test level and the acceptance letter for that exact model.',
    ),

    h('h2', null, 'Plastic or concrete?'),
    table(
      ['', 'Plastic', 'Concrete'],
      [
        ['Main job', 'Mark a line and guide traffic or people', 'Redirect vehicles, when it is a tested design installed as specified'],
        ['Weight to move', 'Light when empty, so it can be placed by hand', 'About 400 lb per foot, so roughly 4,000 lb for a 10 ft section'],
        ['Equipment', 'A water source, plus a pump if there is no hose', 'A crane, forklift or loader'],
        ['Moving it again', 'Drain, move, refill', 'Lift again'],
        ['Watch for', 'Wind when empty, freezing water, drainage', 'Ground strength, lifting access'],
      ],
    ),
    h(
      'p',
      null,
      'If moving traffic runs next to workers, start with what the plan requires, not the weight. The full comparison is in ',
      link('/compare/water-filled-vs-concrete-jersey-barriers', 'water-filled vs concrete barriers'),
      '.',
    ),

    h('h2', null, 'Where plastic barriers work well'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Sidewalk closures. '), 'Sections used for pedestrians must interlock with no gaps that people could stray through.'),
      h('li', null, h('strong', null, 'Construction sites. '), 'They outline storage yards, entrances and walkways away from live traffic.'),
      h('li', null, h('strong', null, 'Parking lots and campuses. '), 'They separate lanes and block off spaces.'),
      h('li', null, h('strong', null, 'Events. '), 'They mark vehicle lanes and loading areas. For the crowd line itself, ', link('/crowd-control-barricades', 'steel crowd control barricades'), ' are the usual choice.'),
    ),

    h('h2', null, 'How many do you need, and how heavy are they?'),
    h('p', null, 'Divide the length of the line by the section length and round up:'),
    table(
      ['Line', '4 ft sections', '6 ft sections', '8 ft sections'],
      [
        ['50 ft', '13', '9', '7'],
        ['100 ft', '25', '17', '13'],
        ['250 ft', '63', '42', '32'],
        ['500 ft', '125', '84', '63'],
      ],
    ),
    h(
      'p',
      null,
      'Water weighs about 8.3 lb per gallon. Many 42 inch sections have a fill line at about 100 gallons, which adds about 830 lb. For a 100 ft line of 17 sections, that is about 1,700 gallons, so plan the water source before the barriers arrive.',
    ),

    h('h2', null, 'Setting them up'),
    h(
      'ol',
      null,
      h('li', null, 'Place the sections empty, in their final position.'),
      h('li', null, 'Connect them before filling. Full sections are very hard to line up.'),
      h('li', null, 'Fill to the level the maker gives for that model.'),
      h('li', null, 'Add reflective material if the line will guide vehicles at night.'),
      h('li', null, 'Check the level, caps and connections during the job, and ask the maker about freezing weather.'),
      h('li', null, 'Decide where the water will drain before you pull the plugs.'),
    ),
    h(
      'p',
      null,
      'Can you leave them empty? Sometimes, for a short indoor or sheltered job. Outdoors, wind can move an empty section, so follow the maker\'s instructions.',
    ),

    h('h2', null, 'What to include when you ask for a quote'),
    h(
      'p',
      null,
      'Give the length of the line, the height you want, the color, and what is on each side of it. If your plan calls for a crash-tested barrier, include the test level. You can put all of it in the ',
      link('#quote', 'quote form'),
      '.',
    ),
  ),
  faqs: [
    {
      q: 'What are plastic traffic barriers used for?',
      a: 'Marking traffic lanes, closing sidewalks, outlining construction areas and separating parking areas. They guide drivers and people on foot. Most are not built to protect workers or stop vehicles.',
    },
    {
      q: 'What size are plastic traffic barriers?',
      a: 'Common sections are 32 or 42 inches tall and 4 or 6 ft long. Most low-profile versions are about 10 inches tall and 8 ft long.',
    },
    {
      q: 'Will a water-filled plastic barrier stop a car?',
      a: 'Do not count on it. Most are channelizing devices, full or empty. Only a specific crash-tested model, installed exactly as tested, can serve as a barrier, and only up to its tested level.',
    },
    {
      q: 'How many plastic barriers do I need for 100 ft?',
      a: '17 sections at 6 ft long, 25 at 4 ft or 13 at 8 ft. Divide the length by the section length and round up.',
    },
    {
      q: 'How much does a plastic barrier weigh when it is full?',
      a: 'Add 8.3 lb for each gallon to the empty weight. A 42 inch section filled to a 100 gallon line gains about 830 lb. Filled to the top at 150 to 180 gallons, it gains about 1,250 to 1,490 lb.',
    },
    {
      q: 'Are plastic barriers allowed under the MUTCD?',
      a: 'Yes, as channelizing devices. They can be used in place of a line of cones, drums or barricades. They should not be used to protect workers or shield obstacles unless the model has been tested and accepted as a barrier.',
    },
  ],
  relatedProducts: [
    { label: 'Water-filled barriers', path: '/water-filled-barriers' },
    { label: 'Water-filled vs concrete barriers', path: '/compare/water-filled-vs-concrete-jersey-barriers' },
    { label: 'Construction site perimeter', path: '/uses/construction-site-perimeter' },
    { label: 'Sidewalk and street closures', path: '/uses/sidewalk-and-street-closures' },
  ],
  relatedArticles: [
    'plastic-jersey-barriers-vs-concrete',
    'water-filled-barriers-buying-guide',
    'road-barricades-explained',
  ],
}
