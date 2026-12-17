import type { Dict } from './es';

// UI strings in English. Content (events, projects, members) stays in Spanish for now.
export const en: Dict = {
  nav: {
    label: 'Main',
    club: 'club',
    events: 'events',
    team: 'team',
    join: 'join',
    openMenu: 'Open menu',
  },
  menu: { label: 'Menu', mobileNav: 'Mobile menu', close: 'close', cta: 'I want to join' },
  lang: { label: 'Language', es: 'Español', en: 'English', switchTo: 'Switch to' },
  footer: { photo: 'Photo of Chimborazo:' },
  seo: { defaultDescription: 'PoliByte · Software Engineering Student Club (ESPOCH)' },
  join: {
    title: 'Join',
    description: 'How to become part of PoliByte: sign-up form, group chat and first in-person meeting.',
    kicker: 'Club sign-up',
    h1: 'Join the club.',
    lead: 'Open to the whole program and the general public. All you need is the drive to build with others.',
    open: 'sign-ups open',
    formTitle: 'Sign-up form',
    formCopy: 'It takes a few minutes. We will contact you with your answers to bring you into the club.',
    fill: 'Fill in the sign-up form',
    note: 'Opens in Microsoft Forms, in a new tab.',
    stepsNav: 'How joining works',
    formNav: 'Form',
    back: 'Back to home',
    steps: [
      { title: 'Fill in the form', text: 'With your details and what you want to build.' },
      { title: 'We add you to the group', text: 'We write to you and add you to the club group.' },
      { title: 'Attend your first meeting', text: 'Your membership is confirmed when you attend the club in-person meetings.' },
    ],
  },
};
