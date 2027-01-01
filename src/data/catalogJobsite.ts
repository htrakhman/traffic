/**
 * Jobsite supplies: tarps, sheeting and netting, rope and tie-downs, plus cone, sign
 * and tape items added to the older categories.
 *
 * Same rules as catalog.ts: no prices, copy written in-house. Never state that an item is
 * certified, approved or crash rated; tell the buyer which document to ask for instead.
 * Rope, cable and strap pages must not suggest lifting people or fall arrest.
 */
import type { Category, Product } from './catalog'

const photo = (name: string) => `/photos/${name}.webp`

export const JOBSITE_CATEGORIES: Category[] = [
  {
    id: 'tarps-and-sheeting',
    path: '/tarps-and-sheeting',
    name: 'Tarps, Sheeting & Netting',
    shortName: 'Tarps & sheeting',
    title: 'Tarps, Scaffold Sheeting & Debris Netting for Construction',
    description:
      'Poly tarps from 5 to 20 mil, mesh, canvas and clear vinyl tarps, scaffold sheeting, reinforced poly, debris netting and concrete curing blankets.',
    intro: [
      'Tarps and sheeting keep weather off materials, dust inside the work area and heat in fresh concrete. The right one depends on how long it stays up, how much wind it takes and whether the job calls for fire-retardant material.',
      'Send the size, the thickness or weight, the color and the quantity. If you only know what you need to cover, tell us that and we match a tarp to it.',
    ],
    sections: [
      {
        heading: 'How to pick a poly tarp thickness',
        body: [
          'Mil is thousandths of an inch. A 5 mil tarp is a light cover for short jobs. 10 mil is the middle of the range and suits material piles and equipment through a season. 16 and 20 mil are for long outdoor use and rough handling.',
          'Thickness is only half of it. Weave count and weight per square yard say how much fabric is in the tarp, and grommets every 18 inches hold better in wind than grommets every 36.',
        ],
      },
      {
        heading: 'Tarp, sheeting or netting?',
        body: [
          'Use a tarp to cover one thing: a pile, a truck bed, a roof opening. Use scaffold sheeting or reinforced poly to enclose a work area against wind, rain and dust. Use debris netting when air has to pass through and the goal is to contain small debris.',
          'Anything fixed to a scaffold adds wind load. Have the scaffold designer or a qualified person confirm the ties before sheeting or netting goes up.',
        ],
      },
      {
        heading: 'Fire-retardant sheeting',
        body: [
          'Many projects and fire marshals ask for fire-retardant sheeting on enclosures, often by naming NFPA 701. Check the project spec first, then ask for the test report for the exact roll on your quote. Standard poly tarps are not fire retardant.',
        ],
      },
    ],
    faqs: [
      { q: 'What thickness tarp do I need for construction?', a: '10 or 12 mil covers most material piles and equipment for a season. Go to 16 or 20 mil when the tarp stays out for many months or gets dragged and re-tied often. 5 and 7 mil are for short cover.' },
      { q: 'Are poly tarps waterproof?', a: 'Laminated poly tarps shed water. Mesh tarps let water and air through, and canvas is water resistant, so standing water can soak through it in time.' },
      { q: 'What is the difference between debris netting and safety netting?', a: 'Debris netting has a finer mesh for dust and small debris. Guardrail safety netting has a larger mesh and fills the opening below a guardrail. Neither one is a personnel fall-arrest net.' },
      { q: 'What size tarp should I order?', a: 'Measure the load over the top and down both sides, then add at least a foot on each edge for tying down. Ask whether the size listed is the cut size or the finished size.' },
    ],
    heroImage: photo('tarps-and-netting'),
    heroAlt: 'Corner of a building wrapped in white and yellow scaffold netting against a blue sky',
  },
  {
    id: 'rope-cable-and-tie-downs',
    path: '/rope-cable-and-tie-downs',
    name: 'Rope, Cable & Tie-Downs',
    shortName: 'Rope & tie-downs',
    title: 'Ratchet Straps, Polypropylene Rope, Aircraft Cable & Tie-Downs',
    description:
      'Ratchet straps from 1 to 4 in wide, yellow and combo rope, 7x19 galvanized aircraft cable, cable hardware, rubber tarp straps, bungees and tarp clips.',
    intro: [
      'These are the parts that hold everything else in place: straps for the truck, rope for the barrier line, cable for the fence or railing, and bungees for the tarp.',
      'Tell us the load, the length and the end fitting. For rope and cable we also need the diameter and the spool length.',
    ],
    sections: [
      {
        heading: 'Working load limit and break strength',
        body: [
          'Break strength is the force at which a new strap, rope or cable fails in a test. The working load limit is the most you should put on it in use, and it is always much lower. Tie-down straps are commonly rated at one third of break strength.',
          'Plan with the working load limit on the tag. Knots, sharp edges, tight bends, sun and wear all reduce strength, so take damaged pieces out of service.',
        ],
      },
      {
        heading: 'Do not use these for lifting people',
        body: [
          'General purpose rope, cable and straps are not fall protection, and they should not be used to lift or support a person. Overhead lifting needs rigging rated and tagged for it. If that is the job, say so and we quote the right product.',
        ],
      },
    ],
    faqs: [
      { q: 'What size ratchet strap do I need?', a: '1 in straps suit light loads and pickups. 2 in is the general purpose size for trailers. 3 and 4 in straps are for heavy flatbed loads. Add up the working load limits and check them against the cargo securement rules for your load.' },
      { q: 'Does polypropylene rope float?', a: 'Yes. It is lighter than water, which is why yellow poly rope is common around docks and water work.' },
      { q: 'What does 7x19 mean on cable?', a: 'Seven strands with 19 wires in each. The many small wires make it flexible enough to run over pulleys and form loops.' },
      { q: 'What do I need to make a loop in wire rope?', a: 'A thimble sized to the cable and wire rope clips. The clip maker lists how many clips, how far apart and how tight for each diameter.' },
    ],
    heroImage: photo('rope-and-cable'),
    heroAlt: 'Steel cable wound on a winch drum in close view',
  },
]

const GROMMET_36 = 'About every 36 in'
const GROMMET_18 = 'About every 18 in'

interface TarpSpec {
  mil: number
  grade: string
  colors: string[]
  weave: string
  weight: string
  grommets: string
  hem: string
  summary: string
  body: string[]
  bestFor: string[]
  sizes: string[]
  faqs: { q: string; a: string }[]
  imageAlt: string
}

/** Poly tarps differ only by grade, so they share one shape. */
function polyTarp(t: TarpSpec): Product {
  return {
    slug: `poly-tarp-${t.mil}-mil`,
    category: 'tarps-and-sheeting',
    family: 'poly-tarp',
    variant: `${t.mil} mil`,
    name: `${t.mil} Mil Poly Tarp, ${t.grade}`,
    summary: t.summary,
    body: t.body,
    specs: [
      ['Thickness', `${t.mil} mil`],
      ['Weight', `About ${t.weight} oz per sq yd`],
      ['Weave', `${t.weave} woven polyethylene, laminated both sides`],
      ['Grommets', `${t.grommets}, rust resistant`],
      ['Hem', t.hem],
      ['Colors', t.colors.join(', ')],
      ['Size range', `${t.sizes[0]} to ${t.sizes[t.sizes.length - 1]}`],
    ],
    bestFor: t.bestFor,
    options: [
      { label: 'Size', values: [...t.sizes, 'Other'] },
      { label: 'Color', values: t.colors },
    ],
    faqs: t.faqs,
    image: photo(`poly-tarp-${t.mil}-mil`),
    imageAlt: t.imageAlt,
  }
}

const POLY_TARPS: Product[] = [
  polyTarp({
    mil: 5,
    grade: 'Multipurpose',
    colors: ['Blue', 'Brown'],
    weave: '8 x 8',
    weight: '2.6',
    grommets: GROMMET_36,
    hem: 'Rope-reinforced, heat-sealed seams',
    summary: 'The light blue or brown poly tarp for short-term cover, in more than 40 sizes from 5 x 7 ft to 100 x 100 ft.',
    body: [
      'This is the blue tarp most people picture. It is light, folds small and covers a pile of lumber, a mower or a doorway for a few weeks at a time.',
      'It is a poor choice for a long winter or a windy roof. The grommets sit about 3 ft apart, so each one takes more pull than it would on a heavier tarp.',
    ],
    bestFor: ['Short-term material cover', 'Ground cloths and paint work', 'Keeping a stack of tarps on hand'],
    sizes: ['5 x 7 ft', '6 x 8 ft', '8 x 10 ft', '8 x 12 ft', '10 x 12 ft', '10 x 20 ft', '12 x 16 ft', '16 x 20 ft', '20 x 20 ft', '20 x 30 ft', '20 x 40 ft', '30 x 40 ft', '40 x 60 ft', '50 x 100 ft', '100 x 100 ft'],
    faqs: [
      { q: 'How long does a 5 mil tarp last outside?', a: 'It depends on sun and wind. Treat it as a cover for weeks, not seasons, and step up to 10 mil or more for longer use.' },
      { q: 'Is a blue tarp waterproof?', a: 'The laminated coating sheds water. Leaks usually start at worn folds, punctures and grommets, so check those first.' },
    ],
    imageAlt: 'Rolled blue and brown 5 mil poly tarps showing the corner grommets',
  }),
  polyTarp({
    mil: 7,
    grade: 'Heavy',
    colors: ['Blue / brown reversible'],
    weave: '10 x 10',
    weight: '3.65',
    grommets: GROMMET_36,
    hem: 'Rope-reinforced, heat-sealed seams',
    summary: 'A step up from the basic blue tarp: 7 mil, tighter weave and reversible blue and brown, from 6 x 8 ft to 40 x 60 ft.',
    body: [
      'A 7 mil tarp has about 40 percent more fabric by weight than a 5 mil one. It handles repeat use on a jobsite better and still folds small enough for a truck box.',
      'Put the brown side out when a bright blue cover would stand out, such as at a school, a church or a finished property.',
    ],
    bestFor: ['Equipment and vehicle cover', 'Firewood and lumber', 'Jobs where brown blends in better'],
    sizes: ['6 x 8 ft', '8 x 10 ft', '10 x 10 ft', '10 x 12 ft', '12 x 12 ft', '12 x 16 ft', '16 x 20 ft', '20 x 20 ft', '20 x 30 ft', '30 x 40 ft', '30 x 50 ft', '40 x 60 ft'],
    faqs: [
      { q: '5 mil or 7 mil tarp?', a: 'Take 7 mil if the tarp will be folded and used again. Take 5 mil for one-time or very short cover.' },
      { q: 'Does it matter which side faces up?', a: 'Both sides are laminated, so either works. Choose by color.' },
    ],
    imageAlt: 'Blue poly tarps, one opened at the corner to show the brown reverse side',
  }),
  polyTarp({
    mil: 10,
    grade: 'Heavy Duty',
    colors: ['Silver / black reversible', 'Green / black reversible'],
    weave: '12 x 12',
    weight: '4.25',
    grommets: GROMMET_18,
    hem: 'Rope-reinforced, heat-sealed seams',
    summary: 'The all-round jobsite tarp: 10 mil, grommets every 18 in, silver/black or green/black, in more than 35 sizes.',
    body: [
      'If you stock one tarp, stock this one. It is thick enough for a season over material piles and light enough for one person to handle in the common sizes.',
      'Grommets every 18 inches double the tie points of a light tarp, which keeps edges from flapping. The silver side reflects sun, and the black side blocks light.',
    ],
    bestFor: ['Material piles and equipment', 'Covered storage at yards', 'Farm and landscape use'],
    sizes: ['5 x 7 ft', '6 x 8 ft', '8 x 10 ft', '9 x 12 ft', '10 x 12 ft', '10 x 20 ft', '12 x 16 ft', '12 x 20 ft', '15 x 30 ft', '16 x 20 ft', '20 x 20 ft', '20 x 30 ft', '20 x 40 ft', '30 x 40 ft', '30 x 60 ft', '40 x 60 ft', '50 x 100 ft', '100 x 100 ft'],
    faqs: [
      { q: 'What is a silver tarp used for?', a: 'The silver side reflects sunlight, so it is a common pick over material or equipment that should not heat up.' },
      { q: 'Is 10 mil thick enough for a roof?', a: 'It is used for temporary roof cover, but wind is the real test. Many roofers prefer 12 mil or heavier. Fastening matters as much as thickness.' },
    ],
    imageAlt: 'Rolled green and silver 10 mil poly tarps with corner grommets',
  }),
  polyTarp({
    mil: 12,
    grade: 'Extra Heavy Duty',
    colors: ['White', 'Tan', 'Silver'],
    weave: '14 x 14',
    weight: '6',
    grommets: GROMMET_18,
    hem: 'Rope-reinforced, heat-sealed seams',
    summary: 'A 12 mil tarp in white, tan or silver for tents, canopies and long jobs, with narrow sizes such as 6 x 30 and 10 x 40 ft.',
    body: [
      'White is the reason many buyers choose this grade. It lets daylight through, so it works over a canopy frame or a temporary shelter where people need to see.',
      'The size list includes long narrow cuts that fit trailers, walkways and lumber stacks without a lot of folded waste.',
    ],
    bestFor: ['Canopies and event shelters', 'Long material stacks', 'Temporary roof cover'],
    sizes: ['5 x 7 ft', '6 x 8 ft', '6 x 20 ft', '6 x 30 ft', '6 x 40 ft', '8 x 10 ft', '10 x 12 ft', '10 x 20 ft', '10 x 40 ft', '12 x 20 ft', '16 x 20 ft', '20 x 20 ft', '20 x 30 ft', '20 x 40 ft', '30 x 40 ft', '40 x 60 ft', '50 x 100 ft', '100 x 100 ft', '120 x 120 ft (white)'],
    faqs: [
      { q: 'Can I use a white tarp for a tent or canopy?', a: 'Yes, as a simple cover. Public events often need a fire-retardant tent fabric with paperwork, so check with the fire marshal first.' },
      { q: 'How much does a 12 mil tarp weigh?', a: 'At about 6 oz per square yard, a 20 x 30 ft tarp has around 67 square yards and weighs roughly 25 lb.' },
    ],
    imageAlt: 'Rolled silver, tan and white 12 mil poly tarps',
  }),
  polyTarp({
    mil: 16,
    grade: 'Super Heavy Duty',
    colors: ['Brown', 'Silver / brown reversible'],
    weave: '16 x 16',
    weight: '8',
    grommets: GROMMET_18,
    hem: 'Double rope-reinforced, heat-sealed seams',
    summary: 'A thick 16 mil tarp for equipment and materials that stay outside for months, from 4 x 20 ft to 40 x 60 ft.',
    body: [
      'A 16 mil tarp weighs three times as much as a basic blue one. That weight keeps it from beating itself apart in wind, which is what kills most tarps.',
      'The hem has a double rope line. Tie off at every grommet and pad sharp corners, since the tarp will outlast the edges it is pulled over.',
    ],
    bestFor: ['Long-term equipment cover', 'Lumber and steel at the yard', 'Windy sites'],
    sizes: ['4 x 20 ft', '5 x 7 ft', '6 x 8 ft', '6 x 20 ft', '8 x 10 ft', '10 x 12 ft', '10 x 20 ft', '12 x 20 ft', '12 x 40 ft', '15 x 40 ft', '16 x 20 ft', '20 x 20 ft', '20 x 30 ft', '20 x 40 ft', '30 x 40 ft', '40 x 60 ft'],
    faqs: [
      { q: '16 mil or 20 mil?', a: '16 mil covers most long outdoor storage. Go to 20 mil where the tarp will be dragged, walked on or left through several seasons.' },
      { q: 'Can one person handle a 16 mil tarp?', a: 'Up to about 16 x 20 ft, usually yes. That size weighs near 18 lb. Larger sizes are a two-person job.' },
    ],
    imageAlt: 'Rolled brown and silver 16 mil poly tarps with corner grommets',
  }),
  polyTarp({
    mil: 20,
    grade: 'Ultra Heavy Duty',
    colors: ['Brown / white reversible'],
    weave: '16 x 16',
    weight: '11',
    grommets: GROMMET_18,
    hem: 'Double rope-reinforced, heat-sealed seams',
    summary: 'The heaviest poly tarp in the range: 20 mil, 11 oz per sq yd, brown and white reversible, from 5 x 7 ft to 40 x 60 ft.',
    body: [
      'This is the top of the poly range, for covers that stay out year-round. It is stiff, heavy and hard to tear.',
      'White side out keeps the load cooler and is easier to see at night. Brown side out hides dirt.',
    ],
    bestFor: ['Year-round outdoor storage', 'Boats, RVs and large equipment', 'Heavy commercial use'],
    sizes: ['5 x 7 ft', '6 x 8 ft', '6 x 20 ft', '8 x 10 ft', '10 x 12 ft', '10 x 20 ft', '12 x 20 ft', '12 x 40 ft', '15 x 40 ft', '16 x 20 ft', '20 x 20 ft', '20 x 30 ft', '20 x 40 ft', '30 x 40 ft', '30 x 50 ft', '40 x 60 ft'],
    faqs: [
      { q: 'How heavy is a 20 mil tarp?', a: 'About 11 oz per square yard. A 20 x 40 ft tarp is around 89 square yards, so plan on roughly 61 lb.' },
      { q: 'Is a 20 mil poly tarp the same as vinyl?', a: 'No. Vinyl tarps are PVC-coated and usually heavier. Poly is lighter and does not stay as flexible in rough use.' },
    ],
    imageAlt: 'Rolled brown 20 mil tarp with the corner folded back to show the white side',
  }),
]

export const JOBSITE_PRODUCTS: Product[] = [
  // ---------------------------------------------------------------- tarps, sheeting, netting
  ...POLY_TARPS,
  {
    slug: 'mesh-tarp',
    category: 'tarps-and-sheeting',
    name: 'Mesh Tarp, 60% Shade',
    summary: 'Black or green knitted mesh tarps that give about 60 percent shade and let air and water through, in 40 sizes.',
    body: [
      'Mesh is for jobs where a solid tarp would act like a sail. Air passes through, so it pulls less on the tie points, and rain drains instead of pooling.',
      'Crews use it over dump truck and trailer loads, as shade above a work area and as a light screen along a fence.',
    ],
    specs: [
      ['Material', 'High-density polyethylene mesh'],
      ['Weight', 'About 6.5 oz per sq yd'],
      ['Shade', 'About 60 percent'],
      ['Grommets', 'About every 24 in, rust resistant'],
      ['Edges', 'Double-folded and double-stitched'],
      ['Size range', '4 x 10 ft to 50 x 50 ft'],
    ],
    bestFor: ['Truck and trailer loads', 'Shade over work areas', 'Windy locations'],
    options: [
      { label: 'Size', values: ['4 x 10 ft', '6 x 8 ft', '7 x 14 ft', '7 x 18 ft', '8 x 10 ft', '8 x 16 ft', '10 x 12 ft', '10 x 20 ft', '12 x 16 ft', '12 x 24 ft', '16 x 20 ft', '20 x 20 ft', '20 x 30 ft', '20 x 40 ft', '30 x 40 ft', '40 x 40 ft', '50 x 50 ft', 'Other'] },
      { label: 'Color', values: ['Black', 'Green'] },
    ],
    faqs: [
      { q: 'Does a mesh tarp keep things dry?', a: 'No. Water passes through. Use a poly or vinyl tarp when the load has to stay dry.' },
      { q: 'Can I use a mesh tarp on a dump truck?', a: 'Mesh is the common choice for loose loads because air passes through. Check your state rules on covering loads, and pick a mesh fine enough for the material.' },
    ],
    image: photo('mesh-tarp'),
    imageAlt: 'Rolled black and green mesh tarps with brass-colored grommets',
  },
  {
    slug: 'canvas-tarp',
    category: 'tarps-and-sheeting',
    name: 'Canvas Tarp, 10 oz',
    summary: 'Breathable 10 oz canvas tarps in green, olive drab, tan and white, with a dry finish and grommets every 24 in.',
    body: [
      'Canvas breathes, so moisture trapped under the cover can escape. That makes it a good pick for hay, wood, machinery and anything that sweats under plastic.',
      'It is quiet in the wind and does not have the waxy feel of treated canvas. It is water resistant, not waterproof: water left standing on it will seep through in time.',
    ],
    specs: [
      ['Weight', 'About 10 oz per sq yd'],
      ['Finish', 'Dry, not waxed'],
      ['Grommets', 'About every 24 in, rust resistant'],
      ['Hem', 'Double-stitched'],
      ['Colors', 'Green, olive drab, tan, white'],
      ['Size range', '4 x 4 ft to 20 x 40 ft'],
    ],
    bestFor: ['Machinery that needs airflow', 'Drop cloths and paint work', 'Outdoor events and camps'],
    options: [
      { label: 'Size', values: ['4 x 4 ft', '5 x 7 ft', '6 x 8 ft', '8 x 10 ft', '8 x 12 ft', '10 x 10 ft', '10 x 12 ft', '10 x 16 ft', '12 x 16 ft', '12 x 20 ft', '14 x 20 ft', '16 x 20 ft', '20 x 20 ft', '20 x 30 ft', '20 x 40 ft', 'Other'] },
      { label: 'Color', values: ['Green', 'Olive drab', 'Tan', 'White'] },
    ],
    faqs: [
      { q: 'Are canvas tarps waterproof?', a: 'No. They resist rain when pitched so water runs off. Standing water will soak through.' },
      { q: 'Canvas or poly tarp?', a: 'Choose canvas when the item needs to breathe or the tarp will rub on a finished surface. Choose poly when it has to shed heavy rain.' },
    ],
    image: photo('canvas-tarp'),
    imageAlt: 'Green and tan canvas tarps with a corner folded to show the grommet',
  },
  {
    slug: 'clear-vinyl-tarp',
    category: 'tarps-and-sheeting',
    name: 'Clear Vinyl Tarp',
    summary: 'See-through PVC tarps in 20 and 30 mil, with a fire-retardant 20 mil option, for enclosures that need daylight.',
    body: [
      'Clear vinyl closes in a space without making it dark. It is used on patios and outdoor dining areas, at loading doors, and around work areas where supervisors need to see in.',
      'Panels have a 2 inch reinforced hem and grommets every 24 inches, so they hang on hooks or cable like a curtain.',
    ],
    specs: [
      ['Thickness', '20 mil or 30 mil'],
      ['Material', 'Clear PVC vinyl'],
      ['Hem', '2 in reinforced, double-stitched'],
      ['Grommets', 'About every 24 in'],
      ['Cold rating', 'Listed flexible to about -30 F'],
      ['Size range', '4 x 6 ft to 10 x 20 ft, by thickness'],
    ],
    bestFor: ['Patio and dining enclosures', 'Dust and weather curtains', 'Greenhouses'],
    options: [
      { label: 'Type', values: ['20 mil', '20 mil fire retardant', '30 mil'] },
      { label: 'Size', values: ['4 x 6 ft', '5 x 7 ft', '6 x 8 ft', '6 x 10 ft', '6 x 20 ft', '8 x 8 ft', '8 x 10 ft', '8 x 12 ft', '8 x 20 ft', '10 x 10 ft', '10 x 12 ft', '10 x 20 ft', 'Other'] },
    ],
    faqs: [
      { q: 'Do I need fire-retardant vinyl for a restaurant patio?', a: 'Ask your fire marshal. Many require it for enclosed public seating, along with the test report. Keep any vinyl away from heaters and grills.' },
      { q: '20 mil or 30 mil?', a: '20 mil hangs and folds more easily. 30 mil is heavier and takes more wear at doors and in wind.' },
    ],
    image: photo('clear-vinyl-tarp'),
    imageAlt: 'Folded clear vinyl tarp with white reinforced hem',
  },
  {
    slug: 'scaffold-sheeting',
    category: 'tarps-and-sheeting',
    name: 'Scaffold Sheeting, 12 Mil Fire Retardant',
    summary: 'White reinforced scaffold sheeting with pre-punched blue tie bands, in 8.5 and 13 ft widths by 100 ft rolls.',
    body: [
      'Scaffold sheeting wraps a building under repair so work can go on through rain, wind and cold. The milky white film lets daylight in, and the reinforcing grid inside it stops a small cut from running.',
      'Blue bands across the roll carry punched eyelets about every 4 inches. Elastic ties push through them and hook to the scaffold tube, so there are no grommets to set on site.',
    ],
    specs: [
      ['Thickness', '12 mil'],
      ['Material', 'Scrim-reinforced polyethylene, UV treated'],
      ['Roll sizes', '8 ft 6 in x 100 ft and 13 ft x 100 ft'],
      ['Tie bands', 'Pre-punched eyelets about every 4 in'],
      ['Fire rating', 'Fire-retardant grade; ask for the NFPA 701 test report'],
      ['Ties', '12 in elastic toggle ties, 100 per bag'],
    ],
    bestFor: ['Facade and masonry repair', 'Winter enclosures', 'Dust control over sidewalks'],
    options: [
      { label: 'Width', values: ['8 ft 6 in', '13 ft'] },
      { label: 'Add-ons', values: ['None', 'Elastic ties'] },
    ],
    faqs: [
      { q: 'Does sheeting change the scaffold design?', a: 'Yes. It catches wind and adds load to the scaffold and its ties. A qualified person should check the design before it is wrapped.' },
      { q: 'How many rolls do I need?', a: 'Multiply the height by the length of each face, add for overlap, and divide by the roll area. An 8.5 x 100 ft roll covers 850 square feet before overlap.' },
    ],
    image: photo('scaffold-sheeting'),
    imageAlt: 'Roll of white scaffold sheeting with blue pre-punched bands',
  },
  {
    slug: 'string-reinforced-poly',
    category: 'tarps-and-sheeting',
    name: 'String Reinforced Poly Sheeting, 6 Mil',
    summary: 'A 20 x 100 ft roll of 6 mil poly with a string grid inside, in white fire-retardant or clear standard grade.',
    body: [
      'Plain 6 mil poly tears the moment a staple pulls. The string grid in this sheeting stops the tear, so it holds up as a temporary wall, a door or a ground cover.',
      'Contractors use it for dust and abatement containment, temporary heat enclosures and weather protection on open framing.',
    ],
    specs: [
      ['Thickness', '6 mil'],
      ['Roll size', '20 x 100 ft (2,000 sq ft)'],
      ['Material', 'Polyethylene film with string reinforcement'],
      ['Grades', 'White fire retardant, or clear standard'],
      ['Paperwork', 'Ask for the NFPA 701 report on the fire-retardant grade'],
    ],
    bestFor: ['Dust and abatement containment', 'Temporary heat enclosures', 'Weather cover on open framing'],
    options: [{ label: 'Grade', values: ['White, fire retardant', 'Clear, standard'] }],
    faqs: [
      { q: 'How is it different from regular 6 mil poly?', a: 'It has a string grid sealed between the layers. The thickness is the same, but a cut or staple hole does not run.' },
      { q: 'Do I need the fire-retardant grade?', a: 'Often yes for occupied buildings and enclosed scaffolds. The project spec or fire marshal decides, so check before ordering.' },
    ],
    image: photo('string-reinforced-poly'),
    imageAlt: 'Partly unrolled white string reinforced poly sheeting',
  },
  {
    slug: 'concrete-curing-blanket',
    category: 'tarps-and-sheeting',
    name: 'Concrete Curing Blanket, 6 x 25 ft',
    summary: 'Insulated foam blankets that hold heat in fresh concrete during cold weather, in one, two and three layer versions.',
    body: [
      'Concrete makes its own heat as it cures. In cold weather that heat escapes and strength gain slows, or the surface freezes. A curing blanket holds the heat in.',
      'The blanket has closed-cell foam between woven poly covers, bound edges and grommets every 2 feet. Crews also use them to thaw ground before a pour and to protect block walls overnight.',
    ],
    specs: [
      ['Size', '6 x 25 ft cut; about 5 ft 8 in x 24 ft 5 in finished'],
      ['Foam', '1, 2 or 3 layers: about 1/4, 3/8 or 1/2 in'],
      ['R-value on the surface', 'About 1.1, 1.4 and 1.5 as listed by the maker'],
      ['Cover', 'Woven poly, orange top and brown bottom'],
      ['Grommets', 'Every 2 ft'],
      ['Limits', 'Not fire retardant and not a waterproof membrane'],
    ],
    bestFor: ['Cold-weather slabs and footings', 'Ground thawing', 'Overnight frost protection'],
    options: [{ label: 'Insulation', values: ['1 layer, 1/4 in', '2 layers, 3/8 in', '3 layers, 1/2 in'] }],
    faqs: [
      { q: 'When do I need curing blankets?', a: 'ACI guidance treats cold-weather concreting as air temperature that has fallen, or is expected to fall, below 40 F during the protection period. The mix, the thickness and the spec set how much insulation you need.' },
      { q: 'How many blankets cover a slab?', a: 'Each one covers about 138 square feet finished. Divide the slab area by 130 or so to leave room for overlap, then add extra for edges, which lose heat fastest.' },
    ],
    image: photo('concrete-curing-blanket'),
    imageAlt: 'Stack of folded orange concrete curing blankets',
  },
  {
    slug: 'debris-netting',
    category: 'tarps-and-sheeting',
    family: 'site-netting',
    variant: 'Debris netting, 1/16 in',
    name: 'Fire-Retardant Debris Netting',
    summary: 'Fine 1/16 in knitted netting in 150 ft rolls that contains dust and small debris on scaffolds and building edges.',
    body: [
      'Debris netting hangs on the outside of a scaffold and keeps chips, dust and small pieces on the job. Air still moves through it, so it puts less wind load on the frame than solid sheeting.',
      'The hem has reinforced buttonholes for ties, and the knit does not unravel when you cut it to fit.',
    ],
    specs: [
      ['Mesh', 'About 1/16 in'],
      ['Heights', '4, 8 and 8.5 ft'],
      ['Roll length', '150 ft'],
      ['Material', 'Knitted polyethylene, UV treated, fire-retardant grade'],
      ['Colors', 'Black; white in 8.5 ft'],
      ['Limits', 'Contains debris; not a personnel net'],
    ],
    bestFor: ['Scaffold enclosures', 'Sandblasting curtains', 'Demolition dust control'],
    options: [
      { label: 'Height', values: ['4 ft', '8 ft', '8.5 ft'] },
      { label: 'Color', values: ['Black', 'White'] },
    ],
    faqs: [
      { q: 'Can debris netting catch a person?', a: 'No. It is for debris only. Personnel nets are a separate product with their own testing.' },
      { q: 'Netting or sheeting on a scaffold?', a: 'Netting lets air through and lowers wind load. Sheeting keeps rain and heat where you want them. Both need the scaffold design checked.' },
    ],
    image: photo('debris-netting'),
    imageAlt: 'Roll of fine black debris netting with an orange edge',
  },
  {
    slug: 'guardrail-safety-netting',
    category: 'tarps-and-sheeting',
    family: 'site-netting',
    variant: 'Guardrail netting, 1/4 in',
    name: 'Guardrail Safety Netting, 1/4 in Mesh',
    summary: 'Knitted 1/4 in mesh in 4, 5.5 and 8.5 ft heights that fills the openings along a guardrail or scaffold edge.',
    body: [
      'An open guardrail stops people but not a dropped tool or a loose block. This netting closes the gap between the top rail and the deck and makes the building edge easy to see.',
      'It comes in bright and dark colors. Many crews use orange at the slab edge and black or white where the public sees the building.',
    ],
    specs: [
      ['Mesh', 'About 1/4 in'],
      ['Heights', '4, 5.5 and 8.5 ft'],
      ['Roll length', '150 ft'],
      ['Material', 'Knitted polyethylene, UV treated, fire-retardant grade'],
      ['Colors', 'Orange, blue, black, green, white; varies by height'],
      ['Limits', 'Does not replace a guardrail and is not a personnel net'],
    ],
    bestFor: ['Slab edges and guardrails', 'Scaffold sides', 'Demolition perimeters'],
    options: [
      { label: 'Height', values: ['4 ft', '5.5 ft', '8.5 ft'] },
      { label: 'Color', values: ['Orange', 'Blue', 'Black', 'Green', 'White'] },
    ],
    faqs: [
      { q: 'Does this netting meet OSHA guardrail rules by itself?', a: 'No product does that alone. OSHA looks at the whole system: rail height, strength and how the infill is attached. Ask for the test data on the netting and have a competent person review the setup.' },
      { q: 'What height should I order?', a: '4 ft covers a standard guardrail. 5.5 ft leaves material to wrap the slab edge, and 8.5 ft covers most of a floor.' },
    ],
    image: photo('guardrail-safety-netting'),
    imageAlt: 'Roll of blue knitted safety netting',
  },
  // ---------------------------------------------------------------- rope, cable, tie-downs
  {
    slug: 'ratchet-strap',
    category: 'rope-cable-and-tie-downs',
    name: 'Ratchet Straps, 1 to 4 in',
    summary: 'Polyester ratchet tie-downs in 1, 2, 3 and 4 in widths with J hooks, S hooks, flat hooks or chain ends.',
    body: [
      'A ratchet strap is webbing with a crank. Hook both ends, pull out the slack and ratchet until the load stops moving. Polyester is used because it stretches very little once it is tight.',
      'Match the hook to the anchor point. Flat hooks grab a trailer rub rail, double J hooks fit D-rings and stake pockets, and chain ends reach through frames.',
    ],
    specs: [
      ['1 in x 15 ft', 'Working load limit 1,000 lb, break strength 3,000 lb'],
      ['2 in x 15 or 27 ft', 'Working load limit 3,335 lb, break strength 10,000 lb'],
      ['3 in x 30 ft', 'Working load limit 5,400 lb, break strength 16,200 lb'],
      ['4 in x 30 ft', 'Working load limit 6,600 lb, break strength 20,000 lb'],
      ['Webbing', 'Polyester, high-visibility yellow'],
      ['Hardware', 'Zinc-plated steel ratchet and hooks'],
    ],
    bestFor: ['Flatbeds and equipment trailers', 'Moving barricades, cones and signs', 'Warehouse and pallet loads'],
    options: [
      { label: 'Width and length', values: ['1 in x 15 ft', '2 in x 15 ft', '2 in x 27 ft', '3 in x 30 ft', '4 in x 30 ft'] },
      { label: 'End fitting', values: ['Double J hook', 'S hook (1 in)', 'Flat hook', 'Chain with grab hook (2 in)'] },
    ],
    faqs: [
      { q: 'How many ratchet straps do I need?', a: 'It depends on the weight and length of the load. Federal cargo rules ask for a combined working load limit of at least half the cargo weight, plus a minimum number of straps by length. Check the rule for your load.' },
      { q: 'When should a strap be thrown away?', a: 'Take it out of service if the webbing is cut, burned or badly frayed, the hook is bent or cracked, the ratchet slips, or the rating tag cannot be read.' },
    ],
    image: photo('ratchet-strap'),
    imageAlt: 'Ratchet strap pulled tight over a load',
  },
  {
    slug: 'yellow-polypropylene-rope',
    category: 'rope-cable-and-tie-downs',
    family: 'poly-rope',
    variant: 'Yellow poly',
    name: 'Yellow Polypropylene Rope',
    summary: 'Bright yellow three-strand poly rope that floats, from 3/16 to 7/8 in, on 50 to 1,200 ft coils and spools.',
    body: [
      'Yellow poly is the everyday jobsite rope. It is light, it does not rot, it floats, and people see it. Crews use it to mark off areas, tie bundles and hang signs.',
      'It is slick and it does not like heat or years of sun. Use knots that hold in slippery rope and replace it when the surface turns fuzzy or chalky.',
    ],
    specs: [
      ['Construction', 'Three-strand twisted polypropylene'],
      ['1/4 in', 'Tensile strength about 1,125 lb'],
      ['3/8 in', 'Tensile strength about 2,430 lb'],
      ['1/2 in', 'Tensile strength about 3,780 lb'],
      ['3/4 in', 'Tensile strength about 7,650 lb'],
      ['Lengths', '50, 100, 300, 600 and 1,200 ft, by diameter'],
      ['Working load', 'A small fraction of tensile strength; ask for the maker rating'],
    ],
    bestFor: ['Marking off areas', 'Bundling and light tie-downs', 'Docks and water work'],
    options: [
      { label: 'Diameter', values: ['3/16 in', '1/4 in', '5/16 in', '3/8 in', '1/2 in', '5/8 in', '3/4 in', '7/8 in'] },
      { label: 'Length', values: ['50 ft', '100 ft', '300 ft', '600 ft', '1,200 ft'] },
    ],
    faqs: [
      { q: 'What is yellow poly rope used for?', a: 'General tie-off, barrier lines, floating lines and bundling. It is not for fall protection or for lifting people.' },
      { q: 'Does it come in every length?', a: 'The common diameters come in short coils and long spools. The largest sizes are usually sold as 600 ft spools.' },
    ],
    image: photo('yellow-polypropylene-rope'),
    imageAlt: 'Spool of yellow twisted polypropylene rope',
  },
  {
    slug: 'combo-rope',
    category: 'rope-cable-and-tie-downs',
    family: 'poly-rope',
    variant: 'White combo',
    name: 'Combo Rope, White with Orange Tracer',
    summary: 'White three-strand rope with an orange tracer in 3/8, 5/8 and 3/4 in diameters on 600 and 1,200 ft spools.',
    body: [
      'Combo rope is the heavier choice when yellow poly feels too slick. It has a better grip in the hand, holds knots well and stands up to sun.',
      'The orange tracer makes it easy to tell apart from other ropes on a shared site.',
    ],
    specs: [
      ['Construction', 'Three-strand twisted, UV treated'],
      ['Diameters', '3/8, 5/8 and 3/4 in'],
      ['Spool length', '600 and 1,200 ft'],
      ['Weight, 600 ft', 'About 20, 50 and 64 lb'],
      ['Color', 'White with orange tracer'],
      ['Strength', 'Ask for the maker sheet with break strength and working load'],
    ],
    bestFor: ['Contractor and utility crews', 'Tie-downs that need a good grip', 'Marine and dock work'],
    options: [
      { label: 'Diameter', values: ['3/8 in', '5/8 in', '3/4 in'] },
      { label: 'Spool length', values: ['600 ft', '1,200 ft'] },
    ],
    faqs: [
      { q: 'Combo rope or yellow rope?', a: 'Yellow is lighter and easy to see for marking and light ties. Combo rope handles better and suits repeated use.' },
      { q: 'Can combo rope be used as a lifeline?', a: 'Only if the exact rope is made and labeled for that by the manufacturer. Do not use general purpose rope for fall protection. Tell us if you need a lifeline.' },
    ],
    image: photo('combo-rope'),
    imageAlt: 'Three spools of white rope with orange tracer strands',
  },
  {
    slug: 'galvanized-aircraft-cable',
    category: 'rope-cable-and-tie-downs',
    name: 'Galvanized Aircraft Cable, 7x19',
    summary: 'Flexible 7x19 galvanized wire rope in 1/4, 5/16 and 3/8 in on 250 and 500 ft reels.',
    body: [
      'Aircraft cable is thin steel wire rope. The 7x19 build packs 133 small wires into the cable, so it bends around pulleys and forms loops without kinking.',
      'On site it is used for temporary cable rail, gate and fence bracing, winches and hanging curtains or netting. The name is historical; this is commercial cable, not certified aircraft parts.',
    ],
    specs: [
      ['Construction', '7x19: seven strands of 19 wires'],
      ['1/4 in', 'Break strength 7,000 lb'],
      ['5/16 in', 'Break strength 9,800 lb'],
      ['3/8 in', 'Break strength 14,400 lb'],
      ['Reel length', '250 and 500 ft'],
      ['Finish', 'Galvanized steel'],
    ],
    bestFor: ['Cable rail and fence bracing', 'Winches and pulleys', 'Hanging netting and curtains'],
    options: [
      { label: 'Diameter', values: ['1/4 in', '5/16 in', '3/8 in'] },
      { label: 'Reel length', values: ['250 ft', '500 ft'] },
      { label: 'Add-ons', values: ['None', 'Clips and thimbles', 'Turnbuckles', 'Eye bolts'] },
    ],
    faqs: [
      { q: 'What is the working load of 1/4 in aircraft cable?', a: 'Break strength is 7,000 lb. The working load is that number divided by a design factor, commonly 5 for general use, which gives about 1,400 lb. Your application may call for a higher factor.' },
      { q: 'Can this cable be used for perimeter cable rail?', a: 'OSHA allows wire rope guardrails at least 1/4 in thick, flagged with high-visibility material and kept to height under load. A competent person should design and check the system.' },
    ],
    image: photo('aircraft-cable'),
    imageAlt: 'Wooden reel of galvanized steel aircraft cable',
  },
  {
    slug: 'wire-rope-clips-thimbles-turnbuckles',
    category: 'rope-cable-and-tie-downs',
    name: 'Cable Hardware: Clips, Thimbles, Turnbuckles & Eye Bolts',
    summary: 'Galvanized hardware to end, tension and anchor wire rope: clips, thimbles, hook and eye turnbuckles and shoulder eye bolts.',
    body: [
      'Cable is only as good as its ends. A thimble keeps the loop from being crushed at the bend, clips hold the loop closed, and a turnbuckle takes up the slack.',
      'Order hardware in the same size as the cable. On U-bolt clips the saddle sits on the live side of the cable, the long side that carries the load, and the U-bolt goes on the short end.',
    ],
    specs: [
      ['Clips', '1/8, 3/16, 1/4, 5/16 and 3/8 in'],
      ['Thimbles', '3/32 to 3/8 in'],
      ['Turnbuckles', 'Hook and eye, 5/16 x 4-1/2 in and 3/8 x 6 in'],
      ['Eye bolts', 'Shoulder pattern, 3/8 x 1-1/4 in'],
      ['Finish', 'Galvanized steel'],
      ['Packing', 'By the piece or by the case'],
    ],
    bestFor: ['Cable rail and bracing', 'Fence and gate tension lines', 'Hanging signs and curtains'],
    options: [
      { label: 'Item', values: ['Wire rope clips', 'Thimbles', 'Turnbuckles', 'Eye bolts'] },
      { label: 'Cable size', values: ['3/32 in', '1/8 in', '3/16 in', '1/4 in', '5/16 in', '3/8 in'] },
    ],
    faqs: [
      { q: 'How many wire rope clips do I need per loop?', a: 'The clip maker lists it by diameter. Two is a common minimum for 1/4 in cable, with the torque and spacing given in the same chart. Re-tighten after the first load.' },
      { q: 'Can I lift with these parts?', a: 'Only where the part carries a working load limit and the lift is planned by a qualified rigger. Turnbuckles and clips are often used for tension, not overhead lifting.' },
    ],
    image: photo('cable-hardware'),
    imageAlt: 'Turnbuckles and loops holding tensioned wire rope lines',
  },
  {
    slug: 'rubber-tarp-straps',
    category: 'rope-cable-and-tie-downs',
    name: 'Rubber Tarp Straps with S Hooks',
    summary: 'Black rubber bungee straps with steel S hooks, 9 to 41 in long, for holding tarps tight on trucks and trailers.',
    body: [
      'Rubber straps are what truckers use on tarps. They stretch, hold tension over a bumpy road and last longer in the sun than fabric bungees.',
      'Pick a strap a bit shorter than the gap so it stretches when hooked. Overstretching is what breaks them, and a strap that lets go can hit hard, so keep your face out of line.',
    ],
    specs: [
      ['Lengths', '9, 11, 15, 21, 31 and 41 in'],
      ['Material', 'Black rubber'],
      ['Hooks', 'Steel S hooks, not crimped'],
      ['Packs', '10, 25 or 50'],
    ],
    bestFor: ['Truck and trailer tarps', 'Covering material piles', 'Keeping spares in the truck'],
    options: [
      { label: 'Length', values: ['9 in', '11 in', '15 in', '21 in', '31 in', '41 in'] },
      { label: 'Pack', values: ['10', '25', '50'] },
    ],
    faqs: [
      { q: 'Can rubber straps hold cargo?', a: 'No. They hold the tarp. Use rated ratchet straps or chain for the load itself.' },
      { q: 'What length rubber strap do I need?', a: 'Measure from the grommet to the anchor and choose a strap a few inches shorter, so it is under tension when hooked.' },
    ],
    image: photo('rubber-tarp-straps'),
    imageAlt: 'Black rubber tarp strap with steel S hooks at each end',
  },
  {
    slug: 'bungee-ball-cords',
    category: 'rope-cable-and-tie-downs',
    name: 'Bungee Ball Cords',
    summary: 'Elastic loops with a plastic ball, 6, 9 and 11 in, for fixing tarps, canopies and banners to a frame.',
    body: [
      'Push the loop through the grommet, around the pole and over the ball. That is the whole job, and it takes a second per tie.',
      'They give a little in wind, which saves grommets. Event crews buy them by the hundred for canopies, banners and fence screens.',
    ],
    specs: [
      ['Lengths', '6, 9 and 11 in'],
      ['Material', 'Elastic cord with plastic ball'],
      ['Colors', 'White, black or assorted'],
      ['Packs', '10, 25 or 100'],
    ],
    bestFor: ['Canopies and event tents', 'Banners and fence screen', 'Light tarps on a frame'],
    options: [
      { label: 'Length', values: ['6 in', '9 in', '11 in'] },
      { label: 'Color', values: ['White', 'Black', 'Assorted'] },
      { label: 'Pack', values: ['10', '25', '100'] },
    ],
    faqs: [
      { q: 'How many ball bungees do I need for a tarp?', a: 'One per grommet. Add up the tarp edges and divide by the grommet spacing. A 20 x 20 ft tarp with 18 in spacing takes about 54.' },
      { q: 'What size fits a canopy pole?', a: '9 in suits most pole and grommet setups. Use 11 in for thicker poles and 6 in for thin rails.' },
    ],
    image: photo('bungee-ball-cords'),
    imageAlt: 'Bundle of black and white bungee ball cords',
  },
  {
    slug: 'elastic-bungee-ties',
    category: 'rope-cable-and-tie-downs',
    name: 'Elastic Toggle Ties, 12 in',
    summary: 'Black 12 in elastic ties with a plastic toggle that fix sheeting and netting to scaffold tube, 100 per bag.',
    body: [
      'These are the ties made for scaffold sheeting. The pointed toggle pushes through the eyelet, wraps the tube and hooks back on itself.',
      'The elastic lets the sheet move a little in gusts instead of tearing. Follow the sheeting maker for how many ties go in each band.',
    ],
    specs: [
      ['Length', '12 in'],
      ['Material', 'Elastic cord with plastic toggle'],
      ['Color', 'Black'],
      ['Packing', '100 per bag, 10 bags per case'],
    ],
    bestFor: ['Scaffold sheeting', 'Debris netting', 'Fence screen on round posts'],
    options: [{ label: 'Quantity', values: ['1 bag (100)', '1 case (1,000)', 'Other'] }],
    faqs: [
      { q: 'Can the ties be used again?', a: 'Often yes, if the elastic still snaps back and the toggle is not cracked. Check each one when you take the sheeting down.' },
      { q: 'Toggle ties or ball bungees?', a: 'Toggle ties fit through small punched eyelets on scaffold sheeting. Ball bungees need a full size grommet.' },
    ],
    image: photo('elastic-bungee-ties'),
    imageAlt: 'Black elastic tie with a plastic toggle end',
  },
  {
    slug: 'tarp-clips',
    category: 'rope-cable-and-tie-downs',
    name: 'Tarp Clips with Thumbscrew',
    summary: 'Black plastic clamps that grip a tarp edge and add a tie point where there is no grommet.',
    body: [
      'When a grommet tears out or sits in the wrong place, a tarp clip makes a new one. The jaw closes on the fabric with a thumbscrew and a hole takes rope up to about half an inch.',
      'Fold the tarp edge once before clamping. A doubled edge grips better and is less likely to tear.',
    ],
    specs: [
      ['Material', 'Polyamide plastic'],
      ['Jaw', 'Thumbscrew lock'],
      ['Rope size', 'Up to about 1/2 in'],
      ['Packs', '10 or 25'],
    ],
    bestFor: ['Repairing a torn grommet', 'Odd-shaped covers', 'Mesh and shade cloth'],
    options: [{ label: 'Pack', values: ['10', '25'] }],
    faqs: [
      { q: 'Do tarp clips damage the tarp?', a: 'Not if they are snug on a folded edge. Do not overtighten on thin 5 mil tarps.' },
      { q: 'Are clips as strong as grommets?', a: 'They are a repair and an add-on. For steady wind, spread the load across grommets and use clips to fill gaps.' },
    ],
    image: photo('tarp-clips'),
    imageAlt: 'Black plastic tarp clip with a thumbscrew and rope hole',
  },
  // ---------------------------------------------------------------- additions to older categories
  {
    slug: 'privacy-fence-screen',
    category: 'temporary-fence-panels',
    name: 'Privacy Fence Screen',
    summary: 'Black or green mesh screen in 4 to 8.5 ft heights that blocks up to about 90 percent of the view through a fence.',
    body: [
      'Fence screen hides the work, the storage yard or the back of the event, and it cuts dust along the line. It ties to chain link, metal or wood fence through grommets every 12 inches.',
      'Screen turns a fence into a sail. On temporary panels, plan extra bracing and ballast before you hang it, following the fence maker.',
    ],
    specs: [
      ['Heights', '4, 5, 6, 8 and 8.5 ft'],
      ['Roll length', '50 ft; 100 ft in the 8.5 ft height'],
      ['Material', 'Polyethylene mesh, UV treated'],
      ['Blocks', 'Up to about 90 percent of the view'],
      ['Grommets', 'Every 12 in, rust resistant'],
      ['Binding', '2.5 in reinforced edge'],
    ],
    bestFor: ['Construction perimeters', 'Event back-of-house areas', 'School and facility yards'],
    options: [
      { label: 'Height', values: ['4 ft', '5 ft', '6 ft', '8 ft', '8.5 ft'] },
      { label: 'Color', values: ['Black', 'Green'] },
      { label: 'Add-ons', values: ['None', 'Zip ties'] },
    ],
    faqs: [
      { q: 'What size screen fits a 6 ft fence?', a: 'Order 6 ft screen for a 6 ft fence. Some makers cut it a couple of inches short so it clears the ground, so ask for the finished height.' },
      { q: 'How is fence screen attached?', a: 'With zip ties or lacing through the grommets. Some crews tie every second grommet in windy places so the screen lets go before the fence tips.' },
    ],
    image: photo('privacy-fence-screen'),
    imageAlt: 'Folded green and black privacy fence screens',
  },
  {
    slug: 'collapsible-traffic-cone-28-inch',
    category: 'traffic-cones',
    name: '28 in Collapsible Traffic Cone',
    summary: 'A pop-up fabric cone that stands 28 in tall and folds to about 2 in, with 6 and 4 in reflective bands.',
    body: [
      'Ten of these fit where two standard cones would. Pull up the top and the cone stands; push it down and it locks flat for the trunk or the side box.',
      'They are light, so they suit breakdowns, parking, school pickup and short tasks at low speed. For a road work zone, use a weighted PVC cone that stays put in traffic wind.',
    ],
    specs: [
      ['Height', '28 in open, about 2 in folded'],
      ['Base', '12 x 12 in'],
      ['Material', 'Oxford fabric over a flexible frame'],
      ['Reflective', '6 in and 4 in silver bands'],
      ['Case', '10 cones'],
    ],
    bestFor: ['Fleet and service vehicles', 'School and event parking', 'Storage where space is tight'],
    options: [{ label: 'Add-ons', values: ['None', 'Carry bag for multiple cones'] }],
    faqs: [
      { q: 'Can collapsible cones be used for road work?', a: 'They are best for short, low-speed use. A work zone on a public road follows a traffic control plan, and light fabric cones may not stay in place there.' },
      { q: 'Do they blow over?', a: 'They can in a strong wind or beside fast trucks, because there is little weight in the base. Use a 7 or 10 lb cone in those spots.' },
    ],
    image: photo('collapsible-traffic-cone'),
    imageAlt: 'Orange collapsible cone shown open, half open and folded flat',
  },
  {
    slug: 'traffic-cone-top-sign',
    category: 'traffic-cones',
    name: 'Cone Top Clip-On Sign',
    summary: 'Orange PVC signs, about 12.6 x 10.4 in, that hook on top of a traffic cone, with 16 stock messages.',
    body: [
      'A cone says be careful. A cone sign says why. The sign hooks over the cone top without tools, so one stack of cones can mark an exit today and wet paint tomorrow.',
      'Stock messages cover closures, parking and work areas. The reversible arrow points left or right.',
    ],
    specs: [
      ['Size', 'About 12.6 x 10.4 in'],
      ['Material', 'PVC, black on orange'],
      ['Mounting', 'Built-in hooks; no tools'],
      ['Packs', 'Sold in packs of 6, 24 per case'],
    ],
    bestFor: ['Parking lots and garages', 'Events and schools', 'Facility and janitorial work'],
    options: [
      { label: 'Message', values: ['CAUTION', 'DO NOT ENTER', 'DROP ZONE', 'EXIT', 'LANE CLOSED', 'NO PARKING', 'NO THRU TRAFFIC', 'RAISE PLOW', 'ROAD CLOSED', 'SIDEWALK CLOSED', 'SLOW', 'STREET CLOSED', 'WET PAINT', 'WORK ZONE', 'WORKERS AHEAD', 'Reversible arrow'] },
    ],
    faqs: [
      { q: 'What size cone do they fit?', a: 'They are made for standard 28 and 36 in cones with an open top. Tell us your cone if it has a grab handle or a narrow top.' },
      { q: 'Can a cone sign close a public street?', a: 'Not by itself. A street closure follows an approved traffic control plan, which normally calls for full size signs and barricades.' },
    ],
    image: photo('cone-top-sign'),
    imageAlt: 'Orange EXIT sign clipped to the top of a reflective traffic cone',
  },
  {
    slug: 'traffic-cone-cart',
    category: 'traffic-cones',
    name: 'Traffic Cone Cart',
    summary: 'A two-wheel steel cart that carries a stack of cones up to 350 lb, 18.5 x 19.5 x 49 in.',
    body: [
      'Carrying cones by hand means many trips and a sore back. This cart takes a full stack, tips back like a hand truck and rolls across a lot in one go.',
      'It also gives the cones a home. Schools, churches and garages keep a loaded cart by the door so setup is one person and a few minutes.',
    ],
    specs: [
      ['Load capacity', '350 lb'],
      ['Overall size', '18.5 in wide x 19.5 in deep x 49 in high'],
      ['Load area', '16.5 x 18.5 in'],
      ['Frame', 'Steel, black finish'],
      ['Wheels', 'Two'],
      ['Assembly', 'Required'],
    ],
    bestFor: ['Schools and churches', 'Parking and event crews', 'Warehouses and garages'],
    faqs: [
      { q: 'How many cones fit on the cart?', a: 'At 350 lb the weight limit allows about 50 cones of 7 lb, but stack height will stop you sooner. Load to a height you can see over and control.' },
      { q: 'Does it fit 36 in cones?', a: 'The load area is 16.5 x 18.5 in, so cones with a base up to about 16 in sit flat. Check the base of your cone.' },
    ],
    image: photo('traffic-cone-cart'),
    imageAlt: 'Black steel two-wheel cart for traffic cones',
  },
  {
    slug: 'truck-mounted-cone-holder',
    category: 'traffic-cones',
    name: 'Truck-Mounted Cone Holder',
    summary: 'A steel bracket that bolts to a truck or trailer and holds up to ten 18 in cones or five 28 in cones.',
    body: [
      'Cones loose in the bed get buried and crushed. This holder keeps a stack upright on the bumper, the headache rack or the trailer frame where anyone can grab one.',
      'The tall wire loop slides up inside the stack and the plate bolts to the vehicle through drilled holes.',
    ],
    specs: [
      ['Capacity', 'Up to ten 18 in cones or five 28 in cones'],
      ['Height', '35 in'],
      ['Depth', '9-1/4 in'],
      ['Mounting plate', '3 x 6-3/4 in, pre-drilled'],
      ['Weight', '9.5 lb'],
      ['Material', 'Steel; mounting hardware included'],
    ],
    bestFor: ['Utility and service trucks', 'Trailers', 'Public works fleets'],
    faqs: [
      { q: 'Where should a cone holder be mounted?', a: 'On solid steel, clear of lights, plates and the driver view. Check your state and fleet rules on items that stick out from a vehicle.' },
      { q: 'Do the cones need a strap?', a: 'For highway driving, secure the stack so nothing can bounce off. A short rubber strap over the top cone is a common way.' },
    ],
    image: photo('truck-mounted-cone-holder'),
    imageAlt: 'Steel wire cone holder with a drilled mounting plate',
  },
  {
    slug: 'traffic-cone-weight-ring',
    category: 'traffic-cones',
    name: 'Traffic Cone Weight, 7 lb',
    summary: 'A flat 7 lb rubber collar that drops over a cone and rests on the base to hold it down in wind.',
    body: [
      'Drop the ring over the cone and it sits on the base. It adds weight at the lowest point, where it helps most and does not become a loose object.',
      'It costs less space than buying a second set of heavy cones. Keep the light cones for calm days and add rings when the wind picks up.',
    ],
    specs: [
      ['Weight', '7 lb'],
      ['Shape', 'Flat collar with a round opening'],
      ['Color', 'Black'],
    ],
    bestFor: ['Windy lots and open roads', 'Light 28 in cones', 'Cones carrying signs or tape'],
    faqs: [
      { q: 'How much weight does a cone need in wind?', a: 'There is no single number. A 7 lb cone with a 7 lb ring is near the weight of the heaviest standard cones. Watch the first few and add more if they walk.' },
      { q: 'Will it fit my cones?', a: 'The opening has to clear the cone body and land on the base. Send the cone height and base size and we check the fit.' },
    ],
    image: photo('cone-weight-ring'),
    imageAlt: 'Black square cone weight with a round center opening',
  },
  {
    slug: 'roof-warning-line-cone-39-inch',
    category: 'traffic-cones',
    name: 'Roof Warning Line Cone, 39 in',
    summary: 'An orange post cone with a 39 in tie-off point and a 30 lb rubber base for running a warning line on a flat roof.',
    body: [
      'A roof warning line tells crews they are getting close to the edge. OSHA sets a height window for that line: no lower than 34 inches at the lowest sag and no higher than 39 inches from the roof surface.',
      'Common 42 inch channelizer cones hold the line too high. This one puts the tie point at 39 inches, and its flat rubber base will not leave rust marks on the membrane.',
    ],
    specs: [
      ['Tie-off height', '39 in'],
      ['Overall height', 'About 47 in with handle'],
      ['Base', '30 lb recycled rubber, rectangular'],
      ['Material', 'Polyethylene, UV resistant'],
      ['Color', 'Orange'],
      ['Rule to check', '29 CFR 1926.502(f)(2)'],
    ],
    bestFor: ['Low-slope roofing work', 'HVAC and solar crews', 'Marking off roof areas'],
    options: [
      { label: 'Base', values: ['30 lb rubber base', 'Cone only'] },
      { label: 'Add-ons', values: ['None', 'Flagged warning line'] },
    ],
    faqs: [
      { q: 'Does this cone make a roof compliant?', a: 'No single part does. The rule also covers line strength, flags at least every 6 feet, distance from the edge, tip resistance of the stanchion and when a warning line can be used at all. A competent person has to check the full setup.' },
      { q: 'How far apart do the cones go?', a: 'Close enough that the line never sags below 34 inches. Test it with your rope and flags in place, and follow the maker guidance.' },
    ],
    image: photo('roof-warning-line-cone'),
    imageAlt: 'Orange roof warning line cone in a black rubber base on a flat gray roof',
  },
  {
    slug: 'channelizer-cone-42-inch',
    category: 'channelizer-drums',
    name: '42 in Channelizer Cone',
    summary: 'A slim 42 in channelizer with a grab handle, up to 6 in reflective bands and a 16 or 30 lb rubber base.',
    body: [
      'A channelizer cone gives you drum height in close to cone width. It is easy to see over a car hood and still leaves room in a narrow lane.',
      'The loop handle takes caution tape, rope, a cone bar or a warning light. The body lifts out of the rubber base, so posts nest for transport and bases stack flat.',
    ],
    specs: [
      ['Height', '42 in, about 50 in with handle'],
      ['Material', 'Low-density polyethylene, UV treated'],
      ['Hex base', '16 lb, about 20 in across'],
      ['Rectangular base', '30 lb, 30.5 x 14.5 in'],
      ['Bands', 'None, 4 in or 6 in'],
      ['Sheeting', 'Engineer grade, high intensity prismatic or diamond grade'],
    ],
    bestFor: ['Narrow lanes and ramps', 'Airports and parking decks', 'Pedestrian lines with tape or bars'],
    options: [
      { label: 'Band width', values: ['No bands', '4 in', '6 in'] },
      { label: 'Sheeting', values: ['Engineer grade', 'High intensity prismatic', 'Diamond grade'] },
      { label: 'Base', values: ['16 lb hex', '30 lb rectangular', 'Cone only'] },
    ],
    faqs: [
      { q: 'Channelizer cone or drum?', a: 'Use a drum where there is room and traffic is fast. Use a channelizer cone where a drum would take too much of the lane. The traffic control plan has the final say.' },
      { q: 'Which base should I order?', a: '16 lb is fine for lots, walkways and low speeds. Take the 30 lb base for wind and truck traffic.' },
    ],
    image: photo('channelizer-cone'),
    imageAlt: 'Orange channelizer cone with two white reflective bands and a black hex base',
  },
  {
    slug: 'emergency-warning-triangles',
    category: 'flagger-and-site-supplies',
    name: 'Emergency Warning Triangles, 3-Pack',
    summary: 'Three folding reflective triangles, 17 in high, with weighted bases and a hard carrying case for trucks and fleets.',
    body: [
      'Federal rules require commercial trucks to carry warning devices, and a set of three reflective triangles is the usual answer. Unlike flares, they do not burn out and need no batteries.',
      'Each triangle unfolds onto a weighted non-skid base. The set packs into a red case that fits behind a seat.',
    ],
    specs: [
      ['Quantity', '3 triangles per kit'],
      ['Height', '17 in'],
      ['Material', 'Plastic frame with red reflectors and orange panels'],
      ['Base', 'Weighted, with rubber feet'],
      ['Case', 'Hard plastic, included'],
      ['Standard to ask for', 'FMVSS 125 (49 CFR 571.125) marking'],
    ],
    bestFor: ['Commercial trucks and vans', 'School and church buses', 'Roadside service'],
    options: [{ label: 'Quantity', values: ['1 kit (3 triangles)', '1 case (4 kits)', 'Fleet order'] }],
    faqs: [
      { q: 'Where do I place warning triangles?', a: 'For a stopped commercial truck on a two-way road, 49 CFR 392.22 calls for one about 10 ft from the truck on the traffic side, one about 100 ft behind and one about 100 ft ahead. Divided roads, hills and curves differ, so read the rule.' },
      { q: 'Do warning triangles expire?', a: 'No. Replace them when reflectors are cracked or faded or the base no longer holds them upright.' },
    ],
    image: photo('emergency-warning-triangles'),
    imageAlt: 'Orange reflective warning triangle beside its red storage case',
  },
  {
    slug: 'fire-line-police-line-tape',
    category: 'flagger-and-site-supplies',
    family: 'barricade-tape',
    variant: 'Police and fire line',
    name: 'Police Line, Fire Line & Crime Scene Tape',
    summary: 'DO NOT CROSS barricade tape for police and fire departments and event security, 3 in x 1,000 ft rolls.',
    body: [
      'These rolls carry the legends first responders use: POLICE LINE DO NOT CROSS, FIRE LINE DO NOT CROSS and CRIME SCENE DO NOT CROSS. The film does not stick, so it ties to poles, cones and barricades and comes off clean.',
      'Departments usually stock 3 mil for vehicles, since it tears less in wind. Businesses and private events should use caution or custom tape instead.',
    ],
    specs: [
      ['Width', '3 in'],
      ['Roll length', '1,000 ft'],
      ['Thickness', '2 or 3 mil, by legend'],
      ['Colors', 'Yellow; crime scene also in red'],
      ['Material', 'Polyethylene film, no adhesive'],
      ['Case', '12 rolls in 2 mil, 16 rolls in 3 mil'],
    ],
    bestFor: ['Police and fire departments', 'Emergency management', 'Training exercises'],
    options: [
      { label: 'Legend', values: ['POLICE LINE DO NOT CROSS', 'FIRE LINE DO NOT CROSS', 'CRIME SCENE DO NOT CROSS (yellow)', 'CRIME SCENE DO NOT CROSS (red)'] },
      { label: 'Thickness', values: ['2 mil', '3 mil'] },
    ],
    faqs: [
      { q: 'Who can use police line tape?', a: 'It is made for police and other agencies. Private users should pick CAUTION, DANGER or custom printed tape so the message is honest about who set it.' },
      { q: 'How many rolls should a vehicle carry?', a: 'One 1,000 ft roll closes most scenes. A spare is common, because rolls are left behind.' },
    ],
    image: photo('fire-line-police-line-tape'),
    imageAlt: 'Stacked rolls of red and yellow barricade tape with different printed legends',
  },
  {
    slug: 'tripod-sign-stand',
    category: 'work-zone-signs',
    family: 'sign-stand',
    variant: 'Tripod',
    name: 'Tripod Sign Stand',
    summary: 'A three-leg orange steel stand for 36 and 48 in roll-up signs, in a 9 lb economy model and a 19 lb heavy-duty model.',
    body: [
      'A tripod is the simplest stand for a roll-up sign. Open the legs, drop in the sign and it is up. The light model weighs about 9 lb and folds into a narrow bundle.',
      'It has no spring, so it does not lean with gusts the way a spring stand does. Use sandbags on the legs and choose a spring stand near fast traffic.',
    ],
    specs: [
      ['Economy', 'About 9 lb, folds to about 62 in long'],
      ['Heavy duty', 'About 19 lb, adjustable legs'],
      ['Sign size', '36 and 48 in roll-up signs'],
      ['Material', 'Steel, orange powder coat'],
      ['Footprint', 'About 48 x 57 in economy, 41 x 54 in heavy duty'],
    ],
    bestFor: ['Utility and short-duration work', 'Event and parking signs', 'Low-speed streets'],
    options: [
      { label: 'Model', values: ['Economy', 'Heavy duty'] },
      { label: 'Sign size', values: ['36 in', '48 in'] },
    ],
    faqs: [
      { q: 'Tripod or spring stand?', a: 'Tripods are light and quick for low-speed work. Spring stands flex in wind and truck gusts, so they suit roads. If the agency asks for crash-test paperwork on the stand, tell us before you order.' },
      { q: 'Does the tripod hold rigid aluminum signs?', a: 'These are made for roll-up signs. Ask for a rigid sign bracket or a different stand for aluminum.' },
    ],
    image: photo('tripod-sign-stand'),
    imageAlt: 'Orange steel tripod sign stand with a sign bracket on top',
  },
  {
    slug: 'compact-spring-sign-stand',
    category: 'work-zone-signs',
    family: 'sign-stand',
    variant: 'Compact spring',
    name: 'Compact Single Spring Sign Stand',
    summary: 'A low spring stand that folds to about 25 in, in 17 lb aluminum or 24 lb steel, for 36 and 48 in roll-up signs.',
    body: [
      'This stand folds shorter than most, so it fits in a side box or behind a seat. The single spring lets the sign tip in a gust and return.',
      'Legs adjust to three heights for curbs and slopes, and the sign locks in a clamp. Aluminum saves about 7 lb per stand; steel sits a little steadier.',
    ],
    specs: [
      ['Folded size', 'About 24.6 in long, 7 to 7.5 in wide'],
      ['Aluminum', 'About 17 lb, silver'],
      ['Steel', 'About 24 lb, orange'],
      ['Spring', 'Single'],
      ['Sign size', '36 and 48 in roll-up signs'],
      ['Legs', 'Standard or extended, three height settings'],
    ],
    bestFor: ['Crews with small truck boxes', 'Daily setup and takedown', 'Uneven shoulders'],
    options: [
      { label: 'Material', values: ['Aluminum', 'Steel'] },
      { label: 'Legs', values: ['Standard', 'Extended'] },
    ],
    faqs: [
      { q: 'Single or dual spring?', a: 'A single spring is lighter and suits 36 in signs and moderate wind. Look at a dual-spring stand for 48 in signs in open, windy places.' },
      { q: 'Aluminum or steel?', a: 'Aluminum is easier to carry all day. Steel takes rougher handling and its weight helps in wind. Add sandbags to either one.' },
    ],
    image: photo('compact-sign-stand'),
    imageAlt: 'Compact aluminum sign stand with four legs and a center spring',
  },
]
