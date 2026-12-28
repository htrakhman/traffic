import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "massdot qualified traffic control equipment" (50/mo, CI=3, score=16.67).
 * Geo-tactical article — MA-specific MassDOT/MassHighway compliance angle.
 */
export const articleMassDotQualifiedTrafficControlEquipment: Article = {
  slug: 'dot-qualified-traffic-control-equipment',
  title: 'DOT-Qualified Traffic Control Equipment: A Contractor Guide',
  excerpt:
    'What "DOT qualified" means for traffic control equipment, which devices need formal documentation, and how to keep a work zone inspection-ready.',
  metaDescription:
    'DOT qualified traffic control equipment: which devices need MASH eligibility, how state requirements sit on top of the MUTCD, and a documentation checklist.',
  primaryKeyword: 'dot qualified traffic control equipment',
  secondaryKeywords: [
    'DOT approved traffic control devices',
    'MASH approved traffic control equipment',
    'work zone equipment compliance',
    'temporary traffic control documentation',
    'qualified products list traffic control',
  ],
  targetVolume: 50,
  datePublished: '2026-04-27',
  dateModified: '2026-04-28',
  readMinutes: 7,
  heroImage: '/photos/blog/dot-qualified-traffic-control-equipment.webp',
  heroAlt: 'Highway work truck with an arrow panel and cones closing a lane',
  body: h(
    Fragment,
    null,

    h(
      'p',
      { className: 'lead' },
      '"DOT qualified" traffic control equipment means devices that meet the federal MUTCD standard plus whatever the state DOT writes into its own specifications and standard details. In practice, a contractor on a state-funded job should be ready to show three things: MASH-eligible crashworthy hardware, devices that match the typical applications on the contract drawings, and labeling or documentation that ties each item back to its federal eligibility letter or the state\'s own product list, if it has one.',
    ),

    h('h2', null, 'What does "DOT qualified" actually require?'),
    h(
      'p',
      null,
      'Start with the federal baseline, then check your state DOT\'s standard for anything added on top. Crashworthy hardware (longitudinal barriers, attenuators, sign supports, work-zone barriers) is judged on MASH eligibility. Temporary signing must conform to the current MUTCD and any state standard details. Portable changeable message signs, arrow boards, automated flagger assistance devices (AFADs), and truck-mounted attenuators (TMAs) should match the typical applications shown in the temporary traffic control plan.',
    ),
    h(
      'p',
      null,
      'For a contractor, the practical impact is that "qualified" is rarely a single sticker. It is a paper trail. Keep the FHWA eligibility letter for each barrier and attenuator on file, keep the manufacturer cut sheet and MUTCD reference for each sign and channelizer, and keep the purchase invoice that ties each item on site to the inventory you brought.',
    ),

    h('h2', null, 'Which traffic control devices need formal documentation?'),
    h(
      'p',
      null,
      'Three categories deserve the closest review: anything crashworthy, anything programmable, and anything carrying its own power source.',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Crashworthy:'), ' Type III barricades, longitudinal barriers, truck and trailer mounted attenuators, and breakaway sign supports. Check MASH eligibility at the test level the contract calls for. MASH test levels 1, 2, and 3 use impact speeds of about 31, 44, and 62 mph. Most plastic water-filled units are channelizing devices, not barriers, so ask for the letter for the exact model.'),
      h('li', null, h('strong', null, 'Programmable:'), ' portable changeable message signs and AFADs. Match the functional spec on the contract drawings, such as character height, message library, NTCIP compatibility, and controller security.'),
      h('li', null, h('strong', null, 'Powered:'), ' light towers and message sign trailers. Project specifications may call out battery capacity, panel watts, and runtime.'),
    ),
    h(
      'p',
      null,
      'Lower-risk devices still must conform to MUTCD Part 6 dimensional and retroreflectivity rules, but rarely need their own paperwork past the purchase invoice. These include 28" and 36" traffic cones, channelizing drums, Type I and Type II barricades, roll-up signs, and sign stands. If the project specifications cite a state section for these items, ask the supplier to confirm compliance in writing.',
    ),

    h('h2', null, 'How do state requirements relate to the MUTCD and MASH?'),
    h(
      'p',
      null,
      'The MUTCD sets the national baseline, and a state DOT can add its own construction details. The federal move from NCHRP 350 to MASH for crashworthy hardware is tracked by the ',
      h(
        'a',
        {
          href: 'https://highways.dot.gov/safety/other/roadside-departure/roadside-hardware',
          target: '_blank',
          rel: 'noopener noreferrer',
        },
        'FHWA Office of Safety roadside hardware program',
      ),
      '. The contract documents can restrict the choice further, so check them before you rely on a federal eligibility letter alone.',
    ),
    h(
      'p',
      null,
      'OSHA 1926.201 covers flagging and signaling, and it applies alongside the state specs. State additions are most likely to show up in signing details, supplemental warning devices, and the typical applications drawn on the plan sheets.',
    ),

    h('h2', null, 'How do I document compliance on a work zone?'),
    h(
      'p',
      null,
      'Build a binder or a shared folder with five sections:',
    ),
    h(
      'ol',
      null,
      h('li', null, 'The contract references for traffic control: specification callouts, plan-sheet typical applications, and any pay items that name specific equipment.'),
      h('li', null, 'The FHWA eligibility letter for every crashworthy device on site.'),
      h('li', null, 'The manufacturer cut sheets for arrow boards, message signs, AFADs, and TMAs, each annotated with the matching section of MUTCD Part 6 in the edition your state uses.'),
      h('li', null, 'The purchase invoice or purchase order for each item, dated to the work-zone deployment.'),
      h('li', null, 'The daily inspection log: a one-line entry per device per shift confirming retroreflectivity, lamp operation, panel readability, and battery state.'),
    ),
    h(
      'p',
      null,
      'The binder is what the resident engineer or the DOT inspector will want to see if a question comes up.',
    ),

    h('h2', null, 'What should an equipment request include?'),
    h(
      'p',
      null,
      'Give the supplier the project number, the relevant typical-application sheet from the contract plans, and the work-zone duration class (mobile, short-duration, short-term, intermediate-term, or long-term). Ask for the federal eligibility documentation for each crashworthy item and for the lead time on each line.',
    ),
  ),

  faqs: [
    {
      q: 'Is there a single DOT qualified products list for traffic control?',
      a: 'Do not assume there is one. Check whether your state DOT publishes its own list. Crashworthy hardware is checked against MASH eligibility, signs and channelizers follow MUTCD Part 6, and programmable or powered devices are evaluated against the project specifications. "Qualified" status is a paper trail across those sources, not one sticker.',
    },
    {
      q: 'Is MASH TL-3 required on every job?',
      a: 'Not always. The contract documents specify the test level, and it generally follows the speed of the road. MASH test levels 1, 2, and 3 use impact speeds of about 31, 44, and 62 mph. The eligibility letter for the device must match the level the contract calls for.',
    },
    {
      q: 'What signs need to be MUTCD-compliant in a work zone?',
      a: 'All temporary traffic control signs in active use: W20-1 ROAD WORK AHEAD, W20-7 FLAGGER, W4-2 LANE ENDS, R2-5b SPEED LIMIT, and the rest of the Part 6 sign series. Check roll-up and rigid signs against the MUTCD size tables and the sheeting type in the project spec.',
    },
    {
      q: 'Do AFADs need separate state approval?',
      a: 'Ask your state DOT. AFADs operate under MUTCD Part 6 with a trained flagger holding the remote control. The project specifications may also require the unit to match a typical application sheet, including the display type (STOP/SLOW or red/yellow lens) and single-lane two-way operation.',
    },
    {
      q: 'How long should I keep traffic control compliance documentation after a job?',
      a: 'Check the contract, because the retention period depends on the funding source. Keep the purchase invoices, FHWA eligibility letters, and daily inspection logs in a single binder so they are ready for a post-project audit.',
    },
    {
      q: 'Are water-filled barriers acceptable on high-speed highways?',
      a: 'As channelizing devices, they can be, if the plan calls for them. As protection, most are not acceptable at any speed. MUTCD Section 6K.10 (11th edition) says longitudinal channelizing devices should not be used to shield obstacles or protect workers unless they have been tested and accepted as a barrier. For protection, check whether the contract calls for a barrier with a current MASH eligibility letter at a set test level, and match the exact model.',
    },
  ],

  relatedProducts: [
    { label: 'Type III Barricade', path: '/barricades' },
    { label: 'Trailer-Mounted Arrow Board (15-Lamp)', path: '/arrow-boards' },
    { label: 'Water-Filled Barrier (6 ft)', path: '/water-filled-barriers' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Arrow Boards', path: '/arrow-boards' },
  ],

  relatedArticles: [
    'uniform-traffic-control-devices-mutcd-guide',
  ],
}
