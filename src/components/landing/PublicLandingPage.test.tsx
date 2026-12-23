// @vitest-environment jsdom
import type * as RouterModule from '@tanstack/react-router'
import type { ComponentProps } from 'react'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { LocaleProvider } from '#/i18n/LocaleProvider'
import { BoardLandingPage, PublicLandingPage } from './PublicLandingPage'

vi.mock('@tanstack/react-router', async (importOriginal) => ({
  ...(await importOriginal<typeof RouterModule>()),
  Link: ({ to, ...props }: ComponentProps<'a'> & { to: string }) => (
    <a href={to} {...props} />
  ),
}))

beforeEach(() => {
  vi.stubGlobal('matchMedia', () => ({
    matches: false,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }))
})
afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  localStorage.clear()
})

const reveal = () =>
  screen.getByRole('button', { name: 'See it in Paddock Pilot' })
const reset = () =>
  screen.getByRole('button', { name: 'Show the scattered notes' })
const region = () =>
  screen.getByRole('region', { name: 'An example vet visit' })

function scrollToBoard() {
  vi.stubGlobal('scrollY', 750)
  vi.spyOn(region(), 'getBoundingClientRect').mockReturnValue(
    new DOMRect(0, 40, 1200, 650),
  )
  fireEvent.scroll(window)
}

describe('BoardLandingPage', () => {
  it('keeps the approved story, text-only brand and working account routes', () => {
    render(<BoardLandingPage />)
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(
      'Less admin. More time with your horse.',
    )
    expect(screen.getByRole('main').id).toBe('country-main')
    expect(
      screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent),
    ).toEqual([
      'What time is the vet coming?',
      'Save the group chat for horse photos.',
    ])
    for (const wordmark of screen.getAllByText('Paddock Pilot')) {
      expect(wordmark.querySelector('img,svg')).toBeNull()
    }
    expect(
      screen
        .getByRole('link', { name: 'Create your account' })
        .getAttribute('href'),
    ).toBe('/sign-up/$')
    for (const link of screen.getAllByRole('link', { name: 'Sign in' }))
      expect(link.getAttribute('href')).toBe('/sign-in/$')
    expect(
      screen.getByRole('link', { name: 'Plans' }).getAttribute('href'),
    ).toBe('/pricing')
    expect(screen.getByRole('img', { name: /sunlit stable/ })).toBeTruthy()
    expect(
      screen.getByRole('img', { name: /crossed-out appointment/ }),
    ).toBeTruthy()
  })

  it('shows the full visit and returns keyboard focus when switching back', () => {
    render(<BoardLandingPage />)
    fireEvent.click(reveal())
    expect(
      screen.getByRole('heading', { name: 'Thursday at 11:30.' }),
    ).toBeTruthy()
    expect(screen.getAllByRole('term').map((term) => term.textContent)).toEqual(
      ['Appointment', 'Bring along', 'Contact'],
    )
    expect(
      screen.getAllByRole('definition').map((item) => item.textContent),
    ).toEqual([
      'Vet visitJuniper & Bramble',
      'Both passportsIn the tack room',
      'Dr Ellis07700 900 184',
    ])
    expect(document.activeElement).toBe(reset())
    fireEvent.click(reset())
    expect(document.activeElement).toBe(reveal())
  })

  it('scrolls to the example on request and never holds the visitor there', () => {
    vi.useFakeTimers()
    vi.stubGlobal('scrollTo', vi.fn())
    vi.stubGlobal('scrollBy', vi.fn())
    render(<BoardLandingPage />)
    const board = region()
    board.scrollIntoView = vi.fn()
    fireEvent.click(screen.getByRole('button', { name: 'See how it works' }))
    expect(board.scrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'center',
    })
    scrollToBoard()
    expect(reveal()).toBeTruthy()
    act(() => {
      vi.advanceTimersByTime(1000)
    })
    expect(reset()).toBeTruthy()
    fireEvent.click(reset())
    fireEvent.scroll(window)
    act(() => {
      vi.advanceTimersByTime(1500)
    })
    expect(reveal()).toBeTruthy()
    expect(window.scrollBy).not.toHaveBeenCalled()
    expect(window.scrollTo).not.toHaveBeenCalled()
  })

  it('cancels a pending reveal when returning to the top', () => {
    vi.useFakeTimers()
    render(<BoardLandingPage />)
    scrollToBoard()
    vi.stubGlobal('scrollY', 0)
    fireEvent.scroll(window)
    act(() => {
      vi.advanceTimersByTime(2000)
    })
    expect(reveal()).toBeTruthy()
  })

  it('reveals immediately with reduced motion and resets at the top', () => {
    vi.stubGlobal('matchMedia', () => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }))
    render(<BoardLandingPage />)
    scrollToBoard()
    expect(reset()).toBeTruthy()
    vi.stubGlobal('scrollY', 0)
    fireEvent.scroll(window)
    expect(reveal()).toBeTruthy()
  })

  it('translates the story and controls for Polish visitors', () => {
    render(
      <LocaleProvider>
        <PublicLandingPage />
      </LocaleProvider>,
    )
    fireEvent.change(screen.getByRole('combobox'), { target: { value: 'pl' } })
    expect(
      screen.getByRole('heading', { name: /Mniej planowania/ }),
    ).toBeTruthy()
    fireEvent.click(
      screen.getByRole('button', { name: /Zobacz w\sPaddock Pilot/ }),
    )
    expect(
      screen.getByRole('heading', { name: /Czwartek o\s11:30/ }),
    ).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Załóż konto' })).toBeTruthy()
  })

  it('keeps rejected filler and invented commercial proof off the page', () => {
    const { container } = render(<BoardLandingPage />)
    const copy = (container.textContent ?? '').toLowerCase()
    for (const removed of [
      'for small stable owners and members.',
      'one record, there for the next person.',
      'notes after completion',
      'free trial',
      'trusted by',
      'cancel anytime',
      'no payment is required',
    ]) {
      expect(copy).not.toContain(removed)
    }
    for (const screenshot of [
      'stable-command-center',
      'horse-record',
      'provider-visit',
    ]) {
      expect(
        container.querySelector(`img[src="/landing/${screenshot}.png"]`),
      ).toBeNull()
    }
  })
})
