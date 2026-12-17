import { useEffect, useImperativeHandle, useRef, useState } from 'react'
import type { Ref } from 'react'
import { Button } from '#/components/ui/button'
import { useT } from '#/i18n/LocaleProvider'
import { CountryArrow } from './CountryLandingHero'

export type YardBoardHandle = { showExample: () => void }

function ScatteredNotes() {
  const t = useT()
  return (
    <div
      className="lp-mess"
      role="img"
      aria-label={t('publicLanding.board.alt')}
    >
      <div className="lp-ink lp-board-note">
        <strong>{t('publicLanding.board.day')}</strong>
        <br />
        {t('publicLanding.board.vet')}{' '}
        <del>{t('publicLanding.board.oldTime')}</del>
      </div>
      <div className="lp-ink lp-both">
        {t('publicLanding.board.both')}
        <svg viewBox="0 0 96 48" aria-hidden="true">
          <path d="M75 5C41 -2 6 6 4 25S56 52 82 37S86 1 57 3" />
        </svg>
      </div>
      <div className="lp-slip lp-turnout">
        {t('publicLanding.board.turnout')}
        <br />
        Anna
        <br />
        {t('publicLanding.board.paddock')}
      </div>
      <div className="lp-bubble lp-update">
        <small>{t('publicLanding.board.sender')}</small>
        <p>{t('publicLanding.board.update')}</p>
      </div>
      <div className="lp-slip lp-phone-note">
        {t('publicLanding.board.doctor')}
        <span>{t('publicLanding.board.phone')}</span>
      </div>
      <div className="lp-ink lp-passports">
        {t('publicLanding.board.passports')}
        <svg viewBox="0 0 64 66" aria-hidden="true">
          <path d="M56 3Q13 7 15 56M3 43L15 58L28 42" />
        </svg>
      </div>
      <div className="lp-bubble lp-reply">
        <small>Adam</small>
        {t('publicLanding.board.reply')}
      </div>
      <div className="lp-ink lp-farrier">
        {t('publicLanding.board.farrier')}{' '}
        <b>{t('publicLanding.board.farrierTime')}</b>
      </div>
      <div className="lp-ink lp-ghost">{t('publicLanding.board.ghost')}</div>
    </div>
  )
}

function VisitPlan() {
  const t = useT()
  return (
    <>
      <h2>
        {t('publicLanding.board.day')}{' '}
        <time dateTime="11:30">{t('publicLanding.board.time')}</time>
      </h2>
      <p>{t('publicLanding.board.handoff')}</p>
      <dl className="lp-plan">
        <div>
          <dt>{t('publicLanding.board.appointment')}</dt>
          <dd>
            {t('publicLanding.board.visit')}
            <small>{t('publicLanding.board.horses')}</small>
          </dd>
        </div>
        <div>
          <dt>{t('publicLanding.board.bring')}</dt>
          <dd>
            {t('publicLanding.board.documents')}
            <small>{t('publicLanding.board.location')}</small>
          </dd>
        </div>
        <div>
          <dt>{t('publicLanding.board.contact')}</dt>
          <dd>
            {t('publicLanding.board.doctor')}
            <small>{t('publicLanding.board.phone')}</small>
          </dd>
        </div>
      </dl>
    </>
  )
}

export function YardBoard({ ref }: { ref: Ref<YardBoardHandle> }) {
  const t = useT()
  const board = useRef<HTMLElement>(null)
  const [clean, setClean] = useState(false)
  const [manual, setManual] = useState(false)
  const moveFocus = useRef(false)

  // Keep the manual choice until the visitor returns to the opening.
  useEffect(() => {
    const section = board.current
    if (!section) return
    if (moveFocus.current) {
      section
        .querySelector<HTMLElement>('.lp-toggle:not([inert] *)')
        ?.focus({ preventScroll: true })
      moveFocus.current = false
    }
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let timer: number | undefined
    const cancel = () => {
      window.clearTimeout(timer)
      timer = undefined
    }
    function reveal() {
      moveFocus.current = section?.contains(document.activeElement) ?? false
      setClean(true)
    }
    function follow() {
      if (!section) return
      const { top, height } = section.getBoundingClientRect()
      const viewport = window.innerHeight
      if (top >= viewport * 0.85 || window.scrollY <= 1) {
        cancel()
        setManual(false)
        setClean(false)
        return
      }
      if (clean || manual) return
      // Centre the example on a tall screen. A short screen can start at its top.
      const threshold = Math.max(0, (viewport - height) / 2) + viewport * 0.08
      const atEnd =
        window.scrollY + viewport >= document.documentElement.scrollHeight - 2
      if (top > threshold && !atEnd) {
        cancel()
        return
      }
      if (motion.matches) reveal()
      else timer ??= window.setTimeout(reveal, 950)
    }
    window.addEventListener('scroll', follow, { passive: true })
    window.addEventListener('resize', follow)
    motion.addEventListener('change', follow)
    return () => {
      cancel()
      window.removeEventListener('scroll', follow)
      window.removeEventListener('resize', follow)
      motion.removeEventListener('change', follow)
    }
  }, [clean, manual])

  useImperativeHandle(ref, () => ({
    showExample() {
      const section = board.current
      if (!section) return
      const reduced = window.matchMedia(
        '(prefers-reduced-motion: reduce)',
      ).matches
      setManual(false)
      setClean(false)
      section.focus({ preventScroll: true })
      section.scrollIntoView({
        block: section.offsetHeight > window.innerHeight ? 'start' : 'center',
        behavior: reduced ? 'instant' : 'smooth',
      })
    },
  }))

  function toggle() {
    moveFocus.current = true
    setManual(true)
    setClean(!clean)
  }

  return (
    <section
      className={clean ? 'lp-board lp-clean' : 'lp-board'}
      ref={board}
      tabIndex={-1}
      aria-label={t('publicLanding.board.label')}
      aria-live="polite"
    >
      <div className="lp-before" inert={clean} aria-hidden={clean}>
        <div className="lp-question">
          <h2>{t('publicLanding.board.question')}</h2>
          <p>{t('publicLanding.board.problem')}</p>
          <Button
            variant="link"
            className="lp-toggle"
            onClick={toggle}
            aria-controls="lp-visit"
          >
            {t('publicLanding.board.reveal')} <CountryArrow />
          </Button>
        </div>
        <ScatteredNotes />
      </div>
      <div
        className="lp-after"
        id="lp-visit"
        inert={!clean}
        aria-hidden={!clean}
      >
        <VisitPlan />
        <Button variant="link" className="lp-toggle" onClick={toggle}>
          {t('publicLanding.board.reset')} <CountryArrow />
        </Button>
      </div>
    </section>
  )
}
