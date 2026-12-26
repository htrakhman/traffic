import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "traffic signs for sale" (~5,000/mo, High comp, $5.32 bid).
 * Commercial buyer's-guide angle - sign types, MUTCD letter codes,
 * sheeting grades, mounting options, and what NJ contractors should
 * actually buy.
 */
export const articleTrafficSignsForSaleBuyingGuide: Article = {
  slug: 'traffic-signs-for-sale-buying-guide',
  title: 'Traffic Signs for Sale: Types, MUTCD Codes, and What to Buy (2026)',
  excerpt:
    'Buying traffic signs for road work, private property, or events? Here is the contractor buying guide - sign categories, MUTCD letter codes, reflective sheeting grades, and a starter kit for typical jobs.',
  metaDescription:
    'Traffic signs for sale - regulatory, warning, work-zone, and guide signs explained. MUTCD codes, sheeting grades (Type IV/V), sign stands, and what goes in a starter kit.',
  primaryKeyword: 'traffic signs for sale',
  secondaryKeywords: [
    'road signs for sale',
    'work zone signs for sale',
    'mutcd traffic signs',
    'reflective traffic signs',
    'construction signs for sale',
    'buy traffic signs',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-05',
  readMinutes: 8,
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      'Traffic signs for sale fall into five categories - ',
      h('strong', null, 'regulatory, warning, work-zone, guide, and school/specialty'),
      '. Within each category, signs vary by size (24"-48"), material (aluminum vs roll-up vinyl), and reflective sheeting grade (Type I through Type V). Below: what each category covers, what contractors actually buy, and what goes in a complete sign kit.',
    ),

    h('h2', null, 'The five sign categories'),
    h('h3', null, '1. Regulatory signs (R-codes)'),
    h(
      'p',
      null,
      'Regulatory signs tell drivers what they MUST do. Black on white, white on red, or other prescribed combos per the MUTCD. Common contractor purchases:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'R1-1 STOP: '), '30" octagon in Type IV.'),
      h('li', null, h('strong', null, 'R2-1 SPEED LIMIT: '), '24"x30" rectangle.'),
      h('li', null, h('strong', null, 'R3-2 NO LEFT TURN: '), '24"x24".'),
      h('li', null, h('strong', null, 'R5-1 DO NOT ENTER: '), '30"x30".'),
    ),

    h('h3', null, '2. Warning signs (W-codes)'),
    h(
      'p',
      null,
      'Warning signs alert drivers to conditions ahead. Black on yellow diamond. Common buys:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'W1-X CURVE / TURN: '), '30"x30" diamond.'),
      h('li', null, h('strong', null, 'W11-1 BICYCLE: '), '30"x30".'),
      h('li', null, h('strong', null, 'W11-2 PEDESTRIAN: '), '30"x30".'),
      h('li', null, h('strong', null, 'W14-1 DEAD END: '), '30"x30".'),
      h('li', null, h('strong', null, 'W15-1 PLAYGROUND: '), '30"x30".'),
    ),

    h('h3', null, '3. Work-zone signs (W20-series)'),
    h(
      'p',
      null,
      'The contractor staple. Black on orange, used to set up the temporary traffic control around any active work zone:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'W20-1 ROAD WORK AHEAD: '), '48"x48" diamond, rigid or roll-up.'),
      h('li', null, h('strong', null, 'W20-3 ROAD WORK X FT: '), '48"x48", rigid or roll-up.'),
      h('li', null, h('strong', null, 'W20-5 LANE ENDS: '), '48"x48".'),
      h('li', null, h('strong', null, 'W20-7 FLAGGER (symbol): '), '48"x48".'),
      h('li', null, h('strong', null, 'W21-1a WORKERS AHEAD: '), '48"x48".'),
    ),

    h('h3', null, '4. Guide signs (D, M, J series)'),
    h(
      'p',
      null,
      'Direction, distance, and route information. Less common as contractor purchases - usually owned by state DOTs or municipalities.',
    ),

    h('h3', null, '5. School and specialty'),
    h(
      'p',
      null,
      'School-zone signs (S-series, fluorescent yellow-green), pedestrian-crossing signs, parking-lot signs, no-trespassing, and OSHA workplace signs.',
    ),

    h('h2', null, 'Rigid aluminum vs roll-up vinyl'),
    h(
      'p',
      null,
      'Two construction types dominate the contractor sign market:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Rigid aluminum (.080" or .063" gauge): '), 'permanent or semi-permanent installation. Lasts 7-10 years if Type IV+ sheeting. The right buy for installed signs (parking lots, private roads, permanent regulatory).'),
      h('li', null, h('strong', null, 'Roll-up vinyl (with fiberglass ribs): '), 'temporary work-zone use. Folds into a backpack-size case, deploys on a spring frame in 30 seconds. Typical lifespan 1-3 seasons depending on UV exposure and how rough the crew is.'),
    ),
    h(
      'p',
      null,
      'For active road-work crews, roll-up is the right buy for W20-series and W21-series signs. Rigid aluminum is the right buy for anything that stays installed.',
    ),

    h('h2', null, 'Reflective sheeting - what grade do you need?'),
    h(
      'p',
      null,
      'ASTM D4956 grades reflective sheeting from Type I (engineering) to Type IX (super high-intensity diamond). For contractor work:',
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
          h('tr', null, h('th', { className: 'text-left p-2 border-b' }, 'Sheeting'), h('th', { className: 'text-left p-2 border-b' }, 'Use case'), h('th', { className: 'text-left p-2 border-b' }, 'Lifespan')),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Type I (Engineering)'), h('td', { className: 'p-2' }, 'Private property, parking lot'), h('td', { className: 'p-2' }, '5-7 yr')),
          h('tr', null, h('td', { className: 'p-2' }, 'Type III (HIP)'), h('td', { className: 'p-2' }, 'Local-road regulatory'), h('td', { className: 'p-2' }, '7-10 yr')),
          h('tr', null, h('td', { className: 'p-2' }, 'Type IV (HIP+)'), h('td', { className: 'p-2' }, 'Work-zone signs'), h('td', { className: 'p-2' }, '10-12 yr')),
          h('tr', null, h('td', { className: 'p-2' }, 'Type IX (prismatic)'), h('td', { className: 'p-2' }, 'Freeway'), h('td', { className: 'p-2' }, '10-15 yr')),
        ),
      ),
    ),
    h('p', null, 'For roll-up vinyl work-zone signs, Type IV is a common choice. Some specs name a different type, so check the contract docs before mobilizing.'),

    h('h2', null, 'Sign stands and mounting'),
    h(
      'p',
      null,
      'A sign without a stand is just a piece of aluminum. Common mounting options:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Spring-base portable stand: '), 'The work-zone standard. Folds flat, sets up in 60 seconds, springs back if hit by truck wash.'),
      h('li', null, h('strong', null, 'Heavy-duty cone-mount: '), 'Lets you mount a sign on top of a 28" or 36" cone. Useful for taper heads.'),
      h('li', null, h('strong', null, 'Permanent post (U-channel): '), '8 ft posts. The right install for permanent regulatory signs.'),
      h('li', null, h('strong', null, 'Sandbag-base portable: '), 'Fold-flat A-frame for low-speed parking-lot use.'),
    ),

    h('h2', null, 'A typical contractor sign kit'),
    h(
      'p',
      null,
      'For a 2-truck road-work crew, a starter sign kit looks like:',
    ),
    h(
      'ul',
      null,
      h('li', null, '4x ROAD WORK AHEAD (W20-1) roll-up, 48"x48", Type IV.'),
      h('li', null, '2x FLAGGER (W20-7) roll-up, 48"x48", Type IV.'),
      h('li', null, '2x WORKERS AHEAD (W21-1a) roll-up, 48"x48", Type IV.'),
      h('li', null, '2x LANE ENDS (W20-5) roll-up, 48"x48", Type IV.'),
      h('li', null, '8x spring-base portable sign stands.'),
      h('li', null, '4x cone-mount sign brackets for taper heads.'),
    ),

    h('h2', null, 'When to buy custom-printed signs'),
    h(
      'p',
      null,
      'Custom signs (your company name, project number, special instructions, multilingual text) take longer to get than standard signs, so ask for the lead time early. Buy custom when:',
    ),
    h(
      'ul',
      null,
      h('li', null, 'You\'re running a long-duration project where the same custom message will be redeployed.'),
      h('li', null, 'A municipal or state DOT engineer has spec\'d a non-standard message.'),
      h('li', null, 'You want company branding on private-job signs (parking lots, security gates).'),
    ),
    h(
      'p',
      null,
      'For everything else, MUTCD-standard signs are available faster and acceptable to inspectors.',
    ),
  ),
  faqs: [
    {
      q: 'Can I buy traffic signs at a hardware store?',
      a: 'Usually not for MUTCD-compliant work. Hardware stores carry only a handful of generic signs without the right reflective sheeting. Wherever you buy, check the MUTCD sign code, size, and sheeting grade first.',
    },
    {
      q: 'What affects the cost of a traffic sign?',
      a: 'Sign size, material (rigid aluminum or roll-up vinyl), reflective sheeting grade, and whether the message is a standard MUTCD design or a custom print. Give each supplier the same sign codes and quantities so the quotes are comparable.',
    },
    {
      q: 'What is the difference between Type IV and Type V reflective sheeting?',
      a: 'Type IV (high-intensity prismatic) is a common choice for work-zone and roadside signs. ASTM D4956 defines each type by its own performance tables, so a higher number does not simply mean brighter. Buy the type the project spec names, and check it on the supplier data sheet.',
    },
    {
      q: 'Are roll-up signs as good as rigid aluminum?',
      a: 'For work-zone use, yes. Roll-up vinyl signs with fiberglass ribs deploy in 30 seconds and pack into a backpack case, so they are the right tool for crews that set up and strike daily. Rigid aluminum is the right tool for permanent installation - parking lots, private roads, gated communities.',
    },
    {
      q: 'Can I buy custom-printed traffic signs?',
      a: 'Yes. Many traffic-control suppliers offer custom prints. Ask for the lead time before you order. Custom is worth it for long-duration projects or when an engineer has specd a non-standard message; for everyday work, MUTCD-standard signs are faster.',
    },
    {
      q: 'Do I need a permit to put up traffic signs?',
      a: 'On private property, no. On a public road, yes - any temporary traffic-control deployment on a state or local road usually requires a road-opening permit and an MUTCD-compliant TTC plan. Permanent regulatory signs are owned and installed by state DOTs or municipal public-works departments only.',
    },
  ],
  relatedProducts: [
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Arrow Boards', path: '/arrow-boards' },
  ],
  relatedArticles: [
    'traffic-control-signs-mutcd-guide',
    'pedestrian-crossing-signs-mutcd-guide',
    'highway-cones-guide',
  ],
}
