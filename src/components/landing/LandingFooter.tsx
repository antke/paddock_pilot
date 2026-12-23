import { Link } from '@tanstack/react-router'
import type { RefObject } from 'react'
import { LanguageSelector } from '#/i18n/LanguageSelector'
import { useT } from '#/i18n/LocaleProvider'

export function DownArrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v17m-7-7 7 7 7-7" />
    </svg>
  )
}

/** `home` is the wordmark link that takes focus when the visitor goes back to the top. */
export function LandingFooter({
  home,
}: {
  home: RefObject<HTMLAnchorElement | null>
}) {
  const t = useT()
  return (
    <footer className="lp-footer">
      <span className="lp-brand">Paddock Pilot</span>
      <nav aria-label={t('navigation.footer')}>
        <Link to="/pricing">{t('navigation.plans')}</Link>
        <Link to="/sign-in/$">{t('navigation.signIn')}</Link>
        <LanguageSelector compact />
        <button
          type="button"
          onClick={() => {
            home.current?.focus({ preventScroll: true })
            window.scrollTo({
              top: 0,
              behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
                .matches
                ? 'instant'
                : 'smooth',
            })
          }}
        >
          {t('publicLanding.back')} <DownArrow />
        </button>
      </nav>
    </footer>
  )
}
