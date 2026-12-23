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
  button-on-evergreen:
    backgroundColor: '{colors.highlight}'
    textColor: '{colors.evergreen}'
    typography: '{typography.control}'
    rounded: '{rounded.control}'
  button-on-evergreen-hover:
    backgroundColor: '{colors.paper}'
---

# Paddock Pilot — Wide open

This brief covers the signed-out home page. The signed-in app has its own design system.

There are two pages for now. English visitors get the **yard** page ([YardLandingPage](../../../src/components/landing/YardLandingPage.tsx)). Polish visitors keep the **board** page, which is also the first entry in the landing lab, until the yard page’s copy exists in Polish. Then the board page can go. Both share the tokens above.

## Yard page (English)

1. **More time with your horse.** Headline, promise and account creation link form one block beside a loose, tilted print of the stable on pale sky blue. Tags on the print name the horses from left to right. Along its top edge Anna suggests a hack, Adam offers carrots, and a note reminds him to buy them. Every note there belongs to that one exchange. Phones show Juniper’s tag and the two messages. The section is only as tall as that group, so the next section follows closely. On phones the print sits between the two halves of the headline.
2. **What time is the vet coming?** Notes, messages and the print surround the question. As the page scrolls, evergreen rises and each note flies to its own line in Thursday’s plan. The new time lands first because it answers the question.
3. **Three questions about Juniper.** Juniper’s own page in the app holds the screen while its tabs slide from Profile to Activity to Timeline. Each tab answers the question beside it: the passport number, this week’s plans, the last trim. The travelling photo fills the empty profile picture and stays there until the last tab is done. Where a panel is taller than the frame, it scrolls inside it. Keep the whole section to about two screens of scrolling, so each tab takes one short scroll. The tabs are also buttons: a click scrolls to where that tab is open, so scrolling and clicking never disagree. With reduced motion a click switches the tab in place.
4. **No more scrolling back through the chat.** A short yard chat beside the headline and account creation link. Two people chase details, one reply settles it, and the last message is a horse photo. Messages arrive as they scroll into view. On phones the chat comes first and the button ends the page.

One photograph travels through all four sections: the opening print, a snapshot among the notes, Juniper’s round picture on the vet visit, her profile picture in the app, and the photo in the chat. Each stop frames it in [yardLanding.css](../../../src/components/landing/yardLanding.css); [yardScroll.ts](../../../src/components/landing/yardScroll.ts) moves one copy between stops, so only one is ever visible.

Rules for this page:

- The travelling photo is the only thing that crosses sections. It may pass over text on the way but never rests on any.
- Scroll position drives all motion, so it plays forwards and backwards at the reader’s pace. Never use timers and never hold the page.
- Sell time saved and things made easier. Leave out how accounts, sharing or records work unless it answers a buying question.
- Evergreen surfaces are plain. No plank lines, door effects or other stable props drawn in CSS.
- Animals are real, still photographs.
- With reduced motion, or a screen under 600px tall, every section is plain, complete content in the same order.
- A note must clear a spot before text appears there. Check this at desktop and phone widths after changing copy or timing.
- Copy that exists only here lives in [yardLandingCopy.ts](../../../src/components/landing/yardLandingCopy.ts). Move it to the locale catalogs when the Polish text is written.
- The first version is kept as a static study in [scroll/yard.html](scroll/yard.html).

## Board page (Polish)

1. **More time with your horse.** A text-only Paddock Pilot wordmark and “See how it works” lead into the promise. Keep the headline and supporting copy on paper above the full-width stable photograph. At phone widths the copy stacks and sign-in remains available in the footer.
2. **What time is the vet coming?** Handwriting, two notes and group messages surround one question. The wipe reveals the answer and handoff together. Appointment, documents and contact have equal weight across one row on wide screens and stack below 800px. Use fictional names and contact details only in this example.
3. **Save the group chat for horse photos.** Three crossed-out messages show what the reader can skip. Close with the benefit of a shared calendar and one account creation link. The footer has the text wordmark, plans, sign-in, language selection and a way back to the top.

### Interaction

“See how it works” scrolls to the example. When the board reaches the reading position, allow a short pause before sweeping evergreen across it. Keep native page scrolling available throughout. The two states occupy the same space so the content below stays still.

Visitors can switch between notes and plan with a keyboard, mouse or touch. Keep their choice until they return to the opening. The inactive layer is inert and hidden from assistive technology. With reduced motion, scrolling and the reveal are immediate.

## Assets and scope

The panorama is [Andres Molina’s photograph of two horses in a stable](https://unsplash.com/photos/6wXEuFnaCFs), used under the [Unsplash License](https://unsplash.com/license). The 960px and 1900px JPEGs live in [public/landing](../../../public/landing). Keep the horses visible at both sizes. On the board page the photograph stands alone without text overlays or gradients.

The yard page crops the same photograph at every stop. The `app-*.jpg` files are captures of the real profile, activity calendar and timeline with example records, for wide and phone screens. The header and tabs above them are drawn in HTML after `HorseDetail`, cut down to the three tabs shown. Retake and recheck both when those screens change.

Fraunces Country and Sedgwick Ave (Yard Hand) are self-hosted with Polish glyphs and licences in [public/fonts](../../../public/fonts). Manrope comes from Fontsource. Keep the shared and board styles scoped in [publicLanding.css](../../../src/components/landing/publicLanding.css) and the yard page styles in [yardLanding.css](../../../src/components/landing/yardLanding.css). Maintain the [English](../../../src/i18n/locales/publicLanding.en.ts) and [Polish](../../../src/i18n/locales/publicLanding.pl.ts) copy together.
