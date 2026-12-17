import { Link } from '@tanstack/react-router'
import { useRef } from 'react'
import { LanguageSelector } from '#/i18n/LanguageSelector'
import { useT } from '#/i18n/LocaleProvider'
import { CountryPage } from './CountryLandingHero'
import { YardBoard } from './YardBoard'
import type { YardBoardHandle } from './YardBoard'
import './publicLanding.css'

function DownArrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3v17m-7-7 7 7 7-7" />
    </svg>
  )
}

export function PublicLandingPage() {
  const t = useT()
  const board = useRef<YardBoardHandle>(null)
  const home = useRef<HTMLAnchorElement>(null)

  return (
    <CountryPage>
      <div className="lp">
        <a href="#country-main" className="country-skip">
          {t('navigation.skip')}
        </a>
        <main id="country-main">
          <section className="lp-hero" aria-labelledby="lp-title">
            <header className="lp-line">
              <Link
                to="/"
                ref={home}
                aria-label={t('navigation.brandHome')}
                className="lp-brand"
              >
                Paddock Pilot
              </Link>
              <Link className="lp-sign-in" to="/sign-in/$">
                {t('navigation.signIn')}
              </Link>
              <button
                type="button"
                className="lp-see"
                onClick={() => board.current?.showExample()}
              >
                {t('publicLanding.see')} <DownArrow />
              </button>
            </header>
            <div className="lp-lead">
              <h1 id="lp-title">
                {t('publicLanding.headline1')}{' '}
                <span>{t('publicLanding.headline2')}</span>
              </h1>
              <p>{t('publicLanding.intro')}</p>
            </div>
            {/* Andres Molina, Unsplash License, https://unsplash.com/photos/6wXEuFnaCFs */}
            <div className="lp-photo">
              <img
                src="/landing/barn-aisle-1900.jpg"
                srcSet="/landing/barn-aisle-960.jpg 960w, /landing/barn-aisle-1900.jpg 1900w"
                sizes="100vw"
                width={1900}
                height={1267}
                fetchPriority="high"
                alt={t('publicLanding.photo')}
              />
            </div>
          </section>
          <YardBoard ref={board} />
          <section className="lp-end" aria-labelledby="lp-share-title">
            <div className="lp-cancelled">
              <span>{t('publicLanding.resend')}</span>
              <span>{t('publicLanding.tell')}</span>
              <span>{t('publicLanding.number')}</span>
            </div>
            <h2 id="lp-share-title">{t('publicLanding.shareTitle')}</h2>
            <p>{t('publicLanding.shareCopy')}</p>
            <Link to="/sign-up/$" className="country-button">
              {t('landing.createAccount')}
            </Link>
          </section>
        </main>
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
                  behavior: window.matchMedia(
                    '(prefers-reduced-motion: reduce)',
                  ).matches
                    ? 'instant'
                    : 'smooth',
                })
              }}
            >
              {t('publicLanding.back')} <DownArrow />
            </button>
          </nav>
        </footer>
      </div>
    </CountryPage>
  )
}
