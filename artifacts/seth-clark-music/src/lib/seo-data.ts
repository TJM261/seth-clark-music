import { LANDING_PAGES } from '../data/landing-pages';

export const SITE_URL = 'https://sethpeterclarkmusic.com';
export const SITE_NAME = 'Seth Peter Clark Music';
export const OG_IMAGE_URL = `${SITE_URL}/images/og-seth-peter-clark.png`;
export const OG_IMAGE_ALT =
  'Seth Peter Clark Music — Two paths. One musical life. Acoustic fingerstyle guitar and electronic composition.';
export const INDEX_ROBOTS =
  'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export const ARTIST_SAME_AS = [
  'https://www.youtube.com/@SethPeterClark',
  'https://www.instagram.com/sethpeterclark/',
  'https://open.spotify.com/artist/02Vaa5PcuaHfHi3BaMv7k3',
  'https://sethpeterclark.bandcamp.com/',
  'https://www.facebook.com/profile.php?id=61574299842272',
];

export interface PageSeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  ogType?: 'website' | 'article' | 'music.album' | 'profile';
  ogImage?: string;
  ogImageAlt?: string;
  ogImageWidth?: number;
  ogImageHeight?: number;
  robots?: string;
  h1: string;
  jsonLd?: Record<string, unknown>;
}

const PERSON_ENTITY = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#artist`,
  name: 'Seth Peter Clark',
  url: `${SITE_URL}/`,
  image:
    'https://sethpeterclarkmusic.com/images/2026/06/17/seth-peter-clark-music-website-about-page-seth-clark-headshot.jpg',
  jobTitle: 'Composer, Fingerstyle Guitarist & Electronic Musician',
  sameAs: ARTIST_SAME_AS,
};

const ARTIST_REF = { '@id': `${SITE_URL}/#artist` };

function buildAlbumTracks(
  albumId: string,
  byArtist: Record<string, unknown> | Record<string, unknown>[],
  trackNames: string[],
) {
  return trackNames.map((name, index) => ({
    '@type': 'MusicRecording',
    position: index + 1,
    name,
    byArtist,
    inAlbum: { '@id': albumId },
  }));
}

const PROMETHEAN_TRACKS = [
  'The Great Green Boat Race',
  'Locust Attack In Three Phases',
  'Mandible Chatter',
  'Waltz For The Cradle Of Time',
  'Heard From Afar',
  'Modal Waltz',
  'Charlie Brown Superman',
  'San Francisco 2/21/91',
  'Beth and My Bloody Head',
  'Blue Light',
  'The Open Window',
  'Boris Karloff VS NJ',
  'Kryptonite Flies Through The Ozone',
  'There Was A Loud And Painful Ringing In His Ears That Seemed Like Some Part Of His Purposefulness',
  'Red Light',
  'Oakland Gamelan Experiments',
  'The Approaching Forest of The Dawn',
  'The Ents Marching Song',
  'GUESSWHAT?',
  'The Leaping',
  'You Are A Spinning Carousel Of Light',
  'Sweet Thursday',
  'There Were Bees Everywhere In The Room 2026 Remix',
];

const GUITAR_TRACKS = [
  'A Song For Smiling Pete',
  'Alexis',
  'Alice The Inquisitive',
  "Sarah's Song",
  "Little Molly's Big Idea",
  'Little Town',
  "Mom's Song",
  'Mule',
  'Song for Jack',
  'Song For Jay',
  'Song of Myself',
  'Susan by the River',
  'The Peacemaker',
  'Pet Tiger',
];

const MANTIS_TRACKS = [
  'Mutation',
  'Night Terror',
  'Mantis',
  'Thousand Yard Stare',
  'A Beautiful and Disappearing Vase / South Pacific Wind Polynesian Melody',
  'From the Druid Sun',
  'Wind',
  'Betty Page',
  'B29 Dogfight',
  'Valkyrie',
  'Midnight At The Well of Souls',
  'Echo Cluster Light Trap',
  'Quantum Hourglass',
  'Blind Date',
  'Stretch Your Face',
];

const MAMMALS_TRACKS = [
  'GUESSWHAT? (Alt)',
  'On the Third Afternoon, She Sighed (Alt)',
  'Breaching',
  'Me&You',
];

const WEBSITE_ENTITY = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  description:
    'Official music and media portal of Seth Peter Clark—acoustic fingerstyle guitar, electronic composition, percussion orchestras, and science-fiction sound worlds.',
  publisher: { '@id': `${SITE_URL}/#artist` },
};

const CORE_ROUTE_SEO: Record<string, PageSeoConfig> = {
  '/': {
    title: 'Seth Peter Clark Music | Guitar & Electronic Composition',
    description:
      'Explore Seth Peter Clark’s music—intimate solo fingerstyle guitar, expansive electronica, percussion orchestras, Mutation Synthesis, and sci-fi sound worlds.',
    canonicalPath: '/',
    ogType: 'website',
    ogImage: `${SITE_URL}/images/og/og-image-home.png`,
    ogImageAlt: 'Seth Peter Clark Music logo beside a collage of album artwork.',
    h1: 'Two paths. One musical life.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        WEBSITE_ENTITY,
        PERSON_ENTITY,
        {
          '@type': 'WebPage',
          '@id': `${SITE_URL}/#webpage`,
          url: `${SITE_URL}/`,
          name: 'Seth Peter Clark Music | Guitar & Electronic Composition',
          description:
            'Explore Seth Peter Clark’s music—intimate solo fingerstyle guitar, expansive electronica, percussion orchestras, Mutation Synthesis, and sci-fi sound worlds.',
          isPartOf: { '@id': `${SITE_URL}/#website` },
          about: { '@id': `${SITE_URL}/#artist` },
        },
      ],
    },
  },
  '/about-me': {
    title: 'About Seth Peter Clark | Guitarist & Electronic Composer',
    description:
      'Meet Seth Peter Clark and explore his acoustic fingerstyle guitar roots, SUNY Albany and Mills College electronic studies, and the ideas behind four albums.',
    canonicalPath: '/about-me',
    ogType: 'profile',
    ogImage: `${SITE_URL}/images/og/og-image-about.png`,
    ogImageAlt: 'Portrait of Seth Peter Clark with his official music logo and a studio background.',
    h1: 'My journey. Two paths.',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AboutPage',
          url: `${SITE_URL}/about-me`,
          name: 'About Seth Peter Clark',
          description:
            'Biography and musical philosophy of Seth Peter Clark, spanning fingerstyle guitar and electronic composition.',
          mainEntity: PERSON_ENTITY,
          isPartOf: { '@id': `${SITE_URL}/#website` },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'About Me', item: `${SITE_URL}/about-me` },
          ],
        },
      ],
    },
  },
  '/about-me/the-complete-journey': {
    title: 'The Complete Musical Journey | Seth Peter Clark Music',
    description:
      'Follow Seth Peter Clark’s complete journey from classical guitar lessons in upstate New York to SUNY Albany, Mills College, and experimental sound synthesis.',
    canonicalPath: '/about-me/the-complete-journey',
    ogType: 'article',
    ogImage: `${SITE_URL}/images/og/og-image-twopaths.png`,
    ogImageAlt: 'Seth Peter Clark’s portrait with guitar strings, sheet music, and imagery representing his musical journey.',
    h1: 'The Complete Journey',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: 'The Complete Musical Journey of Seth Peter Clark',
          url: `${SITE_URL}/about-me/the-complete-journey`,
          datePublished: '2026-09-24',
          dateModified: '2026-12-19',
          author: PERSON_ENTITY,
          publisher: PERSON_ENTITY,
          image: `${SITE_URL}/images/og/og-image-twopaths.png`,
          description:
            'The full biographical story of Seth Peter Clark’s acoustic guitar and electronic composition career.',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'About Me', item: `${SITE_URL}/about-me` },
            {
              '@type': 'ListItem',
              position: 3,
              name: 'The Complete Journey',
              item: `${SITE_URL}/about-me/the-complete-journey`,
            },
          ],
        },
      ],
    },
  },
  '/albums': {
    title: 'Albums & Complete Discography | Seth Peter Clark Music',
    description:
      'Explore four collections by Seth Peter Clark: Promethean Conception, All New Good Songs for Guitar, Mantis, and Electronica For Mammals—with track stories.',
    canonicalPath: '/albums',
    ogType: 'website',
    ogImage: `${SITE_URL}/images/og/og-image-albums.png`,
    ogImageAlt: 'Seth Peter Clark Music logo beside four panels representing his album collections.',
    h1: 'Albums & Collections',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          url: `${SITE_URL}/albums`,
          name: 'Seth Peter Clark Discography',
          description:
            'Four collections spanning solo fingerstyle guitar, expansive electronica, experimental sound collage, and collaborative electronic percussion orchestra.',
          isPartOf: { '@id': `${SITE_URL}/#website` },
        },
        {
          '@type': 'ItemList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Promethean Conception', url: `${SITE_URL}/albums/promethean-conception` },
            { '@type': 'ListItem', position: 2, name: 'All New Good Songs for Guitar', url: `${SITE_URL}/albums/all-new-good-songs-for-guitar` },
            { '@type': 'ListItem', position: 3, name: 'Mantis', url: `${SITE_URL}/albums/mantis` },
            { '@type': 'ListItem', position: 4, name: 'Electronica For Mammals', url: `${SITE_URL}/albums/electronica-for-mammals` },
          ],
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Albums', item: `${SITE_URL}/albums` },
          ],
        },
      ],
    },
  },
  '/albums/promethean-conception': {
    title: 'Promethean Conception | Electronic Album by Seth Peter Clark',
    description:
      'Discover Promethean Conception—23 electronic works by Seth Peter Clark combining solo keyboard, Electronic Percussion Orchestra, and Direct Digital Synthesis.',
    canonicalPath: '/albums/promethean-conception',
    ogType: 'music.album',
    ogImage: `${SITE_URL}/images/og/og-image-promethian.png`,
    ogImageAlt: 'Promethean Conception title and official music logo beside a surreal blue and rose landscape with monoliths.',
    h1: 'Promethean Conception',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'MusicAlbum',
          '@id': `${SITE_URL}/albums/promethean-conception#album`,
          name: 'Promethean Conception',
          url: `${SITE_URL}/albums/promethean-conception`,
          byArtist: PERSON_ENTITY,
          numTracks: PROMETHEAN_TRACKS.length,
          track: buildAlbumTracks(
            `${SITE_URL}/albums/promethean-conception#album`,
            ARTIST_REF,
            PROMETHEAN_TRACKS,
          ),
          genre: ['Electronic', 'Experimental Electronic', 'Algorithmic Composition'],
          image: 'https://sethpeterclarkmusic.com/images/2026/06/24/sethclarkmusic-promethian-conception-header-banner-2.jpg',
          description:
            'A symphonically structured collision of solo keyboard, Electronic Percussion Orchestra, and free experimentation through Direct Digital Synthesis.',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Albums', item: `${SITE_URL}/albums` },
            { '@type': 'ListItem', position: 3, name: 'Promethean Conception', item: `${SITE_URL}/albums/promethean-conception` },
          ],
        },
      ],
    },
  },
  '/albums/all-new-good-songs-for-guitar': {
    title: 'All New Good Songs for Guitar | Seth Peter Clark Music',
    description:
      'Explore All New Good Songs for Guitar—14 solo steel-string fingerstyle compositions by Seth Peter Clark inspired by family, friendship, animals, and memory.',
    canonicalPath: '/albums/all-new-good-songs-for-guitar',
    ogType: 'music.album',
    ogImage: `${SITE_URL}/images/og/og-image-gosongsforguitar.png`,
    ogImageAlt: 'All New Good Songs for Guitar title and official music logo beside a warmly lit acoustic guitar.',
    h1: 'All New Good Songs for Guitar',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'MusicAlbum',
          '@id': `${SITE_URL}/albums/all-new-good-songs-for-guitar#album`,
          name: 'All New Good Songs for Guitar',
          url: `${SITE_URL}/albums/all-new-good-songs-for-guitar`,
          byArtist: PERSON_ENTITY,
          numTracks: GUITAR_TRACKS.length,
          track: buildAlbumTracks(
            `${SITE_URL}/albums/all-new-good-songs-for-guitar#album`,
            ARTIST_REF,
            GUITAR_TRACKS,
          ),
          genre: ['Acoustic', 'Fingerstyle Guitar', 'Instrumental'],
          image: 'https://sethpeterclarkmusic.com/images/seth-clark-music-album-cover-all-new-good-songs-for-guitar.jpg',
          description:
            'An intimate fingerstyle guitar collection mapping the emotional frequencies of family, friendship, animals, departure, memory, and return.',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Albums', item: `${SITE_URL}/albums` },
            { '@type': 'ListItem', position: 3, name: 'All New Good Songs for Guitar', item: `${SITE_URL}/albums/all-new-good-songs-for-guitar` },
          ],
        },
      ],
    },
  },
  '/albums/mantis': {
    title: 'Mantis | Experimental Sound Collage Album by Seth Peter Clark',
    description:
      'Enter Mantis—Seth Peter Clark’s 15-part experimental electronic sound collage built around Mutation Synthesis, transformed waveforms, and trance-like focus.',
    canonicalPath: '/albums/mantis',
    ogType: 'music.album',
    ogImage: `${SITE_URL}/images/og/og-image-mantis.png`,
    ogImageAlt: 'Mantis title and official music logo beside the album’s textured green, blue, and orange animal-face artwork.',
    h1: 'Mantis',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'MusicAlbum',
          '@id': `${SITE_URL}/albums/mantis#album`,
          name: 'Mantis',
          url: `${SITE_URL}/albums/mantis`,
          byArtist: PERSON_ENTITY,
          numTracks: MANTIS_TRACKS.length,
          track: buildAlbumTracks(
            `${SITE_URL}/albums/mantis#album`,
            ARTIST_REF,
            MANTIS_TRACKS,
          ),
          genre: ['Experimental Electronic', 'Sound Collage', 'Mutation Synthesis'],
          image: 'https://sethpeterclarkmusic.com/images/seth-clark-music-album-cover-mantis.jpg',
          description:
            'A fifteen-part sound collage designed for close listening and trance-like focus, built around Mutation Synthesis and complex harmonic spectra.',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Albums', item: `${SITE_URL}/albums` },
            { '@type': 'ListItem', position: 3, name: 'Mantis', item: `${SITE_URL}/albums/mantis` },
          ],
        },
      ],
    },
  },
  '/albums/electronica-for-mammals': {
    title: 'Electronica For Mammals | Pre-Release Album · Seth Clark',
    description:
      'Hear four pre-release tracks from Electronica For Mammals, a collaborative album by Seth Clark, Hugo Keith, and Grant Miller with electronic percussion.',
    canonicalPath: '/albums/electronica-for-mammals',
    ogType: 'music.album',
    ogImage: `${SITE_URL}/images/og/og-image-electronica-for-mammals.png`,
    ogImageAlt: 'Electronica for Mammals title and official music logo beside colorful abstract electronic artwork.',
    h1: 'Electronica For Mammals',
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'MusicAlbum',
          '@id': `${SITE_URL}/albums/electronica-for-mammals#album`,
          name: 'Electronica For Mammals',
          url: `${SITE_URL}/albums/electronica-for-mammals`,
          byArtist: [
            PERSON_ENTITY,
            { '@type': 'Person', name: 'Hugo Keith' },
            { '@type': 'Person', name: 'Grant Miller' },
          ],
          numTracks: MAMMALS_TRACKS.length,
          track: buildAlbumTracks(
            `${SITE_URL}/albums/electronica-for-mammals#album`,
            [
              ARTIST_REF,
              { '@type': 'Person', name: 'Hugo Keith' },
              { '@type': 'Person', name: 'Grant Miller' },
            ],
            MAMMALS_TRACKS,
          ),
          genre: ['Electronic', 'Percussion Orchestra', 'Experimental'],
          image: 'https://sethpeterclarkmusic.com/images/bagallery/original/nirvana-2012.jpeg',
          description:
            'A collaborative electronic album featuring electronic percussion orchestra and multi-timbral synthesized soundscapes.',
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Albums', item: `${SITE_URL}/albums` },
            { '@type': 'ListItem', position: 3, name: 'Electronica For Mammals', item: `${SITE_URL}/albums/electronica-for-mammals` },
          ],
        },
      ],
    },
  },
  '/gallery': {
    title: 'Visual Worlds Gallery | Original Artwork by Seth Peter Clark',
    description:
      'Browse 39 original visual works, portraits, speculative landscapes, and digital experiments by Seth Peter Clark that accompany and extend his four albums.',
    canonicalPath: '/gallery',
    ogType: 'website',
    ogImage: `${SITE_URL}/images/og/og-image-gallery.png`,
    ogImageAlt: 'Seth Peter Clark Visual Worlds Gallery — original visual works and artwork accompanying his music.',
    h1: 'Visual Worlds Gallery',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ImageGallery',
      url: `${SITE_URL}/gallery`,
      name: 'Seth Peter Clark Visual Worlds Gallery',
      creator: PERSON_ENTITY,
      description:
        '39 original visual works, portraits, and speculative landscapes accompanying Seth Peter Clark’s albums.',
    },
  },
  '/resources': {
    title: 'Listening Resources & Tuning Guides | Seth Peter Clark',
    description:
      'Explore 18 listening packs, album companion PDFs, alternate tuning guides, synthesis field notes, archive stories, and presenter kits from Seth Peter Clark.',
    canonicalPath: '/resources',
    ogType: 'website',
    h1: 'Listening Resources & Guides',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      url: `${SITE_URL}/resources`,
      name: 'Seth Peter Clark Listening Resources',
      description:
        'Eighteen curated listening packs, album companions, tuning guides, synthesis notes, and presenter kits.',
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
  },
  '/contact': {
    title: 'Contact Seth Peter Clark | Licensing, Press & Listener Notes',
    description:
      'Contact Seth Peter Clark for sync licensing, creative collaborations, commissions, press inquiries, listening-room concert bookings, or listener messages.',
    canonicalPath: '/contact',
    ogType: 'website',
    ogImage: `${SITE_URL}/images/og/og-image-contact-page.png`,
    ogImageAlt: 'Seth Peter Clark Music logo with an envelope, speech bubble, and studio microphone.',
    h1: 'Contact Seth Peter Clark',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      url: `${SITE_URL}/contact`,
      name: 'Contact Seth Peter Clark',
      description:
        'Direct inquiry form for licensing, collaborations, press, and listener messages.',
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
  },
  '/sitemap': {
    title: 'Complete Site Map & Directory | Seth Peter Clark Music',
    description:
      'Browse every page, album collection, biography chapter, companion PDF, alternate tuning guide, listening resource, and gallery on Seth Peter Clark Music.',
    canonicalPath: '/sitemap',
    ogType: 'website',
    h1: 'Sitemap',
  },
  '/privacy-policy': {
    title: 'Privacy Policy & Cookie Notice | Seth Peter Clark Music',
    description:
      'Learn how Seth Peter Clark Music collects, uses, protects, and respects your personal information, email preferences, and GDPR cookie consent choices.',
    canonicalPath: '/privacy-policy',
    ogType: 'website',
    h1: 'Privacy Policy',
  },
  '/terms-of-service': {
    title: 'Terms of Service & Usage Guide | Seth Peter Clark Music',
    description:
      'Read the terms governing access to sethpeterclarkmusic.com, including original recordings, visual artwork, companion PDFs, and personal listening guides.',
    canonicalPath: '/terms-of-service',
    ogType: 'website',
    h1: 'Terms of Service',
  },
};

const LANDING_ROUTE_SEO: Record<string, PageSeoConfig> = Object.fromEntries(
  LANDING_PAGES.map((lp) => {
    const pageTitle = lp.seoTitle ?? `${lp.title} | Seth Peter Clark Music`;
    const pageDescription = lp.seoDescription ?? lp.subtitle;
    return [
      lp.path,
      {
        title: pageTitle,
        description: pageDescription,
        canonicalPath: lp.path,
        ogType: 'article' as const,
        ...(lp.category === 'companions'
          ? {
              ogImage: `${SITE_URL}/images/og/og-image-home.png`,
              ogImageAlt: `${lp.title} — Seth Peter Clark Music.`,
            }
          : {}),
        h1: lp.headline,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'WebPage',
              url: `${SITE_URL}${lp.path}`,
              name: pageTitle,
              description: pageDescription,
              isPartOf: { '@id': `${SITE_URL}/#website` },
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                { '@type': 'ListItem', position: 2, name: 'Resources', item: `${SITE_URL}/resources` },
                { '@type': 'ListItem', position: 3, name: lp.title, item: `${SITE_URL}${lp.path}` },
              ],
            },
          ],
        },
      },
    ];
  }),
);

export const routeSeo: Record<string, PageSeoConfig> = {
  ...CORE_ROUTE_SEO,
  ...LANDING_ROUTE_SEO,
};

function escAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function normalizeRoutePath(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0];
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1);
  }
  return clean || '/';
}

export function getSeoForRoute(pathname: string): PageSeoConfig | null {
  const normalized = normalizeRoutePath(pathname);
  if (routeSeo[normalized]) return routeSeo[normalized];

  if (normalized.startsWith('/admin')) {
    return {
      title: 'Admin Portal | Seth Peter Clark Music',
      description: 'Private team administration for Seth Peter Clark Music.',
      canonicalPath: normalized,
      robots: 'noindex, nofollow',
      h1: 'Admin Portal',
    };
  }
  if (normalized.startsWith('/thank-you/')) {
    const slug = normalized.replace('/thank-you/', '');
    const lp = LANDING_PAGES.find((item) => item.slug === slug);
    return {
      title: lp
        ? `Thank You · ${lp.title} | Seth Peter Clark Music`
        : 'Thank You | Seth Peter Clark Music',
      description: lp
        ? lp.thankYouBody
        : 'Thank you for connecting with Seth Peter Clark Music.',
      canonicalPath: normalized,
      robots: 'noindex, nofollow',
      h1: lp ? `Thank You — ${lp.title}` : 'Thank You',
    };
  }
  if (normalized.startsWith('/go/')) {
    return {
      title: 'Redirecting | Seth Peter Clark Music',
      description: 'Opening your destination on Seth Peter Clark Music.',
      canonicalPath: normalized,
      robots: 'noindex, nofollow',
      h1: 'Redirecting',
    };
  }

  return null;
}

export interface RouteJsonLdScripts {
  pageJsonLd: Record<string, unknown> | null;
  breadcrumbJsonLd: Record<string, unknown> | null;
}

export function getRouteJsonLdScripts(
  config: PageSeoConfig,
  pathname: string,
): RouteJsonLdScripts {
  const normalized = normalizeRoutePath(pathname);
  const canonicalUrl = `${SITE_URL}${config.canonicalPath}`;
  const robots = config.robots ?? INDEX_ROBOTS;

  const pageJsonLd = config.jsonLd ?? null;
  const breadcrumbJsonLd =
    normalized !== '/' &&
    !robots.includes('noindex') &&
    !(config.jsonLd && '@graph' in config.jsonLd)
      ? {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: config.h1, item: canonicalUrl },
          ],
        }
      : null;

  return { pageJsonLd, breadcrumbJsonLd };
}

export function injectRouteSeoIntoHtml(html: string, pathname: string): string {
  const config = getSeoForRoute(pathname);
  if (!config) return html;

  const canonicalUrl = `${SITE_URL}${config.canonicalPath}`;
  const robots = config.robots ?? INDEX_ROBOTS;
  const ogType = config.ogType ?? 'website';
  const ogImage = config.ogImage ?? OG_IMAGE_URL;
  const ogImageAlt = config.ogImageAlt ?? OG_IMAGE_ALT;
  const ogImageWidth = String(config.ogImageWidth ?? 1200);
  const ogImageHeight = String(config.ogImageHeight ?? 630);

  const { pageJsonLd: pageSchema, breadcrumbJsonLd: breadcrumbSchema } =
    getRouteJsonLdScripts(config, pathname);

  const pageJsonLd = pageSchema
    ? `\n    <script type="application/ld+json" data-scm-seo="page-jsonld">${JSON.stringify(pageSchema).replace(/</g, '\\u003c')}</script>`
    : '';

  const breadcrumbJsonLd = breadcrumbSchema
    ? `\n    <script type="application/ld+json" data-scm-seo="breadcrumb-jsonld">${JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c')}</script>`
    : '';

  const seoHeadBlock = [
    `<title>${escText(config.title)}</title>`,
    `    <meta name="description" content="${escAttr(config.description)}" />`,
    `    <meta name="robots" content="${escAttr(robots)}" />`,
    `    <link rel="canonical" href="${escAttr(canonicalUrl)}" />`,
    `    <meta property="og:locale" content="en_US" />`,
    `    <meta property="og:type" content="${escAttr(ogType)}" />`,
    `    <meta property="og:site_name" content="${escAttr(SITE_NAME)}" />`,
    `    <meta property="og:title" content="${escAttr(config.title)}" />`,
    `    <meta property="og:description" content="${escAttr(config.description)}" />`,
    `    <meta property="og:url" content="${escAttr(canonicalUrl)}" />`,
    `    <meta property="og:image" content="${escAttr(ogImage)}" />`,
    `    <meta property="og:image:width" content="${escAttr(ogImageWidth)}" />`,
    `    <meta property="og:image:height" content="${escAttr(ogImageHeight)}" />`,
    `    <meta property="og:image:alt" content="${escAttr(ogImageAlt)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escAttr(config.title)}" />`,
    `    <meta name="twitter:description" content="${escAttr(config.description)}" />`,
    `    <meta name="twitter:image" content="${escAttr(ogImage)}" />`,
    `    <meta name="twitter:image:alt" content="${escAttr(ogImageAlt)}" />${pageJsonLd}${breadcrumbJsonLd}`,
  ].join('\n');

  let result = html.replace(
    /<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/,
    `<!-- SEO:START -->\n    ${seoHeadBlock}\n    <!-- SEO:END -->`,
  );

  const noscriptFallback = `<noscript><main style="max-width:760px;margin:48px auto;padding:0 20px;font-family:sans-serif;color:#230c28"><h1>${escText(config.h1)}</h1><p>${escText(config.description)}</p><p><a href="${escAttr(canonicalUrl)}">${escText(canonicalUrl)}</a></p></main></noscript>`;
  result = result.replace(
    /<!-- NOSCRIPT:START -->[\s\S]*?<!-- NOSCRIPT:END -->/,
    `<!-- NOSCRIPT:START -->${noscriptFallback}<!-- NOSCRIPT:END -->`,
  );

  return result;
}
