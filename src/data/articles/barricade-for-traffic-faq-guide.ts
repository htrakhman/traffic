import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "barricade for traffic" + "barricade traffic" (~5K/mo, High comp,
 * $26.64 bid). FAQ-heavy AEO structure — answers the 12 questions a contractor
 * or facility manager actually types into Google when they need to barricade
 * a roadway, parking lot, or sidewalk.
 */
export const articleBarricadeForTrafficFaqGuide: Article = {
  slug: 'barricade-for-traffic-faq-guide',
  title: 'Barricade for Traffic: The 10 Questions People Actually Ask',
  excerpt:
    'When you need to barricade traffic — for a road closure, a parking lot, a construction zone, or an event — the choices are bigger than they look. Here are 10 questions contractors and facility managers ask, answered plainly.',
  metaDescription:
    'Need a barricade for traffic? FAQ-format guide answers what type to pick, what MUTCD requires, how many you need, and whether to choose plastic or steel.',
  primaryKeyword: 'barricade for traffic',
  secondaryKeywords: [
    'barricade traffic',
    'traffic barricade',
    'road barricade',
    'traffic barricades',
    'types of traffic barricades',
    'barricade types',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-19',
  dateModified: '2026-12-27',
  readMinutes: 8,
  heroImage: '/photos/blog/barricade-for-traffic-faq-guide.webp',
  heroAlt: 'Striped barricades with road closed and detour signs in the snow',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'A "barricade for traffic" can mean anything from a plastic A-frame at a school crossing to a concrete Jersey wall on a highway shoulder. ',
      h('strong', null, 'The right choice depends on three things: what speed traffic is moving, how long the closure lasts, and whether you need delineation or physical protection.'),
      ' Below are ten questions contractors and facility managers ask before placing an order, answered in the order they tend to come up.',
    ),

    h('h2', null, '1. What is the difference between a "barricade" and a "barrier"?'),
    h(
      'p',
      null,
      'In MUTCD terms, a ',
      h('strong', null, 'barricade'),
      ' is a sign-like channelizing device (Type I, II, or III) that warns drivers and guides them around a hazard. A ',
      h('strong', null, 'barrier'),
      ' is a physical wall designed to stop or redirect a vehicle (crash-tested concrete or steel barrier, crash cushions). Most plastic and water-filled units are channelizing devices, even when they are shaped like a barrier. Barricades communicate; crash-tested barriers protect.',
    ),

    h('h2', null, '2. What kind of barricade do I need for a road closure?'),
    h(
      'p',
      null,
      'It depends on closure duration and posted speed:',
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
          h('tr', null,
            h('th', { className: 'text-left p-2 border-b' }, 'Situation'),
            h('th', { className: 'text-left p-2 border-b' }, 'Recommended barricade'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Short-duration utility job, low-speed road'), h('td', { className: 'p-2' }, 'Type I or II plastic barricades + cones')),
          h('tr', null, h('td', { className: 'p-2' }, 'Road closure'), h('td', { className: 'p-2' }, 'Type III plastic barricades, ROAD CLOSED legend')),
          h('tr', null, h('td', { className: 'p-2' }, 'Highway work where workers need protection'), h('td', { className: 'p-2' }, 'Type III + a crash-tested barrier per the plan')),
          h('tr', null, h('td', { className: 'p-2' }, 'Pedestrian path / sidewalk'), h('td', { className: 'p-2' }, 'A-frame or pedestrian barricades')),
          h('tr', null, h('td', { className: 'p-2' }, 'Parking lot or event'), h('td', { className: 'p-2' }, 'Steel crowd-control / bike-rack barriers')),
        ),
      ),
    ),

    h('h2', null, '3. How many barricades do I need?'),
    h(
      'p',
      null,
      'For a Type III road-closed installation on a 2-lane road, plan on 2 barricades minimum (one each direction), plus advance warning signs at MUTCD-spec distances and 8–15 cones in the taper. For a sidewalk closure, 2–3 A-frames will usually suffice unless the closure runs more than 100 feet. The ',
      h('a', { href: '/tools/cone-taper-calculator' }, 'SiteMapPlanner'),
      ' estimates the count from the road geometry.',
    ),

    h('h2', null, '4. Should I buy plastic or steel?'),
    h(
      'p',
      null,
      'Plastic (high-density polyethylene) is lighter, cheaper, will not rust, and is what nearly all MUTCD Type I/II/III barricades are made of today. Steel is for crowd-control / bike-rack barriers used at events and pedestrian queuing — heavier, more durable, and harder to move (good or bad depending on whether you want unauthorized people moving them).',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Road work / traffic channelization → plastic.'), ' Lightweight, MUTCD-compliant, cheaper.'),
      h('li', null, h('strong', null, 'Crowd control / events → steel.'), ' Heavier, locks together, harder to displace.'),
      h('li', null, h('strong', null, 'Crash protection → a crash-tested barrier.'), ' Ask for the test level and acceptance letter for the exact model.'),
    ),
    h(
      'p',
      null,
      'See the ',
      h('a', { href: '/blog/plastic-barricades-pillar-guide' }, 'plastic barricades pillar guide'),
      ' and ',
      h('a', { href: '/blog/metal-barricades-buying-guide' }, 'metal barricades buying guide'),
      ' for a deeper material comparison.',
    ),

    h('h2', null, '5. What does a Type I, II, or III barricade actually look like?'),
    h(
      'p',
      null,
      'The MUTCD defines three barricade types based on rail count and rail size:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Type I: '), 'one horizontal rail with diagonal orange/white stripes. ~24" tall. For low-speed, short-duration work.'),
      h('li', null, h('strong', null, 'Type II: '), 'two horizontal rails, same striping. Better visibility for longer roads.'),
      h('li', null, h('strong', null, 'Type III: '), 'three horizontal rails, much wider (~8 ft). Used for full road closures with ROAD CLOSED, DETOUR, or similar legend boards.'),
    ),
    h(
      'p',
      null,
      'For the practical differences, see ',
      h('a', { href: '/blog/type-iii-barricade-vs-type-i-type-ii' }, 'Type III barricade vs. Type I and II'),
      '.',
    ),

    h('h2', null, '6. What drives the cost of a traffic barricade?'),
    h(
      'p',
      null,
      'These are the details that move the number:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Type: '), 'A-frame, Type I, Type II, Type III, steel crowd-control, water-filled, or concrete.'),
      h('li', null, h('strong', null, 'Quantity: '), 'the per-unit cost usually depends on the order size.'),
      h('li', null, h('strong', null, 'Ballast: '), 'steel feet are often a separate item.'),
      h('li', null, h('strong', null, 'Legend boards: '), 'typically a separate item from the barricade.'),
    ),

    h('h2', null, '7. Do barricades need reflective sheeting?'),
    h(
      'p',
      null,
      'Yes — on any roadway barricade. The MUTCD calls for orange and white retroreflective stripes so the barricade is visible to oncoming drivers at night. Check the project spec for the ASTM sheeting type. Check that the stripes are heat-bonded or factory-applied, not stick-on tape. Stick-on tape peels within a season.',
    ),

    h('h2', null, '8. Do I need to weight the barricades?'),
    h(
      'p',
      null,
      'A-frame and Type I plastic barricades have hollow bases and need to be weighted to stay in place when wind or passing vehicles hit them. Standard weighting:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'Sand-fill (most common) — fill the hollow base on site.'),
      h('li', null, 'Sandbag drape over the bottom rail.'),
      h('li', null, 'Steel feet (often a separate item).'),
    ),
    h(
      'p',
      null,
      'Type III barricades typically have wide-footprint bases and rarely need additional weight, except in very-high-wind locations like bridge decks.',
    ),

    h('h2', null, '9. What barricade do I need for a pedestrian closure?'),
    h(
      'p',
      null,
      'For sidewalk or pedestrian path closures, use A-frame barricades or dedicated ',
      h('a', { href: '/blog/pedestrian-barriers-guide' }, 'pedestrian barriers'),
      ' rather than Type I/II road barricades. Reasons: pedestrian barriers are at a height that wheelchairs and walkers can see and bump into safely, and they typically include a continuous mesh or panel that prevents anyone (especially kids) from stepping under the rail into the work zone.',
    ),

    h('h2', null, '10. What is the biggest mistake people make with traffic barricades?'),
    h(
      'p',
      null,
      'Three are tied for first place: (a) buying Type I barricades when the job requires Type III, (b) leaving the barricades unweighted so the first wind blast knocks them over, and (c) using channelizing barricades on a job that actually requires a crash-tested barrier. If you are not sure which type fits your job, check the traffic control plan or ask the agency that controls the road before ordering.',
    ),
  ),
  faqs: [
    {
      q: 'What is the most basic traffic barricade that\'s still MUTCD-compliant?',
      a: 'A Type I barricade: one rail 8 to 12 inches wide and at least 24 inches long, with orange and white retroreflective stripes at 45 degrees (MUTCD Section 6K.07, 11th edition). It suits short-duration work on low-speed roads. Check the project spec for the sheeting type.',
    },
    {
      q: 'Can I use crowd-control barriers on a road closure?',
      a: 'Steel crowd-control barriers (bike-rack style) are for pedestrian queuing, not vehicular traffic. They are not MUTCD-compliant channelizing devices for roadways. Use plastic Type I/II/III barricades instead.',
    },
    {
      q: 'How long do plastic traffic barricades last?',
      a: 'There is no set number of years. Sun, storage and handling decide it. Replace or repair a unit when the plastic is cracked, the legs do not lock, or the stripes are faded, torn or dull at night. Store under cover when possible.',
    },
    {
      q: 'Can traffic barricades stop a vehicle?',
      a: 'No. Plastic barricades are channelizing devices — they communicate and guide. They will not stop a moving vehicle. Most water-filled units do not stop vehicles either. If you need crash protection, use a specific model that was crash-tested, installed exactly as tested, and get its acceptance letter.',
    },
    {
      q: 'Do traffic barricades come with the legend boards (ROAD CLOSED, DETOUR, etc.) included?',
      a: 'Some Type III barricades ship with a blank top rail; legend boards are typically a separate SKU that varies by size and message. Confirm with the supplier before ordering.',
    },
  ],
  relatedProducts: [
    { label: 'Traffic Barricades', path: '/barricades' },
    { label: 'Pedestrian Barriers', path: '/crowd-control-barricades' },
    { label: 'Water-Filled Barriers', path: '/water-filled-barriers' },
  ],
  relatedArticles: [
    'traffic-barricades-pillar-guide',
    'type-iii-barricade-vs-type-i-type-ii',
    'temporary-barricade-guide',
  ],
}
