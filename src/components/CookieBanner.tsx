import { useEffect, useRef, useState } from 'react'

export interface CookieBannerProps {
  gaMeasurementId?: string
  policyHref?: string
  onAccept?: () => void
  onNecessaryOnly?: () => void
}

const STORAGE_KEY = 'twh-consent'
const PLACEHOLDER_GA_ID = 'G-XXXXXXXXXX'

type ConsentValue = 'accepted' | 'necessary' | null

function readConsent(): ConsentValue {
  if (typeof window === 'undefined') return null
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    if (value === 'accepted' || value === 'necessary') return value
    return null
  } catch {
    return null
  }
}

function writeConsent(value: 'accepted' | 'necessary'): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, value)
  } catch {
    // localStorage unavailable
  }
}

function fireGoogleAnalytics(measurementId: string): void {
  if (typeof window === 'undefined') return
  if (!measurementId || measurementId === PLACEHOLDER_GA_ID) return
  const w = window as unknown as {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
  w.dataLayer = w.dataLayer || []
  w.gtag = function gtag(...args: unknown[]) {
    w.dataLayer!.push(args)
  }
  w.gtag('js', new Date())
  w.gtag('config', measurementId, { anonymize_ip: true })
}

export function CookieBanner({
  gaMeasurementId,
  policyHref = '/legal',
  onAccept,
  onNecessaryOnly,
}: CookieBannerProps) {
  const [visible, setVisible] = useState(false)
  const acceptRef = useRef<HTMLButtonElement | null>(null)
  const necessaryRef = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (readConsent() === null) setVisible(true)
  }, [])

  useEffect(() => {
    if (!visible) return
    const previous = document.activeElement as HTMLElement | null
    acceptRef.current?.focus()

    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault()
        handleNecessary()
        return
      }
      if (e.key !== 'Tab') return
      const buttons = [necessaryRef.current, acceptRef.current].filter(
        (b): b is HTMLButtonElement => b !== null,
      )
      if (buttons.length === 0) return
      const first = buttons[0]!
      const last = buttons[buttons.length - 1]!
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      previous?.focus?.()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visible])

  function handleAccept() {
    writeConsent('accepted')
    if (gaMeasurementId) fireGoogleAnalytics(gaMeasurementId)
    onAccept?.()
    setVisible(false)
  }

  function handleNecessary() {
    writeConsent('necessary')
    onNecessaryOnly?.()
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="twh-cookie-title"
      aria-describedby="twh-cookie-desc"
      aria-live="polite"
      className="fixed left-3 right-3 bottom-3 z-[70] bg-cream border border-ink/10 rounded-xl shadow-lg p-4 max-w-[880px] mx-auto"
      style={{ animation: 'fade-up 0.3s cubic-bezier(0.16, 1, 0.3, 1) both' }}
    >
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p id="twh-cookie-title" className="text-sm font-semibold text-ink mb-1">
            Cookies on this site
          </p>
          <p id="twh-cookie-desc" className="text-sm text-ink-muted leading-relaxed">
            We use necessary cookies to make this site work. With your consent, we also use analytics
            cookies to understand how visitors use the site. See our{' '}
            <a href={policyHref} className="text-terra underline underline-offset-2">privacy policy</a>.
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
          <button
            ref={necessaryRef}
            type="button"
            onClick={handleNecessary}
            className="px-4 py-2.5 text-sm font-semibold text-ink border border-ink/15 rounded-lg hover:bg-cream-dark transition-colors focus-visible:outline-2 focus-visible:outline-terra focus-visible:outline-offset-2"
          >
            Necessary only
          </button>
          <button
            ref={acceptRef}
            type="button"
            onClick={handleAccept}
            className="px-4 py-2.5 text-sm font-semibold text-white bg-terra rounded-lg hover:bg-terra-dark transition-colors focus-visible:outline-2 focus-visible:outline-terra focus-visible:outline-offset-2"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  )
}
