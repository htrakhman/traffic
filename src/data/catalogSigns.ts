/**
 * Safety and property signs, more road signs, and parking, signal and first-response items.
 *
 * Same rules as catalog.ts: no prices, copy written in-house. Never state that an item is
 * certified, approved or crash rated; tell the buyer which document to ask for instead.
 */
import type { Category, Product } from './catalog'

const photo = (name: string) => `/photos/${name}.webp`

const SHEETING = ['Engineer grade', 'High intensity prismatic', 'Diamond grade']
const SIGN_MATERIAL = ['Rigid plastic', 'Aluminum', 'Adhesive vinyl']

export const SIGN_CATEGORIES: Category[] = [
  {
    id: 'safety-signs',
    path: '/safety-signs',
    name: 'Safety Signs',
    shortName: 'Safety signs',
    title: 'Safety Signs for Sale | Danger, No Trespassing, Exit & Wet Floor',
    description:
      'Safety signs for jobsites, facilities and schools: danger, no trespassing, exit, electrical hazard, wet floor and portable sidewalk signs, with custom wording.',
    intro: [
      'A safety sign tells people on foot what to do: keep out, watch your step, this way out. It is a different job from a traffic sign, which has to be read by a driver at speed.',
      'Pick the message first, then the size for the reading distance, then the material for the spot it hangs in. Send the wording, size and quantity, or send a photo of the fence or door and we help you choose.',
    ],
    sections: [
      {
        heading: 'Danger, warning, caution or notice?',
        body: [
          'The word at the top is the most important part. OSHA construction rules say danger signs are only for an immediate hazard, and caution signs are for possible hazards or unsafe practices. Warning sits between the two in the ANSI system. Notice is for rules and information, not injury risks.',
          'If every sign on the fence says DANGER, people stop reading them. Save it for the hazards that can seriously hurt someone right away.',
        ],
      },
      {
        heading: 'Plastic, aluminum or adhesive vinyl?',
        body: [
          'Rigid plastic suits indoor walls and fence signs on shorter jobs. Aluminum holds up outside for years and does not crack in the cold. Adhesive vinyl goes on doors, machines and smooth panels where there is nowhere to drill.',
          'If people need to read the sign after dark, ask for reflective sheeting or a photoluminescent face.',
        ],
      },
      {
        heading: 'What size safety sign do I need?',
        body: [
          'Common sizes are 7 x 10, 10 x 14, 14 x 20 and 20 x 28 inches. 7 x 10 works on a door or machine. 10 x 14 is the usual wall sign. Step up to 14 x 20 or 20 x 28 on a fence line, where people read it from across a lot.',
        ],
      },
    ],
    faqs: [
      { q: 'What is the difference between a safety sign and a traffic sign?', a: 'Safety signs speak to workers and visitors on foot and follow OSHA and ANSI layouts. Traffic signs speak to drivers, and on public roads they follow the MUTCD for size, color and sheeting.' },
      { q: 'What signs does a construction site need?', a: 'It depends on the hazards and the local code. Most sites post an authorized-personnel sign at each entrance, a hard hat or PPE sign, signs at specific hazards such as open edges or live power, and traffic signs where trucks meet the road.' },
      { q: 'Can I get safety signs in Spanish or with custom wording?', a: 'Yes. Bilingual English and Spanish legends are common, and custom wording, arrows and logos can be printed on the same materials.' },
      { q: 'When should a safety sign come down?', a: 'OSHA construction rules say signs must be removed or covered promptly once the hazard is gone. Old signs teach people to ignore the new ones.' },
    ],
    heroImage: photo('danger-construction-sign'),
    heroAlt: 'Danger construction site authorized personnel only sign on a fence',
  },
]

export const SIGN_PRODUCTS: Product[] = [
  // ---- Safety signs ----
  {
    slug: 'danger-construction-site-sign',
    category: 'safety-signs',
    name: 'Danger Construction Site Sign',
    summary: 'Danger signs for construction fences and gates: authorized personnel only, keep out, open trench, overhead work and custom wording.',
    body: [
      'This is the sign most people picture on a jobsite fence: a red DANGER header over a short instruction in black on white. It marks the line between the public side and the work side.',
      'Hang one at every gate and repeat it along the fence where someone could walk up to the work. Keep the message to a few words so it reads at a glance.',
    ],
    specs: [
      ['Sizes', '7 x 10, 10 x 14, 14 x 20 and 20 x 28 in'],
      ['Header', 'DANGER in a red panel; WARNING, CAUTION and NOTICE also made'],
      ['Materials', 'Rigid plastic, aluminum or adhesive vinyl'],
      ['Mounting', 'Corner holes for fence ties or screws'],
      ['Languages', 'English, Spanish or bilingual'],
      ['Rule to check', '29 CFR 1926.200'],
    ],
    bestFor: ['Construction fences and gates', 'Demolition and excavation work', 'Utility and plant projects'],
    options: [
      { label: 'Legend', values: ['CONSTRUCTION SITE AUTHORIZED PERSONNEL ONLY', 'CONSTRUCTION AREA KEEP OUT', 'OPEN TRENCH', 'OVERHEAD WORK', 'HARD HAT AREA', 'Custom'] },
      { label: 'Size', values: ['7 x 10 in', '10 x 14 in', '14 x 20 in', '20 x 28 in'] },
      { label: 'Material', values: SIGN_MATERIAL },
    ],
    faqs: [
      { q: 'When should I use a DANGER sign instead of CAUTION?', a: 'OSHA construction rules limit danger signs to an immediate hazard. Caution signs are for possible hazards or unsafe practices. If nobody could be hurt right away, caution or notice is the better header.' },
      { q: 'How do you hang a sign on a chain link fence?', a: 'Use zip ties or wire through the four corner holes. On a windy fence line or over a privacy screen, tie all four corners so the sign does not flap and tear.' },
    ],
    image: photo('danger-construction-sign'),
    imageAlt: 'Danger construction site authorized personnel only sign tied to a green fence screen',
  },
  {
    slug: 'no-trespassing-sign',
    category: 'safety-signs',
    name: 'No Trespassing Sign',
    summary: 'No trespassing and private property signs in plastic or aluminum for fences, gates, lots, schools and vacant land.',
    body: [
      'A no trespassing sign puts people on notice that they are entering private land. It works best at the places people actually walk in: gates, gaps, driveways and trail ends.',
      'State law decides how big the sign must be, what it has to say and how far apart signs go. Check your state rule or ask local police before you order for a long boundary.',
    ],
    specs: [
      ['Sizes', '7 x 10, 10 x 14, 12 x 18 and 18 x 24 in'],
      ['Colors', 'Black and white, red and white, or black on yellow'],
      ['Materials', 'Rigid plastic or aluminum; reflective available'],
      ['Mounting', 'Corner or top-and-bottom holes'],
      ['Extra lines', 'Blank panel for a name, phone number or statute'],
    ],
    bestFor: ['Fenced lots and yards', 'School and church property after hours', 'Vacant buildings and land'],
    options: [
      { label: 'Legend', values: ['NO TRESPASSING', 'PRIVATE PROPERTY NO TRESPASSING', 'NO TRESPASSING VIOLATORS WILL BE PROSECUTED', 'AREA UNDER VIDEO SURVEILLANCE', 'Custom'] },
      { label: 'Size', values: ['7 x 10 in', '10 x 14 in', '12 x 18 in', '18 x 24 in'] },
      { label: 'Material', values: ['Rigid plastic', 'Aluminum', 'Reflective aluminum'] },
    ],
    faqs: [
      { q: 'How many no trespassing signs do I need?', a: 'Start with one at each entrance and each corner, then fill the boundary so a person walking up sees at least one. Some states set a maximum spacing, so check yours.' },
      { q: 'What is the difference between private property and no trespassing?', a: 'Private property says who owns the land. No trespassing tells people not to enter. Many owners use one sign with both lines so there is no doubt.' },
    ],
    image: photo('private-property-sign'),
    imageAlt: 'Black and white private property no trespassing sign on a chain link fence',
  },
  {
    slug: 'exit-sign',
    category: 'safety-signs',
    name: 'Exit Sign',
    summary: 'Exit signs in lit LED, photoluminescent and printed versions, red or green, single or double face, with direction arrows.',
    body: [
      'Exit signs mark the way out of a building, a tent or a temporary enclosure. They come lit by LED with battery backup, as glow-in-the-dark panels that charge from room light, or as plain printed signs.',
      'The building or fire code for the site picks the type and the color. Some areas call for red letters, others for green. Ask the fire marshal before you order for an event or a new space.',
    ],
    specs: [
      ['Types', 'LED lit, photoluminescent or printed'],
      ['Letter height', 'OSHA general industry: at least 6 in, with strokes at least 3/4 in wide'],
      ['Colors', 'Red or green'],
      ['Faces', 'Single or double'],
      ['Mounting', 'Wall, ceiling or end mount'],
      ['Rule to check', '29 CFR 1910.37 and the local fire code'],
    ],
    bestFor: ['Schools, churches and halls', 'Event tents and temporary venues', 'Warehouses and renovations'],
    options: [
      { label: 'Type', values: ['LED with battery backup', 'Photoluminescent', 'Printed'] },
      { label: 'Color', values: ['Red', 'Green'] },
      { label: 'Arrow', values: ['None', 'Left', 'Right', 'Both'] },
      { label: 'Face', values: ['Single', 'Double'] },
    ],
    faqs: [
      { q: 'Should an exit sign be red or green?', a: 'It depends on the local code. Both are widely used in the United States. OSHA construction rules call for red letters on a white field where exit signs are required on a site.' },
      { q: 'Do exit signs have to be lit?', a: 'OSHA general industry rules call for exit signs to be lit by a reliable source or to be self-luminous. Photoluminescent signs need enough room light to charge, so check that the local code accepts them in your space.' },
    ],
    image: photo('exit-sign'),
    imageAlt: 'Green exit sign with a running figure and right arrow hanging from a ceiling',
  },
  {
    slug: 'electrical-hazard-sign',
    category: 'safety-signs',
    name: 'High Voltage Sign',
    summary: 'High voltage and electrical hazard signs and labels for panels, generators, transformers and fenced equipment.',
    body: [
      'An electrical hazard sign warns people before they open a panel, touch a generator or climb a fence around live equipment. The lightning bolt is understood even by people who do not read English.',
      'Use labels on the equipment itself and a larger sign on the door or fence around it. Temporary power at events and jobsites needs the same treatment as a permanent room.',
    ],
    specs: [
      ['Formats', 'Triangle symbol, or DANGER HIGH VOLTAGE with text'],
      ['Label sizes', '2 to 6 in'],
      ['Sign sizes', '7 x 10, 10 x 14 and 14 x 20 in'],
      ['Materials', 'Adhesive vinyl, rigid plastic or aluminum'],
      ['Colors', 'Black on yellow, or red, black and white'],
    ],
    bestFor: ['Electrical rooms and panels', 'Event generators and power distribution', 'Transformers and fenced equipment'],
    options: [
      { label: 'Legend', values: ['Lightning bolt symbol', 'DANGER HIGH VOLTAGE', 'HIGH VOLTAGE KEEP OUT', 'Arc flash label', 'Custom'] },
      { label: 'Size', values: ['4 in label', '7 x 10 in', '10 x 14 in', '14 x 20 in'] },
      { label: 'Material', values: SIGN_MATERIAL },
    ],
    faqs: [
      { q: 'Where should a high voltage sign go?', a: 'On every door, gate or cover a person would open to reach live parts, at eye level, and on each side of a fenced area. An electrician or safety lead should confirm the wording for the voltage.' },
      { q: 'Do I need one on a rented generator?', a: 'Check what is already on the unit. If the public can walk up to it, fence it off and put a sign on the fence as well as the label on the machine.' },
    ],
    image: photo('electrical-hazard-sign'),
    imageAlt: 'Yellow triangle electrical hazard sign with a black lightning bolt on a gray panel',
  },
  {
    slug: 'wet-floor-cone',
    category: 'safety-signs',
    name: 'Wet Floor Cone',
    summary: 'Yellow wet floor cones and folding caution signs for lobbies, kitchens, schools and restrooms, in English or bilingual.',
    body: [
      'A wet floor sign is for a short, real hazard: a spill, a mopped hall, rain tracked into a lobby. The four-sided cone is seen from every direction, so it suits the middle of a room. A folding A-frame sign stores flat and suits a doorway.',
      'Put it out before you mop and take it in once the floor is dry. A sign that never moves is one nobody sees.',
    ],
    specs: [
      ['Height', 'About 26 or 36 in'],
      ['Shapes', 'Four-sided cone or folding A-frame'],
      ['Material', 'Yellow plastic'],
      ['Legend', 'CAUTION WET FLOOR with a slipping figure'],
      ['Languages', 'English, Spanish or both'],
      ['Storage', 'Cones nest; A-frames fold flat'],
    ],
    bestFor: ['Schools, churches and offices', 'Restaurants and retail', 'Event restrooms and entrances'],
    options: [
      { label: 'Style', values: ['Four-sided cone', 'Folding A-frame', 'Pop-up fabric cone'] },
      { label: 'Height', values: ['26 in', '36 in'] },
      { label: 'Legend', values: ['CAUTION WET FLOOR', 'Bilingual CAUTION / CUIDADO', 'RESTROOM CLOSED', 'Custom'] },
    ],
    faqs: [
      { q: 'Wet floor cone or folding sign?', a: 'A cone reads from four sides and is harder to knock flat, so it works in open floors. A folding sign reads from two sides and takes less room in a closet.' },
      { q: 'How many wet floor signs do I need for a hallway?', a: 'Use at least one at each end, so people see it from either direction, and one at any door that opens into the wet area.' },
    ],
    image: photo('wet-floor-cone'),
    imageAlt: 'Yellow four-sided caution wet floor cone on an indoor floor',
  },
  {
    slug: 'a-frame-sidewalk-sign',
    category: 'safety-signs',
    name: 'A-Frame Sidewalk Sign',
    summary: 'Folding A-frame and frame-stand signs for sidewalks, entrances and work areas, with standard or custom printed panels.',
    body: [
      'An A-frame sign stands on its own, so it goes where there is no wall or fence: a sidewalk, a parking lot entrance, a church lawn, a lane into an event. Fold it, carry it, set it down.',
      'For outdoor use, weight matters more than looks. Hang a sandbag from the frame or pick a base you can fill, and bring it in when the wind gets up.',
    ],
    specs: [
      ['Panel sizes', '18 x 24, 24 x 24 and 24 x 36 in'],
      ['Frame', 'Molded plastic, steel or aluminum'],
      ['Faces', 'One or two'],
      ['Ballast', 'Sandbag, water or sand fill, by frame'],
      ['Panels', 'Slide-in or bolt-on; swappable on most frames'],
    ],
    bestFor: ['Work in progress and sidewalk work', 'Event parking and wayfinding', 'Schools, churches and storefronts'],
    options: [
      { label: 'Legend', values: ['WORK IN PROGRESS', 'EVENT PARKING with arrow', 'SIDEWALK CLOSED', 'ENTRANCE with arrow', 'Custom'] },
      { label: 'Panel size', values: ['18 x 24 in', '24 x 24 in', '24 x 36 in'] },
      { label: 'Frame', values: ['Plastic', 'Steel', 'Aluminum'] },
      { label: 'Faces', values: ['One', 'Two'] },
    ],
    faqs: [
      { q: 'Can I put an A-frame sign on a public sidewalk?', a: 'Many towns allow it with a permit or within set limits. Ask the town first, and keep the walking path clear and wide enough for a wheelchair.' },
      { q: 'How do I keep a sidewalk sign from blowing over?', a: 'Use a frame with a fillable base or hang a sandbag low on the frame. Turn the sign edge-on to the wind when you can, and take it in during storms.' },
    ],
    image: photo('a-frame-sidewalk-sign'),
    imageAlt: 'White work in progress sign on a folding frame beside a path',
  },

  // ---- Road signs ----
  {
    slug: 'do-not-enter-sign',
    category: 'traffic-signs',
    name: 'Do Not Enter Sign',
    summary: 'Do Not Enter signs (R5-1) from 24 to 48 in for one-way lots, ramps, exits and driveways, with matching Wrong Way signs.',
    body: [
      'A Do Not Enter sign faces the driver who is about to go in the wrong way. That means it goes at the exit end of a one-way aisle, ramp or driveway, turned toward the traffic that might turn in.',
      'Pair it with a One Way sign on the cross street and a Wrong Way sign farther in, for the driver who missed the first one.',
    ],
    specs: [
      ['MUTCD code', 'R5-1'],
      ['Sizes', '24, 30, 36 and 48 in square'],
      ['Public roads', '30 in on single-lane conventional roads, 36 in on multi-lane'],
      ['Material', '0.080 in aluminum'],
      ['Colors', 'White legend on a red disc, white square'],
      ['Related sign', 'WRONG WAY (R5-1a), red rectangle'],
    ],
    bestFor: ['One-way parking aisles and ramps', 'Drive-through and garage exits', 'School pick-up loops'],
    options: [
      { label: 'Size', values: ['24 in', '30 in', '36 in', '48 in'] },
      { label: 'Sheeting', values: SHEETING },
      { label: 'Add-ons', values: ['None', 'WRONG WAY sign', 'ONE WAY sign', 'Post and hardware'] },
    ],
    faqs: [
      { q: 'Where do you put a Do Not Enter sign?', a: 'At the exit end of the one-way section, facing drivers who could turn in. Place one on the right side, and add one on the left where the opening is wide.' },
      { q: 'What is the difference between Do Not Enter and Wrong Way?', a: 'Do Not Enter stands at the opening and stops the turn. Wrong Way stands farther in and warns a driver who is already headed against traffic.' },
    ],
    image: photo('do-not-enter-sign'),
    imageAlt: 'Red and white Do Not Enter sign on a steel post beside a parking lot',
  },
  {
    slug: 'dead-end-sign',
    category: 'traffic-signs',
    name: 'Dead End Sign',
    summary: 'Dead End (W14-1) and No Outlet (W14-2) warning signs in 24, 30 and 36 in diamonds for streets and private roads.',
    body: [
      'A Dead End sign saves drivers, and the people who live on the street, a lot of U-turns. Place it at the entrance, where a driver can still choose not to turn.',
      'Use Dead End for one road that stops. Use No Outlet for a group of streets with no other way out.',
    ],
    specs: [
      ['MUTCD codes', 'W14-1 DEAD END, W14-2 NO OUTLET'],
      ['Sizes', '24, 30 and 36 in diamonds'],
      ['Public roads', '30 in on single-lane conventional roads, 36 in on multi-lane'],
      ['Material', '0.080 in aluminum'],
      ['Colors', 'Black legend on yellow'],
      ['Other format', 'Small arrow plaque for a street name post'],
    ],
    bestFor: ['Cul-de-sacs and short streets', 'Private roads and communities', 'Campuses and business parks'],
    options: [
      { label: 'Legend', values: ['DEAD END', 'NO OUTLET', 'ROAD ENDS'] },
      { label: 'Size', values: ['24 in', '30 in', '36 in'] },
      { label: 'Sheeting', values: SHEETING },
      { label: 'Post', values: ['Sign only', 'With post and hardware'] },
    ],
    faqs: [
      { q: 'What is the difference between Dead End and No Outlet?', a: 'Dead End is for a single road that stops. No Outlet is for a road that leads into a network of streets with no other exit.' },
      { q: 'Can a homeowner put up a Dead End sign?', a: 'On a private road, the owner or association decides. On a public street, the town or county has to install it, so ask public works.' },
    ],
    image: photo('dead-end-sign'),
    imageAlt: 'Yellow diamond Dead End sign against a blue sky with clouds',
  },
  {
    slug: 'railroad-crossing-sign',
    category: 'traffic-signs',
    name: 'Railroad Crossing Sign',
    summary: 'Railroad crossing signs: the crossbuck (R15-1), number of tracks plaque and round advance warning sign (W10-1).',
    body: [
      'The crossbuck is the white X that stands at the tracks. It works like a yield sign: drivers give way to the train. The round yellow sign with an X and two Rs goes well before the crossing to warn that one is coming.',
      'Signs at a public crossing belong to the railroad and the road agency. Plants, farms and yards with private crossings can order the same signs, and should clear the layout with the railroad first.',
    ],
    specs: [
      ['Crossbuck', 'R15-1, two 48 x 9 in blades'],
      ['Number of tracks plaque', 'R15-2P, 27 x 18 in'],
      ['Advance warning', 'W10-1, 36 in round on conventional roads'],
      ['Material', 'Aluminum with reflective sheeting'],
      ['Colors', 'Crossbuck black on white; advance sign black on yellow'],
    ],
    bestFor: ['Private and plant rail crossings', 'Industrial spurs and yards', 'Agency replacement signs'],
    options: [
      { label: 'Sign', values: ['Crossbuck', 'Number of tracks plaque', 'Advance warning, 36 in round', 'Full set'] },
      { label: 'Sheeting', values: ['High intensity prismatic', 'Diamond grade'] },
      { label: 'Add-ons', values: ['None', 'Reflective post strip', 'YIELD sign', 'Post and hardware'] },
    ],
    faqs: [
      { q: 'What does the railroad crossing X sign mean?', a: 'It marks the crossing itself and tells drivers to yield to trains. If there is more than one track, a small plaque below gives the number.' },
      { q: 'What is the round yellow railroad sign?', a: 'That is the advance warning sign, W10-1. It stands before the crossing so drivers can slow down, look and listen in time.' },
    ],
    image: photo('railroad-crossing-sign'),
    imageAlt: 'White railroad crossing crossbuck sign on a signal mast',
  },
  {
    slug: 'tractor-crossing-sign',
    category: 'traffic-signs',
    name: 'Tractor Crossing Sign',
    summary: 'Farm vehicle and tractor crossing signs (W11-5) in 24, 30 and 36 in diamonds for farm roads, field gates and orchards.',
    body: [
      'A tractor crossing sign warns drivers that slow farm equipment may pull out ahead. Put it on both approaches, far enough back that a driver at the posted speed has time to slow.',
      'On a public road the county or state installs it, usually at the farm owner\'s request. On private lanes, farm stands and pick-your-own lots, you can set your own.',
    ],
    specs: [
      ['MUTCD code', 'W11-5'],
      ['Sizes', '24, 30 and 36 in diamonds'],
      ['Material', '0.080 in aluminum'],
      ['Colors', 'Black symbol on yellow'],
      ['Plaques', 'Distance, arrow or NEXT 2 MILES style'],
      ['Holes', 'Top and bottom center'],
    ],
    bestFor: ['Farm driveways and field gates', 'Orchards, nurseries and farm stands', 'Rural road agencies'],
    options: [
      { label: 'Symbol', values: ['Tractor', 'Truck', 'Cattle', 'Custom'] },
      { label: 'Size', values: ['24 in', '30 in', '36 in'] },
      { label: 'Sheeting', values: SHEETING },
      { label: 'Plaque', values: ['None', 'Arrow', 'Distance'] },
    ],
    faqs: [
      { q: 'How do I get a tractor crossing sign on a public road?', a: 'Ask the county highway department or state DOT. They decide whether the location qualifies and they install the sign. Putting your own sign on the right of way is usually not allowed.' },
      { q: 'What size tractor crossing sign should I order?', a: '30 inches is the usual size for a two-lane public road. 24 inches is common on private lanes and lots.' },
    ],
    image: photo('farm-vehicle-crossing-sign'),
    imageAlt: 'Yellow diamond tractor crossing sign with trees behind it',
  },
  {
    slug: 'animal-crossing-sign',
    category: 'traffic-signs',
    name: 'Animal Crossing Sign',
    summary: 'Deer, cattle, horse, duck and custom animal crossing signs in yellow diamonds for roads, farms, parks and private drives.',
    body: [
      'Animal crossing signs work where animals really do cross: a pasture gate that spans the road, a riding trail, a pond beside a driveway. Drivers believe the sign when they have seen the animal.',
      'Deer, cattle and horse-and-rider symbols are standard road signs. For goats, ducks, turtles or the family dog, a custom legend goes on the same diamond.',
    ],
    specs: [
      ['MUTCD codes', 'W11-3 deer, W11-4 cattle, W11-7 horse and rider'],
      ['Sizes', '12, 18, 24, 30 and 36 in diamonds'],
      ['Material', 'Aluminum; plastic in small sizes'],
      ['Colors', 'Black symbol on yellow'],
      ['Mounting', 'Post, fence or gate'],
    ],
    bestFor: ['Farms, ranches and stables', 'Parks, trails and campgrounds', 'Private drives and communities'],
    options: [
      { label: 'Animal', values: ['Deer', 'Cattle', 'Horse and rider', 'Goat', 'Duck', 'Custom'] },
      { label: 'Size', values: ['12 in', '18 in', '24 in', '30 in', '36 in'] },
      { label: 'Sheeting', values: ['Non-reflective', ...SHEETING] },
    ],
    faqs: [
      { q: 'Can I get a custom animal crossing sign?', a: 'Yes. Send the animal and the wording, and it can be printed on a standard yellow diamond. Custom signs are for private property, not public roads.' },
      { q: 'What size works on a private driveway?', a: '12 or 18 inches reads well at driveway speed. Use 24 inches or more on a lane where drivers go faster.' },
    ],
    image: photo('animal-crossing-sign'),
    imageAlt: 'Yellow diamond goat crossing sign on a wooden fence post',
  },
  {
    slug: 'bike-lane-sign',
    category: 'traffic-signs',
    name: 'Bike Lane and Bike Route Signs',
    summary: 'Bike lane (R3-17), bike route (D11-1), bicycle warning and trail signs in aluminum for streets, campuses and parks.',
    body: [
      'Bike signs do three jobs. Bike Lane signs tell drivers the lane is reserved. Bike Route signs guide riders along a route. The yellow bicycle diamond warns drivers that riders may be on or crossing the road.',
      'Tell us which job you need, or send the plan sheet, and we quote the signs with plaques, arrows and posts.',
    ],
    specs: [
      ['Bike lane', 'R3-17, 24 x 18 in'],
      ['Bike route', 'D11-1, 24 x 18 in, white on green'],
      ['Bicycle warning', 'W11-1, yellow diamond'],
      ['Path signs', 'Smaller sizes made for trails and shared paths'],
      ['Material', '0.080 in aluminum'],
      ['Plaques', 'AHEAD, ENDS and arrows'],
    ],
    bestFor: ['City and town streets', 'Campuses and business parks', 'Trails, parks and bike events'],
    options: [
      { label: 'Sign', values: ['BIKE LANE', 'BIKE ROUTE', 'Bicycle warning diamond', 'Trail direction sign', 'Custom'] },
      { label: 'Plaque', values: ['None', 'AHEAD', 'ENDS', 'Arrow'] },
      { label: 'Sheeting', values: SHEETING },
    ],
    faqs: [
      { q: 'What is the difference between a bike lane and a bike route sign?', a: 'A bike lane sign marks a lane set aside for bicycles. A bike route sign only points riders along a recommended route, which may share the lane with cars.' },
      { q: 'Does a bike lane need signs and markings?', a: 'The pavement marking is what defines the lane. Signs support it. Check the MUTCD and your state supplement for the layout on a public street.' },
    ],
    image: photo('bike-route-sign'),
    imageAlt: 'Bicycle direction sign with a green arrow on a metal pole',
  },

  // ---- Parking, signals and access ----
  {
    slug: 'traffic-signal-head',
    category: 'arrow-boards-and-message-signs',
    name: 'Traffic Signal Head',
    summary: 'Traffic light heads in 8 and 12 in, one to five sections, with LED modules, visors, backplates and mounting hardware.',
    body: [
      'A signal head is the housing that holds the red, yellow and green lights. Sections bolt together, so a head can be one flashing beacon, a two-section loading dock light or a full three-section traffic light.',
      'Agencies buy heads to replace old ones. Plants, garages and training yards use them to control gates, docks and ramps. A head needs a controller to run the sequence, so tell us what it has to do.',
    ],
    specs: [
      ['Lens size', '8 or 12 in'],
      ['Sections', 'One to five; three is standard'],
      ['Height', 'Three sections: about 30 in with 8 in lenses, about 42 in with 12 in'],
      ['Housing', 'Polycarbonate or aluminum, black, yellow or green'],
      ['Light source', 'LED modules, 120 V or low voltage'],
      ['Accessories', 'Visors, backplates, brackets and controllers'],
    ],
    bestFor: ['Agency signal maintenance', 'Loading docks, gates and garage ramps', 'Driver training yards'],
    options: [
      { label: 'Lens', values: ['8 in', '12 in'] },
      { label: 'Sections', values: ['1', '2 (red and green)', '3', 'Other'] },
      { label: 'Housing color', values: ['Black', 'Yellow', 'Dark green'] },
      { label: 'Power', values: ['120 V AC', '12 or 24 V DC'] },
      { label: 'Add-ons', values: ['None', 'Backplate', 'Controller', 'Mounting bracket'] },
    ],
    faqs: [
      { q: 'How big is a traffic light?', a: 'Bigger than it looks from the road. A three-section head with 12 inch lenses is about 42 inches tall before the backplate. With 8 inch lenses it is about 30 inches.' },
      { q: 'Do I need a permanent signal or a portable one?', a: 'Use a signal head where the light stays in place. For a lane closure or a bridge job, a portable traffic signal on a trailer or cart sets up without wiring.' },
    ],
    image: photo('traffic-signal-head'),
    imageAlt: 'Three-section traffic signal showing red on a mast arm against a blue sky',
  },
  {
    slug: 'parking-gate-arm',
    category: 'parking-lot-safety',
    name: 'Parking Gate Arm',
    summary: 'Parking lot barrier gates and replacement arms from 8 to 20 ft, manual or motorized, for lots, garages and private roads.',
    body: [
      'A barrier gate controls who drives in. It can be a manual arm that a guard lifts, or a motorized unit that opens from a card, a keypad, a remote or a loop in the pavement.',
      'Arms get hit, so many owners keep a spare. Measure the clear width of the lane and the height overhead before you order. Low garages need an arm that folds.',
    ],
    specs: [
      ['Arm length', '8 to 20 ft, cut to the lane'],
      ['Operation', 'Manual with counterweight, or motorized'],
      ['Arm', 'Aluminum, wood or fiberglass with red and white reflective stripes'],
      ['Power', '120 V; battery and solar versions made'],
      ['Access control', 'Keypad, card, remote, ticket or vehicle loop'],
      ['Standard to ask about', 'UL 325 for motorized operators'],
    ],
    bestFor: ['Parking lots and garages', 'Gated roads and campuses', 'Event and employee lots'],
    options: [
      { label: 'Type', values: ['Manual gate', 'Motorized gate', 'Replacement arm only'] },
      { label: 'Arm length', values: ['8 ft', '10 ft', '12 ft', '16 ft', '20 ft'] },
      { label: 'Arm style', values: ['Straight', 'Folding'] },
      { label: 'Access', values: ['None', 'Keypad', 'Card reader', 'Remote', 'Vehicle loop'] },
    ],
    faqs: [
      { q: 'How do I measure for a parking gate arm?', a: 'Measure from the face of the gate post across the lane to where the tip should stop, then check overhead clearance for the arm standing upright. Send both numbers and a photo of the post.' },
      { q: 'Can people walk under a parking gate?', a: 'They should not. Motorized gates are for vehicles, so give pedestrians their own path with signs, and have the installer set up the safety devices.' },
    ],
    image: photo('parking-gate-arm'),
    imageAlt: 'Parking barrier gate with a red and white striped arm at a lot entrance',
  },
  {
    slug: 'reflective-striped-bollard',
    category: 'parking-lot-safety',
    family: 'bollard',
    variant: 'Reflective striped',
    name: 'Reflective Striped Bollard',
    summary: 'Fixed posts with orange, red or yellow reflective bands for walkway edges, parking lots and plaza entrances.',
    body: [
      'A banded bollard does two things: it holds the line between cars and people, and it shows up in headlights. Set in a row, the bands read as one edge even at night.',
      'These are marking and light-duty posts. To stop a vehicle, ask for a bollard with a published crash test rating and have an engineer set the spacing and footing.',
    ],
    specs: [
      ['Diameter', 'About 4 to 6 in'],
      ['Height', '30 to 42 in above grade'],
      ['Bands', 'Two or more reflective bands'],
      ['Mount', 'Surface plate, embedded or removable'],
      ['Finish', 'Painted or powder-coated steel'],
    ],
    bestFor: ['Walkway and plaza edges', 'Parking lots at schools and stores', 'Garage entrances'],
    options: [
      { label: 'Band color', values: ['Orange', 'Red', 'Yellow', 'White'] },
      { label: 'Mount', values: ['Surface mount', 'Embedded', 'Removable'] },
      { label: 'Height', values: ['30 in', '36 in', '42 in'] },
    ],
    faqs: [
      { q: 'How far apart should bollards be?', a: 'Spacing has to let wheelchairs through and keep cars out. Many layouts leave at least 3 feet clear on a walking route and up to about 5 feet between posts. Confirm the accessible route rules for your site.' },
      { q: 'Can I add reflective bands to bollards I already have?', a: 'Yes. Reflective tape or a plastic cover with bands slips over most steel pipe posts. Send the post diameter and height.' },
    ],
    image: photo('striped-bollard'),
    imageAlt: 'Row of white bollards with orange and red reflective bands along a brick walkway',
  },
  {
    slug: 'decorative-bollard',
    category: 'parking-lot-safety',
    family: 'bollard',
    variant: 'Decorative',
    name: 'Decorative Bollard',
    summary: 'Cast iron style decorative bollards and slip-over covers for main streets, campuses, churches and storefront sidewalks.',
    body: [
      'Decorative bollards keep cars off a sidewalk without making it look like a loading dock. They suit downtown blocks, church fronts, campuses and parks.',
      'There are two ways to buy them: a solid cast post, or a decorative cover that slips over a plain steel pipe. The cover route lets you replace a scuffed shell without digging up the footing.',
    ],
    specs: [
      ['Height', 'About 30 to 42 in'],
      ['Material', 'Cast iron, ductile iron, aluminum or molded cover'],
      ['Styles', 'Ball top, fluted, plain and modern'],
      ['Color', 'Black is standard; green, bronze and custom made'],
      ['Mount', 'Anchor bolts, embedded or removable'],
      ['Extras', 'Chain eyes, reflective band, light top'],
    ],
    bestFor: ['Main streets and plazas', 'Churches, campuses and parks', 'Storefronts and hotels'],
    options: [
      { label: 'Type', values: ['Solid cast post', 'Cover for steel pipe', 'Removable post'] },
      { label: 'Style', values: ['Ball top', 'Fluted', 'Plain', 'Modern'] },
      { label: 'Color', values: ['Black', 'Dark green', 'Bronze', 'Custom'] },
      { label: 'Extras', values: ['None', 'Chain eyes', 'Reflective band'] },
    ],
    faqs: [
      { q: 'Do decorative bollards stop cars?', a: 'They mark the edge and discourage parking. Most are not made to stop a moving vehicle. Where that is the goal, a crash-rated post goes in the ground and the decorative cover goes over it.' },
      { q: 'What do I need to quote a decorative cover?', a: 'The outside diameter of the pipe, its height above the ground and the number of posts. A photo helps match the style to what is already on the street.' },
    ],
    image: photo('decorative-bollard'),
    imageAlt: 'Row of black ball-top decorative bollards along a brick sidewalk in the evening',
  },
  {
    slug: 'bike-rack',
    category: 'parking-lot-safety',
    name: 'Bike Rack',
    summary: 'Bike racks for schools, parks, events and storefronts: inverted U, wave, grid and portable styles, galvanized or coated.',
    body: [
      'A good bike rack holds the frame, not just the wheel, and leaves room to get a lock through. Inverted U racks do that best and hold two bikes each. Grid racks hold many bikes in a row and can be moved, which suits schools and events.',
      'Looking for the steel fence sections that events call bike racks? Those are crowd control barricades, and they have their own pages.',
    ],
    specs: [
      ['Styles', 'Inverted U, wave, grid and portable'],
      ['Capacity', 'Two bikes per U; grid racks from about 5 to 18'],
      ['Finish', 'Hot-dip galvanized, powder coated or stainless'],
      ['Mount', 'Surface plate, embedded or freestanding'],
      ['Tube', 'About 1.5 to 2.4 in, by style'],
    ],
    bestFor: ['Schools and campuses', 'Parks, offices and storefronts', 'Festivals and bike events'],
    options: [
      { label: 'Style', values: ['Inverted U', 'Wave', 'Grid', 'Portable event rack'] },
      { label: 'Finish', values: ['Galvanized', 'Black', 'Other color', 'Stainless'] },
      { label: 'Mount', values: ['Surface mount', 'Embedded', 'Freestanding'] },
    ],
    faqs: [
      { q: 'Is a bike rack the same as a bike rack barricade?', a: 'No. A bike rack parks bicycles. "Bike rack" is also a nickname for the steel crowd control barricades used at parades and concerts, because the upright bars look alike.' },
      { q: 'How much space does a bike rack need?', a: 'Plan for a bike about 6 feet long and leave about 3 feet between side-by-side U racks. Keep the rack clear of doors, ramps and the walking path.' },
    ],
    image: photo('bike-rack'),
    imageAlt: 'Bicycles parked in a long galvanized bike rack on brick paving, seen from above',
  },

  // ---- Site supplies ----
  {
    slug: 'police-tape',
    category: 'flagger-and-site-supplies',
    family: 'barricade-tape',
    variant: 'Police line (yellow)',
    name: 'Police Tape',
    summary: 'Police line, crime scene, sheriff and fire line barricade tape in 3 in x 1,000 ft rolls, by the roll or case.',
    body: [
      'Police tape closes a scene fast and tells the public not to cross. Departments keep a roll in each car and a case at the station.',
      'It is a marker, not a barrier. At a scene that stays closed for hours, or where a crowd gathers, back it up with barricades.',
    ],
    specs: [
      ['Width', '3 in'],
      ['Roll length', '300 and 1,000 ft'],
      ['Thickness', '2 to 4 mil'],
      ['Legend', 'POLICE LINE DO NOT CROSS, CRIME SCENE DO NOT ENTER and others'],
      ['Material', 'Polyethylene film'],
      ['Colors', 'Black on yellow; other colors by legend'],
    ],
    bestFor: ['Police and sheriff departments', 'Fire departments and EMS', 'Campus and event security'],
    options: [
      { label: 'Legend', values: ['POLICE LINE DO NOT CROSS', 'CRIME SCENE DO NOT ENTER', "SHERIFF'S LINE DO NOT CROSS", 'FIRE LINE DO NOT CROSS', 'Custom'] },
      { label: 'Thickness', values: ['2 mil', '3 mil', '4 mil'] },
      { label: 'Roll length', values: ['300 ft', '1,000 ft'] },
    ],
    faqs: [
      { q: 'How long is a roll of police tape?', a: 'The standard roll is 3 inches wide and 1,000 feet long. Shorter 300 foot rolls fit better in a patrol car.' },
      { q: 'Can an event or contractor use police tape?', a: 'Use caution or danger tape instead. Police line and crime scene legends tell the public that officers closed the area, and misusing them can cause trouble in some places.' },
    ],
    image: photo('police-tape'),
    imageAlt: 'Yellow police crime scene do not enter tape across a metal staircase',
  },
  {
    slug: 'first-aid-kit',
    category: 'flagger-and-site-supplies',
    name: 'First Aid Kit',
    summary: 'First aid kits for jobsites, events, vehicles and facilities, sized by crew, in soft bags, plastic or metal cases.',
    body: [
      'Pick a kit by the number of people, the work they do and where the kit lives. A truck needs a small kit that closes tight. A jobsite trailer needs a wall case. An event needs one at each post, not one big one in the office.',
      'Kits are often sold as Class A, for common workplace injuries, or Class B, with more supplies for higher-risk work. Ask for the contents list with your quote.',
    ],
    specs: [
      ['Sizes', '10, 25, 50 and 100 person are common'],
      ['Case', 'Soft bag, plastic or metal'],
      ['Mounting', 'Carry, vehicle or wall'],
      ['Contents classes', 'ANSI/ISEA Z308.1 Class A or Class B'],
      ['Construction rule to check', '29 CFR 1926.50: weatherproof container, checked at least weekly on the job'],
    ],
    bestFor: ['Construction crews and trucks', 'Event first aid posts', 'Schools, churches and facilities'],
    options: [
      { label: 'Size', values: ['10 person', '25 person', '50 person', '100 person'] },
      { label: 'Contents', values: ['Class A', 'Class B', 'Vehicle kit', 'Refill pack'] },
      { label: 'Case', values: ['Soft bag', 'Plastic', 'Metal'] },
    ],
    faqs: [
      { q: 'What size first aid kit do I need for a jobsite?', a: 'Match the kit to the largest crew on site, then add smaller kits for trucks and for crews working far from the trailer. Higher-risk work points to Class B contents.' },
      { q: 'How often should a first aid kit be checked?', a: 'On construction sites OSHA says before each job and at least weekly, replacing what was used. Look at expiration dates at the same time.' },
    ],
    image: photo('first-aid-kit'),
    imageAlt: 'Red soft first aid kit bag with a stethoscope on a white surface',
  },
  {
    slug: 'fire-extinguisher',
    category: 'flagger-and-site-supplies',
    name: 'Fire Extinguisher',
    summary: 'ABC dry chemical and CO2 fire extinguishers for jobsites, events, vehicles and buildings, with brackets, cabinets and signs.',
    body: [
      'Most sites need an ABC dry chemical unit, which covers ordinary combustibles, liquids and live electrical gear. CO2 leaves no residue, so it suits electronics and generators. Kitchens with deep fryers need a Class K unit.',
      'The fire code for the site sets how many, what rating and how close. An extinguisher also has to be checked, serviced and tagged, so line up a local service company.',
    ],
    specs: [
      ['Types', 'ABC dry chemical, CO2, water and Class K'],
      ['Sizes', '2.5, 5, 10 and 20 lb are common'],
      ['Rating', 'Printed on the label, such as 2-A:10-B:C'],
      ['Mounting', 'Wall hook, vehicle bracket, stand or cabinet'],
      ['Construction rule to check', '29 CFR 1926.150: one rated at least 2A per 3,000 sq ft of protected building area, within 100 ft of travel'],
    ],
    bestFor: ['Construction sites and hot work', 'Event vendors, tents and generators', 'Trucks, shops and facilities'],
    options: [
      { label: 'Type', values: ['ABC dry chemical', 'CO2', 'Class K', 'Water'] },
      { label: 'Size', values: ['2.5 lb', '5 lb', '10 lb', '20 lb'] },
      { label: 'Add-ons', values: ['None', 'Vehicle bracket', 'Wall cabinet', 'Stand', 'Location sign'] },
    ],
    faqs: [
      { q: 'What size fire extinguisher do I need for a construction site?', a: 'Go by the rating on the label, not the weight. OSHA construction rules call for at least a 2A rating for each 3,000 square feet of protected building area, no more than 100 feet of travel away. Local code can ask for more.' },
      { q: 'How often do fire extinguishers need to be inspected?', a: 'OSHA general industry rules call for a visual check every month and a maintenance check every year, with a record kept. Some types also need a pressure test on a set schedule.' },
    ],
    image: photo('fire-extinguisher'),
    imageAlt: 'Red fire extinguisher mounted on a concrete wall under a location sign',
  },
]
