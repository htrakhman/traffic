import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'
import { link, table } from './helpers'

/**
 * ICP: contractors, public works, parking and facility managers. Search Console (Dec 2026): "what is a traffic delineator",
 * "channelizer vs delineator", "delineator post vs traffic cone", "types of delineators". Rewritten 2026-12-28 from MUTCD 11th
 * edition Chapter 3G (delineators) and Section 6K.04 (tubular markers). Specs match the delineator product pages. Raised pavement
 * markers are not delineators.
 */
export const articleTrafficDelineatorsGuide: Article = {
  slug: 'traffic-delineators-guide',
  title: 'What Is a Traffic Delineator? Types, Colors and Uses',
  excerpt:
    'A traffic delineator is an upright reflective marker that shows drivers where the road or lane goes. Here are the types, the color rules, and how delineators compare with cones and channelizers.',
  metaDescription:
    'What a traffic delineator is, the main types, what white, yellow and red mean, and how delineator posts compare with channelizers and traffic cones.',
  primaryKeyword: 'traffic delineators',
  secondaryKeywords: ['what is a delineator', 'delineator posts', 'channelizer vs delineator', 'types of delineators', 'delineator post vs traffic cone', 'road delineators', 'tubular markers'],
  targetVolume: 5000,
  datePublished: '2026-05-01',
  dateModified: '2026-12-28',
  readMinutes: 6,
  heroImage: '/photos/blog/traffic-delineators-guide.webp',
  heroAlt: 'Rows of yellow delineator posts with white bands on pavement',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, 'A traffic delineator is an upright reflective marker that shows drivers where the road or lane goes, especially at night and in bad weather.'),
      ' The word is used for two things: the permanent reflector posts beside a highway, and the slim orange or white posts that separate lanes, parking areas and work zones. A delineator guides drivers. It does not stop a vehicle.',
    ),

    h('h2', null, 'What are the types of delineators?'),
    table(
      ['Type', 'What it looks like', 'Where it is used'],
      [
        ['Roadside delineator', 'Reflector on a post, about 4 ft up, set back from the road edge', 'Highway edges, curves and ramps'],
        ['Portable delineator post', 'Orange post, often 42 in, in a heavy rubber base', 'Work zones, event lanes, parking'],
        ['Surface-mount flexible post', 'Tube, often 36 or 48 in, glued or bolted to the pavement', 'Bike lanes, turn lanes, medians, loading zones'],
      ],
    ),
    h(
      'p',
      null,
      'The national sign manual, the MUTCD, keeps the word delineator for the first type. It calls the slim posts tubular markers. Suppliers and crews usually call all three delineators, so describe the one you mean when you order.',
    ),
    h('p', null, 'Raised reflective markers set into the pavement are a different product. They are pavement markers, not delineators.'),

    h('h2', null, 'What is the difference between a channelizer and a delineator?'),
    h(
      'p',
      null,
      h('strong', null, 'A channelizer moves traffic onto a different path. A delineator marks the path that is already there.'),
      ' Channelizing devices include cones, tubular markers, drums, vertical panels and barricades, and they are mostly used around road work. Roadside delineators stay up all year.',
    ),
    h(
      'p',
      null,
      'The names overlap because a portable delineator post in a work zone is doing a channelizer\'s job. In that case the work zone rules below apply.',
    ),

    h('h2', null, 'What do delineator colors mean?'),
    table(
      ['Color', 'Meaning'],
      [
        ['White', 'Right side of the road, matching the white edge line'],
        ['Yellow', 'Left side of a divided or one-way road, matching the yellow edge line'],
        ['Red', 'Used on truck escape ramps'],
        ['Orange post with white bands', 'Temporary work zone'],
      ],
    ),
    h(
      'p',
      null,
      'The rule for permanent delineators is simple: the color matches the edge line next to it. For flexible posts between lanes, ask the road owner which color its standard calls for.',
    ),

    h('h2', null, 'Where do roadside delineators go?'),
    h('p', null, 'These points come from ', link('https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/part3.pdf', 'Chapter 3G of the MUTCD, 11th edition'), ':'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Height. '), 'About 4 ft from the near road edge up to the bottom of the lowest reflector.'),
      h('li', null, h('strong', null, 'Distance from the road. '), '2 to 8 ft outside the outer edge of the shoulder.'),
      h('li', null, h('strong', null, 'Spacing. '), '200 to 530 ft on straight highway, and 100 ft on straight ramps. Curves need closer spacing, which the manual sets by curve radius.'),
      h('li', null, h('strong', null, 'Where they are required. '), 'On the right side of freeways and expressways, and on at least one side of interchange ramps. The manual lists exceptions.'),
    ),

    h('h2', null, 'What size delineator post does a work zone need?'),
    table(
      ['Situation', 'Post height'],
      [
        ['Daytime, lower-speed road', '18 in minimum'],
        ['Any road at night', '28 in minimum'],
        ['Freeway or other high-speed road', '28 in minimum'],
      ],
    ),
    h(
      'p',
      null,
      'Work zone posts must be mostly orange and at least 2 in wide as drivers see them. At night they must be reflective. Posts under 42 in need two white bands, each 3 in wide. Posts 42 in or taller need four orange and white stripes, 4 to 6 in wide, with orange at the top.',
    ),
    h(
      'p',
      null,
      h('strong', null, 'Check this before you order 42 in posts. '),
      'Many are sold with two white bands. If the job is on a public road at night, ask for the striping in the plan. The rules are in ',
      link('https://mutcd.fhwa.dot.gov/pdfs/11th_Edition/part6.pdf', 'Section 6K.04 of the MUTCD'),
      '.',
    ),

    h('h2', null, 'Delineator post or traffic cone?'),
    table(
      ['', 'Delineator post', 'Traffic cone'],
      [
        ['Width', 'Slim post, about 4 in', 'Wide base, narrow top'],
        ['Setup', 'Post and base, usually two pieces', 'One piece, stacks fast'],
        ['Suits', 'Narrow lanes, longer setups, parking lanes', 'Short jobs, daily setup and pickup'],
        ['Can be fixed down', 'Yes, with surface-mount models', 'No'],
      ],
    ),
    h(
      'p',
      null,
      'Pick a post where width is tight. Pick a cone where the crew sets up and packs away every day. For the hybrid shape sold as a delineator cone, see the ',
      link('/blog/delineator-cones-guide', 'delineator cone guide'),
      '. For wide, high-speed closures, look at ',
      link('/blog/traffic-barrels-buying-guide', 'traffic barrels'),
      '.',
    ),

    h('h2', null, 'Which delineator should you buy?'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'It moves with the job: '), 'a ', link('/products/delineator-post-42-inch-with-base', '42 in post with a rubber base'), '. Bases are commonly 8 to 18 lb, and some makers go heavier. Heavier bases suit wind and passing trucks.'),
      h('li', null, h('strong', null, 'Posts broke but the bases are fine: '), link('/products/delineator-post-42-inch-top-only', 'replacement tops'), '. Check whether your base has a round or square opening.'),
      h('li', null, h('strong', null, 'It stays put: '), 'a ', link('/products/surface-mount-delineator-36-inch', '36 in surface-mount post'), ' for bike and turn lanes, or a ', link('/products/surface-mount-delineator-48-inch', '48 in post'), ' for medians and truck routes.'),
    ),
    h('p', null, 'Flexible posts fold and spring back when hit, but they wear out. Keep spares for the spots that get hit most.'),

    h('h2', null, 'What to put in a quote request'),
    h(
      'p',
      null,
      'List the number of posts, height, color, reflective striping, and portable base or surface mount. For surface mount, say whether the pavement is asphalt or concrete. Compare the options on the ',
      link('/delineator-posts', 'delineator posts page'),
      ', or use the ',
      link('#quote', 'quote form'),
      ' here.',
    ),
  ),
  faqs: [
    {
      q: 'What is a traffic delineator?',
      a: 'An upright reflective marker that shows drivers where the road or lane goes. The word covers permanent reflector posts beside highways and the slim posts used to separate lanes, parking areas and work zones.',
    },
    {
      q: 'What is the difference between a channelizer and a delineator?',
      a: 'A channelizer moves traffic onto a different path, usually around road work. A delineator marks the path that is already there. A portable delineator post in a work zone counts as a channelizing device.',
    },
    {
      q: 'What color are road delineators?',
      a: 'They match the edge line beside them: white on the right, and yellow on the left of a divided or one-way road. Red is used on truck escape ramps. Work zone posts are orange with white reflective bands.',
    },
    {
      q: 'Is a delineator post better than a traffic cone?',
      a: 'It depends on the space and the length of the job. A post is slimmer, so it suits narrow lanes and longer setups. A cone is one piece and stacks quickly, so it suits short jobs.',
    },
    {
      q: 'How tall should a delineator post be?',
      a: 'In a work zone, at least 28 inches at night or on high-speed roads, and at least 18 inches otherwise. Common sizes sold are 36, 42 and 48 inches.',
    },
    {
      q: 'Will a delineator post stop a car?',
      a: 'No. It is a visual guide and is made to give when hit. Where people or workers need protection from vehicles, the plan should name a crash-tested barrier.',
    },
  ],
  relatedProducts: [
    { label: 'Delineator posts', path: '/delineator-posts' },
    { label: '42 in post with rubber base', path: '/products/delineator-post-42-inch-with-base' },
    { label: '36 in surface-mount post', path: '/products/surface-mount-delineator-36-inch' },
    { label: 'Traffic cones', path: '/traffic-cones-for-sale' },
  ],
  relatedArticles: ['road-delineators-guide', 'delineator-cones-guide', 'traffic-barrels-buying-guide'],
}
