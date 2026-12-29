import type { WorshipEvent } from '../types/content';

export const EVENTS: WorshipEvent[] = [
  {
    slug: 'springdale-jan-2027',
    title: 'Springdale Arkansas Stake Youth — New Year Kickoff & Game Night',
    shortTitle: 'Springdale Stake New Year Kickoff',
    dateLabel: 'January 2027',
    dateIso: '2027-01',
    settingType: 'Stake',
    location: 'Springdale Arkansas Stake Center',
    themeTitle: 'Rejoice in Christ',
    themeScripture: 'Philippians 4:4',
    themeScriptureUrl:
      'https://www.churchofjesuschrist.org/study/scriptures/nt/philip/4?lang=eng&id=p4#p4',
    summary:
      'A welcoming new-year game night for all youth in the Springdale Arkansas Stake—especially those joining the youth program for the very first time. We begin together by introducing the 2027 youth theme and singing the theme song, then keep the piano open as a casual come-and-go station throughout the evening.',
    invitation:
      'Whether you love singing out loud or just sitting quietly and listening with friends, you are welcome at the piano.',
    segments: [
      {
        step: 'Part 1',
        title: 'Combined Welcome & 2027 Youth Theme Kickoff',
        description:
          'We gather everyone together to welcome all youth into 2027—and celebrate new youth attending for the first time—introduce the "Rejoice in Christ" theme (Philippians 4:4), and sing the new theme song together.',
        featuredSongSlugs: ['rejoice-in-christ'],
      },
      {
        step: 'Part 2',
        title: 'Game Night Piano Station (Come & Go)',
        description:
          'During the game rotations around the stake center, one station stays warm and unhurried around the piano. Youth can drop in anytime between games to listen, request a favorite Strive to Be song, follow along on their phones, or sing together.',
        featuredSongSlugs: [
          'rejoice-in-christ',
          'your-presence',
          'how-is-it-done',
          'i-can-do-all-things',
          'beautiful-savior',
          'go-light-your-world',
          'wonderful',
          'already-all-i-need',
          'amazing-grace-my-chains-are-gone',
          'goodness-of-god',
          'even-if-it-is-well',
        ],
      },
    ],
    songSlugs: [
      'rejoice-in-christ',
      'your-presence',
      'how-is-it-done',
      'i-can-do-all-things',
      'beautiful-savior',
      'go-light-your-world',
      'wonderful',
      'already-all-i-need',
      'amazing-grace-my-chains-are-gone',
      'goodness-of-god',
      'even-if-it-is-well',
    ],
    stationNote:
      'Listen and learn these songs at home ahead of the evening! Church youth songs and Beautiful Savior include full offline lyrics right here, and third-party worship songs link to official audio and sheet music.',
  },
];

export function getEventBySlug(slug: string): WorshipEvent | undefined {
  return EVENTS.find((ev) => ev.slug === slug);
}
