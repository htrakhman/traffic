/**
 * Product catalog for /products/:slug and the category pages.
 *
 * No prices on the site: every order is quoted from a verified supplier total.
 * Every title and description is written in-house — never paste supplier or
 * competitor copy into this file.
 */

import { JOBSITE_CATEGORIES, JOBSITE_PRODUCTS } from './catalogJobsite'
import { MORE_CATEGORIES, MORE_GUIDES, MORE_PRODUCTS } from './catalogMore'
import { SIGN_CATEGORIES, SIGN_PRODUCTS } from './catalogSigns'

export type CategoryId =
  | 'crowd-control-barricades'
  | 'water-filled-barriers'
  | 'traffic-cones'
  | 'delineator-posts'
  | 'temporary-fence-panels'
  | 'traffic-barricades'
  | 'channelizer-drums'
  | 'work-zone-signs'
  | 'arrow-boards-and-message-signs'
  | 'traffic-signs'
  | 'safety-vests-and-ppe'
  | 'parking-lot-safety'
  | 'warning-lights'
  | 'flagger-and-site-supplies'
  | 'pavement-marking'
  | 'tarps-and-sheeting'
  | 'rope-cable-and-tie-downs'
  | 'safety-signs'

export interface Category {
  id: CategoryId
  /** Root-relative URL of the category page. */
  path: string
  name: string
  /** Short label for nav and cards. */
  shortName: string
  title: string
  description: string
  intro: string[]
  faqs: { q: string; a: string }[]
  /** Photo shown beside the intro on the category page. */
  heroImage?: string
  heroAlt?: string
  /** Buying-guide blocks shown under the product grid. */
  sections?: { heading: string; body: string[] }[]
  /** True when the category has its own hand-written page at `path` instead of the shared CategoryPage. */
  custom?: boolean
}

/** A choice the buyer makes when ordering (size, color, sheeting...). Shown as pickers on the product page. */
export interface ProductOption {
  label: string
  values: string[]
}

export interface Product {
  slug: string
  category: CategoryId
  name: string
  /** One sentence, used for cards and the meta description. */
  summary: string
  body: string[]
  specs: [string, string][]
  bestFor: string[]
  /** Nominal length of one unit in feet, for products set end to end. Drives the "how many do I need" tables. */
  lengthFt?: number
  faqs: { q: string; a: string }[]
  image?: string
  /** Describes what the photo shows (it may not be the exact model). */
  imageAlt?: string
  /** Shown under the photo when its licence requires attribution. */
  imageCredit?: { by: string; source: string; license: string; licenseUrl: string }
  /** Sizes, colors and other choices available on request. */
  options?: ProductOption[]
  /** Products with the same family are versions of one item; `variant` is the short label for this one. */
  family?: string
  variant?: string
}

const BASE_CATEGORIES: Category[] = [
  {
    id: 'crowd-control-barricades',
    heroImage: '/photos/use-event-crowd-control.webp',
    heroAlt: 'Crowd lined up behind steel barricades at a street event',
    path: '/crowd-control-barricades',
    name: 'Crowd Control Barricades',
    shortName: 'Crowd control barricades',
    title: 'Crowd Control Barricades for Sale | Steel Bike Rack Barriers',
    description:
      'Steel crowd control barricades (bike rack barriers) in 6.5 to 8.5 ft lengths, flat or bridge feet, galvanized or color. Compare sizes, see how many you need, request a quote.',
    intro: [
      'A crowd control barricade is a freestanding steel frame, usually 6.5 to 8.5 ft long and about 43 in tall, that hooks to the next panel to make a continuous line. The same product is sold as a bike rack barricade, a steel or metal crowd control barrier, a pedestrian barrier, a police barricade or a French barrier.',
      'Three choices decide the order: panel length, foot style and finish. Shorter panels are easier to carry and follow curves. Longer panels cover the same line with fewer pieces. These barricades guide people on foot. They are not built to stop vehicles.',
    ],
    sections: [
      {
        heading: 'Which length should I choose?',
        body: [
          'Choose 6.5 or 7 ft panels for entrances, stage fronts, queue lines and anywhere one person moves them often. Choose 8 or 8.5 ft panels for parade routes, race courses, festival grounds and other long straight runs.',
          'If you are adding to barricades you already own, match the length and the hook style. Hooks differ between makers, so send a photo or a measurement of the connection with your quote request.',
        ],
      },
      {
        heading: 'Flat feet or bridge feet?',
        body: [
          'Flat feet lie close to the ground, which suits paved areas where people walk along the line. Bridge feet lift the frame on a crossbar, which suits grass, gravel, curbs and cable runs, but the raised bar is easier to trip on beside a walking path.',
          'On many models the feet come off, so panels stack flatter and a bent foot can be replaced on its own. Ask whether the feet are welded or removable.',
        ],
      },
      {
        heading: 'Steel, plastic or water-filled?',
        body: [
          'Steel panels are the common pick for crowds and queues because they are narrow and link in seconds. Plastic barricades are lighter, come in more colors and do not rust. Water-filled barriers are much heavier once filled and are used around vehicle areas.',
          'Many events use more than one kind: steel where people line up, and devices from the traffic plan where vehicles are nearby. The venue, police or fire department plan decides what goes where.',
        ],
      },
      {
        heading: 'What to put in a quote request',
        body: [
          'Send the quantity or the length of the line, the panel length, foot style and finish, and the delivery city and state. Add whether there is a forklift or loading dock at the site, and the date of the event if there is one.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many crowd control barricades do I need?',
        a: 'Divide the length of the line in feet by the panel length and round up, then add spares for gates and corners. 300 ft of line is 38 panels at 8 ft, or 47 at 6.5 ft.',
      },
      {
        q: 'What is the difference between a crowd control barricade and a bike rack barricade?',
        a: 'They are the same thing. "Bike rack" is a nickname, because the row of upright bars looks like a bicycle rack. Pedestrian barrier, police barricade and French barrier usually mean this product too.',
      },
      {
        q: 'What size is a standard crowd control barricade?',
        a: 'Most steel panels are 6.5 to 8.5 ft long and 40 to 43 in tall. Exact dimensions vary by maker, so check the spec on the quote if new panels have to match old ones.',
      },
      {
        q: 'Galvanized or powder coated?',
        a: 'Galvanized steel has a zinc coating that resists rust, so it is the usual choice for outdoor use. Powder coating adds color for branded events but can chip with heavy handling.',
      },
      {
        q: 'Can crowd control barricades be used on a road closure?',
        a: 'Not as the traffic control device. They are for pedestrians and are not crash tested for vehicles. A road closure follows a traffic control plan, which normally calls for Type III barricades and signs.',
      },
      {
        q: 'Do you sell used crowd control barricades?',
        a: 'You can ask. Say in the quote notes that used panels are acceptable, along with the quantity and the condition you can accept. On used panels, look at the hooks, the welds and the feet.',
      },
      {
        q: 'How are crowd control barricades stored and moved?',
        a: 'Panels are stacked flat on a pallet or stood on edge in a barricade cart. Removable feet let the stack sit flatter. A forklift or pallet jack makes unloading a large order easier.',
      },
    ],
  },
  {
    id: 'water-filled-barriers',
    heroImage: '/photos/use-sidewalk-and-street-closures.webp',
    heroAlt: 'Water-filled barriers with fence panels closing off a sidewalk work area',
    path: '/water-filled-barriers',
    name: 'Water Filled Barriers',
    shortName: 'Water filled barriers',
    title: 'Water Filled Barriers for Sale | Plastic Jersey Barriers',
    description:
      'Compare water-filled barriers by height, length, empty and filled weight. See how many you need, how to fill, move and store them, and request a quote.',
    intro: [
      'A water-filled barrier is a hollow plastic wall section, usually 4 to 8 ft long, that is set in place empty and then filled from a hose for weight. The same product is sold as a plastic jersey barrier, a water barricade or a water wall.',
      'Height decides the job. Low units about 10 in tall mark edges without blocking the view. 32 in units form lanes. 42 in units close off an area and can often take a fence panel. Most models guide drivers and people on foot. They are not built to stop a vehicle.',
    ],
    sections: [
      {
        heading: 'Which size should I choose?',
        body: [
          'Choose a 32 in tall barrier when drivers and staff need to see over the line, such as parking lanes, event entrances and yard traffic. Choose a 42 in barrier when the line has to keep people out, or when you want a fence panel on top.',
          'For length, 6 ft units suit straight runs. 4 ft units fit driveways, narrow sidewalks and tighter curves, and they are lighter to lift empty. Low 8 ft units are made for ramps, aprons and lanes where nothing can stand tall.',
        ],
      },
      {
        heading: 'How do you work out the filled weight?',
        body: [
          'Water weighs about 8.3 lb per gallon. Multiply the gallons by 8.3 and add the empty weight. An 80 lb barrier holding 100 gallons weighs about 910 lb.',
          'Use the empty weight to plan lifting and the filled weight to check a slab, deck or garage floor. Many 42 in models are filled to a line below the top, so the working weight is less than the full capacity suggests. The spec sheet for the exact model shows the fill line.',
        ],
      },
      {
        heading: 'Water-filled or concrete?',
        body: [
          'Plastic barriers can be set by hand and moved again once drained, so they suit short jobs, changing layouts and sites a crane cannot reach. Concrete weighs about 400 lb per foot and needs lifting equipment, but it does not have to be filled and does not freeze.',
          'Where a plan calls for a barrier that protects workers from traffic, use the crash-tested system named in the plan. A standard plastic barrier does not take its place, filled or empty.',
        ],
      },
      {
        heading: 'How are they set up, filled and moved?',
        body: [
          'Set the empty units on firm, level ground, connect them, check that the drain plugs are tight, then fill through the top. Filling time is gallons divided by hose flow: 100 gallons at 10 gallons a minute is 10 minutes for each barrier.',
          'Drain a barrier before you move it. Many models have forklift openings in the base for lifting empty units, and the maker\'s manual says which openings to use. Keep every joint connected so that no gaps open along a walking route.',
        ],
      },
      {
        heading: 'What about freezing weather?',
        body: [
          'Plain water freezes and expands, which can crack the shell. The simplest step is to drain the barriers before a freeze. If they have to stay out, follow the maker\'s instructions on fill level and additives, and check local rules before draining treated water.',
        ],
      },
      {
        heading: 'What to put in a quote request',
        body: [
          'Send the quantity or the length of the line, the height, the color and the delivery city and state. Add whether you want fence panels, whether the site has a forklift or loading dock, and any crash-test requirement written in the plan. If the new units have to connect to ones you own, include the maker or a photo of the joint.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many water-filled barriers do I need?',
        a: 'Divide the length of the line in feet by the barrier length and round up. 100 ft takes 17 barriers at 6 ft, 25 at 4 ft, or 13 at 8 ft. Add spares for corners and openings.',
      },
      {
        q: 'How much does a water-filled barrier weigh?',
        a: 'Most 6 ft barriers weigh about 65 to 170 lb empty. Add about 8.3 lb for each gallon of water. With 100 gallons, that comes to roughly 900 to 1,000 lb.',
      },
      {
        q: 'Are water-filled barriers crash rated?',
        a: 'Most are not. Only specific models, tested under MASH or the older NCHRP 350 and installed exactly as tested, may be used as a crash barrier. Ask for the test level and acceptance letter for the exact model.',
      },
      {
        q: 'What is the difference between a water-filled barrier and a plastic jersey barrier?',
        a: 'Often nothing. "Jersey" describes the sloped shape copied from concrete highway barriers. Most plastic jersey barriers are water-filled, but some water-filled barriers have straight sides instead.',
      },
      {
        q: 'Do water-filled barriers freeze?',
        a: 'Yes. Plain water can freeze and crack the plastic. Drain them before a freeze, or follow the maker\'s instructions on fill level and additives.',
      },
      {
        q: 'Can you fill them with sand instead of water?',
        a: 'Some models allow it and some do not. Sand is heavier than water and much harder to remove, so check the spec sheet for the exact model first.',
      },
      {
        q: 'Can water-filled barriers be used on a sidewalk closure?',
        a: 'Yes, they are often used to separate people from a work area. The sections should interlock with no gaps, and the approved plan decides the walking route and signs.',
      },
      {
        q: 'Can you put a fence on top?',
        a: 'Many 42 in models accept a matching fence panel, for an overall height of about 7 to 8.5 ft. Panels are made for a specific barrier, so order the two together. Wind pushes harder on a fenced line, so follow the maker\'s fill instructions.',
      },
    ],
  },
  {
    id: 'traffic-cones',
    custom: true,
    heroImage: '/photos/use-road-work-lane-closures.webp',
    heroAlt: 'Orange traffic cones lined up along a road edge',
    path: '/traffic-cones-for-sale',
    name: 'Traffic Cones',
    shortName: 'Traffic cones',
    title: 'Traffic Cones for Sale',
    description: 'Traffic cones from 12 to 36 inches.',
    intro: [],
    faqs: [],
  },
  {
    id: 'delineator-posts',
    heroImage: '/photos/surface-mount-delineator-48-inch.webp',
    heroAlt: 'Row of flexible delineator posts along a paved path',
    path: '/delineator-posts',
    name: 'Delineator Posts',
    shortName: 'Delineator posts',
    title: 'Delineator Posts for Sale | Portable & Surface Mount Channelizers',
    description:
      'Portable 42 inch delineator posts with rubber bases and flexible surface-mount posts in 36 and 48 inch heights. Wholesale and bulk quotes.',
    intro: [
      'A delineator post is a narrow upright marker that guides drivers along an edge or lane line. It takes up far less room than a cone or drum, which is why you see them separating bike lanes, toll plazas, parking garage ramps and long work zone tapers.',
      'There are two families. Portable posts sit in a weighted rubber base and move with the job. Surface-mount posts bolt or glue to the pavement and bend over when hit, then spring back, so they suit permanent lane separation.',
    ],
    faqs: [
      {
        q: 'Portable base or surface mount?',
        a: 'Use a portable base when the layout changes day to day, such as work zones and events. Use surface mount for anything that stays put for months: bike lanes, loading zones, parking separators.',
      },
      {
        q: 'What base weight do I need for a 42 inch post?',
        a: '8 lb bases are fine for parking lots and low-speed areas. Go to 12 lb or more for open roads, wind or truck traffic.',
      },
      {
        q: 'Is reflective sheeting included?',
        a: 'Portable posts normally come with two reflective bands. Surface-mount posts are often sold with sheeting as a separate line; ours are quoted with standard high-intensity sheeting included.',
      },
    ],
  },
  {
    id: 'temporary-fence-panels',
    heroImage: '/photos/use-construction-site-perimeter.webp',
    heroAlt: 'Construction area keep out sign on a chain link fence',
    path: '/temporary-fence-panels',
    name: 'Temporary Fence Panels',
    shortName: 'Temporary fence panels',
    title: 'Temporary Fence Panels for Sale | 6 x 12 Chain Link & Barrier Toppers',
    description:
      'Galvanized 6 ft x 12 ft temporary chain link fence panels, plastic panel fencing and fence toppers for water-filled barriers.',
    intro: [
      'Panel fencing gives a job site or event a full-height perimeter without digging post holes. Each panel stands in a stand or base, clamps to the next, and unclamps the same way.',
      'Galvanized 6 x 12 chain link panels are the contractor standard for security. Plastic panels are lighter and more visible, so they suit short events and pedestrian routing. Fence toppers mount on water-filled barriers to turn a low wall into a 7 to 8.5 ft enclosure.',
    ],
    faqs: [
      {
        q: 'How many fence panels for my site?',
        a: 'Divide the perimeter by 12 for 6 x 12 panels and round up. Add one stand per panel plus one, and one clamp per joint. Plan sandbags or weights on windy or exposed sites, especially with privacy screen attached.',
      },
      {
        q: 'Do panels come with stands and clamps?',
        a: 'Usually not. Stands, clamps and bracing are separate items. Tell us your run length and we will quote the full kit.',
      },
    ],
  },
]

const BASE_PRODUCTS: Product[] = [
  // ── Crowd control barricades ─────────────────────────────────────────────
  {
    slug: 'steel-crowd-control-barricade-6-5-ft',
    category: 'crowd-control-barricades',
    name: '6.5 ft Steel Crowd Control Barricade',
    summary:
      'The compact steel barricade: hot-dip galvanized, light enough for one person to place, and short enough to turn tight corners.',
    body: [
      'The 6.5 ft length is the easiest steel barricade to work with. One person can lift and hang it, it fits in a pickup bed, and the short span follows curved lines around stages, entrances and queues without leaving gaps.',
      'You need more units per foot than a longer panel, so it makes most sense for venues, schools and smaller events where handling matters more than covering distance.',
    ],
    specs: [
      ['Length', '6.5 ft (about 78 in)'],
      ['Height', 'about 43 in'],
      ['Frame', 'Steel tube, hot-dip galvanized'],
      ['Feet', 'Flat feet'],
      ['Connection', 'Hook and loop, interlocks end to end'],
      ['Weight', 'About 22 to 40 lb, by gauge; often near 29 lb'],
      ['Tube size', 'About 1.5 in frame, 1/2 to 5/8 in uprights'],
    ],
    lengthFt: 6.5,
    bestFor: ['Venue entrances and queue lines', 'Stage fronts and VIP areas', 'Small crews without a lift'],
    faqs: [
      {
        q: 'How many 6.5 ft barricades cover 100 ft?',
        a: '16 panels, since each panel covers about 6.5 ft once hooked together. Add a spare for a gate opening.',
      },
      {
        q: "Can one person set up a 6.5 ft barricade?",
        a: "Yes. It is the easiest length to handle alone. Stand the panel up, then drop its hook into the loop on the next panel.",
      },
      {
        q: "Can this barricade stop a vehicle?",
        a: "No. Steel crowd control barricades guide people on foot and are not crash tested. Use barricades or barriers that your traffic plan names for vehicles.",
      },
    ],
    image: '/catalog/metal-crowd-control-barricade.webp',
  },
  {
    slug: 'steel-crowd-control-barricade-7-5-ft',
    category: 'crowd-control-barricades',
    name: '7.5 ft Galvanized Steel Barricade',
    summary:
      'A middle-length galvanized barricade that balances coverage and handling, popular with municipalities and rental fleets.',
    body: [
      'At 7.5 ft, each panel covers about 15% more ground than the short size while staying manageable for one worker. That balance is why many city public works departments standardize on it.',
      'Pick flat feet for paved plazas and streets, or ask about V-feet and bridge feet if you are setting on grass or uneven ground.',
    ],
    specs: [
      ['Length', '7.5 ft (about 90 in)'],
      ['Height', 'about 43 in'],
      ['Frame', 'Galvanized steel tube with vertical pickets'],
      ['Feet', 'Flat feet standard; V-feet on request'],
      ['Connection', 'Interlocking hooks'],
      ['Weight', 'About 25 to 38 lb, by gauge'],
      ['Tube size', 'About 1.5 in frame'],
    ],
    lengthFt: 7.5,
    bestFor: ['Parades and street fairs', 'Municipal fleets', 'Mixed pavement and grass sites'],
    faqs: [
      {
        q: 'Will 7.5 ft barricades hook to my existing 8 ft panels?',
        a: 'Usually yes if the hook spacing matches, but it varies by maker. Compare the hook spacing and loop height on your current units, and send a photo with your request.',
      },
      {
        q: "How many 7.5 ft barricades cover 100 ft?",
        a: "14 panels. 100 divided by 7.5 is 13.3, so round up. Add a spare for each gate or corner.",
      },
      {
        q: "Flat feet or V-feet?",
        a: "Flat feet suit paved plazas and streets. V-feet or bridge feet are better on grass and uneven ground.",
      },
    ],
    image: '/photos/steel-crowd-control-barricade-7-5-ft.webp',
    imageAlt: 'Row of galvanized steel barricades hooked together on a sidewalk',
  },
  {
    slug: 'steel-crowd-control-barricade-7-ft-bridge-feet',
    category: 'crowd-control-barricades',
    name: '7 ft Steel Barricade with Bridge Feet',
    summary:
      'Galvanized 7 ft barricade on bridge-style feet that straddle cables, curbs and uneven ground while keeping a stable stance.',
    body: [
      'Bridge feet are a crossbar foot that lifts the frame slightly and spreads the load. They sit steadier than flat feet on broken asphalt, grass and gravel, and they can straddle a cable run.',
      'The trade-off is a raised bar that people can catch a toe on, so they are best on the outside of a perimeter rather than inside a dense crowd.',
    ],
    specs: [
      ['Length', '7 ft (about 84 in)'],
      ['Height', 'about 42 to 43 in'],
      ['Frame', 'Galvanized steel'],
      ['Feet', 'Removable bridge feet'],
      ['Connection', 'Interlocking hooks'],
      ['Weight', 'About 35 to 40 lb, by model'],
    ],
    lengthFt: 7,
    bestFor: ['Outdoor festivals on grass', 'Sites with cable runs', 'Uneven or sloped ground'],
    faqs: [
      {
        q: 'Are the feet removable?',
        a: 'Yes. Bridge feet slide off for flat stacking, which lets you fit more panels per pallet or trailer.',
      },
      {
        q: "When should I choose bridge feet over flat feet?",
        a: "Choose bridge feet for grass, gravel, broken asphalt, or a line that has to straddle a cable run. Choose flat feet inside a dense crowd, because the raised bar of a bridge foot is easier to trip on.",
      },
      {
        q: "How many 7 ft barricades cover 100 ft?",
        a: "15 panels. 100 divided by 7 is 14.3, so round up. Add a spare for each gate or corner.",
      },
    ],
    image: '/photos/steel-crowd-control-barricade-7-ft-bridge-feet.webp',
    imageAlt: 'Two galvanized steel barricades joined at a corner, standing on bridge-style feet',
  },
  {
    slug: 'steel-crowd-control-barricade-8-ft',
    category: 'crowd-control-barricades',
    name: '8 ft Heavy-Duty Steel Barricade',
    summary:
      'An 8 ft galvanized steel barricade for long perimeters, with a heavier frame than economy panels.',
    body: [
      'The 8 ft panel is the common choice for big events and long police lines. Fewer panels per run means fewer connections to check and less handling at setup and teardown.',
      'Heavy-duty frames use thicker tube and closer picket spacing, which matters when a crowd pushes against the line. Ask for the gauge if your venue or police department sets a minimum.',
    ],
    specs: [
      ['Length', '8 ft (about 100 in)'],
      ['Height', 'about 43 in'],
      ['Frame', 'Heavy-duty steel tube, galvanized; 16 gauge and about 1.5 in on most models'],
      ['Feet', 'Flat feet'],
      ['Connection', 'Interlocking hooks'],
      ['Uprights', 'About 18 to 21, usually 1/2 to 5/8 in'],
      ['Weight', 'About 40 to 50 lb, by model'],
    ],
    lengthFt: 8,
    bestFor: ['Concerts and stadium lines', 'Police and security perimeters', 'Long runs over 300 ft'],
    faqs: [
      {
        q: 'How much does an 8 ft steel barricade weigh?',
        a: 'Typically about 40 to 50 lb, depending on tube size and gauge. That is heavy enough to resist a lean but still a one or two person carry.',
      },
      {
        q: "How many 8 ft barricades cover 100 ft?",
        a: "13 panels. 100 divided by 8 is 12.5, so round up. Add a spare for each gate or corner.",
      },
      {
        q: "What makes a barricade heavy-duty?",
        a: "Thicker steel tube and closer spacing between the vertical bars. Both help the line hold its shape when a crowd leans on it. If your venue or police department sets a minimum gauge, include it in your request.",
      },
    ],
    image: '/catalog/metal-crowd-control-barricade.webp',
  },
  {
    slug: 'steel-crowd-control-barricade-8-5-ft',
    category: 'crowd-control-barricades',
    name: '8.5 ft Galvanized Crowd Barricade',
    summary:
      'The longest standard steel barricade, so a line takes the fewest panels. Galvanized for outdoor use.',
    body: [
      'The 8.5 ft panel covers the most distance per piece, so there is less to unload, carry and connect. It suits marathon routes, festival grounds and parking lot queues.',
      'Economy versions use pre-galvanized tube; heavy-duty versions are hot-dip galvanized after welding for longer life.',
    ],
    specs: [
      ['Length', '8.5 ft (about 97 to 102 in, by maker)'],
      ['Height', 'about 43 in'],
      ['Frame', 'Pre-galvanized or hot-dip galvanized steel'],
      ['Feet', 'Flat or bridge feet'],
      ['Connection', 'Interlocking hooks'],
      ['Weight', 'About 35 to 45 lb on most models'],
      ['Tube size', 'About 1.5 in frame, 16 or 18 gauge'],
    ],
    lengthFt: 8.5,
    bestFor: ['Race routes and festivals', 'Long straight runs', 'Rental fleets buying in volume'],
    faqs: [
      {
        q: 'Pre-galvanized vs hot-dip galvanized?',
        a: 'Pre-galvanized tube is coated before welding, so the welds get a paint touch-up. Hot-dip coats the whole finished panel, including welds, and lasts longer outdoors. Hot-dip costs more.',
      },
      {
        q: "How many 8.5 ft barricades cover 100 ft?",
        a: "12 panels. 100 divided by 8.5 is 11.8, so round up. Some panels sold as 8.5 ft measure closer to 97 in, and those take 13. Add a spare for each gate or corner.",
      },
      {
        q: "Is a longer barricade harder to move?",
        a: "Yes. It covers more ground per piece, but it is more awkward in tight spaces than a 6.5 ft panel. Use long panels on straight runs and shorter ones around corners and entrances.",
      },
    ],
    image: '/catalog/metal-crowd-control-barricade.webp',
  },
  {
    slug: 'powder-coated-steel-barricade-8-5-ft',
    category: 'crowd-control-barricades',
    name: '8.5 ft Powder-Coated Steel Barricade (Colors)',
    summary:
      'An 8.5 ft steel crowd control barricade in a color: orange, yellow, white, black, blue, red and others, for police, public works, events and venues.',
    body: [
      'Powder coating puts a baked-on color finish over the steel. Orange and yellow stand out for police, public works and crowd lines. White and black suit venues and branded events. Blue and red help match a city, school or team color.',
      'These panels guide people on foot. An orange finish does not make one a roadwork barricade, which needs striped reflective rails, and no crowd panel is built to stop a vehicle.',
      'Expect to touch up chips over time on panels that get moved a lot. Pair with fabric jackets or banners if you want sponsor printing.',
    ],
    specs: [
      ['Length', '8.5 ft (about 97 to 102 in, by maker)'],
      ['Finish', 'Powder coat over steel'],
      ['Colors', 'Orange, yellow, white, black, blue, red and others, by maker'],
      ['Feet', 'Flat or bridge feet'],
      ['Connection', 'Interlocking hooks'],
      ['Height', 'about 43 to 44 in'],
      ['Weight', 'About 33 to 44 lb, by gauge'],
      ['Tube size', 'About 1.5 in frame, 16 or 18 gauge'],
    ],
    lengthFt: 8.5,
    bestFor: ['Police and public works crowd lines', 'Branded events and venues', 'Cities, schools and teams with a color standard'],
    faqs: [
      {
        q: 'Do steel barricades come in orange?',
        a: 'Yes. Orange is a standard powder coat color at some makers. Put orange, the quantity and the foot style in the request. If it has to match panels you already own, add a photo or color code.',
      },
      {
        q: 'Can I get custom colors?',
        a: 'Custom colors depend on the maker and the quantity. Put the color and quantity in the request.',
      },
      {
        q: "Does powder coating chip?",
        a: "It can. Panels that are moved often will show chips and need touch-up paint. Galvanized steel is the lower-maintenance choice when color does not matter.",
      },
      {
        q: "Can I add a sponsor logo?",
        a: "Logos usually go on fabric jackets or banners fitted over the barricade, not on the coating itself.",
      },
    ],
    image: '/photos/powder-coated-steel-barricade-8-5-ft.webp',
    imageAlt: 'Orange painted steel barricades hooked together beside a lake',
  },
  {
    slug: 'expandable-steel-safety-barricade-8-ft',
    category: 'crowd-control-barricades',
    name: 'Expandable Steel Safety Gate, 8 ft',
    summary:
      'A scissor-style steel barrier on casters that folds to about 10 to 18 inches wide and stretches to 8 ft to close a doorway, aisle or dock.',
    body: [
      'An expandable barricade folds like an accordion. Roll it into place, pull it open, and it closes an opening up to about 8 ft wide; push it shut and it parks against a wall.',
      'It is a facility tool more than an event barricade. Warehouses, parking garages and maintenance crews use it to close a lane or bay for a few hours.',
    ],
    specs: [
      ['Extended length', 'up to 8 ft'],
      ['Folded width', 'about 10 to 18 in, by model'],
      ['Height', 'about 40 to 43 in'],
      ['Frame', 'Steel, painted or coated'],
      ['Mobility', 'Casters on the legs'],
    ],
    bestFor: ['Warehouse aisles and docks', 'Garage lane closures', 'Maintenance and cleaning crews'],
    faqs: [
      {
        q: 'Does it lock in place?',
        a: 'Most units have locking casters. For longer closures, add a sign or warning light to the top rail.',
      },
      {
        q: "How wide is it when folded?",
        a: "About 10 to 18 inches, by model. It extends to as much as 8 ft, so it can park against a wall between uses.",
      },
      {
        q: "Is it suitable for crowd control?",
        a: "It is meant for facilities: doorways, aisles, docks and garage lanes. For a crowd line, use interlocking steel barricades, which hook together into a continuous run.",
      },
    ],
    image: '/photos/expandable-steel-safety-barricade-8-ft.webp',
    imageAlt: 'Expandable red and white scissor barrier closing off a work area',
  },

  // ── Water filled barriers ────────────────────────────────────────────────
  {
    slug: 'low-profile-water-filled-barrier-8-ft',
    category: 'water-filled-barriers',
    name: 'Low-Profile Water-Fillable Barrier, 8 ft',
    summary:
      'A low 8 ft module, about 10 inches tall on most models, that marks airport ramps, aprons and parking lanes without blocking sightlines.',
    body: [
      'Low-profile barriers are built to stay under wings, mirrors and sightlines. Airports use them to outline construction on aprons and taxiway edges; parking operators use them to form lanes.',
      'Each module pins to the next and can be ballasted with water for wind, or left light for quick moves. High-intensity reflective sheeting is the usual choice for night visibility.',
    ],
    specs: [
      ['Length', '96 in (8 ft)'],
      ['Height', 'about 10 in on most models; a taller 24 in type is also sold'],
      ['Width', 'about 10 in (14 in on the 24 in type)'],
      ['Material', 'Polyethylene, water-fillable'],
      ['Sheeting', 'High-intensity reflective on most; also sold plain'],
      ['Colors', 'Orange or white'],
      ['Weight empty', 'About 15 to 25 lb (10 in type)'],
      ['Fill capacity', 'About 22 to 30 gal (10 in type)'],
      ['Weight filled', 'About 200 to 270 lb (10 in type)'],
    ],
    lengthFt: 8,
    bestFor: ['Airport ramps and aprons', 'Parking lane separation', 'Low sightline areas'],
    faqs: [
      {
        q: 'Is this FAA compliant?',
        a: 'Low-profile airport barricades are designed for FAA advisory circular guidance on construction marking. Confirm the requirement on your project spec and include it with the request.',
      },
      {
        q: "Why use a low-profile barrier?",
        a: "At about 10 inches tall it stays below aircraft wings, vehicle mirrors and drivers' sightlines while still marking the edge of a closed area.",
      },
      {
        q: "Does it have to be filled with water?",
        a: "Water adds ballast against wind. You can leave modules empty for quick moves, but fill them wherever wind or jet blast could shift them.",
      },
    ],
    image: '/catalog/water-filled-barrier.webp',
  },
  {
    slug: 'stackable-water-filled-barrier-32x48',
    category: 'water-filled-barriers',
    name: 'Stackable Water Barrier, 32 x 48 in',
    summary:
      'A short 4 ft water-fillable barrier that nests for storage, sized for sidewalks, driveways and tight urban work zones.',
    body: [
      'At 4 ft long, this barrier fits where 6 ft units do not: narrow sidewalks, driveway cuts and around utility pits. Empty units stack, so a crew can carry more per truck.',
      'It is a channelizing device. Use it to guide pedestrians and slow traffic around a hazard, not as a crash barrier.',
    ],
    specs: [
      ['Length', '48 in'],
      ['Height', '32 in'],
      ['Material', 'Polyethylene, water-fillable'],
      ['Storage', 'Nests or stacks when empty'],
      ['Colors', 'Orange; white on request'],
      ['Width', 'About 18 to 20 in at the base'],
      ['Weight empty', 'About 30 to 50 lb'],
      ['Fill capacity', 'About 50 to 56 gal'],
      ['Weight filled', 'About 470 to 500 lb'],
    ],
    lengthFt: 4,
    bestFor: ['Sidewalk closures', 'Utility pits and driveways', 'Crews with limited truck space'],
    faqs: [
      {
        q: 'How much water does it hold?',
        a: 'Expect roughly 50 to 56 gallons depending on the model, or about 470 to 500 lb filled.',
      },
      {
        q: "Is this a crash barrier?",
        a: "No. It is a channelizing device that guides pedestrians and slow traffic around a hazard. If your plan calls for a crash-tested system, it will name one.",
      },
      {
        q: "How many 4 ft barriers cover 100 ft?",
        a: "25 units set end to end. For long straight runs, a 6 ft barrier covers the same distance with 17.",
      },
    ],
    image: '/photos/stackable-water-filled-barrier-32x48.webp',
    imageAlt: 'Short yellow plastic barriers lined up on asphalt',
  },
  {
    slug: 'water-filled-barrier-32x72',
    category: 'water-filled-barriers',
    name: 'Water Wall Barrier, 32 x 72 in',
    summary:
      'A 6 ft long, 32 inch tall water-filled wall for channeling vehicles and people through a work zone or event entrance.',
    body: [
      'The 32 by 72 size is the everyday workhorse: long enough to build a line quickly, short enough to see over, and light enough empty to set by hand.',
      'Units interlock end to end with pins. Add sheeting or warning lights for night work.',
    ],
    specs: [
      ['Length', '72 in (6 ft)'],
      ['Height', '32 in'],
      ['Material', 'Polyethylene, water-fillable'],
      ['Connection', 'Interlocking with pins'],
      ['Colors', 'Orange or white'],
      ['Width', 'About 18 to 24 in at the base'],
      ['Weight empty', 'About 65 to 80 lb'],
      ['Fill capacity', 'About 70 to 100 gal, by model'],
      ['Weight filled', 'About 650 to 900 lb on most models'],
    ],
    lengthFt: 6,
    bestFor: ['Work zone channelizing', 'Event vehicle lanes', 'Parking lot traffic control'],
    faqs: [
      {
        q: 'Can I mix orange and white units?',
        a: 'Yes. Alternating orange and white is common because it reads clearly to drivers, especially at night.',
      },
      {
        q: "How many 6 ft barriers cover 100 ft?",
        a: "17 units. 100 divided by 6 is 16.7, so round up.",
      },
      {
        q: "Should I choose 32 inch or 42 inch height?",
        a: "Choose 32 inches to channel traffic and people while keeping sightlines open. Choose 42 inches where you need to keep pedestrians out or plan to add a fence panel on top.",
      },
    ],
    image: '/photos/water-filled-barrier-32x72.webp',
    imageAlt: 'Red and white plastic barriers lining a city street',
  },
  {
    slug: 'water-filled-barrier-42-inch',
    category: 'water-filled-barriers',
    name: '42 in Interlocking Water-Filled Barrier, 6 ft',
    summary:
      'A tall 42 inch interlocking barrier that forms a continuous wall around work zones, sidewalks and security perimeters.',
    body: [
      'At 42 inches, the barrier is tall enough to keep pedestrians out of a work area and to read as a solid wall to drivers. It is the size most often specified for sidewalk closures in dense cities.',
      'Units link with interlocking knuckles and pins, and many models accept a fence panel on top when you need a full-height enclosure.',
    ],
    specs: [
      ['Length', '72 in (6 ft)'],
      ['Height', '42 in'],
      ['Material', 'Polyethylene, water-fillable'],
      ['Fill capacity', 'about 100 gal at the usual fill line; about 150 to 180 gal full'],
      ['Options', 'Fence panel topper, warning lights'],
      ['Width', 'About 24 in at the base'],
      ['Weight empty', 'About 75 to 130 lb, by model'],
      ['Weight filled', 'About 900 to 960 lb at 100 gal'],
    ],
    lengthFt: 6,
    bestFor: ['Sidewalk and lane closures', 'Security and event perimeters', 'Sites needing a fence-ready base'],
    faqs: [
      {
        q: 'Will a fence panel fit on this barrier?',
        a: 'Most 42 inch interlocking barriers accept a matching fence topper. Fence panels are model-specific, so order them together.',
      },
      {
        q: "How much does it weigh when filled?",
        a: "Water weighs about 8.3 lb per gallon. Many models have a fill line at about 100 gallons, which adds roughly 830 lb. Filled to the top at 150 to 180 gallons, the water adds roughly 1,250 to 1,490 lb. Follow the fill line for the exact model.",
      },
      {
        q: "How many 6 ft barriers cover 100 ft?",
        a: "17 units. 100 divided by 6 is 16.7, so round up.",
      },
    ],
    image: '/catalog/water-filled-barrier.webp',
  },
  {
    slug: 'plastic-jersey-barrier-42x72',
    category: 'water-filled-barriers',
    name: 'Plastic Jersey Barrier, 42 x 72 in',
    summary:
      'Jersey-profile plastic barrier with the sloped concrete-barrier shape, water-filled on site for a wall that looks like the real thing.',
    body: [
      'The jersey shape has a wide base and sloped face like the concrete barriers on highways. In plastic, it gives you the familiar look without heavy equipment to place it.',
      'Use it where the visual of a jersey barrier matters, such as campus roads, staging yards and municipal projects, and confirm the rating if your plans call for a crash-tested system.',
    ],
    specs: [
      ['Length', '72 in (6 ft)'],
      ['Height', '42 in'],
      ['Profile', 'Jersey (sloped face, wide base)'],
      ['Material', 'Polyethylene, water-fillable'],
      ['Colors', 'Orange or white'],
      ['Width', 'About 24 in at the base'],
      ['Weight empty', 'About 100 to 170 lb, by wall thickness'],
      ['Fill capacity', 'About 100 gal at the usual fill line; about 170 to 180 gal full'],
      ['Weight filled', 'About 930 to 1,000 lb at 100 gal'],
    ],
    lengthFt: 6,
    bestFor: ['Staging yards', 'Campus and municipal roads', 'Temporary lane separation'],
    faqs: [
      {
        q: 'Plastic or concrete jersey barrier?',
        a: 'Concrete needs lifting equipment and is sold in crash-tested systems. Plastic guides traffic and sets by hand. See our full comparison guide for which one your job needs.',
      },
      {
        q: "How is it moved into place?",
        a: "Set it empty with at least two people, connect the units, then fill them with water on site. Drain them before moving them again.",
      },
      {
        q: "Is it crash tested?",
        a: "Do not assume so. Most plastic barriers are channelizing devices. If your plans call for a crash-tested system, confirm the rating for the exact model and its connection hardware.",
      },
    ],
    image: '/photos/plastic-jersey-barrier-42x72.webp',
    imageAlt: 'Long line of white plastic jersey-style barriers beside a road',
  },
  {
    slug: 'water-filled-barrier-with-fence-panel',
    category: 'water-filled-barriers',
    name: 'Water-Filled Barrier with Fence Topper',
    summary:
      'A 42 inch water-filled barrier paired with a matching fence panel, making a ready-to-set 7 to 8.5 ft enclosure section.',
    body: [
      'This pairing turns a low wall into a full-height barrier that people cannot step over. It is the standard setup for sidewalk sheds, building demolition perimeters and outdoor event security in cities.',
      'Order the barrier and topper together so the mounting hardware matches. Privacy screen can be added for jobs that need to hide the work area.',
    ],
    specs: [
      ['Barrier', '42 in tall, 6 ft long, water-fillable'],
      ['Fence', 'Steel mesh panel mounted on top, about 49 to 60 in tall'],
      ['Overall height', 'about 7 to 8.5 ft'],
      ['Options', 'Privacy screen, warning lights'],
      ['Colors', 'Orange or white barrier'],
    ],
    bestFor: ['Demolition and building perimeters', 'Urban event security', 'Sidewalk closures that need full height'],
    faqs: [
      {
        q: 'How do I fill the barrier with the fence on?',
        a: 'Set the barriers in place, fill them, then mount the fence panels. The fill port stays reachable on most models.',
      },
      {
        q: "How tall is the finished barrier?",
        a: "About 7 to 8.5 ft overall, by model: a 42 inch barrier with a steel mesh fence panel on top.",
      },
      {
        q: "Can I add a privacy screen?",
        a: "Yes, screen can go on the fence panel. Screen catches wind, so keep the barriers filled and check exposed sites.",
      },
    ],
    image: '/photos/water-filled-barrier-with-fence-panel.webp',
    imageAlt: 'Orange and white water-filled barriers with fence panels on top enclosing a work area',
  },

  // ── Traffic cones ────────────────────────────────────────────────────────
  {
    slug: 'traffic-cone-12-inch',
    category: 'traffic-cones',
    name: '12 in Orange Safety Cone',
    summary:
      'A small, lightweight orange cone for indoor floors, sports drills, parking spots and quick hazard marking.',
    body: [
      'Twelve-inch cones are the right size where a big cone would be in the way: warehouse floors, spill marking, parking spot reservations, and training drills.',
      'They are not meant for roadways. For any lane or shoulder work, step up to 28 inches or taller.',
    ],
    specs: [
      ['Height', '12 in'],
      ['Material', 'PVC'],
      ['Color', 'Fluorescent orange'],
      ['Reflective', 'No'],
      ['Weight', 'About 1.5 to 2.4 lb'],
      ['Base', 'About 8 to 9 in square'],
      ['Case count', 'Often 30 per case'],
    ],
    bestFor: ['Indoor hazard marking', 'Parking spot holds', 'Sports and training'],
    faqs: [
      {
        q: "Can I use 12 inch cones on a road?",
        a: "No. They are for indoor floors, parking spots and training. Public road work calls for taller cones, 28 inches or more for higher speeds or night work.",
      },
      {
        q: "Do 12 inch cones have reflective collars?",
        a: "This one does not. For areas used after dark, choose an 18 inch or 28 inch cone with a reflective collar.",
      },
    ],
    image: '/photos/traffic-cone-12-inch.webp',
    imageAlt: 'Small orange safety cones spaced across a paved plaza',
  },
  {
    slug: 'traffic-cone-18-inch',
    category: 'traffic-cones',
    name: '18 in Orange Traffic Cone, 3 lb',
    summary: 'A mid-size 3 lb cone for parking lots, driveways and low-speed areas where a tall cone is overkill.',
    body: [
      'The 18 inch cone is a parking lot staple. It is tall enough for a driver to see over the hood and heavy enough at 3 lb not to blow over in light wind.',
      'MUTCD calls for at least 18 inch cones on low-speed roads in daylight. For anything faster or at night, use 28 inch reflective cones.',
    ],
    specs: [
      ['Height', '18 in'],
      ['Weight', 'about 3 lb'],
      ['Material', 'PVC'],
      ['Reflective', 'No'],
      ['Base', 'About 11 x 11 in'],
    ],
    bestFor: ['Parking lots and driveways', 'Low-speed daytime work', 'School and facility use'],
    faqs: [
      {
        q: "Where can I use an 18 inch cone?",
        a: "In parking lots, driveways and other low-speed areas in daylight. For higher speeds or night work, use 28 inch reflective cones.",
      },
      {
        q: "How much does it weigh?",
        a: "About 3 lb, which holds in light wind. Windy or open sites need a taller cone with a heavier base.",
      },
    ],
    image: '/photos/traffic-cone-18-inch.webp',
    imageAlt: 'Orange traffic cone on a black base against a wall',
  },
  {
    slug: 'traffic-cone-18-inch-reflective',
    category: 'traffic-cones',
    name: '18 in Traffic Cone with Reflective Collar',
    summary: 'The 18 inch cone with a 6 inch reflective band so it shows up in headlights at dusk and in garages.',
    body: [
      'Adding a reflective collar makes an 18 inch cone useful after dark in parking garages, loading docks and private roads.',
      'It is still a low-speed cone. Public roads at night call for 28 inch cones with two collars.',
    ],
    specs: [
      ['Height', '18 in'],
      ['Weight', 'about 3 lb'],
      ['Reflective', '6 in collar'],
      ['Material', 'PVC'],
      ['Base', 'About 11 x 11 in'],
    ],
    bestFor: ['Parking garages', 'Loading docks at night', 'Private roads and campuses'],
    faqs: [
      {
        q: "Is an 18 inch reflective cone enough for night road work?",
        a: "No. Public roads at night call for cones at least 28 inches tall with two reflective collars. This size is for garages, docks and private roads.",
      },
      {
        q: "What size is the reflective collar?",
        a: "It has one 6 inch reflective band.",
      },
    ],
    image: '/photos/traffic-cone-18-inch-reflective.webp',
    imageAlt: 'Row of orange traffic cones along a curb',
  },
  {
    slug: 'traffic-cone-18-inch-colors',
    category: 'traffic-cones',
    name: '18 in Colored Cones (Blue, Red, Yellow, Pink and more)',
    summary:
      'Non-orange 18 inch cones for color-coding lots, events, school pickup lanes and sports, with no traffic meaning attached.',
    body: [
      'Colored cones let you sort space without implying a traffic hazard: blue for accessible spots, yellow for drop-off, green for valet, red for no entry.',
      'Orange stays reserved for work zones. Use colored cones anywhere you need organization rather than a warning.',
    ],
    specs: [
      ['Height', '18 in'],
      ['Weight', 'about 3 lb'],
      ['Colors', 'Blue, red, yellow, green, pink, white, navy'],
      ['Reflective', 'Optional collar'],
      ['Base', 'About 11 x 11 in'],
    ],
    bestFor: ['Event parking color codes', 'School pickup lanes', 'Sports facilities'],
    faqs: [
      {
        q: "Do cone colors have an official meaning?",
        a: "Not in a parking lot or at an event. You set the code, for example blue for accessible parking or yellow for drop-off. Orange is the work zone color, so keep it for work zones.",
      },
      {
        q: "What colors are available?",
        a: "Blue, red, yellow, green, pink, white and navy. A reflective collar is optional.",
      },
    ],
    image: '/photos/traffic-cone-18-inch-colors.webp',
    imageAlt: 'Stacks of green, tan and orange traffic cones',
  },
  {
    slug: 'traffic-cone-28-inch',
    category: 'traffic-cones',
    name: '28 in Orange Traffic Cone, 7 lb',
    summary: 'The standard road cone: 28 inches tall and about 7 lb with a weighted black base, plain orange for daytime work.',
    body: [
      'Twenty-eight inches is the minimum MUTCD height for cones on higher-speed roads and the size most contractors keep by the hundreds. At about 7 lb, with most of the weight low in the base, it resists wind and truck drafts.',
      'This plain version is for daytime use. If any of your work runs past sunset, buy the reflective version below.',
    ],
    specs: [
      ['Height', '28 in'],
      ['Weight', 'About 7 lb, whole cone'],
      ['Material', 'PVC with black base'],
      ['Reflective', 'No'],
      ['Base', 'About 14 to 15 in square'],
    ],
    bestFor: ['Daytime lane and shoulder work', 'Utility crews', 'Bulk fleet orders'],
    faqs: [
      {
        q: "Can I use this cone at night?",
        a: "No. This version has no reflective collars. Choose the 28 inch reflective cone for any work after dark.",
      },
      {
        q: "Why does the 7 lb weight matter?",
        a: "The weight keeps the cone upright in wind and in the draft from passing trucks. Step up to a 10 lb cone for bridges and open sites.",
      },
    ],
    image: '/catalog/cone-28-orange-7lb.webp',
  },
  {
    slug: 'traffic-cone-28-inch-reflective',
    category: 'traffic-cones',
    name: '28 in Reflective Traffic Cone, 7 lb',
    summary:
      'A 28 inch, 7 lb road cone with 6 and 4 inch reflective collars, meeting the MUTCD night-use requirement.',
    body: [
      'MUTCD requires retroreflective bands on 28 inch cones used at night: a 6 inch band near the top and a 4 inch band below it. This cone ships with both.',
      'For most crews, this is the only cone worth stocking, since it covers day and night work with one SKU.',
    ],
    specs: [
      ['Height', '28 in'],
      ['Weight', 'About 7 lb, whole cone'],
      ['Reflective', '6 in + 4 in collars'],
      ['Material', 'PVC with black base'],
      ['Base', 'About 14 to 15 in square'],
    ],
    bestFor: ['Night and day roadwork', 'DOT and municipal jobs', 'Standard fleet cone'],
    faqs: [
      {
        q: 'Do I need reflective collars?',
        a: 'Yes for any night use on public roads. MUTCD calls for a 6 inch and a 4 inch white retroreflective band on 28 to 36 inch cones used at night.',
      },
      {
        q: "Can one cone cover both day and night work?",
        a: "Yes. A 28 inch cone with 6 inch and 4 inch collars works for both, so many crews carry only this one.",
      },
      {
        q: "When should I move up to a 36 inch cone?",
        a: "On freeways and other high-speed roads, or when the project spec asks for it. Check the traffic control plan first.",
      },
    ],
    image: '/photos/traffic-cone-28-inch-reflective.webp',
    imageAlt: 'Orange traffic cone with white reflective collars in a row of cones',
  },
  {
    slug: 'traffic-cone-28-inch-10-lb-reflective',
    category: 'traffic-cones',
    name: '28 in Reflective Cone, 10 lb Heavy Base',
    summary: 'A heavier 10 lb version of the 28 inch reflective cone for windy sites, bridges and high-speed shoulders.',
    body: [
      'The extra 3 lb makes a real difference on bridges, open highways and anywhere trucks pass close. Fewer knocked-over cones means less time walking the line.',
      'Same height and collars as the standard cone, so they mix in with your existing fleet.',
    ],
    specs: [
      ['Height', '28 in'],
      ['Weight', 'About 10 lb, whole cone'],
      ['Reflective', '6 in + 4 in collars'],
      ['Material', 'PVC'],
      ['Base', 'About 13 to 15 in square'],
    ],
    bestFor: ['Bridges and overpasses', 'Windy or open sites', 'High-speed shoulders'],
    faqs: [
      {
        q: "Is a 10 lb cone worth it over 7 lb?",
        a: "On bridges, open highways and windy sites, yes. The extra 3 lb means fewer knocked-over cones. In sheltered, low-speed areas, 7 lb is usually enough.",
      },
      {
        q: "Can I mix these with my 7 lb cones?",
        a: "Yes. The height and collars are the same, so they look alike to drivers.",
      },
    ],
    image: '/photos/traffic-cone-28-inch-10-lb-reflective.webp',
    imageAlt: 'Orange traffic cone with reflective collars on a heavy black base',
  },
  {
    slug: 'traffic-cone-28-inch-lime-reflective',
    category: 'traffic-cones',
    name: '28 in Lime Reflective Cone',
    summary: 'A fluorescent lime-green 28 inch cone with reflective collars, used by some utilities and agencies for contrast.',
    body: [
      'Some utility companies and agencies use lime cones so their crew equipment stands out from general construction orange.',
      'Check your state or company standard before switching colors on a public road.',
    ],
    specs: [
      ['Height', '28 in'],
      ['Weight', 'About 7 lb, whole cone'],
      ['Color', 'Fluorescent lime'],
      ['Reflective', '6 in + 4 in collars'],
      ['Base', 'About 14 to 15 in square'],
    ],
    bestFor: ['Utility fleets', 'Company color standards', 'High-contrast marking'],
    faqs: [
      {
        q: "Can lime cones be used on public roads?",
        a: "Check first. Orange is the usual work zone color, and some agencies and utilities have their own standard. Confirm with the road owner before you switch.",
      },
      {
        q: "Why do utilities use lime cones?",
        a: "So their crew equipment stands out from general construction orange.",
      },
    ],
    image: '/catalog/cone-36-lime.png',
    imageAlt: 'Fluorescent lime traffic cone on a black base',
  },
  {
    slug: 'grabber-cone-28-inch-16-lb-base',
    category: 'traffic-cones',
    name: '28 in Grab-Top Cone with 16 lb Base',
    summary:
      'A cone with a handle top and a separate 16 lb rubber base, so it is easy to pick up from a moving truck and hard to knock over.',
    body: [
      'The molded handle lets a worker grab the cone without bending, which speeds up mobile operations like line striping and pothole crews.',
      'The heavy rubber base comes off for stacking and keeps the cone planted in truck wind.',
    ],
    specs: [
      ['Height', '28 in cone; the handle can add a few inches, by model'],
      ['Base', '16 lb recycled rubber, removable; a 10 lb base is also common'],
      ['Top', 'Molded grab handle'],
      ['Reflective', '6 in + 4 in collars'],
    ],
    bestFor: ['Mobile and moving operations', 'Striping and patching crews', 'High-wind sites'],
    faqs: [
      {
        q: "What is a grab-top cone?",
        a: "A cone with a molded handle at the top. A worker can pick it up without bending, which helps in moving work such as line striping.",
      },
      {
        q: "Does the base come off?",
        a: "Yes. The 16 lb rubber base separates from the cone, so both can be stacked.",
      },
    ],
    image: '/photos/grab-top-cone.webp',
    imageAlt: 'Orange traffic cone standing on pavement',
  },
  {
    slug: 'traffic-cone-36-inch-reflective',
    category: 'traffic-cones',
    name: '36 in Reflective Traffic Cone, 10 lb',
    summary: 'A tall 36 inch, 10 lb reflective cone for highways and anywhere drivers need to see it from farther away.',
    body: [
      'Taller cones are visible sooner, which matters at highway speed. The MUTCD minimum is 28 inches; some agencies and project specs ask for 36 inch cones on freeways.',
      'This version weighs about 10 lb and includes the 6 and 4 inch reflective collars.',
    ],
    specs: [
      ['Height', '36 in'],
      ['Weight', 'About 10 lb, whole cone; 12 lb versions are also common'],
      ['Reflective', '6 in + 4 in collars'],
      ['Material', 'PVC'],
      ['Base', 'About 14 to 16 in square'],
    ],
    bestFor: ['Highway and freeway work', 'Night closures', 'DOT spec jobs'],
    faqs: [
      {
        q: "When do I need a 36 inch cone?",
        a: "When the project spec calls for it. The MUTCD minimum on high-speed roads and at night is 28 inches; many crews use 36 inch cones on highways because drivers see them sooner.",
      },
      {
        q: "10 lb or 15 lb cone?",
        a: "10 lb suits most highway work. Choose 15 lb for interstates, open or coastal sites, and tapers where truck wind knocks cones over.",
      },
    ],
    image: '/photos/traffic-cone-36-inch-reflective.webp',
    imageAlt: 'Tall orange traffic cone with reflective bands on a road',
  },
  {
    slug: 'traffic-cone-36-inch-15-lb-reflective',
    category: 'traffic-cones',
    name: '36 in Reflective Cone, 15 lb Extra-Heavy Base',
    summary: 'The heaviest standard cone: 36 inches tall and about 15 lb for interstate work and exposed, windy locations.',
    body: [
      'When cones keep blowing over or getting pulled by truck wake, a 15 lb cone is the fix. Some interstate specs call for it outright.',
      'It is heavier to carry, so crews often mix these at the taper and use lighter cones along the tangent.',
    ],
    specs: [
      ['Height', '36 in'],
      ['Weight', 'About 15 lb, whole cone'],
      ['Reflective', '6 in + 4 in collars'],
      ['Material', 'PVC'],
      ['Base', 'About 15 in square'],
    ],
    bestFor: ['Interstate work zones', 'Coastal and windy sites', 'Taper and transition areas'],
    faqs: [
      {
        q: "Where should I use the 15 lb cones?",
        a: "At the taper and in exposed spots, where wind and truck wake are strongest. Many crews use lighter cones along the rest of the closure.",
      },
      {
        q: "What collars does it have?",
        a: "A 6 inch and a 4 inch reflective collar, the usual pair for cones used at night.",
      },
    ],
    image: '/photos/traffic-cone-36-inch-15-lb-reflective.webp',
    imageAlt: 'Line of reflective traffic cones along a curved road edge',
  },

  // ── Delineator posts ─────────────────────────────────────────────────────
  {
    slug: 'delineator-post-42-inch-with-base',
    category: 'delineator-posts',
    name: '42 in Delineator Post with Rubber Base',
    summary: 'A complete portable delineator: 42 inch orange post, two reflective bands and a rubber base, ready to set.',
    body: [
      'This is the portable delineator most work zones use. It is narrower than a cone, so you can space them closer in tight tapers without eating the lane.',
      'Posts lift out of the base for stacking. Choose an 8 lb base for low-speed areas or ask for 12 lb for open roads.',
    ],
    specs: [
      ['Height', '42 in post'],
      ['Base', 'Recycled rubber, 8 lb standard (12 lb option); 10, 13 and 18 lb bases are also common'],
      ['Reflective', 'Two white bands, 3 or 4 in wide'],
      ['Color', 'Orange; blue also made'],
      ['Post diameter', 'About 4 in'],
      ['Material', 'Polyethylene post'],
    ],
    bestFor: ['Work zone tapers', 'Event lanes', 'Toll and parking lanes'],
    faqs: [
      {
        q: "Delineator post or traffic cone?",
        a: "A post takes up less width than a cone, so it fits tight lanes and tapers. Cones are quicker to stack and drop from a truck.",
      },
      {
        q: "8 lb or 12 lb base?",
        a: "8 lb is fine for parking lots and low-speed areas. Use 12 lb on open roads or where there is wind and truck traffic.",
      },
    ],
    image: '/photos/delineator-post-with-base.webp',
    imageAlt: 'Red and white striped delineator post standing in a rubber base',
  },
  {
    slug: 'delineator-post-42-inch-top-only',
    category: 'delineator-posts',
    name: '42 in Delineator Post, Replacement Top',
    summary: 'A 42 inch delineator post without a base, for replacing damaged posts or using bases you already own.',
    body: [
      'Posts get hit; bases usually survive. Buying replacement tops keeps a fleet running for a fraction of the cost of complete units.',
      'Confirm your base type (round-hole or square) when you order so the post seats correctly.',
    ],
    specs: [
      ['Height', '42 in'],
      ['Base', 'Not included'],
      ['Reflective', 'Two white bands, 3 or 4 in wide'],
      ['Top style', 'Knob or ring top'],
      ['Post diameter', 'About 4 in'],
      ['Material', 'Polyethylene'],
    ],
    bestFor: ['Fleet replacement', 'Bulk orders with existing bases'],
    faqs: [
      {
        q: "Will this post fit my base?",
        a: "Check whether your base has a round or square opening, and include that in your request. A photo of the base helps.",
      },
      {
        q: "Does it include reflective bands?",
        a: "Yes, two white reflective bands. The base is not included.",
      },
    ],
    image: '/photos/delineator-post-top.webp',
    imageAlt: 'Row of yellow delineator posts with reflective bands along a path',
  },
  {
    slug: 'surface-mount-delineator-36-inch',
    category: 'delineator-posts',
    name: '36 in Flexible Surface-Mount Delineator',
    summary:
      'A flexible tubular post that mounts to pavement and springs back after impact, for bike lanes and permanent lane separation.',
    body: [
      'Surface-mount delineators glue or bolt down and stay for months or years. When a car clips one, it folds and recovers instead of breaking.',
      'We quote it with standard high-intensity reflective sheeting included, which is often a separate line elsewhere.',
    ],
    specs: [
      ['Height', '36 in'],
      ['Mount', 'Surface mount (adhesive or anchors)'],
      ['Material', 'Flexible polyurethane tube'],
      ['Reflective', 'High-intensity sheeting included'],
      ['Colors', 'White, yellow or orange'],
      ['Post diameter', 'About 2.25 to 3 in'],
      ['Base', 'About 8 in round'],
      ['Weight', 'About 2 to 3.5 lb, by model'],
    ],
    bestFor: ['Bike lanes', 'Lane and turn separation', 'Loading and no-parking zones'],
    faqs: [
      {
        q: "How is it attached to the road?",
        a: "With adhesive or anchors, depending on the pavement and how long the post will stay.",
      },
      {
        q: "What happens when a car hits it?",
        a: "The flexible post folds over and springs back. Posts that take repeated hits still wear out, so inspect them and keep spares.",
      },
    ],
    image: '/photos/surface-mount-delineator-36-inch.webp',
    imageAlt: 'Row of red and white flexible delineator posts on a road',
  },
  {
    slug: 'surface-mount-delineator-48-inch',
    category: 'delineator-posts',
    name: '48 in Flexible Surface-Mount Delineator',
    summary: 'A taller 48 inch flexible post for medians, ramps and locations where drivers need to see the marker sooner.',
    body: [
      'The extra foot of height makes a 48 inch post easier to spot from a distance and over the hood of trucks.',
      'Same flexible, self-righting design as the 36 inch post, quoted with reflective sheeting included.',
    ],
    specs: [
      ['Height', '48 in'],
      ['Mount', 'Surface mount'],
      ['Material', 'Flexible polyurethane tube'],
      ['Reflective', 'High-intensity sheeting included'],
      ['Colors', 'White, yellow or orange'],
      ['Post diameter', 'About 2.25 to 3 in'],
      ['Base', 'About 8 in round'],
      ['Weight', 'About 2 to 3.5 lb, by model'],
    ],
    bestFor: ['Medians and gore areas', 'Highway ramps', 'Truck routes'],
    faqs: [
      {
        q: "36 inch or 48 inch post?",
        a: "Choose 48 inches for medians, ramps and truck routes, where drivers need to see it sooner. 36 inches suits bike lanes, turn lanes and loading zones.",
      },
      {
        q: "What colors does it come in?",
        a: "White, yellow or orange. Color usually follows the pavement line beside it, so check the road owner's standard.",
      },
    ],
    image: '/photos/surface-mount-delineator-48-inch.webp',
    imageAlt: 'Yellow flexible delineator posts lining a path',
  },

  // ── Temporary fence panels ───────────────────────────────────────────────
  {
    slug: 'temporary-chain-link-fence-panel-6x12',
    category: 'temporary-fence-panels',
    name: '6 x 12 ft Temporary Chain Link Fence Panel',
    summary: 'A galvanized 6 ft tall by 12 ft wide chain link panel, the contractor standard for site security without posts.',
    body: [
      'Each panel stands in a base and clamps to the next. It comes down the same way.',
      'Truckload orders get the best per-panel rate; small orders are quoted per piece. Stands, clamps and sandbags are separate.',
    ],
    specs: [
      ['Size', '6 ft tall × 12 ft wide'],
      ['Frame', 'Galvanized steel tube, about 1-3/8 in and 16 gauge'],
      ['Mesh', 'Chain link, about 11.5 to 12.5 gauge, 2-1/4 to 2-3/8 in openings'],
      ['Accessories', 'Stands, clamps, bracing and privacy screen sold separately'],
      ['Weight', 'About 45 to 60 lb per panel'],
    ],
    bestFor: ['Construction site security', 'Laydown and storage yards', 'Long-term event perimeters'],
    faqs: [
      {
        q: "How many panels do I need?",
        a: "Divide the perimeter in feet by 12 and round up. 300 ft takes 25 panels.",
      },
      {
        q: "Are stands and clamps included?",
        a: "No. Stands, clamps, bracing and privacy screen are separate items, so list your run length and we can include them in the quote.",
      },
      {
        q: "Does a privacy screen affect stability?",
        a: "Yes. Screen catches wind, so plan sandbags or bracing on exposed sites.",
      },
    ],
    image: '/photos/temporary-chain-link-fence-panel-6x12.webp',
    imageAlt: 'Temporary metal fence panels at a construction site',
  },
  {
    slug: 'plastic-temporary-fence-panel',
    category: 'temporary-fence-panels',
    name: 'Plastic Temporary Fence Panel',
    summary: 'A lightweight, bright plastic panel for event routing and short-term pedestrian control that sets up in minutes.',
    body: [
      'Plastic panels weigh about 23 to 33 lb, less than most steel ones, so one person can set a line. The bright color reads as a boundary without looking like a construction site.',
      'Use them for festivals, sports events and short closures where security is less of a concern than speed.',
    ],
    specs: [
      ['Material', 'High-density polyethylene on most models'],
      ['Setup', 'Interlocking, freestanding with feet'],
      ['Colors', 'Orange, white and others'],
      ['Length', 'About 6 to 8 ft per panel'],
      ['Height', 'About 38 to 42 in'],
      ['Weight', 'About 23 to 33 lb, by model'],
    ],
    bestFor: ['Festivals and races', 'Pedestrian routing', 'Short-term closures'],
    faqs: [
      {
        q: "Plastic or chain link panels?",
        a: "Plastic is lighter and quicker to set, which suits events and pedestrian routing. Chain link is the better choice for security.",
      },
      {
        q: "Does it need post holes?",
        a: "No. The panels interlock and stand on their own feet.",
      },
    ],
    image: '/photos/plastic-temporary-fence-panel.webp',
    imageAlt: 'Orange plastic barricade panel with traffic cones on a sidewalk',
  },
  {
    slug: 'fence-panel-for-water-filled-barrier',
    category: 'temporary-fence-panels',
    name: 'Fence Topper for Water-Filled Barriers',
    summary: 'A steel mesh fence panel that mounts on top of a 42 inch water-filled barrier to create a full-height enclosure.',
    body: [
      'Already own water-filled barriers? A fence topper turns them into a 7 to 8.5 ft enclosure without buying a second system.',
      'Toppers are model-specific. Include the barrier make or a photo of the top with your request.',
    ],
    specs: [
      ['Fits', '42 in interlocking water-filled barriers (model-specific)'],
      ['Material', 'Steel frame and mesh'],
      ['Options', 'Privacy screen'],
      ['Panel size', 'About 67 to 72 in wide and 49 to 60 in tall, by model'],
    ],
    bestFor: ['Upgrading existing barriers', 'Urban job sites', 'Event security'],
    faqs: [
      {
        q: "Will this topper fit any water-filled barrier?",
        a: "No. Toppers are model-specific. Send the barrier make or a photo of its top so the panel can be matched.",
      },
      {
        q: "How tall is the barrier with the topper on?",
        a: "About 7 to 8.5 ft overall on a 42 inch barrier, by model.",
      },
    ],
    image: '/photos/fence-panel-for-water-filled-barrier.webp',
    imageAlt: 'Fence panels mounted on top of orange and white water-filled barriers',
  },
]

/** Size and style groups for the original catalog: slug → [family, short label]. */
const BASE_VARIANTS: Record<string, [string, string]> = {
  'steel-crowd-control-barricade-6-5-ft': ['steel-barricade', '6.5 ft'],
  'steel-crowd-control-barricade-7-5-ft': ['steel-barricade', '7.5 ft'],
  'steel-crowd-control-barricade-7-ft-bridge-feet': ['steel-barricade', '7 ft, bridge feet'],
  'steel-crowd-control-barricade-8-ft': ['steel-barricade', '8 ft heavy-duty'],
  'steel-crowd-control-barricade-8-5-ft': ['steel-barricade', '8.5 ft'],
  'powder-coated-steel-barricade-8-5-ft': ['steel-barricade', '8.5 ft, colors'],
  'low-profile-water-filled-barrier-8-ft': ['water-barrier', 'Low profile, 8 ft'],
  'stackable-water-filled-barrier-32x48': ['water-barrier', '32 x 48 in'],
  'water-filled-barrier-32x72': ['water-barrier', '32 x 72 in'],
  'water-filled-barrier-42-inch': ['water-barrier', '42 in, 6 ft'],
  'plastic-jersey-barrier-42x72': ['water-barrier', '42 x 72 in jersey'],
  'water-filled-barrier-with-fence-panel': ['water-barrier', 'With fence topper'],
  'traffic-cone-12-inch': ['traffic-cone', '12 in'],
  'traffic-cone-18-inch': ['traffic-cone', '18 in'],
  'traffic-cone-18-inch-reflective': ['traffic-cone', '18 in reflective'],
  'traffic-cone-18-inch-colors': ['traffic-cone', '18 in colors'],
  'traffic-cone-28-inch': ['traffic-cone', '28 in, 7 lb'],
  'traffic-cone-28-inch-reflective': ['traffic-cone', '28 in reflective'],
  'traffic-cone-28-inch-10-lb-reflective': ['traffic-cone', '28 in, 10 lb'],
  'traffic-cone-28-inch-lime-reflective': ['traffic-cone', '28 in lime'],
  'grabber-cone-28-inch-16-lb-base': ['traffic-cone', '28 in grab-top'],
  'traffic-cone-36-inch-reflective': ['traffic-cone', '36 in, 10 lb'],
  'traffic-cone-36-inch-15-lb-reflective': ['traffic-cone', '36 in, 15 lb'],
  'delineator-post-42-inch-with-base': ['delineator', '42 in with base'],
  'delineator-post-42-inch-top-only': ['delineator', '42 in top only'],
  'surface-mount-delineator-36-inch': ['delineator', '36 in surface mount'],
  'surface-mount-delineator-48-inch': ['delineator', '48 in surface mount'],
  'temporary-chain-link-fence-panel-6x12': ['fence-panel', '6 x 12 ft chain link'],
  'plastic-temporary-fence-panel': ['fence-panel', 'Plastic panel'],
  'fence-panel-for-water-filled-barrier': ['fence-panel', 'Barrier topper'],
}

/** Choices for the original catalog, by slug. Sizes are separate products, linked through BASE_VARIANTS. */
const STEEL_FEET = { label: 'Feet', values: ['Flat feet', 'Bridge feet', 'Not sure'] }
const STEEL_FINISH = { label: 'Finish', values: ['Hot-dip galvanized', 'Pre-galvanized', 'Powder coated'] }
const BARRIER_COLOR = { label: 'Color', values: ['Orange', 'White', 'Mix of both'] }
const CONE_BASE = { label: 'Base color', values: ['Black', 'Orange'] }
const CONE_BODY = { label: 'Body', values: ['Wide body', 'Slimline'] }
const CONE_PRINT = { label: 'Printing', values: ['None', 'Company name stencil'] }
const POST_COLOR = { label: 'Color', values: ['White', 'Yellow', 'Orange'] }
const POST_MOUNT = { label: 'Mount', values: ['Adhesive', 'Anchors for asphalt', 'Anchors for concrete'] }

const BASE_OPTIONS: Record<string, ProductOption[]> = {
  'steel-crowd-control-barricade-6-5-ft': [STEEL_FEET, STEEL_FINISH],
  'steel-crowd-control-barricade-7-5-ft': [{ label: 'Feet', values: ['Flat feet', 'V-feet', 'Bridge feet', 'Not sure'] }, STEEL_FINISH],
  'steel-crowd-control-barricade-7-ft-bridge-feet': [STEEL_FINISH],
  'steel-crowd-control-barricade-8-ft': [STEEL_FEET, STEEL_FINISH],
  'steel-crowd-control-barricade-8-5-ft': [STEEL_FEET, STEEL_FINISH],
  'powder-coated-steel-barricade-8-5-ft': [{ label: 'Color', values: ['White', 'Black', 'Blue', 'Red', 'Other'] }, STEEL_FEET],
  'low-profile-water-filled-barrier-8-ft': [BARRIER_COLOR],
  'stackable-water-filled-barrier-32x48': [BARRIER_COLOR],
  'water-filled-barrier-32x72': [BARRIER_COLOR],
  'water-filled-barrier-42-inch': [BARRIER_COLOR, { label: 'Add-ons', values: ['None', 'Fence topper', 'Warning lights'] }],
  'plastic-jersey-barrier-42x72': [BARRIER_COLOR],
  'water-filled-barrier-with-fence-panel': [BARRIER_COLOR, { label: 'Add-ons', values: ['None', 'Privacy screen', 'Warning lights'] }],
  'traffic-cone-18-inch': [CONE_PRINT],
  'traffic-cone-18-inch-reflective': [{ label: 'Color', values: ['Orange', 'Lime'] }, CONE_BASE, CONE_PRINT],
  'traffic-cone-18-inch-colors': [
    { label: 'Color', values: ['Blue', 'Red', 'Yellow', 'Green', 'Pink', 'White', 'Navy'] },
    { label: 'Collar', values: ['None', 'Reflective collar'] },
  ],
  'traffic-cone-28-inch': [CONE_PRINT],
  'traffic-cone-28-inch-reflective': [CONE_BODY, CONE_BASE, CONE_PRINT],
  'traffic-cone-28-inch-10-lb-reflective': [CONE_BODY, CONE_BASE, CONE_PRINT],
  'traffic-cone-28-inch-lime-reflective': [CONE_PRINT],
  'traffic-cone-36-inch-reflective': [
    { label: 'Color', values: ['Orange', 'Lime'] },
    { label: 'Weight', values: ['10 lb', '12 lb'] },
    CONE_BODY,
    CONE_BASE,
    CONE_PRINT,
  ],
  'traffic-cone-36-inch-15-lb-reflective': [CONE_PRINT],
  'delineator-post-42-inch-with-base': [
    { label: 'Color', values: ['Orange', 'Blue'] },
    { label: 'Top style', values: ['Knob top', 'Ring top'] },
    { label: 'Base weight', values: ['8 lb', '12 lb', '13 lb'] },
  ],
  'delineator-post-42-inch-top-only': [
    { label: 'Color', values: ['Orange', 'Blue'] },
    { label: 'Top style', values: ['Knob top', 'Ring top'] },
  ],
  'surface-mount-delineator-36-inch': [POST_COLOR, POST_MOUNT],
  'surface-mount-delineator-48-inch': [POST_COLOR, POST_MOUNT],
  'temporary-chain-link-fence-panel-6x12': [
    { label: 'Accessories', values: ['Panels only', 'Stands and clamps', 'Bracing', 'Privacy screen'] },
  ],
  'plastic-temporary-fence-panel': [{ label: 'Color', values: ['Orange', 'White', 'Other'] }],
  'fence-panel-for-water-filled-barrier': [{ label: 'Add-ons', values: ['None', 'Privacy screen'] }],
}

export const CATEGORIES: Category[] = [...BASE_CATEGORIES, ...MORE_CATEGORIES, ...JOBSITE_CATEGORIES, ...SIGN_CATEGORIES]

export const PRODUCTS: Product[] = [
  ...BASE_PRODUCTS.map((p) => {
    const v = BASE_VARIANTS[p.slug]
    return { ...p, options: BASE_OPTIONS[p.slug], ...(v && { family: v[0], variant: v[1] }) }
  }),
  ...MORE_PRODUCTS,
  ...JOBSITE_PRODUCTS,
  ...SIGN_PRODUCTS,
]

/** Other versions of the same item (sizes, types), in catalog order, including the product itself. */
export function variantsOf(product: Product): Product[] {
  if (!product.family) return []
  const all = PRODUCTS.filter((p) => p.family === product.family)
  return all.length > 1 ? all : []
}

export function getCategory(id: CategoryId): Category {
  const c = CATEGORIES.find((x) => x.id === id)
  if (!c) throw new Error(`Unknown category ${id}`)
  return c
}

export function productsIn(id: CategoryId): Product[] {
  return PRODUCTS.filter((p) => p.category === id)
}

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug)
}

/** Topic keywords → catalog category, used to link articles to matching products. */
const TOPIC_CATEGORIES: [RegExp, CategoryId][] = [
  [/crowd|bike.?rack|pedestrian|event|parade|queue/i, 'crowd-control-barricades'],
  [/water.?fill|jersey|barrier/i, 'water-filled-barriers'],
  [/delineator|channelizer|bike.?lane|tubular/i, 'delineator-posts'],
  [/fence|fencing/i, 'temporary-fence-panels'],
  [/cone|pylon|taper|lane.?closure/i, 'traffic-cones'],
  [/type.?(i{1,3}|[123])\b|barricade/i, 'traffic-barricades'],
  [/drum|barrel/i, 'channelizer-drums'],
  [/arrow.?board|message.?(sign|board)|attenuator|afad/i, 'arrow-boards-and-message-signs'],
  [/speed.?(bump|hump)|parking|wheel.?stop|bollard/i, 'parking-lot-safety'],
  [/tape|flagger|paddle/i, 'flagger-and-site-supplies'],
  [/work.?zone.?sign|roll.?up|construction.?sign/i, 'work-zone-signs'],
  [/sign|signal/i, 'traffic-signs'],
  [/light|flare/i, 'warning-lights'],
  [/vest|hard.?hat|ppe|apparel/i, 'safety-vests-and-ppe'],
]

export function productsForTopic(text: string, limit: number): Product[] {
  const hit = TOPIC_CATEGORIES.find(([re]) => re.test(text))
  return hit ? productsIn(hit[1]).slice(0, limit) : []
}

export function productPath(p: Product): string {
  return `/products/${p.slug}`
}

/** Pages that help a buyer choose within a category. Shown on its product pages. */
export const CATEGORY_GUIDES: Record<CategoryId, { label: string; href: string }[]> = {
  'crowd-control-barricades': [
    { label: 'Barricade calculator', href: '/tools/barricade-calculator' },
    { label: 'Crowd control barrier guide', href: '/blog/crowd-control-barriers-buying-guide' },
    { label: 'Bike rack barricades for events', href: '/blog/bike-rack-barricades-events-guide' },
    { label: 'Pedestrian barrier types', href: '/blog/pedestrian-barriers-guide' },
    { label: 'Steel vs plastic barricades', href: '/compare/steel-vs-plastic-crowd-control-barricades' },
    { label: 'Planning an event perimeter', href: '/uses/event-crowd-control' },
    { label: 'How to close a street for an event', href: '/blog/street-closure-for-event-barricades' },
    { label: 'Parade barricades: sizes and counts', href: '/blog/parade-barricades-guide' },
  ],
  'water-filled-barriers': [
    { label: 'Water-filled vs concrete barriers', href: '/compare/water-filled-vs-concrete-jersey-barriers' },
    { label: 'Water-filled barrier guide', href: '/blog/water-filled-barriers-buying-guide' },
    { label: 'Plastic barrier types and sizes', href: '/blog/plastic-traffic-barriers-guide' },
    { label: 'Water-filled jersey barriers', href: '/blog/water-filled-jersey-barriers-guide' },
    { label: 'Plastic or concrete jersey barriers', href: '/blog/plastic-jersey-barriers-vs-concrete' },
    { label: 'Low-profile airport barricades', href: '/blog/low-profile-airport-barricades-guide' },
    { label: 'Construction site perimeters', href: '/uses/construction-site-perimeter' },
    { label: 'Closing a sidewalk or street', href: '/uses/sidewalk-and-street-closures' },
  ],
  'traffic-cones': [
    { label: 'Cone taper calculator', href: '/tools/cone-taper-calculator' },
    { label: '28 vs 36 inch cones', href: '/compare/28-vs-36-inch-traffic-cones' },
    { label: 'How many cones for a lane closure', href: '/blog/how-many-cones-for-lane-closure' },
  ],
  'delineator-posts': [
    { label: 'Portable vs surface-mount delineators', href: '/compare/portable-vs-surface-mount-delineators' },
    { label: 'Road delineators guide', href: '/blog/road-delineators-guide' },
    { label: 'Parking lot traffic control', href: '/uses/parking-lot-traffic-control' },
  ],
  'temporary-fence-panels': [
    { label: 'Securing a construction site perimeter', href: '/uses/construction-site-perimeter' },
    { label: 'Closing a sidewalk or street', href: '/uses/sidewalk-and-street-closures' },
  ],
  ...MORE_GUIDES,
}

/**
 * Other products in the category, starting after this one and wrapping around,
 * so links are spread evenly instead of always pointing at the first few.
 */
export function relatedProducts(product: Product, limit = 3): Product[] {
  const all = productsIn(product.category)
  const i = all.findIndex((p) => p.slug === product.slug)
  return [...all.slice(i + 1), ...all.slice(0, i)].slice(0, limit)
}
