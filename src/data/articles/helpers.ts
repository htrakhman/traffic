import { createElement as h, type ReactNode } from 'react'

export const link = (href: string, text: string) => h('a', { href }, text)

/** Simple scrollable table for article bodies. */
export function table(head: string[], rows: ReactNode[][]) {
  return h(
    'div',
    { className: 'overflow-x-auto my-4' },
    h(
      'table',
      { className: 'min-w-full text-sm border-collapse' },
      h('thead', null, h('tr', { className: 'border-b' }, ...head.map((t) => h('th', { key: t, className: 'text-left p-2' }, t)))),
      h(
        'tbody',
        null,
        ...rows.map((r, i) =>
          h('tr', { key: i, className: 'border-b' }, ...r.map((c, j) => h('td', { key: j, className: 'p-2' }, c))),
        ),
      ),
    ),
  )
}
