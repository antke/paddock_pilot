/** Scroll position in, styles out. Nothing here moves or holds the page itself. */
const clamp = (n: number) => Math.min(1, Math.max(0, n))
const span = (p: number, from: number, to: number) =>
  clamp((p - from) / (to - from))
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

// How the stylesheet frames the horse photograph at each of its stops.
const frameVars = [
  '--crop',
  '--fx',
  '--fy',
  '--turn',
  '--edge',
  '--round',
  '--shade',
] as const
type Frame = Record<(typeof frameVars)[number], number>

type Timing = readonly [from: number, to: number, fade?: number]

// Each note's flight, as a share of the section's scroll, and a second timing where
// phones need one. The order clears each spot before text arrives there: on wide
// screens the whiteboard and sticky notes sit over the heading, on phones Adam's
// message has to pass the vet's row.
const flightTimes: ReadonlyArray<
  readonly [note: string, wide: Timing, small?: Timing]
> = [
  ['day', [0.4, 0.56], [0.14, 0.32]],
  ['time', [0.18, 0.38], [0.22, 0.42]],
  ['vet', [0.24, 0.44], [0.34, 0.54]],
  ['doctor', [0.32, 0.52], [0.42, 0.62]],
  ['turnout', [0.52, 0.72]],
  ['adam', [0.62, 0.83], [0.62, 0.83, 0.15]],
  ['farrier', [0.72, 0.92]],
]

// How far through the app's scene each tab has slid into place.
const tabOpens = [0.02, 0.4, 0.76]

/**
 * Drives the landing page's two scenes. While motion is off (reduced motion, or a
 * screen too short to hold a scene) `data-live` is absent and the page is plain flow.
 */
export function driveYard(root: HTMLElement) {
  const motion = window.matchMedia(
    '(prefers-reduced-motion: no-preference) and (min-height: 600px)',
  )
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const phone = window.matchMedia('(max-width: 799px)')
  const touch = window.matchMedia('(pointer: coarse)')

  const find = (selector: string) => {
    const element = root.querySelector<HTMLElement>(selector)
    if (!element) throw new Error(`Landing scene is missing ${selector}`)
    return element
  }
  const sort = find('.yl-sort')
  const stage = find('.yl-stage')
  const messages = [...root.querySelectorAll<HTMLElement>('.yl-chat li')]
  const record = find('.yl-record')
  const desk = find('.yl-desk')
  const appWindow = find('.yl-app-window')
  const panels = find('.yl-app-panels')
  const line = find('.yl-app-tabs i')
  // The app's three tabs, each with its question and its panel.
  const tabs = [
    ...root.querySelectorAll<HTMLElement>('.yl-app-tabs button'),
  ].map((tab, i) => ({
    tab,
    question: find(`.yl-views > :nth-child(${i + 1})`),
    panel: find(`.yl-app-panels > :nth-child(${i + 1})`),
    from: 0,
    line: 0,
    overflow: 0,
  }))
  const prints = {
    chat: find('[data-stop=chat]'),
    flight: find('[data-stop=flight]'),
  }
  const stops = ['hero', 'notes', 'plan', 'record', 'chat'].map((name) => ({
    print: find(`[data-stop=${name}]`),
    frame: Object.fromEntries(frameVars.map((v) => [v, 0])) as Frame,
  }))
  const vetRow = find('.yl-vet-row')
  const intro = find('.yl-plan-intro')
  const drops = [
    { note: find('[data-note=both]'), at: 0.3 },
    { note: find('[data-note=passports]'), at: 0.36 },
    { note: find('[data-note=hay]'), at: 0.16 },
    { note: find('[data-note=rug]'), at: 0.28 },
    { note: find('[data-note=sunday]'), at: 0.22 },
  ]
  const flights = flightTimes.map(([name, wide, small = wide]) => ({
    note: find(`[data-note=${name}]`),
    target: find(`[data-lands=${name}]`),
    wide,
    small,
    turn: 0,
    y: 0,
    dx: 0,
    dy: 0,
  }))

  let live = motion.matches
  let width = window.innerWidth
  let frame = 0

  function drawSort() {
    const view = stage.offsetHeight
    const p = clamp(
      -sort.getBoundingClientRect().top / Math.max(1, sort.offsetHeight - view),
    )
    const tide = ease(span(p, 0.06, 0.32))
    const edge = view * (1 - tide)
    stage.style.setProperty('--tide', String(tide))
    stage.style.setProperty('--gone', String(span(p, 0.06, 0.2)))
    for (const { note, target, wide, small, turn, y, dx, dy } of flights) {
      const [from, to, fade = 0.62] = phone.matches ? small : wide
      const raw = span(p, from, to)
      const t = ease(raw)
      note.style.transform = `translate(${dx * t}px, ${dy * t}px) scale(${1 - 0.35 * t})`
      note.style.rotate = `${turn * (1 - t)}deg`
      note.style.opacity = String(1 - span(raw, fade, fade + 0.18))
      note.toggleAttribute('data-wet', y + dy * t > edge)
      target.style.setProperty(
        '--in',
        String(span(raw, fade + 0.18, fade + 0.38)),
      )
    }
    for (const { note, at } of drops) {
      note.style.opacity = String(1 - span(p, at, at + 0.08))
      note.toggleAttribute(
        'data-wet',
        note.offsetTop + note.offsetHeight / 2 > edge,
      )
    }
    intro.style.setProperty('--in', String(span(p, 0.5, 0.6)))
    vetRow.style.setProperty('--in', String(span(p, 0.34, 0.42)))
  }

  function press(open: number) {
    for (const [i, { tab }] of tabs.entries())
      tab.setAttribute('aria-pressed', String(i === open))
  }

  function drawRecord() {
    const p = clamp(
      -record.getBoundingClientRect().top /
        Math.max(1, record.offsetHeight - desk.offsetHeight),
    )
    const at =
      ease(span(p, 0.24, tabOpens[1])) + ease(span(p, 0.6, tabOpens[2]))
    panels.style.setProperty('--tab', String(at))
    press(Math.round(at))
    for (const [i, { tab, question, panel, overflow }] of tabs.entries()) {
      const on = String(clamp(1 - Math.abs(at - i) * 2.2))
      tab.style.setProperty('--on', on)
      question.style.setProperty('--on', on)
      question.style.setProperty('--off', String(i - at))
      // Where a panel is taller than the app's window, it scrolls while its tab is open.
      const read = span(p, tabOpens[i], [0.24, 0.6, 0.97][i])
      panel.style.transform = `translateY(${-overflow * read}px)`
    }
    const left = Math.min(Math.floor(at), tabs.length - 2)
    const [a, b] = [tabs[left], tabs[left + 1]]
    const between = (from: number, to: number) =>
      `${from + (to - from) * (at - left)}px`
    line.style.setProperty('--from', between(a.from, b.from))
    line.style.setProperty('--line', between(a.line, b.line))
  }

  /** While the scroll drives the tabs, a click scrolls to where that tab is open. */
  function openTab(event: MouseEvent) {
    const i = tabs.findIndex(({ tab }) => tab === event.currentTarget)
    if (!live) {
      panels.style.setProperty('--tab', String(i))
      press(i)
      return
    }
    window.scrollTo({
      top:
        window.scrollY +
        record.getBoundingClientRect().top +
        (record.offsetHeight - desk.offsetHeight) * tabOpens[i],
      behavior: 'smooth',
    })
  }

  /** How far the print has travelled from the stop before to each stop. */
  function legs() {
    const view = window.innerHeight
    const top = (element: HTMLElement) => element.getBoundingClientRect().top
    const sorted = clamp(
      -top(sort) / Math.max(1, sort.offsetHeight - stage.offsetHeight),
    )
    const chat = top(prints.chat)
    // On a tall screen the page can end before the chat photo gets halfway up.
    const left = document.documentElement.scrollHeight - view - window.scrollY
    const landed = Math.max(view * 0.5, chat - left + view * 0.03)
    // Where the opening is shorter than the screen, the print still starts at rest in it.
    const leaves = Math.min(view * 0.75, sort.offsetTop * 0.85)
    // It stays in the app until the last tab is done and the section moves on.
    const past = view - top(record) - record.offsetHeight
    return [
      span(-top(sort), -leaves, view * -0.05),
      phone.matches ? span(sorted, 0.4, 0.58) : span(sorted, 0.34, 0.52),
      span(-top(record), view * -0.8, view * -0.2),
      span(past, 0, past + chat - landed),
    ]
  }

  function drawPrint(travelled: number[]) {
    let leg = travelled.length - 1
    while (leg >= 0 && travelled[leg] === 0) leg--
    const t = leg < 0 ? 1 : travelled[leg]
    const flying = t < 1
    stops.forEach(({ print }, i) =>
      print.toggleAttribute('data-here', !flying && i === leg + 1),
    )
    prints.flight.toggleAttribute('data-here', flying)
    if (!flying) return

    const base = root.getBoundingClientRect()
    const [from, to] = [stops[leg], stops[leg + 1]].map(
      ({ print, frame: f }) => {
        const box = print.getBoundingClientRect()
        return {
          ...f,
          // The box grows with the tilt, but its centre stays put.
          x: box.left + box.width / 2 - base.left,
          y: box.top + box.height / 2 - base.top,
          width: print.offsetWidth,
          height: print.offsetHeight,
        }
      },
    )
    // The last leg keeps pace with the page, or the print would slip off the top.
    const moved = leg === travelled.length - 1 ? t : ease(t)
    const mix = (key: keyof typeof from) =>
      from[key] + (to[key] - from[key]) * moved
    const { style } = prints.flight
    for (const name of frameVars) style.setProperty(name, String(mix(name)))
    // A little toss in the air, one way and then the other.
    const toss = Math.sin(Math.PI * moved)
    style.setProperty(
      '--turn',
      String(mix('--turn') + toss * (leg % 2 ? -9 : 9)),
    )
    const [wide, high] = [mix('width'), mix('height')]
    style.width = `${wide}px`
    style.height = `${high}px`
    // On wide screens the first flight swings out to the right, around the next heading.
    const swing = leg === 0 && !phone.matches ? toss * base.width * 0.24 : 0
    // Not `transform`: it applies after the tilt, which would swing the print sideways.
    style.translate = `${mix('x') + swing - wide / 2}px ${mix('y') - high / 2}px`
  }

  function drawChat(photo: number) {
    // Each message arrives once its own place in the thread has scrolled into view.
    for (const message of messages) {
      const seen = 1 - message.getBoundingClientRect().top / window.innerHeight
      message.style.setProperty('--in', String(ease(span(seen, 0.08, 0.26))))
    }
    // The last one is the photo's, so it waits for the print.
    messages.at(-1)?.style.setProperty('--in', String(span(photo, 0.6, 0.85)))
  }

  function draw() {
    frame = 0
    if (!live) return
    const travelled = legs()
    drawPrint(travelled)
    drawSort()
    drawRecord()
    drawChat(travelled[3])
  }
  function queue() {
    frame ||= window.requestAnimationFrame(draw)
  }

  function measure() {
    root.toggleAttribute('data-live', live)
    if (!live) {
      // Hand every element back to the plain stylesheet.
      for (const { note, target } of flights) {
        note.removeAttribute('style')
        note.removeAttribute('data-wet')
        target.removeAttribute('style')
      }
      for (const { note } of drops) {
        note.removeAttribute('style')
        note.removeAttribute('data-wet')
      }
      for (const message of messages) message.removeAttribute('style')
      for (const { print } of stops) print.removeAttribute('data-here')
      prints.flight.removeAttribute('data-here')
      for (const { tab, question, panel } of tabs)
        for (const element of [tab, question, panel])
          element.removeAttribute('style')
      panels.removeAttribute('style')
      line.removeAttribute('style')
      press(tabs.length - 1)
      intro.removeAttribute('style')
      vetRow.removeAttribute('style')
      return
    }
    for (const { print, frame: f } of stops) {
      const css = getComputedStyle(print)
      for (const name of frameVars)
        f[name] = parseFloat(css.getPropertyValue(name)) || 0
    }
    for (const item of tabs) {
      item.from = item.tab.offsetLeft
      item.line = item.tab.offsetWidth
      item.overflow = Math.max(
        0,
        item.panel.offsetHeight - appWindow.clientHeight,
      )
    }
    const base = stage.getBoundingClientRect()
    for (const flight of flights) {
      const { note, target } = flight
      const goal = (
        target.tagName === 'LI'
          ? (target.querySelector('time') ?? target)
          : target
      ).getBoundingClientRect()
      flight.turn =
        parseFloat(getComputedStyle(note).getPropertyValue('--turn')) || 0
      flight.y = note.offsetTop + note.offsetHeight / 2
      flight.dx = goal.left - base.left - note.offsetLeft
      flight.dy = goal.top - base.top + goal.height / 2 - flight.y
    }
    draw()
  }

  function resize() {
    // A phone's browser bar changes the height mid-scroll. Switching layouts then
    // would throw the reader up or down the page, so only a new width decides again.
    if (window.innerWidth !== width || !touch.matches) live = motion.matches
    width = window.innerWidth
    measure()
  }
  function preference() {
    live = motion.matches
    measure()
  }

  measure()
  if (live) void document.fonts.ready.then(measure)
  window.addEventListener('scroll', queue, { passive: true })
  window.addEventListener('resize', resize)
  reduced.addEventListener('change', preference)
  for (const { tab } of tabs) tab.addEventListener('click', openTab)
  return () => {
    window.cancelAnimationFrame(frame)
    window.removeEventListener('scroll', queue)
    window.removeEventListener('resize', resize)
    reduced.removeEventListener('change', preference)
    for (const { tab } of tabs) tab.removeEventListener('click', openTab)
  }
}
