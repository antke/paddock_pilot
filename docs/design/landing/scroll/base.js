// Scroll position in, CSS variables out. Nothing here moves or holds the page itself.
//   [data-scene]  gets --p     0 when its top meets the viewport top, 1 when its bottom meets the bottom
//   [data-pass]   gets --pass  0 when it enters from below, 1 when it leaves at the top
// Without motion (or on a very short screen) html.live is absent and every section is plain flow.
const live = matchMedia(
  '(prefers-reduced-motion: no-preference) and (min-height: 600px)',
)
const clamp = (n) => Math.min(1, Math.max(0, n))
const span = (p, from, to) => clamp((p - from) / (to - from))
const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2)

const scenes = [...document.querySelectorAll('[data-scene]')]
const passes = [...document.querySelectorAll('[data-pass]')]
const onScene = new Map()
const onMeasure = []
let queued = false

function draw() {
  queued = false
  if (!live.matches) return
  const view = innerHeight
  for (const el of scenes) {
    const { top, height } = el.getBoundingClientRect()
    const p = clamp(-top / Math.max(1, height - view))
    el.style.setProperty('--p', p.toFixed(4))
    onScene.get(el)?.(p)
  }
  for (const el of passes) {
    const { top, height } = el.getBoundingClientRect()
    el.style.setProperty(
      '--pass',
      clamp((view - top) / (view + height)).toFixed(4),
    )
  }
}
function queue() {
  if (!queued) requestAnimationFrame(draw)
  queued = true
}
function measure() {
  document.documentElement.classList.toggle('live', live.matches)
  for (const fn of onMeasure) fn()
  draw()
}
addEventListener('scroll', queue, { passive: true })
addEventListener('resize', measure)
live.addEventListener('change', measure)
document.fonts.ready.then(measure)
if (new URLSearchParams(location.search).has('clean'))
  document.documentElement.classList.add('clean')
