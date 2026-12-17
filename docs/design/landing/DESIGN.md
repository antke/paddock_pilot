---
name: Paddock Pilot — Wide open
description: The public home page for horse owners and small yards.
colors:
  evergreen: '#12392d'
  paper: '#fcf9ef'
  highlight: '#ffda69'
  ink: '#213b52'
  correction: '#902f22'
  selection: '#ffda69'
  evergreen-hover: '#3f5842'
typography:
  display:
    fontFamily: "'Fraunces Country', Georgia, serif"
    fontSize: 'min(4.62cqw, 90px)'
    fontWeight: 465
    lineHeight: 1.04
    letterSpacing: '-0.034em'
  headline:
    fontFamily: "'Fraunces Country', Georgia, serif"
    fontSize: 'clamp(38px, 4.6cqw, 82px)'
    fontWeight: 465
    lineHeight: 1.06
    letterSpacing: '-0.034em'
  body:
    fontFamily: "'Manrope Variable', sans-serif"
    fontSize: 'clamp(16px, 1.42cqw, 25px)'
    fontWeight: 500
    lineHeight: 1.56
  control:
    fontFamily: "'Manrope Variable', sans-serif"
    fontSize: 'clamp(14px, 1.16cqw, 21px)'
    fontWeight: 700
  note:
    fontFamily: "'Yard Hand', cursive"
    fontWeight: 400
    lineHeight: 1.23
rounded:
  control: '3em'
components:
  button-primary:
    backgroundColor: '{colors.evergreen}'
    textColor: '{colors.paper}'
    typography: '{typography.control}'
    rounded: '{rounded.control}'
    padding: '15px 24px'
  button-primary-hover:
    backgroundColor: '{colors.evergreen-hover}'
---

# Paddock Pilot — Wide open

This brief covers the signed-out home page. The signed-in app has its own design system. The first entry in the landing lab renders the live page.

## Reading order

1. **More time with your horse.** A text-only Paddock Pilot wordmark and “See how it works” lead into the promise. Keep the headline and supporting copy on paper above the full-width stable photograph. At phone widths the copy stacks and sign-in remains available in the footer.
2. **What time is the vet coming?** Handwriting, two notes and group messages surround one question. The wipe reveals the answer and handoff together. Appointment, documents and contact have equal weight across one row on wide screens and stack below 800px. Use fictional names and contact details only in this example.
3. **Save the group chat for horse photos.** Three crossed-out messages show what the reader can skip. Close with the benefit of a shared calendar and one account creation link. The footer has the text wordmark, plans, sign-in, language selection and a way back to the top.

## Interaction

“See how it works” scrolls to the example. When the board reaches the reading position, allow a short pause before sweeping evergreen across it. Keep native page scrolling available throughout. The two states occupy the same space so the content below stays still.

Visitors can switch between notes and plan with a keyboard, mouse or touch. Keep their choice until they return to the opening. The inactive layer is inert and hidden from assistive technology. With reduced motion, scrolling and the reveal are immediate.

## Assets and scope

The panorama is [Andres Molina’s photograph of two horses in a stable](https://unsplash.com/photos/6wXEuFnaCFs), used under the [Unsplash License](https://unsplash.com/license). The 960px and 1900px JPEGs live in [public/landing](../../../public/landing). Keep the horses visible at both sizes. The photograph stands alone without text overlays or gradients.

Fraunces Country and Sedgwick Ave (Yard Hand) are self-hosted with Polish glyphs and licences in [public/fonts](../../../public/fonts). Manrope comes from Fontsource. Keep the landing styles scoped in [publicLanding.css](../../../src/components/landing/publicLanding.css) and maintain the [English](../../../src/i18n/locales/publicLanding.en.ts) and [Polish](../../../src/i18n/locales/publicLanding.pl.ts) copy together.
