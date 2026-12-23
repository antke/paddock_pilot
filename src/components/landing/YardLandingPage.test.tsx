// @vitest-environment jsdom
import type * as RouterModule from '@tanstack/react-router'
import type { ComponentProps } from 'react'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { LocaleProvider } from '#/i18n/LocaleProvider'
import { PublicLandingPage } from './PublicLandingPage'

vi.mock('@tanstack/react-router', async (importOriginal) => ({
  ...(await importOriginal<typeof RouterModule>()),
  Link: ({ to, ...props }: ComponentProps<'a'> & { to: string }) => (
    <a href={to} {...props} />
  ),
}))

/** `matching` is the part of each media query that should match. */
function stubMedia(matching?: string) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: matching !== undefined && query.includes(matching),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }))
}

beforeEach(() => stubMedia())
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  localStorage.clear()
})

const page = () => document.querySelector('.yl')
const part = (selector: string) => {
  const element = document.querySelector<HTMLElement>(selector)
  if (!element) throw new Error(`Missing ${selector}`)
  return element
}

describe('YardLandingPage', () => {
  it('tells the story in order, with signup at both ends', () => {
    render(<PublicLandingPage />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
      'Less admin. More time with your horse.',
    )
    expect(
      screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent),
    ).toEqual([
      'What time is the vet coming?',
      'Thursday',
      'Where’s Juniper’s passport number?',
      'What’s Juniper got on this week?',
      'When was Juniper’s last trim?',
      'No more scrolling back through the chat.',
    ])
    const signUp = screen.getAllByRole('link', { name: 'Create your account' })
    expect(signUp.map((link) => link.getAttribute('href'))).toEqual([
      '/sign-up/$',
      '/sign-up/$',
    ])
    for (const link of screen.getAllByRole('link', { name: 'Sign in' }))
      expect(link.getAttribute('href')).toBe('/sign-in/$')
  })

  it('is plain, complete content when motion is off', () => {
    render(<PublicLandingPage />)
    expect(page()?.hasAttribute('data-live')).toBe(false)
    expect(part('[data-note=time]').hasAttribute('style')).toBe(false)
    expect(
      screen.getAllByRole('listitem').map((row) => row.textContent),
    ).toEqual([
      '7:30TurnoutAnna, north paddock',
      '11:15Bring both horses inAdam. Passports are in the tack room',
      '11:30Vet visit, Juniper and BrambleDr Ellis, 07700 900 184',
      '4:00FarrierBramble',
      'AnnaCan someone send the vet’s number again?',
      'AdamAnd did anyone tell the others it moved?',
      'It’s all in Paddock Pilot.',
      'AnnaPerfect. In other news, this face.',
    ])
  })

  it('moves every note into the plan with the scroll, and back out again', () => {
    stubMedia('no-preference')
    vi.stubGlobal('requestAnimationFrame', (run: FrameRequestCallback) => {
      run(0)
      return 0
    })
    Object.defineProperty(document, 'fonts', {
      configurable: true,
      value: { ready: Promise.resolve() },
    })
    const { unmount } = render(<PublicLandingPage />)
    const top = vi.spyOn(part('.yl-sort'), 'getBoundingClientRect')
    const scrollPast = (px: number) => {
      top.mockReturnValue(new DOMRect(0, -px, 1200, 2000))
      fireEvent.scroll(window)
    }
    const notes = ['day', 'time', 'vet', 'doctor', 'turnout', 'adam', 'farrier']
    const state = () =>
      notes.map((name) => [
        part(`[data-note=${name}]`).style.opacity,
        part(`[data-lands=${name}]`).style.getPropertyValue('--in'),
      ])

    expect(page()?.hasAttribute('data-live')).toBe(true)
    expect(state()).toEqual(notes.map(() => ['1', '0']))
    scrollPast(5000)
    expect(state()).toEqual(notes.map(() => ['0', '1']))
    scrollPast(0)
    expect(state()).toEqual(notes.map(() => ['1', '0']))

    const message = part('.yl-chat li')
    const place = vi.spyOn(message, 'getBoundingClientRect')
    for (const [y, arrived] of [
      [window.innerHeight, '0'],
      [window.innerHeight / 2, '1'],
    ] as const) {
      place.mockReturnValue(new DOMRect(0, y, 300, 60))
      fireEvent.scroll(window)
      expect(message.style.getPropertyValue('--in')).toBe(arrived)
    }

    const removed = vi.spyOn(window, 'removeEventListener')
    unmount()
    expect(removed.mock.calls.map(([type]) => type)).toEqual(
      expect.arrayContaining(['scroll', 'resize']),
    )
    Reflect.deleteProperty(document, 'fonts')
  })

  it('carries one horse photo down the page, from the opening to the chat', () => {
    stubMedia('no-preference')
    vi.stubGlobal('requestAnimationFrame', (run: FrameRequestCallback) => {
      run(0)
      return 0
    })
    Object.defineProperty(document, 'fonts', {
      configurable: true,
      value: { ready: Promise.resolve() },
    })
    // jsdom has no layout, so stack the sections the way a browser would.
    const view = window.innerHeight
    let scrolled = 0
    const place = (selector: string, y: number) =>
      vi
        .spyOn(part(selector), 'getBoundingClientRect')
        .mockImplementation(() => new DOMRect(0, y - scrolled, 1200, 100))
    render(<PublicLandingPage />)
    place('.yl-sort', view)
    vi.spyOn(part('.yl-sort'), 'offsetTop', 'get').mockReturnValue(view)
    vi.spyOn(part('.yl-sort'), 'offsetHeight', 'get').mockReturnValue(view * 2)
    vi.spyOn(part('.yl-stage'), 'offsetHeight', 'get').mockReturnValue(view)
    // The record holds the screen from 3 to 5 while the app changes tabs.
    place('.yl-record', view * 3)
    vi.spyOn(part('.yl-record'), 'offsetHeight', 'get').mockReturnValue(
      view * 3,
    )
    vi.spyOn(part('.yl-desk'), 'offsetHeight', 'get').mockReturnValue(view)
    place('[data-stop=chat]', view * 6.5)
    vi.spyOn(document.documentElement, 'scrollHeight', 'get').mockReturnValue(
      view * 8,
    )

    const shownAt = (screens: number) => {
      scrolled = view * screens
      fireEvent.scroll(window)
      return [...document.querySelectorAll<HTMLElement>('[data-here]')].map(
        (print) => print.dataset.stop,
      )
    }
    const journey = [0, 0.6, 1, 1.45, 1.8, 2.5, 3, 4, 5, 5.5, 6.2]
    const expected = [
      ['hero'],
      ['flight'],
      ['notes'],
      ['flight'],
      ['plan'],
      ['flight'],
      ['record'],
      ['record'],
      ['record'],
      ['flight'],
      ['chat'],
    ]
    expect(journey.map(shownAt)).toEqual(expected)
    expect([...journey].reverse().map(shownAt)).toEqual([...expected].reverse())

    // Meanwhile the app goes through its tabs, each with its own question.
    const questionAt = (screens: number) => {
      shownAt(screens)
      return [...document.querySelectorAll<HTMLElement>('.yl-views > div')].map(
        (question) => question.style.getPropertyValue('--on'),
      )
    }
    expect([3.2, 4, 4.8].map(questionAt)).toEqual([
      ['1', '0', '0'],
      ['0', '1', '0'],
      ['0', '0', '1'],
    ])

    // Clicking a tab goes to the point in the scroll where it is open.
    const scrollTo = vi.fn()
    vi.stubGlobal('scrollTo', scrollTo)
    for (const [i, name] of ['Profile', 'Activity', 'Timeline'].entries()) {
      vi.stubGlobal('scrollY', scrolled)
      const tab = screen.getByRole('button', { name })
      fireEvent.click(tab)
      const { top } = scrollTo.mock.lastCall?.[0] as { top: number }
      expect(questionAt(top / view).indexOf('1')).toBe(i)
      expect(tab.getAttribute('aria-pressed')).toBe('true')
    }
    Reflect.deleteProperty(document, 'fonts')
  })

  it('switches the app tabs in place when motion is off', () => {
    render(<PublicLandingPage />)
    const pressed = () =>
      screen
        .getAllByRole('button', { pressed: true })
        .map((tab) => tab.textContent)
    expect(pressed()).toEqual(['Timeline'])
    fireEvent.click(screen.getByRole('button', { name: 'Activity' }))
    expect(pressed()).toEqual(['Activity'])
    expect(part('.yl-app-panels').style.getPropertyValue('--tab')).toBe('1')
  })

  it('takes keyboard focus to the example', () => {
    render(<PublicLandingPage />)
    const example = screen.getByRole('region', {
      name: 'An example vet visit',
    })
    example.scrollIntoView = vi.fn()
    fireEvent.click(screen.getByRole('button', { name: 'See how it works' }))
    expect(document.activeElement).toBe(example)
    expect(example.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' })
  })

  it('keeps the board page for Polish visitors, and switches both ways', () => {
    render(
      <LocaleProvider>
        <PublicLandingPage />
      </LocaleProvider>,
    )
    expect(page()).not.toBeNull()
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'pl' } })
    expect(page()).toBeNull()
    expect(
      screen.getByRole('heading', { name: /Mniej planowania/ }),
    ).toBeTruthy()
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'en' } })
    expect(page()).not.toBeNull()
  })
})
