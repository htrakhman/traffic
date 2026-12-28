import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Article — "How Many Traffic Cones Do You Actually Need for a Lane Closure?"
 * Targets "how many cones for lane closure" (~1,200/mo, Low-Med comp)
 * Secondary: "MUTCD cone spacing", "NJ lane closure requirements",
 *             "taper length for cones", "work zone cone count"
 * AEO wedge: first 100 words contain the direct answer AI engines quote.
 */
export const articleHowManyConesForLaneClosure: Article = {
  slug: 'how-many-cones-for-lane-closure',
  title: 'How Many Traffic Cones Do You Actually Need for a Lane Closure? (MUTCD Guide)',
  excerpt:
    'For a typical single-lane closure on a 40 mph road you need roughly 20–30 cones. Here\'s the MUTCD formula, worked examples for 25–55 mph roads, nighttime rules, and when to go above the minimum.',
  metaDescription:
    'Exact cone count for a lane closure using the MUTCD formula. Worked examples for 25–55 mph roads, nighttime rules, and when to go above the minimum.',
  primaryKeyword: 'how many cones for lane closure',
  secondaryKeywords: [
    'MUTCD cone spacing',
    'lane closure requirements',
    'taper length for cones',
    'work zone cone count',
    'how many traffic cones do I need',
    'lane closure cone spacing',
  ],
  targetVolume: 1200,
  datePublished: '2026-04-25',
  dateModified: '2026-12-27',
  readMinutes: 8,
  heroImage: '/photos/blog/how-many-cones-for-lane-closure.webp',
  heroAlt: 'Line of orange and white cones set one behind another on a road',
  body: h(
    Fragment,
    null,
    // AEO answer span — first 100 words, direct answer AI engines quote
    h(
      'p',
      { className: 'lead' },
      'For a typical single-lane closure on a 40 mph road, you need roughly ',
      h('strong', null, '20–30 cones'),
      ' with spares: a taper of 9 cones spaced 40 ft apart, plus cones through the buffer and work area at roughly 80 ft spacing. The exact count depends on your road\'s speed limit, lane width, and how long the closure runs. Here\'s how to work it out for your specific job — with real examples.',
    ),

    h('h2', null, 'The MUTCD formula everyone uses'),
    h(
      'p',
      null,
      'The federal ',
      h('em', null, 'Manual on Uniform Traffic Control Devices'),
      ' (MUTCD) gives you two formulas for taper length. ',
      h('strong', null, 'Taper length (L)'),
      ' is the distance over which you transition traffic out of the lane — the diagonal section of cones before the lane is fully closed.',
    ),
    h(
      'p',
      null,
      h('strong', null, 'For roads 40 mph and under:'),
      ' L = (W × S²) ÷ 60',
    ),
    h(
      'p',
      null,
      h('strong', null, 'For roads 45 mph and above:'),
      ' L = W × S',
    ),
    h(
      'p',
      null,
      'Where W = lane width in feet (typically 10–12 ft) and S = posted speed limit in mph.',
    ),
    h(
      'p',
      null,
      'Once you have L, set the spacing. MUTCD guidance (Section 6K.01, 11th edition) is that taper spacing in feet should be ',
      h('strong', null, 'no more than the speed limit in mph'),
      '. Divide L by that spacing and add one cone for the start. Through the buffer zone and activity area, spacing can go up to ',
      h('strong', null, '2× the speed limit in feet'),
      '. Your traffic control plan (TCP) preparer will base the plan on the same formula.',
    ),

    h('h2', null, 'Worked example: a 40 mph road closure'),
    h(
      'p',
      null,
      'Let\'s walk through a common scenario: a standard arterial road with a 12-foot lane and a 40 mph speed limit.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Taper length:'), ' L = (12 × 40²) ÷ 60 = 320 ft'),
      h('li', null, h('strong', null, 'Cone spacing in taper:'), ' no more than 40 ft on a 40 mph road'),
      h('li', null, h('strong', null, 'Taper cones:'), ' 320 ft ÷ 40 ft = 8 spaces, so 9 cones'),
      h('li', null, h('strong', null, 'Buffer + 500-ft work zone:'), ' 600 ft at 80 ft spacing = 8 cones'),
      h('li', null, h('strong', null, 'Total minimum:'), ' 17 cones. Add 25% spare → bring 22 on site.'),
    ),
    h(
      'p',
      null,
      'That 22-cone number is your floor. In practice, bring 25–28 to account for cones knocked over by traffic or needed to redirect pedestrians.',
    ),

    h('h2', null, 'Cone count by speed limit — quick reference'),
    h(
      'p',
      null,
      'The table below uses a standard 12-foot lane width, a 100-foot buffer, and a 500-foot work zone, with cones at the widest spacing the MUTCD guidance gives. Scale the work zone column for longer or shorter jobs.',
    ),
    h(
      'div',
      { className: 'overflow-x-auto' },
      h(
        'table',
        null,
        h(
          'thead',
          null,
          h(
            'tr',
            null,
            h('th', null, 'Speed limit'),
            h('th', null, 'Taper length'),
            h('th', null, 'Max taper spacing'),
            h('th', null, 'Taper cones'),
            h('th', null, 'Buffer + work zone cones'),
            h('th', null, 'Total'),
            h('th', null, 'Bring (with 25% spare)'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', null, '25 mph'), h('td', null, '125 ft'), h('td', null, '25 ft'), h('td', null, '6'), h('td', null, '12'), h('td', null, '18'), h('td', null, '23')),
          h('tr', null, h('td', null, '35 mph'), h('td', null, '245 ft'), h('td', null, '35 ft'), h('td', null, '8'), h('td', null, '9'), h('td', null, '17'), h('td', null, '22')),
          h('tr', null, h('td', null, '40 mph'), h('td', null, '320 ft'), h('td', null, '40 ft'), h('td', null, '9'), h('td', null, '8'), h('td', null, '17'), h('td', null, '22')),
          h('tr', null, h('td', null, '45 mph'), h('td', null, '540 ft'), h('td', null, '45 ft'), h('td', null, '13'), h('td', null, '7'), h('td', null, '20'), h('td', null, '25')),
          h('tr', null, h('td', null, '55 mph'), h('td', null, '660 ft'), h('td', null, '55 ft'), h('td', null, '13'), h('td', null, '6'), h('td', null, '19'), h('td', null, '24')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'Counter-intuitive takeaway: higher-speed roads use ',
      h('em', null, 'fewer cones through the work area'),
      ' because the maximum spacing grows with speed. The taper goes the other way: it is much longer at 45 mph and above, so it needs more cones. The totals end up close at every speed.',
    ),

    h('h2', null, 'When you need more than the minimum'),
    h(
      'p',
      null,
      'The MUTCD numbers are a floor. Several common conditions call for more.',
    ),
    h('h3', null, 'Nighttime work'),
    h(
      'p',
      null,
      'Under MUTCD Section 6K.03 (11th edition), cones used at night on any road must be at least ',
      h('strong', null, '28 inches tall and retroreflective or lighted'),
      '. On 28 to 36 inch cones, that means a 6-inch white band near the top and a 4-inch white band below it. 18-inch cones are for daytime work on low-speed roads only. The MUTCD does not require 36-inch cones at night, but many crews choose them and some project specs do.',
    ),
    h('h3', null, 'Curves and limited sight lines'),
    h(
      'p',
      null,
      'When the taper or work zone goes around a bend, tighten spacing. Rule of thumb: if a driver rounding the curve has less than a 500-ft sight line to the first cone, halve your normal spacing.',
    ),
    h('h3', null, 'High-volume roads'),
    h(
      'p',
      null,
      'On roads above ~15,000 AADT, double up the first and last cones in the taper. Also a good call when trucks make up a large share of traffic — they run wide.',
    ),
    h('h3', null, 'Adjacent pedestrian channels'),
    h(
      'p',
      null,
      'If your closure forces pedestrians near the work zone, you need a continuous channelized path separating foot traffic from equipment. Count those cones separately from your lane-closure total.',
    ),

    h('h2', null, 'What your state and town can add to the MUTCD'),
    h(
      'p',
      null,
      'The MUTCD is the national baseline. Check these before you finalize the count:',
    ),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Municipal permits.'),
        ' A town may ask for more notice and more signing than the MUTCD minimum. Read the permit, since it can specify the traffic control plan elements for your road class.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Overnight closures on state highways.'),
        ' Ask the agency that maintains the road whether the closure needs pre-approval, a TCP stamped by a licensed engineer, or a specific cone count and type.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'State DOT contracts.'),
        ' If you\'re a sub on a DOT contract, your TCP must meet the specifications in that contract, not just the federal MUTCD. Check your state DOT\'s standard for the current version.',
      ),
    ),

    h('h2', null, 'Which cone sizes meet the MUTCD?'),
    h('p', null, 'Not all cones are equal. Check size, reflective bands, and cone weight. The MUTCD sets the first two; cone weight is a practical choice.'),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, '18-inch cones'),
        ' — Parking lots, event management, and pedestrian guidance. The MUTCD also allows them for daytime work on low-speed roads (40 mph and below).',
      ),
      h(
        'li',
        null,
        h('strong', null, '28-inch cones (about 7 lb total)'),
        ' — They meet the MUTCD minimum height at any speed, day or night. For night work, look for the 6-inch and 4-inch white bands. This is a common choice for typical jobs.',
      ),
      h(
        'li',
        null,
        h('strong', null, '36-inch cones (about 10 lb total)'),
        ' — Not required by the MUTCD at any speed, but many crews choose them for highway closures because drivers see them sooner. The heavier base also holds up better in truck wash. Some project specs call for them.',
      ),
    ),
    h(
      'p',
      null,
      'Quick check: shine a flashlight at the bands before a night job. If they look dull next to a new cone, swap the cone out. ',
    ),

    h('h2', null, 'The math you actually use on-site'),
    h(
      'p',
      null,
      'When you\'re setting up with 15 minutes to go and no MUTCD in the truck, here\'s the thumb-rule version:',
    ),
    h(
      'div',
      { className: 'overflow-x-auto' },
      h(
        'table',
        null,
        h(
          'thead',
          null,
          h('tr', null, h('th', null, 'Speed limit'), h('th', null, 'Taper cones'), h('th', null, 'Work zone spacing')),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', null, '25–30 mph'), h('td', null, '6–7'), h('td', null, '50–60 ft apart or closer')),
          h('tr', null, h('td', null, '35–40 mph'), h('td', null, '8–9'), h('td', null, '70–80 ft apart or closer')),
          h('tr', null, h('td', null, '45–50 mph'), h('td', null, '13'), h('td', null, '90–100 ft apart or closer')),
          h('tr', null, h('td', null, '55+ mph'), h('td', null, '13'), h('td', null, '110 ft apart or closer')),
        ),
      ),
    ),
    h(
      'p',
      null,
      '"When in doubt, add 20%" exists for a reason: cones get knocked over, repositioned mid-job, or borrowed by another crew. Starting 20–25% above the minimum means the closure stays intact without a re-supply run.',
    ),
    h(
      'p',
      null,
      'Best on-site habit: ',
      h('strong', null, 'pace your spacing before you drop cones'),
      '. Walk the taper, place a chalk mark or stick at each interval, then set cones. Takes 3 minutes and eliminates the accordion effect where your first five are perfect and the last five bunch up at the work area.',
    ),

    h('h2', null, 'Planning the full setup'),
    h(
      'p',
      null,
      'If the cone count is only part of the puzzle — you also need to figure out sign placement, arrow board positioning, or the full MUTCD-compliant layout — use the ',
      h('a', { href: '/tools/cone-taper-calculator' }, 'SiteMapPlanner'),
      '. Enter your road type, speed limit, and closure length and it gives you a gear checklist and work zone diagram.',
    ),
  ),
  faqs: [
    {
      q: 'How far apart should traffic cones be in a work zone?',
      a: 'MUTCD guidance (Section 6K.01, 11th edition) is no more than the speed limit in feet in the taper, and no more than twice the speed limit in feet along the buffer and activity area. On a 40 mph road, that is 40 ft in the taper and 80 ft past it. Tighter spacing is fine.',
    },
    {
      q: 'Do I need bigger cones at night?',
      a: 'Only if you use 18-inch cones by day. At night the MUTCD minimum is 28 inches on any road, and the cones must be retroreflective or lighted. It does not require 36-inch cones, though some project specs do.',
    },
    {
      q: 'What is the minimum taper length on a 25 mph road?',
      a: 'On a 25 mph road with a standard 12-ft lane: L = (12 × 625) ÷ 60 = 125 ft. At no more than 25 ft spacing, that is 6 cones. Always cross-check against your municipal permit, which sometimes exceeds the federal minimum.',
    },
    {
      q: 'Can I mix 18-inch and 28-inch cones in the same work zone?',
      a: 'It is better to keep one size. On a high-speed road or at night, every cone must be at least 28 inches tall, so 18-inch cones cannot fill gaps there. A uniform line is also easier for drivers to follow.',
    },
    {
      q: 'How many spare cones should I bring on a job?',
      a: 'Add 25% to your calculated minimum. On a job requiring 20 cones, bring 25. Cones get knocked over, repositioned, or borrowed mid-job.',
    },
  ],
  relatedProducts: [
    { label: 'Cones & Channelizers', path: '/traffic-cones-for-sale' },
    { label: '28" Traffic Cone (7 lb)', path: '/traffic-cones-for-sale' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Arrow Boards', path: '/arrow-boards' },
  ],
  relatedArticles: [
    'uniform-traffic-control-devices-mutcd-guide',
  ],
}
