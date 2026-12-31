import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'
import { link, table } from './helpers'

/**
 * ICP: anyone who owns steel crowd panels: event crews, venues, schools, parks, public works and police.
 * Question: how do I store, stack and move steel barricades?
 * Sources checked 2026-12-31: American Galvanizers Association on wet storage stain, OSHA 1910.176(b), OSHA heavy lifting guidance,
 * 49 CFR 393.106 and 393.110. Stack counts come from one maker's published advice; cart sizes from two supplier listings.
 */
export const articleSteelBarricadeStorage: Article = {
  slug: 'steel-barricade-storage',
  title: 'How to Store, Stack and Move Steel Barricades',
  excerpt:
    'Dry the panels, take off loose feet, keep them off the ground, leave room for air, and strap every stack. Plus floor space, lifting, cart and truck loading worked out for 100 panels.',
  metaDescription:
    'How to store, stack and move steel crowd control barricades: drying, stacking flat or upright, carts, floor space, lifting and tie-downs, with a worked example.',
  primaryKeyword: 'barricade storage',
  secondaryKeywords: [
    'how to stack barricades',
    'steel barricade storage',
    'barricade cart',
    'barricade storage rack',
    'moving crowd control barricades',
  ],
  targetVolume: 50,
  datePublished: '2026-12-31',
  readMinutes: 6,
  heroImage: '/photos/blog/steel-barricade-storage.webp',
  heroAlt: 'Galvanized steel beams strapped in bundles and stacked in a yard with bars between the layers',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Store steel barricades ',
      h('strong', null, 'dry, off the ground, with room for air, and strapped so the stack cannot tip.'),
      ' Take loose feet off first, sort panels by length, and use a cart once you have more than a couple of dozen.',
    ),
    h(
      'p',
      null,
      'This guide covers steel crowd panels, the kind also called bike rack barricades. Your maker’s own instructions come first where they differ.',
    ),

    h('h2', null, 'What should you do before stacking?'),
    h(
      'ol',
      null,
      h('li', null, h('strong', null, 'Rinse them. '), 'Wash off mud, spilled drinks and road salt.'),
      h('li', null, h('strong', null, 'Let them dry. '), 'Water held between two panels has nowhere to go.'),
      h('li', null, h('strong', null, 'Pull the bad ones. '), 'Tag any panel with a bent hook, a cracked weld or a missing foot, and keep it apart from the good stock.'),
      h('li', null, h('strong', null, 'Take off loose feet. '), 'Many flat and bridge feet unbolt. Bag the bolts and keep feet and panels together.'),
      h('li', null, h('strong', null, 'Sort by length and hook style. '), 'Mixed sizes make an uneven stack, and mixed hooks slow down the next setup.'),
    ),

    h('h2', null, 'Should you stack them flat or upright?'),
    h('p', null, 'Both are used. The right one depends on how you move them.'),
    table(
      ['Method', 'Works well for', 'Watch for'],
      [
        ['Flat, feet off', 'Forklifts, trucks and long storage', 'Water sitting between layers, and scratched color coatings'],
        ['Upright on a cart', 'Frequent events and small crews', 'Tipping on slopes, curbs and soft ground'],
        ['Upright against a wall', 'A few panels in a closet or garage', 'Panels sliding out. Strap them to something solid'],
      ],
    ),
    h(
      'p',
      null,
      'No single safe number fits every barricade. One maker’s published advice is 20 to 30 matching panels in a flat stack strapped together, and no more than 15 to 20 upright without a strap across the top. Ask for the figure for your model.',
    ),
    h(
      'p',
      null,
      'For workplaces, OSHA’s rule is about the result, not a count. Material stored in tiers must be ',
      link('https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.176', 'stacked, blocked, interlocked and limited in height'),
      ' so it is stable and cannot slide or collapse. Keep stacks out of walkways and away from exits.',
    ),

    h('h2', null, 'Why do galvanized barricades turn white in storage?'),
    h(
      'p',
      null,
      'White or gray powder on galvanized steel is called wet storage stain. It forms when water is trapped against the zinc and air cannot reach it, which is what happens in a tight, damp stack. The American Galvanizers Association says it is ',
      link('https://galvanizeit.org/about-aga/news/article/preventing-wet-storage-stain-during-shipping-and-storage', 'a storage issue, not a coating fault'),
      ', and that most cases are cosmetic. Its advice carries over well to barricades:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Tilt the stack '), 'a little so water runs off.'),
      h('li', null, h('strong', null, 'Put spacers between layers '), 'so air can move. Use dry, untreated wood that is not resinous.'),
      h('li', null, h('strong', null, 'Raise it '), 'above soil, plants and standing water.'),
      h('li', null, h('strong', null, 'Cover it loosely. '), 'Tight plastic wrap holds moisture in. A vented cover works better for long storage.'),
    ),
    h(
      'p',
      null,
      'The steel in the photo above is not barricades, but it shows the idea: strapped bundles with a bar between layers.',
    ),
    h(
      'p',
      null,
      'Color-coated panels need one more step. Put cardboard or foam between them, because a scratch down to bare steel is where rust starts. Orange or brown rust is different from white powder. It means the steel itself is exposed, so clean it and touch it up the way the maker describes.',
    ),

    h('h2', null, 'How much floor space do you need?'),
    h(
      'p',
      null,
      'Plan around the panel length, not only the cart. A flat rack can be as narrow as 3.5 ft, while carts with side arms are often 4 to 6 ft wide. Either way, an 8.5 ft panel usually sticks out past the ends. Allowing 8.5 by 6 ft for each loaded cart, about 50 sq ft, covers the wider ones.',
    ),
    h('p', null, 'Then leave an aisle. To turn a loaded cart, you need clear space at least as wide as the panels are long.'),

    h('h2', null, 'Worked example: 100 panels'),
    h('p', null, 'A parks department owns 100 steel panels. Each is 8.5 ft long and weighs about 45 lb. Its carts hold 30.'),
    table(
      ['Question', 'How it was worked out', 'Answer'],
      [
        ['How many carts?', '100 divided by 30, rounded up', '4'],
        ['How much floor?', '4 carts at about 50 sq ft each', 'About 200 sq ft, plus an aisle'],
        ['How heavy is a full cart?', '30 panels at 45 lb', '1,350 lb, plus the cart'],
        ['How heavy is the whole load?', '100 panels at 45 lb', '4,500 lb, plus the carts'],
      ],
    ),
    h(
      'p',
      null,
      'Compare those weights with the rating on the cart, the payload label on the truck, and the limit of the lift gate. A full set can be too much for one pickup trip even when it fits in the bed.',
    ),

    h('h2', null, 'How should people lift and carry them?'),
    h(
      'p',
      null,
      'Steel panels run from about 22 to 45 lb, depending on length and tube thickness. OSHA’s guidance says lifting more than about ',
      link('https://www.osha.gov/etools/electrical-contractors/materials-handling/heavy', '50 pounds'),
      ' raises the risk of injury and calls for two or more people. Most single panels are under that, but they are long and awkward, so weight is not the whole story.',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Carry one panel at a time. Two together can pass 50 lb.'),
      h('li', null, 'Use two people for 8.5 ft panels on stairs, in wind or over a long distance.'),
      h('li', null, 'Keep the panel close to your body, and turn with your feet instead of twisting.'),
      h('li', null, 'Wear gloves. Hooks and pickets pinch fingers.'),
      h('li', null, 'Load carts evenly from both sides, and take panels off the same way.'),
    ),
    h(
      'p',
      null,
      'A ',
      link('/products/barricade-cart', 'barricade cart'),
      ' does the carrying for you on pavement. On grass, gravel or a slope, move smaller loads with more hands.',
    ),

    h('h2', null, 'How do you tie them down on a truck?'),
    h(
      'p',
      null,
      'Federal cargo rules apply to commercial trucks, and they are a sensible guide for any vehicle. Two parts matter here:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Number of straps. '), 'Cargo longer than 5 ft and up to 10 ft needs ', link('https://www.law.cornell.edu/cfr/text/49/393.110', 'at least two tie-downs'), ' when it is not blocked from sliding forward. That covers every common panel length.'),
      h('li', null, h('strong', null, 'Strength of straps. '), 'The ', link('https://www.law.cornell.edu/cfr/text/49/393.106', 'combined working load limit'), ' must be at least half the weight of the load. For 1,350 lb of panels, that is 675 lb or more.'),
    ),
    h(
      'p',
      null,
      'Those are minimums. Push the load against the front wall, strap over the panels and not only the cart, lock or chock the wheels, and check the straps again after the first few miles.',
    ),

    h('h2', null, 'What makes the next setup faster?'),
    h(
      'ul',
      null,
      h('li', null, 'Write the count on each cart, so nobody has to recount.'),
      h('li', null, 'Load all hooks facing the same way.'),
      h('li', null, 'Load the panels you need first where they come off first.'),
      h('li', null, 'Keep spare feet, bolts and a wrench in one box on the first cart.'),
      h('li', null, 'Check a few panels from the middle of each stack every season for trapped water.'),
    ),
    h(
      'p',
      null,
      'If you are adding panels or a cart, tell the supplier the length, foot style and hook style you already own, so the new ones stack and link with the old. The ',
      link('#quote', 'quote form'),
      ' has room for that. To work out how many panels a job takes, use the ',
      link('/tools/barricade-calculator', 'barricade calculator'),
      '. For the bigger picture, see ',
      link('/blog/town-barricade-inventory', 'what a town should keep in its barricade inventory'),
      '.',
    ),
  ),
  faqs: [
    {
      q: 'Can steel barricades be stored outside?',
      a: 'Yes, galvanized panels can. Keep them off the ground, tilted so water drains, with space for air, under a loose or vented cover. Color-coated panels last better indoors, because scratches in the coating can rust.',
    },
    {
      q: 'How many barricades fit on a cart?',
      a: 'Most carts hold about 20 to 30 steel panels. The number is often lower when the feet cannot come off. Check the cart’s weight rating too, since 30 panels at 45 lb weigh 1,350 lb.',
    },
    {
      q: 'Does the white powder on galvanized barricades mean they are ruined?',
      a: 'Usually not. It is wet storage stain, caused by trapped water, and most cases are cosmetic. Separate the panels, let them dry in open air and fix how they are stored. Heavy buildup deserves a closer look.',
    },
    {
      q: 'Can one person move steel barricades?',
      a: 'One person can usually place a 6.5 ft panel. For 8.5 ft panels, two people are easier on stairs, in wind or over a distance, and a cart is better for more than a few.',
    },
  ],
  relatedProducts: [
    { label: 'Barricade cart', path: '/products/barricade-cart' },
    { label: 'Crowd control barricades', path: '/crowd-control-barricades' },
    { label: '6.5 ft steel barricade', path: '/products/steel-crowd-control-barricade-6-5-ft' },
    { label: '8.5 ft galvanized barricade', path: '/products/steel-crowd-control-barricade-8-5-ft' },
  ],
  relatedArticles: ['steel-barricades-guide', 'town-barricade-inventory', 'crowd-control-barriers-buying-guide'],
}
