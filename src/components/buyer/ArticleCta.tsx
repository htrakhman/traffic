import { usePostHog } from '@posthog/react'
import { ArrowRight } from 'lucide-react'

interface Cta {
  question: string
  detail: string
  action: string
}

/** First match wins, so narrower topics come before broad ones. Only offer what we sell. */
const TOPICS: [RegExp, Cta][] = [
  [
    /cone-sign|traffic-signs|safety-signs|control-signs|signals-and-signs|controller-sign|crossing-signs|crosswalk-signs|pedestrian-signs/,
    {
      question: 'Need signs for a work zone?',
      detail: 'List the sign wording, sizes and quantities, plus any stands.',
      action: 'Request a sign quote',
    },
  ],
  [
    /event|parade|crowd|steel-barricade|metal-barricade|barricade-covers|pedestrian-barrier|bike-rack/,
    {
      question: 'Planning an event or closing off an area?',
      detail: 'Send the length of the line and the number of openings, or just describe the layout.',
      action: 'Request a barricade quote',
    },
  ],
  [
    /jersey|water-filled|barriers|traffic-barrier|concrete/,
    {
      question: 'Need barriers for a site or street?',
      detail: 'Send the length of the run. If your plan calls for a crash-tested barrier, include the required test level.',
      action: 'Request a barrier quote',
    },
  ],
  [
    /barricade/,
    {
      question: 'Need barricades for a job?',
      detail: 'Send the type and quantity, or describe the closure you are planning.',
      action: 'Request a barricade quote',
    },
  ],
  [
    /delineator|channelizer|barrels|drums/,
    {
      question: 'Need delineators or drums?',
      detail: 'Send the quantity, height and base type, or describe where they will go.',
      action: 'Request a delineator quote',
    },
  ],
  [
    /cone|pylon|taper/,
    {
      question: 'Know which cones you need?',
      detail: 'Send the size, color and quantity, or describe the job in your own words.',
      action: 'Request a cone quote',
    },
  ],
]

const GENERAL: Cta = {
  question: 'Need equipment for a job like this?',
  detail: 'List the items and quantities, or describe the job in your own words.',
  action: 'Request a quote',
}

/** In-article call to action. Jumps to the quote form at the bottom of the page. */
export default function ArticleCta({ slug, position }: { slug: string; position: 'middle' | 'end' }) {
  const posthog = usePostHog()
  const topic = TOPICS.find(([re]) => re.test(slug))?.[1] ?? GENERAL
  const { question, detail } =
    position === 'middle'
      ? topic
      : { question: 'Have your list ready?', detail: 'Send the items, quantities and delivery ZIP. One request can cover everything.' }

  return (
    <aside
      data-cta={position}
      aria-label="Request a quote"
      className="my-10 flex flex-col gap-4 rounded-xl border border-line border-l-4 border-l-zone bg-surface p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
    >
      <div>
        <p className="text-lg font-bold text-ink">{question}</p>
        <p className="mt-1 text-base leading-relaxed text-muted">{detail}</p>
      </div>
      <a
        href="#quote"
        onClick={() => posthog?.capture('article_cta_clicked', { article: slug, position })}
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-zone px-5 py-3 text-base font-semibold text-white transition-opacity hover:opacity-90"
      >
        {topic.action} <ArrowRight size={16} aria-hidden="true" />
      </a>
    </aside>
  )
}
