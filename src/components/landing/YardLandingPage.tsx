import { ClockCounterClockwiseIcon, HorseIcon } from '@phosphor-icons/react'
import { Link } from '@tanstack/react-router'
import { useLayoutEffect, useRef } from 'react'
import { EventIcon } from '#/components/icons/domain-icons'
import { useT } from '#/i18n/LocaleProvider'
import { CountryPage } from './CountryLandingHero'
import { LandingFooter } from './LandingFooter'
import { yardCopy as copy } from './yardLandingCopy'
import { driveYard } from './yardScroll'
import './publicLanding.css'
import './yardLanding.css'

function SignUpLink() {
  const t = useT()
  return (
    <Link to="/sign-up/$" className="yl-cta">
      {t('landing.createAccount')}
    </Link>
  )
}

/**
 * One photograph that travels down the page. Every stop holds its own framing of it in
 * CSS; "flight" is the copy that moves between them (see yardScroll.ts).
 */
function HorsePrint({
  stop,
  alt = '',
}: {
  stop: 'hero' | 'notes' | 'plan' | 'record' | 'chat' | 'flight'
  alt?: string
}) {
  return (
    <span className="yl-print" data-stop={stop}>
      {/* Andres Molina, Unsplash License, https://unsplash.com/photos/6wXEuFnaCFs */}
      <img
        src="/landing/barn-aisle-1900.jpg"
        width={1900}
        height={1267}
        fetchPriority={stop === 'hero' ? 'high' : undefined}
        alt={alt}
      />
    </span>
  )
}

/** Each note flies to the element in the plan whose `data-lands` matches its name. */
function ScatteredNotes() {
  const t = useT()
  return (
    <div
      className="yl-notes"
      role="img"
      aria-label={t('publicLanding.board.alt')}
    >
      <div className="yl-note yl-hand yl-ink" data-note="day">
        {t('publicLanding.board.day')}
      </div>
      <div className="yl-note yl-hand yl-ink" data-note="vet">
        {t('publicLanding.board.vet')}{' '}
        <del>{t('publicLanding.board.oldTime')}</del>
      </div>
      <div className="yl-note yl-hand yl-red" data-note="both">
        {t('publicLanding.board.both')}
        <svg viewBox="0 0 96 48" aria-hidden="true">
          <path d="M75 5C41 -2 6 6 4 25S56 52 82 37S86 1 57 3" />
        </svg>
      </div>
      <div className="yl-note yl-hand yl-slip" data-note="turnout">
        {t('publicLanding.board.turnout')}
        <br />
        Anna
        <br />
        {t('publicLanding.board.paddock')}
      </div>
      <div className="yl-note yl-bubble" data-note="time">
        <small>{t('publicLanding.board.sender')}</small>
        {t('publicLanding.board.update')}
      </div>
      <div className="yl-note yl-hand yl-slip" data-note="doctor">
        {t('publicLanding.board.doctor')}
        <br />
        {t('publicLanding.board.phone')}
      </div>
      <div className="yl-note yl-hand yl-red" data-note="passports">
        {t('publicLanding.board.passports')}
      </div>
      <div className="yl-note yl-bubble" data-note="adam">
        <small>Adam</small>
        {t('publicLanding.board.reply')}
      </div>
      <div className="yl-note yl-hand yl-ink" data-note="farrier">
        {copy.farrierNote}
      </div>
      <div className="yl-note yl-hand yl-ink" data-note="hay">
        {copy.hayNote}
      </div>
      <div className="yl-note yl-hand yl-red" data-note="rug">
        {copy.rugNote}
      </div>
      <div className="yl-note yl-bubble" data-note="sunday">
        {copy.sundayNote}
      </div>
    </div>
  )
}

function ThursdayPlan() {
  const t = useT()
  const { plan } = copy
  return (
    <div className="yl-plan">
      <header>
        <h2 className="yl-lands" data-lands="day">
          {t('publicLanding.board.day')}
        </h2>
        <p className="yl-lands yl-plan-intro">{plan.intro}</p>
      </header>
      <ol className="yl-rows">
        <li data-lands="turnout">
          <time className="yl-lands">{plan.turnout.time}</time>
          <h3 className="yl-lands">{plan.turnout.title}</h3>
          <p className="yl-lands">{plan.turnout.detail}</p>
        </li>
        <li data-lands="adam">
          <time className="yl-lands">{plan.horses.time}</time>
          <h3 className="yl-lands">{plan.horses.title}</h3>
          <p className="yl-lands">{plan.horses.detail}</p>
        </li>
        {/* Three notes make up this row, so its parts land one by one. */}
        <li className="yl-vet-row">
          <time className="yl-lands" data-lands="time">
            {plan.vet.time}
          </time>
          <h3 className="yl-lands" data-lands="vet">
            {plan.vet.title}
          </h3>
          <p className="yl-lands" data-lands="doctor">
            {t('publicLanding.board.doctor')}, {t('publicLanding.board.phone')}
          </p>
          <HorsePrint stop="plan" />
        </li>
        <li data-lands="farrier">
          <time className="yl-lands">{plan.farrier.time}</time>
          <h3 className="yl-lands">{plan.farrier.title}</h3>
          <p className="yl-lands">{plan.farrier.detail}</p>
        </li>
      </ol>
    </div>
  )
}

// The capture heights reserve each panel's space, so it can be measured before it loads.
const appTabs = {
  profile: { Icon: HorseIcon, wide: 1128, phone: 1248 },
  activity: { Icon: EventIcon, wide: 1226, phone: 1226 },
  timeline: { Icon: ClockCounterClockwiseIcon, wide: 1092, phone: 1068 },
}

/**
 * Juniper's page in the app, cut down to three tabs. The header mirrors HorseDetail; the
 * panels are captures of the real screens. yardScroll.ts opens the tabs, from the scroll
 * or a click. Without motion the last one starts open.
 */
function HorsePage() {
  const t = useT()
  const { record } = copy
  return (
    <div className="yl-screen" role="group" aria-label={record.screen}>
      <div className="yl-app">
        <div className="yl-app-head">
          <div className="yl-app-photo">
            <span aria-hidden="true">{Array.from(record.horse)[0]}</span>
            <HorsePrint stop="record" />
          </div>
          <div>
            <b>{record.horse}</b>
            <span>{record.about}</span>
          </div>
        </div>
        <div className="yl-app-tabs">
          {record.views.map(({ id }, i) => {
            const { Icon } = appTabs[id]
            return (
              <button
                key={id}
                type="button"
                aria-pressed={i === record.views.length - 1}
              >
                <Icon aria-hidden="true" />
                {t(`horseDetail.${id}`)}
              </button>
            )
          })}
          <i />
        </div>
        <div className="yl-app-window">
          <div className="yl-app-panels">
            {record.views.map(({ id, screen }) => (
              <picture key={id}>
                <source
                  media="(max-width: 799px)"
                  srcSet={`/landing/app-${id}-phone.jpg`}
                  width={816}
                  height={appTabs[id].phone}
                />
                <img
                  src={`/landing/app-${id}-wide.jpg`}
                  width={1160}
                  height={appTabs[id].wide}
                  fetchPriority="low"
                  alt={screen}
                />
              </picture>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/** Anna and Adam keep the message colours they have in the scattered notes. */
function YardChat() {
  const { chat } = copy
  return (
    <ol className="yl-chat" aria-label={chat.label}>
      <li>
        <div className="yl-bubble">
          <small>Anna</small>
          {chat.number}
        </div>
      </li>
      <li>
        <div className="yl-bubble yl-adam">
          <small>Adam</small>
          {chat.others}
        </div>
      </li>
      <li className="yl-mine">
        <div className="yl-bubble">{chat.answer}</div>
      </li>
      <li>
        <div className="yl-bubble">
          <small>Anna</small>
          <HorsePrint stop="chat" alt={chat.photo} />
          {chat.news}
        </div>
      </li>
    </ol>
  )
}

export function YardLandingPage() {
  const t = useT()
  const page = useRef<HTMLDivElement>(null)
  const home = useRef<HTMLAnchorElement>(null)
  const example = useRef<HTMLElement>(null)

  useLayoutEffect(
    () => (page.current ? driveYard(page.current) : undefined),
    [],
  )

  function showExample() {
    example.current?.focus({ preventScroll: true })
    example.current?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'instant'
        : 'smooth',
    })
  }

  return (
    <CountryPage>
      <div className="lp yl" ref={page}>
        <a href="#country-main" className="country-skip">
          {t('navigation.skip')}
        </a>
        <main id="country-main">
          <section className="yl-hero" aria-labelledby="yl-title">
            <header className="yl-line">
              <Link
                to="/"
                ref={home}
                aria-label={t('navigation.brandHome')}
                className="lp-brand"
              >
                Paddock Pilot
              </Link>
              <button type="button" className="yl-see" onClick={showExample}>
                {t('publicLanding.see')}
              </button>
              <Link to="/sign-in/$">{t('navigation.signIn')}</Link>
            </header>
            <div className="yl-cover">
              <h1 id="yl-title">
                <span>{t('publicLanding.headline1')}</span>{' '}
                <span>{t('publicLanding.headline2')}</span>
              </h1>
              <div className="yl-intro">
                <p>{t('publicLanding.intro')}</p>
                <SignUpLink />
              </div>
              <div className="yl-portrait">
                <HorsePrint stop="hero" alt={t('publicLanding.photo')} />
                <div className="yl-pins" aria-hidden="true">
                  <span className="yl-hand yl-slip" data-pin="bramble">
                    {copy.pins.bramble}
                  </span>
                  <span className="yl-hand yl-slip" data-pin="juniper">
                    {copy.pins.juniper}
                  </span>
                  <span className="yl-hand yl-slip" data-pin="juniper-alone">
                    {copy.pins.juniperAlone}
                  </span>
                  <span className="yl-bubble" data-pin="hack">
                    <small>Anna</small>
                    {copy.pins.hack}
                  </span>
                  <span className="yl-bubble" data-pin="reply">
                    <small>Adam</small>
                    {copy.pins.reply}
                  </span>
                  <span className="yl-hand yl-slip" data-pin="carrots">
                    {copy.pins.carrots}
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section
            className="yl-sort"
            ref={example}
            tabIndex={-1}
            aria-label={t('publicLanding.board.label')}
          >
            <div className="yl-stage">
              <div className="yl-ask">
                <h2>{t('publicLanding.board.question')}</h2>
                <p>{t('publicLanding.board.problem')}</p>
              </div>
              <div className="yl-tide" />
              <ThursdayPlan />
              <HorsePrint stop="notes" />
              <ScatteredNotes />
            </div>
          </section>

          <section className="yl-record" aria-label={copy.record.label}>
            <div className="yl-desk">
              <div className="yl-views">
                {copy.record.views.map(({ id, title, text }) => (
                  <div key={id}>
                    <h2>{title}</h2>
                    <p>{text}</p>
                  </div>
                ))}
              </div>
              <HorsePage />
            </div>
          </section>

          <section className="yl-finale" aria-labelledby="yl-finale-title">
            <div>
              <h2 id="yl-finale-title">{copy.finale.title}</h2>
              <p>{copy.finale.text}</p>
              <SignUpLink />
            </div>
            <YardChat />
          </section>
          <HorsePrint stop="flight" />
        </main>
        <LandingFooter home={home} />
      </div>
    </CountryPage>
  )
}
