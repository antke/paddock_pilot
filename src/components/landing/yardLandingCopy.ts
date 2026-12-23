/**
 * Copy for the scroll-driven landing page, which is English only for now. It moves into
 * the locale catalogs (which require both languages) once the Polish text is written.
 */
export const yardCopy = {
  // Stuck to the opening photo: the horses' names, left to right, and a plan for the
  // time saved. On phones the crop shows only Juniper.
  pins: {
    bramble: 'This is Bramble',
    juniper: 'and Juniper',
    juniperAlone: 'This is Juniper',
    hack: 'Sun’s out. Hack after work?',
    reply: 'Yes! I’ll bring carrots.',
    carrots: 'Buy carrots!',
  },
  plan: {
    intro:
      'Change the plan once in the shared calendar and the whole day’s sorted before the kettle boils.',
    turnout: { time: '7:30', title: 'Turnout', detail: 'Anna, north paddock' },
    horses: {
      time: '11:15',
      title: 'Bring both horses in',
      detail: 'Adam. Passports are in the tack room',
    },
    vet: { time: '11:30', title: 'Vet visit, Juniper and Bramble' },
    farrier: { time: '4:00', title: 'Farrier', detail: 'Bramble' },
  },
  farrierNote: 'Bramble, farrier 4pm',
  hayNote: 'Hay Friday',
  rugNote: 'Rugs off?',
  sundayNote: 'Who’s doing Sunday?',
  record: {
    label: 'Everything about Juniper in one place',
    horse: 'Juniper',
    about: 'Owner: Mae Turner · Dutch Warmblood · Mare',
    // One question per app tab, in the order the tabs slide by.
    views: [
      {
        id: 'profile',
        title: 'Where’s Juniper’s passport number?',
        text: 'On the profile, next to the microchip. No more digging through the tack room before a show.',
        screen:
          'Juniper’s profile, with a passport number and microchip number.',
      },
      {
        id: 'activity',
        title: 'What’s Juniper got on this week?',
        text: 'Tap a day in the calendar. The vet’s there on Thursday at 11:30, so nobody has to ask the group.',
        screen:
          'Juniper’s calendar, with a vet visit on Thursday 24 December at 11:30.',
      },
      {
        id: 'timeline',
        title: 'When was Juniper’s last trim?',
        text: 'Search “trim” and it’s there: the date, who came and what they did. No ringing the farrier to check.',
        screen:
          'Juniper’s timeline searched for “trim”, showing a farrier visit by Ben Carter on 6 December.',
      },
    ],
    screen: 'Juniper’s page in Paddock Pilot',
  },
  finale: {
    title: 'No more scrolling back through the chat.',
    text: 'Put the next visit in Paddock Pilot and leave the chat for the good stuff.',
  },
  chat: {
    label: 'An example yard chat',
    number: 'Can someone send the vet’s number again?',
    others: 'And did anyone tell the others it moved?',
    answer: 'It’s all in Paddock Pilot.',
    news: 'Perfect. In other news, this face.',
    photo: 'Juniper, a dark bay horse, looking out over the stable door.',
  },
} as const
