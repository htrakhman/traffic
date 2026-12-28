import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * PILLAR — Targets "barricades" (50K/mo, CI=83).
 * Head-category pillar absorbing "traffic barricades" (5K), "construction barricades",
 * "street barricades", "road barricades". Distinct from type-iii-barricade (type-comparison).
 */
export const articleBarricadesTypesUsesGuide: Article = {
  slug: 'barricades-types-uses-guide',
  title: 'Barricades: Types, Uses, and How to Pick the Right One',
  excerpt:
    'Barricades come in five families — Type I, Type II, Type III, water-filled, and pedestrian — each one solving a different MUTCD problem. Here is the working contractor reference.',
  metaDescription:
    'Barricades explained: five families (Type I, II, III, water-filled, pedestrian), MUTCD Section 6K.07 rules, when to use each, sizing rules, and how to order the right barricade.',
  primaryKeyword: 'barricades',
  secondaryKeywords: [
    'traffic barricades',
    'construction barricades',
    'street barricades',
    'road barricades',
    'types of barricades',
    'barricade types',
    'work zone barricades',
    'barricade vs barrier',
  ],
  targetVolume: 50000,
  datePublished: '2026-04-27',
  dateModified: '2026-12-27',
  readMinutes: 11,
  heroImage: '/photos/blog/barricades-types-uses-guide.webp',
  heroAlt: 'Red and white barricade panels stacked together on a city street',
  body: h(
    Fragment,
    null,

    h(
      'p',
      { className: 'lead' },
      'Barricades are portable devices used to warn motorists, route pedestrians, and close roads to traffic. The federal MUTCD (Section 6K.07) recognizes three types, Type I, Type II, and Type III, told apart mainly by the number of horizontal rails. Two adjacent device classes, water-filled plastic units and pedestrian barricades, round out the working set most contractors use. Each family solves a distinct problem: short-duration channelization, more visible channelization, full road closure, a continuous guiding line, or pedestrian routing.',
    ),

    h('h2', null, 'What is a barricade, and how is it different from a barrier?'),
    h(
      'p',
      null,
      'A barricade is a discrete device, placed at intervals, that warns motorists and guides traffic by what they see. A barrier is a continuous run that has been crash tested to contain or redirect a vehicle. Concrete and steel barrier are the common examples. Most plastic units, filled or empty, are channelizing devices and not barriers, even when they are shaped like one. The wording matters: a plan that says "channelization with Type III barricades" calls for barricades, and a plan that says "positive protection with longitudinal barrier" calls for a tested barrier system. Do not substitute one for the other.',
    ),
    h(
      'p',
      null,
      'The visual cue is also distinct. A Type III barricade has three orange-and-white horizontal rails on light frames at roughly 60 inches tall and is visually clearly an "obstruction in the road." A jersey barrier is a continuous gray or white concrete wall the same length as the closure. Drivers respond to them differently — the barricade tells the driver to slow and steer; the barrier tells the driver the lane is gone.',
    ),

    h('h2', null, 'What are the five main barricade families?'),
    h(
      'p',
      null,
      'Five barricade types cover almost every contractor use case. The differences are summarized below. The rail and stripe rules for Type I, II, and III are in MUTCD Section 6K.07. Heights shown are typical product heights.',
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
            h('th', null, 'Barricade Type'),
            h('th', null, 'Rails'),
            h('th', null, 'Height'),
            h('th', null, 'Typical Use'),
            h('th', null, 'MUTCD Reference'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            null,
            h('td', null, 'Type I'),
            h('td', null, '1'),
            h('td', null, '36 in'),
            h('td', null, 'Short-duration daytime channelization on low-speed roads'),
            h('td', null, 'Section 6K.07'),
          ),
          h(
            'tr',
            null,
            h('td', null, 'Type II'),
            h('td', null, '2'),
            h('td', null, '36 in'),
            h('td', null, 'Channelization with extra visibility, low-to-mid speed'),
            h('td', null, 'Section 6K.07'),
          ),
          h(
            'tr',
            null,
            h('td', null, 'Type III'),
            h('td', null, '3'),
            h('td', null, '60+ in'),
            h('td', null, 'Full road closures, detours, hazardous areas'),
            h('td', null, 'Section 6K.07'),
          ),
          h(
            'tr',
            null,
            h('td', null, 'Water-Filled Plastic'),
            h('td', null, 'Continuous'),
            h('td', null, '32–42 in'),
            h('td', null, 'Continuous line for vehicles or pedestrians (not crash protection)'),
            h('td', null, 'Section 6K.10'),
          ),
          h(
            'tr',
            null,
            h('td', null, 'Pedestrian Barricade'),
            h('td', null, 'Mesh / panel'),
            h('td', null, '36–42 in'),
            h('td', null, 'Sidewalk diversions, event crowd routing'),
            h('td', null, 'Part 6 (pedestrian devices)'),
          ),
        ),
      ),
    ),
    h(
      'p',
      null,
      'Type I and Type II look alike: orange and white reflective rails on light folding A-frame supports. The second rail on a Type II gives drivers more to see, and the MUTCD points to Type II or Type III on high-speed roads. Type III is a different category of device. Its three rails and tall profile make it the device that should be used to close a road.',
    ),

    h('h2', null, 'When does each barricade type actually go in?'),
    h(
      'p',
      null,
      'A short-duration daytime utility patch on a 30 mph residential street usually uses Type I barricades to channelize, paired with a ',
      'ROAD WORK AHEAD sign',
      ' upstream. A multi-day water-line repair on a 40 mph collector steps up to ',
      h('a', { href: '/barricades' }, 'Type II barricades'),
      ' for the longer visibility profile, with ',
      'Type B flashing warning lights',
      ' on the lead barricades at night if the traffic control plan calls for them. A full road closure for a bridge inspection or a pavement panel replacement uses ',
      'Type III barricades',
      ' across the entire roadway with a DETOUR sign sequence. A pedestrian sidewalk diversion uses ',
      'pedestrian barricades',
      ' or interlocking water-filled pedestrian panels.',
    ),
    h(
      'p',
      null,
      'To shield workers or contain an errant vehicle, the device class is barriers, not barricades. Most water-filled plastic units are channelizing devices. They guide drivers and pedestrians, and they do not stop vehicles or protect workers. Only a specific model that was tested under MASH (or NCHRP 350 for older hardware), and that is installed exactly as tested, may serve as a barrier, and only up to its tested level. Get the test level and acceptance letter for the exact model.',
    ),

    h('h2', null, 'What MUTCD and crashworthiness standards apply?'),
    h(
      'p',
      null,
      'MUTCD Section 6K.07 covers Type I, II, and III barricades: rails 8 to 12 inches wide, at least 24 inches long on Type I and II and at least 48 inches long on Type III, with 6-inch orange and white stripes at 45 degrees (4-inch stripes are allowed on rails under 36 inches long). Section 6K.10 covers longitudinal channelizing devices, the category most water-filled plastic units fall into. It says they should not shield obstacles or protect workers unless they have been tested and accepted as a barrier. The federal manual, edition status, and state supplements are published online by FHWA through the ',
      h(
        'a',
        {
          href: 'https://mutcd.fhwa.dot.gov/',
          target: '_blank',
          rel: 'noopener noreferrer',
        },
        'MUTCD Knowledge Center',
      ),
      '.',
    ),
    h(
      'p',
      null,
      'Crash testing for work-zone hardware follows AASHTO\'s Manual for Assessing Safety Hardware (MASH), with NCHRP 350 for older hardware. Results belong to the exact model as tested, not to a barricade type, so ask for the test level and acceptance letter for each model. Check the project spec for what must be on file.',
    ),

    h('h2', null, 'How do I size a barricade run?'),
    h(
      'p',
      null,
      'Two numbers drive the count: the run length and the device spacing. MUTCD Section 6K.01 gives the same guidance for barricades as for cones and drums: in feet, no more than the speed limit in mph in a taper, and no more than twice the speed limit along a tangent. At 45 mph that is up to 45 ft in the taper and up to 90 ft on the tangent. For a full road closure, use enough Type III barricades to cover the roadway, with more at each turn of the detour route if the plan shows them.',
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
            h('th', null, 'Application'),
            h('th', null, 'Barricade Type'),
            h('th', null, 'Spacing / Quantity'),
            h('th', null, 'Warning Lights'),
          ),
        ),
        h(
          'tbody',
          null,
          h(
            'tr',
            null,
            h('td', null, 'Daytime channelization, 25–35 mph'),
            h('td', null, 'Type I'),
            h('td', null, 'Up to 50–70 ft tangent'),
            h('td', null, 'Check the plan'),
          ),
          h(
            'tr',
            null,
            h('td', null, 'Daytime/nighttime, 35–45 mph'),
            h('td', null, 'Type II'),
            h('td', null, 'Up to 70–90 ft tangent'),
            h('td', null, 'Check the plan'),
          ),
          h(
            'tr',
            null,
            h('td', null, 'Full road closure'),
            h('td', null, 'Type III'),
            h('td', null, '3–5 across lane width'),
            h('td', null, 'Check the plan'),
          ),
          h(
            'tr',
            null,
            h('td', null, 'Pedestrian sidewalk diversion'),
            h('td', null, 'Pedestrian / water-filled'),
            h('td', null, 'Continuous run, no gap > 6 in'),
            h('td', null, 'Check the plan'),
          ),
        ),
      ),
    ),

    h('h2', null, 'How long do barricades last in continuous use?'),
    h(
      'p',
      null,
      'Modern Type I and II barricades use HDPE or polyethylene panels with prismatic retroreflective sheeting — sunlight slowly fades the color and dulls the sheeting. Type III barricades on aluminum or galvanized steel frames have a longer-lasting frame, but the panels wear the same way. Water-filled barricades wear out in the sun too; UV degradation of the plastic and silt buildup in the cavities are the typical end-of-life issues. For long-duration projects, plan to rotate stock or ask about the reflective sheeting warranty.',
    ),

    h('h2', null, 'What information do I need to order the right barricades?'),
    h(
      'p',
      null,
      'Before you request a quote, write down the barricade type (I / II / III / pedestrian / water-filled), quantity, road speed, expected duration, and any state DOT plan or specification reference. Ask the supplier for the crash-test acceptance letter for the specific model, whether it takes the warning lights or sign mounts your plan calls for, and what the lead time is. Water-filled units ship empty and fill on site, so allow setup time for long runs.',
    ),

  ),

  faqs: [
    {
      q: 'What is the difference between Type I, II, and III barricades?',
      a: 'Type I has one horizontal rail and suits low-speed daytime channelization. Type II has two rails, which gives drivers more to see. Type III has three rails and should be used to close a road. MUTCD Section 6K.07 sets the rail and stripe dimensions, and Type II or Type III is used on high-speed roads.',
    },
    {
      q: 'When do barricades need warning lights?',
      a: 'It depends on the traffic control plan and the project spec. Type A is a low-intensity flashing light, Type B is a high-intensity flashing light, and Type C is steady-burn. Check the plan for which type goes on which device.',
    },
    {
      q: 'Can a barricade replace a barrier on a high-speed road?',
      a: 'No. Barricades channelize but do not contain a vehicle. Where the plan calls for positive protection, use a longitudinal barrier that was tested under MASH (or NCHRP 350 for older hardware) for the speeds on that road and installed exactly as tested. A water-filled plastic unit counts only if that exact model has the test result and acceptance letter.',
    },
    {
      q: 'Are crowd control barricades the same as traffic barricades?',
      a: 'No. Crowd control barricades (also called bike rack or French barriers) are interlocking metal panels designed for pedestrians at events. They are not traffic control devices for vehicles and they do not stop one. For pedestrian routing inside a work zone, use pedestrian channelizing devices as shown in the traffic control plan.',
    },
    {
      q: 'How do barricades and cones work together in a work zone?',
      a: 'Cones and drums channelize the taper and the activity area; barricades anchor the closure ends and any high-visibility points (a lane drop, a pedestrian diversion, a closed driveway). A typical layout uses cones for the channelization run and Type II or Type III barricades to mark the closure boundary and any approach to a hazard. The MUTCD typical applications drawings show the standard combinations.',
    },
    {
      q: 'Do barricades need to be retroreflective on both sides?',
      a: 'Use retroreflective rails on every face that approaching traffic sees. MUTCD Section 6K.07 calls for alternating orange and white stripes at 45 degrees, sloping down toward the side traffic should pass. Check the project spec for the sheeting type.',
    },
    {
      q: 'How heavy are typical barricades?',
      a: 'Many plastic Type I and Type II barricades weigh about 12 to 19 pounds, light enough for one worker to carry. An 8 ft Type III with plastic rails is about 35 to 45 pounds before sandbags, and other frames can weigh more. For a water-filled unit, take the empty weight and add 8.3 pounds per gallon: a 60 lb shell holding 40 gallons weighs about 392 pounds filled. Check the spec sheet for the exact model.',
    },
    {
      q: 'Do I need a permit to set up barricades on a public street?',
      a: 'Yes, on any public road open to traffic. The permit comes from the local public-works department or the state DOT depending on the road jurisdiction. The permit usually requires a written traffic control plan referencing the relevant MUTCD typical application, the device list, and the duration. Setting up barricades without a permit invalidates the legal authority of the work zone.',
    },
  ],

  relatedProducts: [
    { label: 'Type III Barricade', path: '/barricades' },
    { label: 'Type II Barricade', path: '/barricades' },
    { label: 'Pedestrian Barricade (Orange EG)', path: '/crowd-control-barricades' },
    { label: 'Urbanite Water-Filled Pedestrian Barricade', path: '/water-filled-barriers' },
    { label: 'Type B Flashing Warning Light', path: '/traffic-safety-supplies' },
    { label: 'Barricades & Barriers', path: '/barricades' },
  ],

  relatedArticles: [
    'type-iii-barricade-vs-type-i-type-ii',
    'uniform-traffic-control-devices-mutcd-guide',
  ],
}
