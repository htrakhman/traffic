import { createElement as h, Fragment } from 'react'
import type { Article } from '../articles'

/**
 * Targets "danger tape" (~500/mo, High comp, $21.37 bid).
 * FAQ-heavy AEO format — answers the basic confusion of danger tape vs.
 * caution tape vs. barricade tape, OSHA color codes, and what to actually buy
 * for a work zone. Sister piece to caution-tape and yellow-caution-tape guides.
 */
export const articleDangerTapeVsCautionTapeGuide: Article = {
  slug: 'danger-tape-vs-caution-tape-guide',
  title: 'Danger Tape vs. Caution Tape: Colors, ANSI Z535, and Which to Use',
  excerpt:
    'Danger tape (red) and caution tape (yellow) are not interchangeable. ANSI Z535 safety color practice gives them different meanings. Here is what each color signals, when to use each, and what to buy.',
  metaDescription:
    'Danger tape (red) vs. caution tape (yellow) explained: what ANSI Z535 colors mean, what OSHA does and does not say, and what to buy for work zones.',
  primaryKeyword: 'danger tape',
  secondaryKeywords: [
    'red danger tape',
    'danger barricade tape',
    'osha danger tape',
    'danger tape vs caution tape',
    'red barricade tape',
    'do not enter tape',
  ],
  targetVolume: 500,
  datePublished: '2026-05-07',
  readMinutes: 6,
  heroImage: '/photos/blog/danger-tape-vs-caution-tape-guide.webp',
  heroAlt: 'Striped barrier tape printed with the word danger',
  body: h(
    Fragment,
    null,
    h(
      'p',
      { className: 'lead' },
      h(
        'strong',
        null,
        'Danger tape (red, "DANGER — DO NOT ENTER") signals an immediate hazard with serious or fatal consequences. Caution tape (yellow, "CAUTION") signals a hazard requiring care but not immediate danger.',
      ),
      ' The colors follow the ANSI Z535 safety color practice. OSHA does not assign colors to barrier tape, but crews and visitors expect red and yellow to mean different things. This guide covers the distinction, when to use each, and what to stock.',
    ),

    h('h2', null, 'What the colors mean'),
    h(
      'p',
      null,
      'OSHA 29 CFR 1926.200 covers signs, signals, and tags on construction sites and points to ANSI standards for signs. It does not set tape colors. The tape colors come from ANSI Z535 practice:',
    ),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Red:'), ' Danger. Used for "DANGER" tape and signage where immediate hazards exist.'),
      h('li', null, h('strong', null, 'Yellow:'), ' Caution. Used for "CAUTION" tape, floor markings, and warnings about hazards such as slipping and tripping.'),
    ),
    h(
      'p',
      null,
      'The same practice uses orange for warning, a level between caution and danger. For barricade tape on a typical work zone you will see red, yellow, and the orange/black "warning" tier.',
    ),

    h('h2', null, 'When to use danger tape (red)'),
    h(
      'ul',
      null,
      h('li', null, h('strong', null, 'Open excavations and trenches,'), ' as a visual warning. A trench is a fall and cave-in hazard. Tape does not replace the guardrails, fall protection, or cave-in protection that OSHA rules call for.'),
      h('li', null, h('strong', null, 'Energized electrical hazards.'), ' Open panel boxes, overhead live lines, downed conductors. Pair with proper LOTO procedures.'),
      h('li', null, h('strong', null, 'Confined-space entries'), ' before a permit is signed. Red tape signals the space is not entered yet.'),
      h('li', null, h('strong', null, 'Asbestos / chemical / biological hazards'), ' where exposure is dangerous. Red plus the appropriate hazard pictogram.'),
      h('li', null, h('strong', null, 'Crush zones'), ' under suspended loads, around demolition pour-out areas, behind backing equipment.'),
    ),

    h('h2', null, 'When to use caution tape (yellow)'),
    h(
      'ul',
      null,
      h(
        'li',
        null,
        h('strong', null, 'Wet floors, fresh concrete, painted lines.'),
        ' Slip/trip hazards where care is needed but the hazard is not life-threatening.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Material staging perimeters.'),
        ' Stacked palettes, gravel piles, lumber drops — keep foot traffic out without implying immediate danger.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'Low-overhead obstructions, scaffold uprights, projecting rebar.'),
        ' Striking-against hazards at head/leg level.',
      ),
      h(
        'li',
        null,
        h('strong', null, 'General work-zone perimeters'),
        ' on jobs without imminent serious-harm risk. The default for "stay out, work in progress."',
      ),
    ),
    h(
      'p',
      null,
      'For a deeper dive on yellow-specific applications and the "CAUTION CONSTRUCTION AREA" variant, see ',
      h('a', { href: '/blog/yellow-caution-tape-buying-guide' }, 'yellow caution tape buying guide'),
      '.',
    ),

    h('h2', null, 'The grey area: barricade tape vs. barrier tape'),
    h(
      'p',
      null,
      'You will see "barricade tape" and "barrier tape" used interchangeably with both danger and caution tape. They mean roughly: a 3-inch-wide non-adhesive plastic ribbon strung between stakes or barricades to delineate an area. The terminology is interchangeable; the COLOR is what carries the meaning.',
    ),

    h('h2', null, 'Material specs that actually matter'),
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
            h('th', { className: 'text-left p-2 border-b' }, 'Spec'),
            h('th', { className: 'text-left p-2 border-b' }, 'Light-duty'),
            h('th', { className: 'text-left p-2 border-b' }, 'Standard'),
            h('th', { className: 'text-left p-2 border-b' }, 'Heavy-duty'),
          ),
        ),
        h(
          'tbody',
          null,
          h('tr', null, h('td', { className: 'p-2' }, 'Thickness (mil)'), h('td', { className: 'p-2' }, '1.5'), h('td', { className: 'p-2' }, '2.0'), h('td', { className: 'p-2' }, '4.0–6.0')),
          h('tr', null, h('td', { className: 'p-2' }, 'Width'), h('td', { className: 'p-2' }, '3 in'), h('td', { className: 'p-2' }, '3 in'), h('td', { className: 'p-2' }, '3 in')),
          h('tr', null, h('td', { className: 'p-2' }, 'Roll length'), h('td', { className: 'p-2' }, '1,000 ft'), h('td', { className: 'p-2' }, '1,000 ft'), h('td', { className: 'p-2' }, '500–1,000 ft')),
          h('tr', null, h('td', { className: 'p-2' }, 'Tensile strength'), h('td', { className: 'p-2' }, '~10 lb'), h('td', { className: 'p-2' }, '~18 lb'), h('td', { className: 'p-2' }, '~35 lb')),
          h('tr', null, h('td', { className: 'p-2' }, 'Best use'), h('td', { className: 'p-2' }, 'Indoor / short-term'), h('td', { className: 'p-2' }, 'Most outdoor jobs'), h('td', { className: 'p-2' }, 'Multi-day, windy')),
        ),
      ),
    ),
    h(
      'p',
      null,
      'For one-day perimeters indoors, 1.5-mil is fine. For outdoor work-zone perimeters that need to last a week through wind and rain, 4-mil is the standard. Avoid 1.5-mil outdoors — it shreds in the first 30 mph gust and you will be re-stringing it daily.',
    ),

    h('h2', null, 'Printing: common wording'),
    h(
      'p',
      null,
      'ANSI Z535 pairs a signal word with a color. Common wording you will see in the field:',
    ),
    h(
      'ul',
      null,
      h('li', null, '"DANGER — DO NOT ENTER" (red, white text)'),
      h('li', null, '"DANGER — HIGH VOLTAGE" (red, white or black text, pictogram)'),
      h('li', null, '"CAUTION" (yellow, black text)'),
      h('li', null, '"CAUTION — CONSTRUCTION AREA" (yellow, black text)'),
      h('li', null, '"WARNING" (orange, black text — between caution and danger)'),
    ),

    h('h2', null, 'What a small contractor kit usually includes'),
    h(
      'p',
      null,
      'For a small contractor outfitting a kit:',
    ),
    h(
      'ul',
      null,
      h('li', null, '6× rolls 3-in × 1,000-ft yellow CAUTION tape, 2-mil (the everyday workhorse)'),
      h('li', null, '4× rolls 3-in × 1,000-ft red DANGER — DO NOT ENTER tape, 2-mil'),
      h('li', null, '2× rolls 3-in × 1,000-ft red DANGER — HIGH VOLTAGE tape (when electrical work is in scope)'),
      h('li', null, '1× box of metal stake-flags or small T-stakes for stringing tape between objects'),
      h('li', null, 'Heavy-duty 4-mil rolls for any deployment longer than 3 days outdoors'),
    ),

  ),
  faqs: [
    {
      q: 'What is the difference between danger tape and caution tape?',
      a: 'Color and severity. Red DANGER tape signals an immediate hazard with serious or fatal consequences (open trenches, energized electrical, confined spaces). Yellow CAUTION tape signals a hazard requiring care but not immediate danger (wet floors, material staging, low overheads). The colors follow ANSI Z535 practice. OSHA does not assign colors to barrier tape.',
    },
    {
      q: 'Is danger tape the same as red barricade tape?',
      a: 'Yes — "danger tape," "red barricade tape," and "DANGER — DO NOT ENTER tape" all refer to the same product: a 3-inch-wide non-adhesive red plastic ribbon with black DANGER lettering. Width is the standard 3 inches; thickness ranges from 1.5 to 6 mil depending on duty.',
    },
    {
      q: 'Does OSHA require danger tape on construction sites?',
      a: 'No general OSHA rule calls for red tape by name, and 29 CFR 1926.200 does not assign colors to barrier tape. Red for danger and yellow for caution follow ANSI Z535 practice. Matching the color to the severity of the hazard keeps the message clear, and tape never replaces required guardrails, fall protection, or trench protection.',
    },
    {
      q: 'How long does barricade tape last outdoors?',
      a: 'Light-duty 1.5-mil tape lasts 1–3 days outdoors before sun and wind shred it. Standard 2-mil lasts about a week. Heavy-duty 4-mil lasts 30+ days. For deployments longer than 3 days, use 4-mil or switch to a more rigid device — A-frame barricades, plastic chain, or ribbon-on-stand.',
    },
    {
      q: 'What does "WARNING" tape (orange) mean?',
      a: 'Orange WARNING tape sits between yellow CAUTION and red DANGER on the ANSI Z535 severity scale. It signals a hazard that could cause death or serious injury if not avoided — less imminent than DANGER, more serious than CAUTION. Common uses: striking-against hazards near moving equipment, work in progress with elevated risk, transitional zones near a danger area.',
    },
    {
      q: 'Can I use danger tape as a fall-protection barrier?',
      a: 'No. Barricade tape, red or yellow, is a visual warning, not fall protection. It cannot substitute for a guardrail at an unprotected edge. Check the OSHA fall protection rules that apply to your work.',
    },
  ],
  relatedProducts: [
    { label: 'Cones, Drums & Channelizers', path: '/traffic-cones-for-sale' },
    { label: 'Barricades & Barriers', path: '/barricades' },
    { label: 'Signs & Sign Stands', path: '/work-zone-signs' },
  ],
  relatedArticles: [
    'yellow-caution-tape-buying-guide',
    'construction-caution-tape-buying-guide',
    'traffic-barricades-pillar-guide',
  ],
}
