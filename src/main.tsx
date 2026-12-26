import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import posthog from 'posthog-js'
import { PostHogProvider } from '@posthog/react'
import './index.css'
import App from './App'
import { visitSource } from './lib/visitSource'

// Record where the visit started before any navigation changes the referrer.
visitSource()

const posthogKey =
  import.meta.env.VITE_PUBLIC_POSTHOG_TOKEN ??
  import.meta.env.NEXT_PUBLIC_POSTHOG_KEY
const posthogHost =
  import.meta.env.VITE_PUBLIC_POSTHOG_HOST ??
  import.meta.env.NEXT_PUBLIC_POSTHOG_HOST ??
  'https://us.i.posthog.com'

if (posthogKey) {
  posthog.init(posthogKey, {
    api_host: posthogHost,
    defaults: '2026-01-30',
  })
}

// Prerendered pages ship their JSON-LD in <head>; the app re-adds it from components.
document.querySelectorAll('script[data-ssr]').forEach((el) => el.remove())

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {posthogKey ? (
      <PostHogProvider client={posthog}>
        <App />
      </PostHogProvider>
    ) : (
      <App />
    )}
  </StrictMode>,
)
