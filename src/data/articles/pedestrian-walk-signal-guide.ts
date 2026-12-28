import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "pedestrian walk signal" (~5,000/mo, High comp, $15.25 bid).
 * FAQ-heavy AEO structure: front-loaded direct-answer paragraphs and a
 * deep FAQ block aimed at AI-overview surfaces. Distinct from
 * pedestrian-crossing-signal-mutcd-guide — this article is aimed at the
 * "walk signal" wording specifically (the device itself, the hand/man
 * symbology, the countdown timer, and how contractors spec or replace one).
 */
export const articlePedestrianWalkSignalGuide: Article = {
  slug: 'pedestrian-walk-signal-guide',
  title: 'Pedestrian Walk Signal: How It Works, MUTCD Spec, and What to Replace',
  excerpt:
    'A pedestrian walk signal is the WALKING PERSON / steady-hand / flashing-hand DON\'T WALK device used at signalized crossings under MUTCD Part 4. This guide answers what each phase means, the timing math, the countdown rule, and how contractors replace or upgrade a non-compliant head.',
  metaDescription:
    'Pedestrian walk signal explained: WALK / DON\'T WALK / countdown phases, MUTCD timing, accessible-pedestrian-signal (APS) rules, contractor spec for replacement heads.',
  primaryKeyword: 'pedestrian walk signal',
  secondaryKeywords: [
    'walk signal',
    "don't walk signal",
    'pedestrian signal head',
    'countdown pedestrian signal',
    'accessible pedestrian signal',
    'pedestrian signal timing',
  ],
  targetVolume: 5000,
  datePublished: '2026-05-09',
  readMinutes: 7,
  heroImage: '/photos/blog/pedestrian-walk-signal-guide.webp',
  heroAlt: 'Pedestrian signal showing the walk symbol above a one way sign',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h('strong', null, 'A pedestrian walk signal is the device that tells a person on foot when it is safe to enter a signalized crosswalk.'),
      ' Federally, it is governed by MUTCD Part 4 and the United States Access Board\'s Public Right-of-Way Accessibility Guidelines (PROWAG). Modern installations display three phases — a steady WALKING PERSON (white), a flashing UPRAISED HAND with countdown timer (orange), and a steady UPRAISED HAND (orange). Check the 11th Edition MUTCD and the state supplement for when a countdown display is required.',
    ),

    h('h2', null, 'Direct answers (read this first)'),
    h(
      'p',
      null,
      h('strong', null, 'What does the WALK symbol mean?'),
      ' The steady WALKING PERSON (white silhouette) means a pedestrian may begin to cross. This phase is commonly timed at 7 seconds or more, long enough for a pedestrian to leave the curb and enter the crosswalk before the flashing-hand phase begins.',
    ),
    h(
      'p',
      null,
      h('strong', null, 'What does the flashing hand with countdown mean?'),
      ' The flashing UPRAISED HAND (orange silhouette) plus the numeric countdown timer mean: do NOT begin to cross. If you are already in the crosswalk, you may continue to the opposite curb. The countdown number is the seconds remaining before the steady-hand phase begins.',
    ),
    h(
      'p',
      null,
      h('strong', null, 'What does the steady hand mean?'),
      ' The steady UPRAISED HAND (orange) means: do not be in the crosswalk. Pedestrians who entered legally during the WALK phase should already have reached the far side; pedestrians on the curb must wait for the next WALK phase.',
    ),

    h('h2', null, 'The three phases under the MUTCD'),
    h(
      'div',
      { className: 'overflow-x-auto my-4' },
      h(
        'table',
        { className: 'min-w-full text-sm border-collapse' },
        h(
          'thead',
          null,
          h(
            'tr',
            null,
            h('th', { className: 'text-left p-2 border-b' }, 'Phase'),
            h('th', { className: 'text-left p-2 border-b' }, 'Display'),
            h('th', { className: 'text-left p-2 border-b' }, 'Meaning'),
            h('th', { className: 'text-left p-2 border-b' }, 'Min duration'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'WALK'), h('td', { className: 'p-2' }, 'Steady white walking person'), h('td', { className: 'p-2' }, 'Begin crossing'), h('td', { className: 'p-2' }, '7 sec (4 sec absolute floor)')),
          h('tr', null, h('td', { className: 'p-2' }, 'FLASHING DON\'T WALK + countdown'), h('td', { className: 'p-2' }, 'Flashing orange hand + numeric timer'), h('td', { className: 'p-2' }, 'Don\'t begin; finish crossing if started'), h('td', { className: 'p-2' }, 'Crossing distance ÷ 3.5 ft/s')),
          h('tr', null, h('td', { className: 'p-2' }, 'DON\'T WALK'), h('td', { className: 'p-2' }, 'Steady orange hand'), h('td', { className: 'p-2' }, 'Do not be in crosswalk'), h('td', { className: 'p-2' }, 'Vehicle phase length')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'The flashing-hand-with-countdown phase length is computed from a pedestrian walking speed of 3.5 ft/s (down from the older 4.0 ft/s after the 2009 MUTCD update). Agencies may use a slower speed where many older or mobility-limited pedestrians cross. For a 60-foot crossing, that means at least 60 / 3.5 ≈ 17 seconds of flashing-hand-with-countdown, plus the buffer interval (typically 3 seconds). Add the steady WALK (about 7 seconds) and the typical pedestrian phase consumes roughly 27 seconds of cycle time per crossing.',
    ),

    h('h2', null, 'The countdown timer is now mandatory'),
    h(
      'p',
      null,
      'The MUTCD ties the countdown display to the length of the flashing UPRAISED HAND phase, so most crossings of any width end up with one. Check the current edition for the exact threshold. Ask the signal owner how it handles older heads that show only the WALKING PERSON / UPRAISED HAND symbols.',
    ),
    h(
      'p',
      null,
      'The countdown timer must be visible from the curb (not just from the middle of the crosswalk), the digits must be large enough for the crossing distance (check the MUTCD and the agency spec), and the digits must count down only during the flashing-hand phase — they must not show during the steady DON\'T WALK or WALK phases.',
    ),

    h('h2', null, 'Accessible pedestrian signals (APS)'),
    h(
      'p',
      null,
      'Accessible pedestrian signals (APS) are covered by the MUTCD and PROWAG. Ask the agency when it requires them at new or replaced signals. An APS adds three things to the visual walk signal: an audible WALK indication (typically a rapid tick or a "walk sign is on" speech message), a vibrotactile arrow on the pushbutton that pulses during WALK, and locator tones (the slow chirp from the pushbutton that helps a vision-impaired pedestrian find the unit before pressing it).',
    ),
    h(
      'p',
      null,
      'APS pushbuttons need to be close to the crosswalk they serve, near the curb, and at a height a wheelchair user can reach. Where a corner has two pushbuttons, they should be separated so the user can tell which crossing each one serves. Take the exact dimensions from the current MUTCD, PROWAG, and the agency standard drawings.',
    ),

    h('h2', null, 'When does a contractor replace a walk signal head?'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'New signalized intersection installation.'), ' New signals normally get LED pedestrian heads with countdown and APS. Confirm with the agency spec.'),
      h('li', null, h('strong', null, 'Substantial reconstruction'), ' (defined per state DOT engineering manual — typically a paving project that touches the signal, mast-arm replacement, or controller upgrade) — the pedestrian heads upgrade to current spec.'),
      h('li', null, h('strong', null, 'Legacy "Don\'t Walk" word display'), ' (red-orange neon "DON\'T WALK" text without the symbol) — these are obsolete; replace with the symbol-style head at next maintenance.'),
      h('li', null, h('strong', null, 'Failing pixels on an LED head'), ' — once 25%+ of the WALK or HAND pixels are dark, the symbol becomes ambiguous to a pedestrian and the head should be swapped.'),
      h('li', null, h('strong', null, 'Sun-burned amber lens on incandescent units'), ' — incandescent ped heads are no longer manufactured; replacement is LED.'),
    ),

    h('h2', null, 'How to spec a replacement head'),
    h(
      'p',
      null,
      'A modern compliant pedestrian signal head specification looks like this:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Symbol size: '), '16 inch × 18 inch is a common full-size head. Match the size to the crossing distance and the agency spec.'),
      h('li', null, h('strong', null, 'Display: '), 'LED, with separate WALKING PERSON and UPRAISED HAND elements plus 9-inch numeric countdown.'),
      h('li', null, h('strong', null, 'Voltage: '), '120 V AC (compatible with existing controller cabinet) or low-voltage if upgrading the cabinet at the same time.'),
      h('li', null, h('strong', null, 'Visor: '), 'Polycarbonate visor, black or industrial green per state DOT.'),
      h('li', null, h('strong', null, 'Compliance: '), 'NEMA TS-2 type signal head with ITE-compliant message; ETL or UL listed.'),
      h('li', null, h('strong', null, 'APS pushbutton: '), 'Polara Navigator-class or equivalent — vibrotactile, locator tone, speech, hardwired to controller.'),
    ),

    h('h2', null, 'Common pedestrian walk signal mistakes'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'WALK phase too short.'), ' Seven seconds is the usual starting point. Any shorter time needs to be checked against the current MUTCD by the signal engineer.'),
      h('li', null, h('strong', null, 'Walking speed coded too fast.'), ' Older installations still using 4.0 ft/s create flashing-hand intervals too short for older or mobility-impaired pedestrians.'),
      h('li', null, h('strong', null, 'No countdown timer.'), ' Check whether the current MUTCD requires one at this crossing before you replace the head.'),
      h('li', null, h('strong', null, 'Pushbutton placement off-spec.'), ' If the APS button is far from the crosswalk, vision-impaired pedestrians may not find it in time.'),
      h('li', null, h('strong', null, 'Symbol head obscured by tree branches.'), ' Pedestrians need to see the head from the curb and through the crossing.'),
    ),
  ),
  faqs: [
    {
      q: 'What does the WALK symbol on a pedestrian signal mean?',
      a: 'The steady WALKING PERSON (white silhouette) means pedestrians may begin to cross. The phase is commonly 7 seconds or more, and the symbol should remain lit long enough for a pedestrian to leave the curb and enter the crosswalk before the flashing-hand phase starts.',
    },
    {
      q: 'What does the flashing UPRAISED HAND with a countdown mean?',
      a: 'It means do not begin to cross. If you are already in the crosswalk, you may continue to the opposite curb. The countdown number is the seconds remaining before the steady-hand DON\'T WALK phase begins. The interval is calculated as crossing distance ÷ 3.5 ft/s.',
    },
    {
      q: 'Are countdown pedestrian signals required?',
      a: 'At many crossings, yes. The MUTCD ties the requirement to the length of the flashing-hand phase, so check the current edition for the threshold and the state supplement for local rules. Ask the signal owner about older heads without countdown timers.',
    },
    {
      q: 'What is an accessible pedestrian signal (APS)?',
      a: 'APS adds three features to a standard walk signal: an audible WALK indication (rapid ticks or speech message), a vibrotactile arrow on the pushbutton, and a locator tone so vision-impaired pedestrians can find the pushbutton. Ask the agency when it requires APS at new or replaced signals.',
    },
    {
      q: 'How tall does the WALK symbol have to be?',
      a: 'A 16-inch × 18-inch head is a common full-size unit. The MUTCD sets minimum symbol and digit heights that depend on the crossing distance, so check the current edition and the agency spec before you order.',
    },
    {
      q: 'Can I cross during the flashing hand?',
      a: 'You may not BEGIN crossing during the flashing UPRAISED HAND. If you are already in the crosswalk when the flashing phase starts, you may continue to the far side — the timer is calibrated to give you enough time at 3.5 ft/s walking speed to reach the opposite curb before the steady-hand phase.',
    },
  ],
  relatedProducts: [
    { label: 'Safety Lighting', path: '/traffic-safety-supplies' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
    { label: 'Pedestrian & Crowd Control', path: '/crowd-control-barricades' },
    { label: 'Accessories & Hardware', path: '/traffic-safety-supplies' },
  ],
  relatedArticles: [
    'pedestrian-crossing-signal-mutcd-guide',
    'pedestrian-crossing-signs-mutcd-guide',
    'pedestrian-crosswalk-signs-mutcd',
  ],
}
