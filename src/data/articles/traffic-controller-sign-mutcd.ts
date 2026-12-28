import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "traffic controller sign" (50/mo, CI=10, score=5.00).
 * Tactical article — interpreting the search as the W20-7 "Flagger" /
 * "Traffic Controller" warning sign per MUTCD §6F.55, plus adjacent W-series
 * signs that warn motorists of an upcoming traffic-control person.
 */
export const articleTrafficControllerSignMutcd: Article = {
  slug: 'traffic-controller-sign-mutcd',
  title: 'Traffic Controller Sign (Flagger Ahead): MUTCD Specs and Placement',
  excerpt:
    'The "traffic controller" or "flagger" sign warns motorists of an upcoming flagger station. Here is what it looks like, how to place it, and when to use a roll-up version on a work zone.',
  metaDescription:
    'Traffic controller sign (flagger symbol sign) explained: what it looks like, how placement distance is set, rigid vs. roll-up versions, and when to use each.',
  primaryKeyword: 'traffic controller sign',
  secondaryKeywords: [
    'flagger ahead sign',
    'flagger symbol sign',
    'flagger sign placement',
    'traffic control person sign',
    'roll-up flagger sign',
  ],
  targetVolume: 50,
  datePublished: '2026-04-27',
  dateModified: '2026-12-28',
  readMinutes: 6,
  heroImage: '/photos/blog/traffic-controller-sign-mutcd.webp',
  heroAlt: 'Flagger in a safety vest holding a stop paddle beside traffic',
  body: h(
    Fragment,
    null,

    h(
      'p',
      { className: 'lead' },
      'A "traffic controller" sign is the MUTCD flagger symbol sign: a diamond-shaped orange warning sign showing a symbolic flagger, used in advance of an active flagger station in a work zone. It tells approaching motorists that a person on foot will be directing traffic ahead and to be ready to stop. The placement distance grows with the posted speed. The same message is sometimes shown as the word "FLAGGER" instead of the symbol.',
    ),

    h('h2', null, 'What does the traffic controller sign actually look like?'),
    h(
      'p',
      null,
      'The common rigid version is a 48" × 48" diamond, with smaller signs on some low-speed roads and larger ones on some highways. It has an orange background with a black symbolic figure of a flagger. There is no text on the sign. The symbol is the message, which is why it works across language groups. For night use the sign has to be retroreflective or lighted, and many project specs name a sheeting type.',
    ),
    h(
      'p',
      null,
      'Roll-up versions are common for short-duration and short-term work. They use a fluorescent orange vinyl substrate with the symbol screen-printed in black; the substrate flexes onto a spring-frame stand (X-stand or telescoping pole). Confirm the sheeting class on the invoice and check it against the project spec, because low-grade sheeting is hard to see at night.',
    ),

    h('h2', null, 'Where exactly does the sign go on a work zone?'),
    h(
      'p',
      null,
      'The flagger sign sits in the advance warning area, upstream of the flagger station. The distance comes from the advance-warning table in MUTCD Part 6 and the traffic control plan, and it grows with speed and road type. It is paired with a W20-1 ROAD WORK AHEAD sign farther upstream so the motorist sees a sequence of warnings.',
    ),
    h(
      'p',
      null,
      'On long flagger control points (single-lane two-way operations), flagger signs are placed at both approaches because a flagger is stationed at each end. Pair each one with a W20-1 ROAD WORK AHEAD sign upstream, and add any companion sign the traffic control plan shows.',
    ),

    h('h2', null, 'What MUTCD and OSHA standards govern the traffic controller sign?'),
    h(
      'p',
      null,
      'MUTCD Part 6 covers the sign itself, its size, its placement, and flagger control. Section numbers changed between editions, so check them against the current one. OSHA 1926.201 is the federal occupational standard for flaggers. The federal sign and pavement-marking specs are published online by the FHWA Office of Operations through the ',
      h(
        'a',
        {
          href: 'https://mutcd.fhwa.dot.gov/',
          target: '_blank',
          rel: 'noopener noreferrer',
        },
        'MUTCD Knowledge Center',
      ),
      ', which also tracks Edition adoption status and official interpretations by state.',
    ),
    h(
      'p',
      null,
      'State MUTCD supplements sometimes adjust the placement table or add state-specific companion signs, so check your state version before you order.',
    ),

    h('h2', null, 'How many traffic controller signs do I need?'),
    h(
      'p',
      null,
      'For a single-direction flagger station, count two: one flagger sign in the advance warning area and one W20-1 ROAD WORK AHEAD farther upstream. For a two-direction single-lane closure with flaggers at each end, count four: two flagger signs and two W20-1, one pair per approach. Consider another W20-1 if the upstream sight distance is short. For night work, check the plan for whether it calls for a warning light on the sign stand.',
    ),
    h(
      'p',
      null,
      'A small utility job on a residential street might use only one flagger sign in each direction. A multi-day paving operation on a state route will use it in a sequence that includes ROAD WORK AHEAD, FLAGGER, and BE PREPARED TO STOP, spaced as the traffic control plan shows.',
    ),

    h('h2', null, 'What should I specify when I order a traffic controller sign?'),
    h(
      'p',
      null,
      'Most signs ship as roll-up panels with X-stand or telescoping bases, sized 48" × 48" by default. Specify the quantity and the sheeting grade in the project spec. Ask the supplier for the lead time. For a sign that will stay up for weeks, ask about a rigid sign on a post or a taller stand. Low portable stands are meant for short use, and the plan may set a mounting height for longer work.',
    ),
  ),

  faqs: [
    {
      q: 'Is the "traffic controller" sign the same as the "flagger" sign?',
      a: 'Yes. Both refer to the flagger symbol sign, the diamond-shaped orange sign with the symbolic flagger figure. "Traffic controller" and "flagger ahead" are informal names for the same warning.',
    },
    {
      q: 'How far upstream of the flagger does the sign go?',
      a: 'The distance grows with speed and road type. Take it from the advance-warning table in MUTCD Part 6 and the traffic control plan. On high-speed roads the flagger sign is part of a sequence with an upstream W20-1 ROAD WORK AHEAD, and the same table sets the spacing between signs.',
    },
    {
      q: 'Can I use a roll-up traffic controller sign on a state highway?',
      a: 'Often, yes, for short-duration and short-term work, if the sheeting meets the project spec and the stand is suited to the wind. Check the state spec for any restriction on roll-up use in longer deployments.',
    },
    {
      q: 'Does the flagger sign need a flashing warning light?',
      a: 'Check the traffic control plan. Warning lights come as Type A (low-intensity flashing), Type B (high-intensity flashing), and Type C (steady-burn). Some plans add one to the flagger sign stand at night or where sight distance is short.',
    },
    {
      q: 'Can the flagger station be set up without the flagger sign?',
      a: 'It should not be. The sign is what gives the motorist the cue to be ready to stop; without it the flagger is a surprise. Follow the sign sequence in the traffic control plan.',
    },
    {
      q: 'Is a flagger sign needed during daylight on a low-speed residential road?',
      a: 'Plan on one whenever a flagger is controlling traffic, day or night. Speed affects the placement distance, and the traffic control plan covers any exception.',
    },
    {
      q: 'How long does a roll-up flagger sign last in continuous use?',
      a: 'There is no reliable single figure, because sun, folding, wind and storage all wear it. Check it at night with headlights. Replace it when the orange has faded, the sheeting looks dull or patchy, or the material is torn or creased across the symbol. For long projects, ask about rigid signs.',
    },
  ],

  relatedProducts: [
    { label: 'Roll-Up "Flagger Ahead" Sign', path: '/work-zone-signs' },
    { label: 'Roll-Up "Road Work Ahead" Sign', path: '/work-zone-signs' },
    { label: 'Telescoping Sign Stand', path: '/work-zone-signs' },
    { label: 'Type B Flashing Warning Light', path: '/traffic-safety-supplies' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
  ],

  relatedArticles: [
    'uniform-traffic-control-devices-mutcd-guide',
    'automated-flagger-assistance-device-afad-guide',
    'traffic-control-devices-guide',
  ],
}
