export type AlbumName = 'guitar' | 'promethean' | 'mantis' | 'mammals';

export interface AlbumTrackItem {
  id: string;
  title: string;
  credit?: string;
}

export const ALBUM_TRACKS: Record<AlbumName, AlbumTrackItem[]> = {
  promethean: [
    { id: 'kpDNSb25uKo', title: 'The Great Green Boat Race' },
    { id: 'fi_JBFV7tn0', title: 'Locust Attack In Three Phases' },
    { id: 'g-n0R_bYjP0', title: 'Mandible Chatter' },
    { id: 'FDIUtl6V9-4', title: 'Waltz For The Cradle Of Time' },
    { id: 'sL-36JdnVsI', title: 'Heard From Afar' },
    { id: 'M1K0bfBor1o', title: 'Modal Waltz' },
    { id: 'lNYguGNnLNw', title: 'Charlie Brown Superman' },
    { id: 'vBLomwRVIOk', title: 'San Francisco 2/21/91' },
    { id: '8JrKTbrxGrY', title: 'Beth and My Bloody Head' },
    { id: 'G_pdV-vOAiA', title: 'Blue Light' },
    { id: 'tbZMJjUirCQ', title: 'The Open Window' },
    { id: 'KcCy8G5HWsg', title: 'Boris Karloff VS NJ' },
    { id: 'kiA-nQs4FU4', title: 'Kryptonite Flies Through The Ozone' },
    {
      id: '-1i_6Vqli1U',
      title:
        'There Was A Loud And Painful Ringing In His Ears That Seemed Like Some Part Of His Purposefulness',
    },
    { id: 'Cu46R0MKWTI', title: 'Red Light' },
    { id: 'xZG0Mesbsv0', title: 'Oakland Gamelan Experiments' },
    { id: 'N-2uLRgq1FM', title: 'The Approaching Forest of The Dawn' },
    { id: '3p4h4LmHAJo', title: 'The Ents Marching Song' },
    { id: 'KZbgT7PXnK0', title: 'GUESSWHAT?' },
    { id: 'XZT1FB1yGrs', title: 'The Leaping' },
    { id: '8DI7rWX5rYc', title: 'You Are A Spinning Carousel Of Light' },
    { id: 'eSaQd5-T6hw', title: 'Sweet Thursday' },
    {
      id: '02pa5B5S-ps',
      title: 'There Were Bees Everywhere In The Room 2026 Remix',
    },
  ],
  guitar: [
    { id: 'skGMrIu-79Y', title: 'A Song For Smiling Pete' },
    { id: 'iDoWpqcwyY4', title: 'Alexis' },
    { id: 'bzC59igf78o', title: 'Alice The Inquisitive' },
    { id: 'xTicfeqdJ_g', title: "Sarah's Song" },
    { id: 'k191RqiVzII', title: "Little Molly's Big Idea" },
    { id: 'JdEHedqfWZ8', title: 'Little Town' },
    { id: 'JpNNfnWJAlI', title: "Mom's Song" },
    { id: 'XzeazzD7u1g', title: 'Mule' },
    { id: 'X2KDi8lSZTA', title: 'Song for Jack' },
    { id: 'dcxKE3i0qPU', title: 'Song For Jay' },
    { id: 'ATXAbMizDNY', title: 'Song of Myself' },
    { id: '6mxjHgMJs-4', title: 'Susan by the River' },
    { id: 'qsEzV33oS-w', title: 'The Peacemaker' },
    { id: 'dIyLWP51rSU', title: 'Pet Tiger' },
  ],
  mantis: [
    { id: 'kvtCO4eQzl4', title: 'Mutation' },
    { id: 'zsRuwC_CGuc', title: 'Night Terror' },
    { id: '5cSIccX0s2g', title: 'Mantis' },
    { id: 'ByWouS6dLEI', title: 'Thousand Yard Stare' },
    {
      id: 'zGvcFUqnlrE',
      title:
        'A Beautiful and Disappearing Vase / South Pacific Wind Polynesian Melody',
    },
    { id: 'XsCsPg0NiPs', title: 'From the Druid Sun' },
    { id: 'qco_tYqBpxM', title: 'Wind' },
    { id: 'YQu3vSoOSrM', title: 'Betty Page' },
    { id: 'jQBpVKZZlHI', title: 'B29 Dogfight' },
    { id: 'AJs0Z-kJYHo', title: 'Valkyrie' },
    { id: 'dZBRgXU9mxI', title: 'Midnight At The Well of Souls' },
    { id: 'l8vyX_hdjA0', title: 'Echo Cluster Light Trap' },
    { id: 'un4ptibZdrs', title: 'Quantum Hourglass' },
    { id: '5bVACjl8HMA', title: 'Blind Date' },
    { id: 'cBb9BMSnqbM', title: 'Stretch Your Face' },
  ],
  mammals: [
    { id: '5fJL-tdHBvk', title: 'GUESSWHAT? (Alt)' },
    { id: 'dTpWZwCCzZg', title: 'On the Third Afternoon, She Sighed (Alt)' },
    {
      id: 'VEa4qWp9APA',
      title: 'Breaching',
      credit: '(Grant Miller & Seth Clark)',
    },
    {
      id: '_P0bAX25MR8',
      title: 'Me&You',
      credit: '(Grant Miller & Seth Clark)',
    },
  ],
};
