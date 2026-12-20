export type ResourceCategory =
  | 'companions'
  | 'acoustic'
  | 'electronic'
  | 'stories'
  | 'community';

export interface LandingFormField {
  key: string;
  label: string;
  type: 'text' | 'select' | 'textarea';
  required?: boolean;
  placeholder?: string;
  options?: string[];
}

export interface LandingTrackLink {
  title: string;
  album: string;
  note: string;
  href: string;
}

export interface LandingPageConfig {
  slug: string;
  path: string;
  thankYouPath: string;
  category: ResourceCategory;
  categoryLabel: string;
  badge: string;
  title: string;
  seoTitle?: string;
  seoDescription?: string;
  headline: string;
  subtitle: string;
  heroImage: string;
  deliverableSummary: string;
  audienceLabel: string;
  highlights: string[];
  storyHeading: string;
  storyParagraphs: string[];
  featuredTracks: LandingTrackLink[];
  formTitle: string;
  formSubtitle: string;
  ctaLabel: string;
  optInLabel: string;
  extraFields: LandingFormField[];
  thankYouHeading: string;
  thankYouBody: string;
  downloadUrl?: string;
  downloadLabel?: string;
  secondaryDownloadUrl?: string;
  secondaryDownloadLabel?: string;
}

const ART_PROMETHEAN =
  '/images/2026/06/24/sethclarkmusic-promethian-conception-header-banner-2.jpg';
const ART_GUITAR =
  '/images/guitar-art/guitar-wide-landscape.jpg';
const ART_MANTIS =
  '/images/seth-clark-music-album-cover-mantis.jpg';
const ART_MAMMALS =
  '/images/bagallery/original/nirvana-2012.jpeg';
const ART_PET_TIGER =
  '/images/editorial/pet-tiger-illustration.jpg';
const ART_HOMETOWN =
  '/images/editorial/hometown-illustration.jpg';
const ART_FOREST =
  '/images/editorial/imaginary-forest-illustration.jpg';
const ART_ARCHIVE =
  '/images/editorial/archive-illustration.jpg';

export const LANDING_PAGES: LandingPageConfig[] = [
  {
    slug: 'promethean-conception-album-companion',
    path: '/promethean-conception-album-companion',
    thankYouPath: '/thank-you/promethean-conception-album-companion',
    category: 'companions',
    categoryLabel: 'Album Companion PDF',
    badge: '30-Page PDF',
    title: 'Promethean Conception: Behind the Music Album Companion',
    seoTitle: 'Promethean Conception Companion PDF | Seth Peter Clark',
    seoDescription:
      'Download the 30-page illustrated companion to Promethean Conception with track stories, compositional notes, listening prompts, and official video links.',
    headline: 'Step inside Promethean Conception.',
    subtitle:
      'A complete 30-page illustrated companion to Seth Peter Clark’s 23-track debut electronica collection—featuring track-by-track stories, compositional notes, listening invitations, and direct links & QR codes to every official video.',
    heroImage: ART_PROMETHEAN,
    deliverableSummary:
      'Completed 30-page PDF covering all 23 compositions, Seth’s journey, album architecture, listening cues, and official video links',
    audienceLabel: 'Electronic & Experimental Listeners',
    highlights: [
      'Complete track-by-track stories for all 23 compositions—from The Great Green Boat Race to There Were Bees Everywhere… (2026)',
      'Clear guide to the album’s three compositional modes: solo keyboard, Electronic Percussion Orchestra, and Direct Digital Synthesis',
      'Behind-the-scenes history of Environmentalism Into the Nineties: The Ents March on Washington, Mills College, and the Korg Wavestation',
      'Interactive clickable contents, listening prompts (“Try This While Listening”), original-note links, and QR codes for every track video',
    ],
    storyHeading: 'Melody, rhythm, and transformation across 23 works',
    storyParagraphs: [
      'Promethean Conception gathers Seth Peter Clark’s first major electronic collection into three distinct approaches: generative and melodic keyboard works, invented ensembles built through the Electronic Percussion Orchestra, and radical transformations of recorded material through Direct Digital Synthesis.',
      'This 30-page Album Companion opens with Seth’s biography, key turning points from SUNY Albany and Intelligent Music to Mills College, and a structural map of the album—then gives every single composition its own page with the story behind the piece, how it was made, and a focused listening invitation.',
    ],
    featuredTracks: [
      {
        title: 'The Great Green Boat Race',
        album: 'Promethean Conception · Track 01',
        note: 'Generative piano built with Joel Chadabe’s M software.',
        href: '/albums/promethean-conception?track=the-great-green-boat-race',
      },
      {
        title: 'Mandible Chatter',
        album: 'Promethean Conception · Track 03',
        note: 'A jaw harp enlarged with phase vocoding and ring modulation.',
        href: '/albums/promethean-conception?track=mandible-chatter',
      },
      {
        title: 'Heard From Afar',
        album: 'Promethean Conception · Track 05',
        note: 'First distant percussion signal of the marching forest.',
        href: '/albums/promethean-conception?track=heard-from-afar',
      },
      {
        title: 'Charlie Brown Superman',
        album: 'Promethean Conception · Track 07',
        note: 'A January 1st jazz-inspired piano breakthrough.',
        href: '/albums/promethean-conception?track=charlie-brown-superman',
      },
    ],
    formTitle: 'Download the 30-Page Album Companion PDF',
    formSubtitle:
      'Enter your name and email for instant access to the complete Promethean Conception companion guide.',
    ctaLabel: 'Get the Album Companion',
    optInLabel:
      'Yes, send me Seth’s monthly listener newsletter and future companion guides.',
    extraFields: [
      {
        key: 'favoriteMode',
        label: 'Which side of Promethean Conception draws you in most?',
        type: 'select',
        options: [
          'Keyboard & generative piano works',
          'Electronic Percussion Orchestra & narrative rhythms',
          'Direct Digital Synthesis & sound transformation',
          'All three approaches together',
        ],
      },
    ],
    thankYouHeading: 'Your Promethean Conception Companion is ready.',
    thankYouBody:
      'Download the complete 30-page PDF below—complete with clickable track chapters, listening invitations, and official video links for all 23 compositions.',
    downloadUrl: '/downloads/promethean-conception-album-companion.pdf',
    downloadLabel: 'Download Promethean Conception PDF (30 pages)',
  },
  {
    slug: 'all-new-good-songs-for-guitar-album-companion',
    path: '/all-new-good-songs-for-guitar-album-companion',
    thankYouPath: '/thank-you/all-new-good-songs-for-guitar-album-companion',
    category: 'companions',
    categoryLabel: 'Album Companion PDF',
    badge: '21-Page PDF',
    title: 'All New Good Songs for Guitar: Behind the Music Album Companion',
    seoTitle: 'Guitar Album Companion PDF | Seth Peter Clark Music',
    seoDescription:
      'Download the 21-page illustrated companion to All New Good Songs for Guitar, featuring 14 track stories, four documented tunings, and Oneonta studio notes.',
    headline: 'Discover the people inside every guitar piece.',
    subtitle:
      'A 21-page illustrated companion to Seth Peter Clark’s 14 solo steel-string fingerstyle compositions—sharing the relationships, dedications, four documented tunings, and November 2021 Oneonta studio stories behind every track.',
    heroImage: ART_GUITAR,
    deliverableSummary:
      'Completed 21-page PDF covering all 14 guitar compositions, four tunings (Standard, Open G, Open C, DADGAD), listening cues, and video links',
    audienceLabel: 'Fingerstyle Guitar & Story Listeners',
    highlights: [
      'Track-by-track stories for all 14 solo fingerstyle compositions—from A Song For Smiling Pete and Alice The Inquisitive to Little Town and Pet Tiger',
      'Exact tuning documentation for every track across Standard (EADGBE), Open G (DGDGBD), Open C (CGCGCE), and DADGAD',
      'Studio notes from the November 20–21, 2021 single-take Oneonta sessions recorded and mixed with Jerid Goss',
      'Clickable listening map, reflective prompts (“Try This While Listening”), and direct links & QR codes to every official video',
    ],
    storyHeading: 'A personal songbook carried on six strings',
    storyParagraphs: [
      'All New Good Songs for Guitar translates personal relationships—a father’s dependable smile, a grandmother’s curiosity in Davis, California, an evening walk through Oneonta, a sister’s birthday gift, and the returning presence of a Pet Tiger—into instrumental solo guitar music.',
      'This 21-page companion pairs Seth’s musical journey (from classical study and Tony Sano’s alternate tunings to writing with Grant Miller in the Bay Area) with individual pages for all 14 pieces, making it an ideal read alongside the album.',
    ],
    featuredTracks: [
      {
        title: 'A Song For Smiling Pete',
        album: 'All New Good Songs for Guitar · Track 01',
        note: 'Open G (DGDGBD) road-trip tribute to Seth’s father, Peter Clark.',
        href: '/albums/all-new-good-songs-for-guitar?track=a-song-for-smiling-pete',
      },
      {
        title: 'Alice The Inquisitive',
        album: 'All New Good Songs for Guitar · Track 03',
        note: 'Open C (CGCGCE) portrait of Seth’s paternal grandmother.',
        href: '/albums/all-new-good-songs-for-guitar?track=alice-the-inquisitive',
      },
      {
        title: 'Little Town',
        album: 'All New Good Songs for Guitar · Track 06',
        note: 'Standard tuning evening walk through Oneonta, New York.',
        href: '/albums/all-new-good-songs-for-guitar?track=little-town',
      },
      {
        title: 'Pet Tiger',
        album: 'All New Good Songs for Guitar · Track 14',
        note: 'The closing work behind the album’s central metaphor.',
        href: '/albums/all-new-good-songs-for-guitar?track=pet-tiger',
      },
    ],
    formTitle: 'Download the 21-Page Guitar Companion PDF',
    formSubtitle:
      'Enter your name and email for instant access to the complete All New Good Songs for Guitar companion guide.',
    ctaLabel: 'Get the Album Companion',
    optInLabel:
      'Yes, send me Seth’s monthly listener newsletter and future acoustic guitar notes.',
    extraFields: [
      {
        key: 'playsGuitar',
        label: 'Do you play acoustic or fingerstyle guitar?',
        type: 'select',
        options: [
          'Yes — I play fingerstyle / alternate tunings',
          'Yes — I play in standard tuning',
          'No — I just love listening to solo guitar',
        ],
      },
    ],
    thankYouHeading: 'Your Guitar Album Companion is ready.',
    thankYouBody:
      'Download the complete 21-page PDF below—covering all 14 compositions, tuning documentation, Oneonta session notes, and official video links.',
    downloadUrl: '/downloads/all-new-good-songs-for-guitar-album-companion.pdf',
    downloadLabel: 'Download All New Good Songs for Guitar PDF (21 pages)',
  },
  {
    slug: 'mantis-album-companion',
    path: '/mantis-album-companion',
    thankYouPath: '/thank-you/mantis-album-companion',
    category: 'companions',
    categoryLabel: 'Album Companion PDF',
    badge: '22-Page PDF',
    title: 'Mantis: Behind the Music Album Companion',
    seoTitle: 'Mantis: Behind the Music Companion | Seth Peter Clark',
    seoDescription:
      'Download the 22-page illustrated companion to Mantis covering all 15 experimental works, Mutation Synthesis notes, Patty Liu’s dedication, and video links.',
    headline: 'Find your way through the world of Mantis.',
    subtitle:
      'A 22-page illustrated companion to Seth Peter Clark’s 15-part experimental sound collage—exploring Mutation Synthesis, granular textures, convolution, the 580-statement title work dedicated to Patty Liu, and listening prompts for every piece.',
    heroImage: ART_MANTIS,
    deliverableSummary:
      'Completed 22-page PDF covering all 15 compositions, Mutation & Granular Synthesis notes, Patty Liu dedication, listening cues, and video links',
    audienceLabel: 'Experimental & Close-Listening Audiences',
    highlights: [
      'Complete track-by-track stories for all 15 compositions—from Mutation and Night Terror to Mantis, Wind, and Stretch Your Face',
      'Plain-language explanations of Mutation Synthesis (CSOUND waveform switching), granular clouds, phase-vocoder time-stretching, and MAX stochastic rhythms',
      'The personal story of Seth’s Sunnyvale studio collaboration with Patty Liu and the 580 CSOUND note statements inspired by Oakland’s 580 Freeway',
      'Clickable listening map, focused listening invitations, original-note links, and QR codes to every official track video',
    ],
    storyHeading: 'A sound laboratory built for sustained attention',
    storyParagraphs: [
      'Mantis is designed as a fifteen-part listening environment rather than background music—a place to follow subtle shifts in timbre, grain, density, and transformed recordings.',
      'This 22-page companion traces how Seth developed Mutation Synthesis with Patty Liu in the mid-1990s while teaching sound design at Cogswell, then walks through all 15 compositions in their published sequence with studio methods and reflective listening invitations.',
    ],
    featuredTracks: [
      {
        title: 'Mutation',
        album: 'Mantis · Track 01',
        note: 'Rapidly switched simple waveforms producing complex composite spectra.',
        href: '/albums/mantis?track=mutation',
      },
      {
        title: 'Mantis',
        album: 'Mantis · Track 03',
        note: '580 CSOUND note statements dedicated to collaborator Patty Liu.',
        href: '/albums/mantis?track=mantis',
      },
      {
        title: 'From the Druid Sun',
        album: 'Mantis · Track 06',
        note: 'Atonal pitch set and asynchronous digital delays recovered from archive tapes.',
        href: '/albums/mantis?track=from-the-druid-sun',
      },
      {
        title: 'Wind',
        album: 'Mantis · Track 07',
        note: 'MAX stochastic rhythms inspired by Charlie Bremer’s outdoor wind harps.',
        href: '/albums/mantis?track=wind',
      },
    ],
    formTitle: 'Download the 22-Page Mantis Companion PDF',
    formSubtitle:
      'Enter your name and email for instant access to the complete Mantis companion guide.',
    ctaLabel: 'Get the Album Companion',
    optInLabel:
      'Yes, send me Seth’s monthly listener newsletter and synthesis notes.',
    extraFields: [
      {
        key: 'listeningSetup',
        label: 'How do you usually listen to experimental electronic music?',
        type: 'select',
        options: [
          'Headphones for close, focused listening',
          'Studio monitors or home stereo',
          'Exploring out of curiosity about synthesis & sound design',
        ],
      },
    ],
    thankYouHeading: 'Your Mantis Album Companion is ready.',
    thankYouBody:
      'Download the complete 22-page PDF below—covering all 15 compositions, Mutation Synthesis notes, Patty Liu’s dedication, and official video links.',
    downloadUrl: '/downloads/mantis-album-companion.pdf',
    downloadLabel: 'Download Mantis Album Companion PDF (22 pages)',
  },
  {
    slug: 'electronica-for-mammals-preview-guide',
    path: '/electronica-for-mammals-preview-guide',
    thankYouPath: '/thank-you/electronica-for-mammals-preview-guide',
    category: 'companions',
    categoryLabel: 'Album Companion PDF',
    badge: '10-Page PDF',
    title: 'Electronica For Mammals: Four-Track Preview Guide',
    seoTitle: 'Electronica For Mammals Preview Guide | Seth Peter Clark',
    seoDescription:
      'Download the 10-page Four-Track Preview Guide to Electronica For Mammals by Seth Clark, Hugo Keith, and Grant Miller, with 1992 Oakland tape recovery notes.',
    headline: 'A first listen to Electronica For Mammals.',
    subtitle:
      'A 10-page Four-Track Preview Guide to the developing collaborative electronic project by Seth Clark, Hugo Keith, and Grant Miller—tracing the 1992 Oakland tape recovery and all four public preview tracks while the full album and official cover take shape.',
    heroImage: ART_MAMMALS,
    deliverableSummary:
      'Completed 10-page Preview Guide PDF covering all 4 public previews, the 1992 Oakland tape recovery, collaborator credits, and video links',
    audienceLabel: 'Electronic Percussion & Release Followers',
    highlights: [
      'Complete stories and studio notes for all four public preview tracks: GUESSWHAT? (Alt), On the Third Afternoon, She Sighed (Alt), Breaching, and Me&You',
      'The remarkable archive timeline: 1990 San Francisco foghorn walks, May 1992 Oakland sessions with Mark LeMaire, a 2015 Oneonta reunion, and Hugo Keith’s 2024 DAT player revival',
      'Technical notes on Atari 1040 ST MIDI composition, Roland MT-32 whale-song pitch bends, asynchronous digital delays, and bent electronic percussion',
      'Direct links & QR codes to all four official preview videos (temporary project imagery shown; full release and official album cover forthcoming)',
    ],
    storyHeading: 'Recovered tapes, three collaborators, and a project taking shape',
    storyParagraphs: [
      'Electronica For Mammals brings Seth Clark, Hugo Keith, and Grant Miller together around electronic percussion orchestra, synthesized textures, and newly recovered May 1992 Oakland recordings that Seth once feared were lost forever.',
      'This 10-page Four-Track Preview Guide introduces the four untouched preview versions currently available to hear while the complete album, expanded track collection, and official cover art continue to develop.',
    ],
    featuredTracks: [
      {
        title: 'GUESSWHAT? (Alt)',
        album: 'Electronica For Mammals · Preview 01',
        note: 'Untouched May 1992 Oakland original with electronically bent percussion.',
        href: '/albums/electronica-for-mammals',
      },
      {
        title: 'On the Third Afternoon, She Sighed (Alt)',
        album: 'Electronica For Mammals · Preview 02',
        note: 'Expressionist dream sequence built on atonal pitches and asynchronous delays.',
        href: '/albums/electronica-for-mammals',
      },
      {
        title: 'Breaching',
        album: 'Electronica For Mammals · Preview 03',
        note: 'Roland MT-32 whale-song saxophone bends paired with Grant Miller’s melody.',
        href: '/albums/electronica-for-mammals',
      },
      {
        title: 'Me&You',
        album: 'Electronica For Mammals · Preview 04',
        note: 'Born from 1990 San Francisco foghorn walks on Atari 1040 ST & MT-32.',
        href: '/albums/electronica-for-mammals',
      },
    ],
    formTitle: 'Download the 10-Page Four-Track Preview Guide',
    formSubtitle:
      'Enter your name and email for instant access to the Preview Guide PDF and optional release updates when the full album arrives.',
    ctaLabel: 'Get the Four-Track Preview Guide',
    optInLabel:
      'Yes, notify me when the full Electronica For Mammals album and official cover are announced.',
    extraFields: [
      {
        key: 'updatePreference',
        label: 'What updates would you like for Electronica For Mammals?',
        type: 'select',
        options: [
          'Major release announcements + monthly newsletter',
          'Release-only notice when the full album drops',
          'Just the Preview Guide PDF for now',
        ],
      },
    ],
    thankYouHeading: 'Your Four-Track Preview Guide is ready.',
    thankYouBody:
      'Download the complete 10-page Preview Guide PDF below—covering the 1992 Oakland tape recovery, collaborator notes, and listening links for all four public previews.',
    downloadUrl: '/downloads/electronica-for-mammals-preview-guide.pdf',
    downloadLabel: 'Download Electronica For Mammals Preview Guide PDF (10 pages)',
  },
  {
    slug: 'start-here',
    path: '/start-here',
    thankYouPath: '/thank-you/start-here',
    category: 'stories',
    categoryLabel: 'New Listeners',
    badge: 'Listening Guide',
    title: 'Start Here: Guitar + Electronic',
    seoDescription:
      'New to Seth Peter Clark? Choose your entry point across intimate solo fingerstyle guitar and adventurous electronic synthesis, plus a 2-page listening card.',
    headline: 'Choose your listening path.',
    subtitle:
      'Seth Peter Clark works across two distinct worlds—intimate solo fingerstyle guitar and adventurous electronic sound synthesis. Start with the side that speaks to you most, or explore one piece from each.',
    heroImage: ART_PROMETHEAN,
    deliverableSummary: 'Two contrasting listening paths plus a 2-page personal listening card',
    audienceLabel: 'New & Returning Listeners',
    highlights: [
      'Side-by-side entry points into solo acoustic guitar and experimental electronic synthesis',
      'A concise introduction to Seth Peter Clark’s four album collections',
      'Curated listening order tailored to your musical mood',
      'Choose how often you hear from Seth—from monthly letters to major releases only',
    ],
    storyHeading: 'Two musical paths from one lifelong studio',
    storyParagraphs: [
      'Some listeners arrive through the warmth of a single acoustic guitar tuned to Open G or DADGAD—songs about family, hometown streets, animals, and return. Others discover Seth through the kinetic, science-fiction percussion and waveform transformations of Promethean Conception and Mantis.',
      'This Start Here card brings both worlds onto one quiet page so you can choose your first two tracks without guessing where to begin.',
    ],
    featuredTracks: [
      {
        title: 'Pet Tiger',
        album: 'All New Good Songs for Guitar',
        note: 'Intimate fingerstyle storytelling on solo acoustic guitar.',
        href: '/albums/all-new-good-songs-for-guitar?track=pet-tiger',
      },
      {
        title: 'The Great Green Boat Race',
        album: 'Promethean Conception',
        note: 'Direct Digital Synthesis and electronic percussion energy.',
        href: '/albums/promethean-conception?track=the-great-green-boat-race',
      },
    ],
    formTitle: 'Choose Your Listening Path',
    formSubtitle: 'Tell Seth which side of the catalog you want to explore first.',
    ctaLabel: 'Hear Your First Two Tracks',
    optInLabel: 'Send me occasional studio letters and new listening notes from Seth.',
    extraFields: [
      {
        key: 'listeningPath',
        label: 'Preferred Listening Path',
        type: 'select',
        required: true,
        options: [
          'Solo acoustic fingerstyle guitar',
          'Experimental electronic & sound worlds',
          'Both — send me one of each',
        ],
      },
      {
        key: 'updateFrequency',
        label: 'How Often Would You Like Updates?',
        type: 'select',
        options: [
          'Monthly newsletter only',
          'New music & listening notes',
          'Major releases only',
        ],
      },
      {
        key: 'note',
        label: 'What Drew You In? (Optional)',
        type: 'textarea',
        placeholder: 'A track title, guitar tuning, electronic sound, or how you found Seth’s music…',
      },
    ],
    thankYouHeading: 'Your Start Here Listening Card is ready.',
    thankYouBody:
      'Download the 2-page Start Here Listening Card PDF below and explore both starting tracks right now.',
    downloadUrl: '/downloads/SPC-Start-Here-Listening-Card.pdf',
    downloadLabel: 'Download Start Here Listening Card PDF (2 pages)',
  },
  {
    slug: 'fingerstyle-listening-pack',
    path: '/fingerstyle-listening-pack',
    thankYouPath: '/thank-you/fingerstyle-listening-pack',
    category: 'acoustic',
    categoryLabel: 'Acoustic Guitar',
    badge: 'Listening Pack',
    title: 'The Fingerstyle Listening Pack',
    seoDescription:
      'Explore three solo acoustic guitar compositions—Mule, Song For Jay, and Little Town—with exact tuning notes, real-life stories, and a 4-page listening guide.',
    headline: 'One guitar. More than one voice.',
    subtitle:
      'Three solo acoustic compositions—Mule, Song For Jay, and Little Town—paired with tuning notes and the real-life stories behind each piece.',
    heroImage: ART_GUITAR,
    deliverableSummary: 'Three featured solo guitar pieces plus a 4-page companion listening booklet',
    audienceLabel: 'Acoustic & Fingerstyle Listeners',
    highlights: [
      'Featured listening focus on Mule, Song For Jay, and Little Town',
      'Exact tuning labels and playing notes for each composition',
      'Behind-the-scenes stories of friendship, place, and acoustic arrangement',
      'Direct links to watch and listen on All New Good Songs for Guitar',
    ],
    storyHeading: 'Polyphonic storytelling on six strings',
    storyParagraphs: [
      'Each piece in All New Good Songs for Guitar treats the acoustic guitar as a small ensemble—bass line, inner harmony, and melody moving together in real time.',
      'This companion pack pairs three anchor tracks from the record with the tunings and personal memories that shaped them, designed for unhurried listening.',
    ],
    featuredTracks: [
      {
        title: 'Mule',
        album: 'All New Good Songs for Guitar',
        note: 'Rhythmic acoustic momentum and grounded thumb-driven groove.',
        href: '/albums/all-new-good-songs-for-guitar?track=mule',
      },
      {
        title: 'Song For Jay',
        album: 'All New Good Songs for Guitar',
        note: 'Warm melodic tribute built on lyrical fingerstyle phrasing.',
        href: '/albums/all-new-good-songs-for-guitar?track=song-for-jay',
      },
      {
        title: 'Little Town',
        album: 'All New Good Songs for Guitar',
        note: 'A quiet portrait of hometown streets and returning memory.',
        href: '/albums/all-new-good-songs-for-guitar?track=little-town',
      },
    ],
    formTitle: 'Request the Fingerstyle Listening Pack',
    formSubtitle: 'Receive the 4-page companion notes and curated acoustic listening links.',
    ctaLabel: 'Get the Guitar Listening Pack',
    optInLabel: 'Keep me updated on new fingerstyle guitar recordings and stories.',
    extraFields: [
      {
        key: 'guitarBackground',
        label: 'Do You Play Guitar?',
        type: 'select',
        required: true,
        options: [
          'Yes — acoustic / fingerstyle',
          'Yes — other styles',
          'No — I just love listening to acoustic guitar',
        ],
      },
      {
        key: 'favoriteMood',
        label: 'Favorite Acoustic Mood',
        type: 'select',
        options: [
          'Intimate & reflective',
          'Rhythmic & story-driven',
          'Open-tuning explorations',
        ],
      },
      {
        key: 'note',
        label: 'Listening Note (Optional)',
        type: 'textarea',
        placeholder: 'Any favorite acoustic guitarists, tunings, or questions for Seth…',
      },
    ],
    thankYouHeading: 'Your Fingerstyle Listening Guide is ready.',
    thankYouBody:
      'Download the 4-page Fingerstyle Listening Guide PDF below and explore Mule, Song For Jay, and Little Town on the album page.',
    downloadUrl: '/downloads/SPC-Fingerstyle-Listening-Guide.pdf',
    downloadLabel: 'Download Fingerstyle Listening Guide PDF (4 pages)',
  },
  {
    slug: 'pet-tiger-story',
    path: '/pet-tiger-story',
    thankYouPath: '/thank-you/pet-tiger-story',
    category: 'stories',
    categoryLabel: 'Track Story',
    badge: 'Illustrated Story Card',
    title: 'The Riddle of the Pet Tiger',
    seoDescription:
      'Step inside the personal story behind Pet Tiger, one of Seth Peter Clark’s signature solo guitar pieces, paired with the video and a 4-page story card PDF.',
    headline: 'Some connections return when we need them.',
    subtitle:
      'Step inside the story behind Pet Tiger—one of Seth Peter Clark’s most personal solo guitar compositions—paired with the performance video and an illustrated 4-page story card.',
    heroImage: ART_PET_TIGER,
    deliverableSummary: '4-page illustrated Pet Tiger story card and performance listening guide',
    audienceLabel: 'Story & Relationship Listeners',
    highlights: [
      'Original behind-the-song story card written by Seth Peter Clark',
      'Direct pairing with the official Pet Tiger solo guitar performance',
      'An invitation to pause and reflect on the connections that stay with us',
      'Ideal introduction for listeners who love narrative instrumental music',
    ],
    storyHeading: 'A melody carried across years',
    storyParagraphs: [
      'Pet Tiger began as a musical riddle about companionship, memory, and the unexpected ways certain moments resurface when we need them most.',
      'Request the illustrated story card to read the full background alongside the recording, and share a quiet reflection if the piece brings a memory to mind.',
    ],
    featuredTracks: [
      {
        title: 'Pet Tiger',
        album: 'All New Good Songs for Guitar',
        note: 'Watch the official solo guitar performance and read the track notes.',
        href: '/albums/all-new-good-songs-for-guitar?track=pet-tiger',
      },
    ],
    formTitle: 'Read and Hear Pet Tiger',
    formSubtitle: 'Request the illustrated story card and listening notes.',
    ctaLabel: 'Read and Hear Pet Tiger',
    optInLabel: 'Send me future behind-the-song stories and seasonal letters from Seth.',
    extraFields: [
      {
        key: 'discovery',
        label: 'How Did You Discover Pet Tiger?',
        type: 'select',
        options: [
          'All New Good Songs for Guitar album page',
          'Social media post',
          'Friend or newsletter',
          'Web search',
        ],
      },
      {
        key: 'reflection',
        label: 'Optional Private Reflection',
        type: 'textarea',
        placeholder: 'If the piece brought a memory or story to mind, feel free to share it with Seth…',
      },
    ],
    thankYouHeading: 'Your Pet Tiger Story Guide is ready.',
    thankYouBody:
      'Download the 4-page illustrated Pet Tiger Story Guide PDF below and watch the official performance on the album page.',
    downloadUrl: '/downloads/SPC-Pet-Tiger-Story-Guide.pdf',
    downloadLabel: 'Download Pet Tiger Story Guide PDF (4 pages)',
  },
  {
    slug: 'oneonta-in-a-song',
    path: '/oneonta-in-a-song',
    thankYouPath: '/thank-you/oneonta-in-a-song',
    category: 'community',
    categoryLabel: 'Hometown & Regional',
    badge: 'Listening Postcard',
    title: 'Oneonta in a Song',
    seoTitle: 'Oneonta in a Song: Listening Postcard | Seth Peter Clark',
    seoDescription:
      'Request the Oneonta listening postcard centered on Little Town—celebrating Otsego County and the Upstate New York landscapes in Seth’s acoustic guitar work.',
    headline: 'Hear a hometown through one guitar.',
    subtitle:
      'A regional listening postcard centered on Little Town—celebrating Oneonta, Otsego County, and the quiet Upstate New York landscapes woven into Seth’s acoustic writing.',
    heroImage: ART_HOMETOWN,
    deliverableSummary: '2-page Oneonta hometown listening postcard paired with Little Town',
    audienceLabel: 'Oneonta, Otsego & Upstate NY Listeners',
    highlights: [
      'Featured listening focus on Little Town from All New Good Songs for Guitar',
      'Short place essay reflecting on hometown memory and Upstate New York',
      'Stay in the loop for regional listening gatherings and local announcements',
      'Share your own connection to Oneonta or Otsego County',
    ],
    storyHeading: 'How a place stays in your fingertips',
    storyParagraphs: [
      'Little Town captures the cadence of familiar streets, seasonal shifts, and the way a hometown stays audible long after you travel away and return.',
      'Whether you live in Oneonta today, went to school in the valley, or simply love music rooted in real places, this postcard is made for you.',
    ],
    featuredTracks: [
      {
        title: 'Little Town',
        album: 'All New Good Songs for Guitar',
        note: 'Solo acoustic portrait of place and return.',
        href: '/albums/all-new-good-songs-for-guitar?track=little-town',
      },
    ],
    formTitle: 'Get the Oneonta Listening Postcard',
    formSubtitle: 'Let Seth know where you are listening from.',
    ctaLabel: 'Get the Oneonta Listening Postcard',
    optInLabel: 'Notify me about Oneonta / Upstate NY listening events and studio updates.',
    extraFields: [
      {
        key: 'region',
        label: 'City or Region',
        type: 'text',
        required: true,
        placeholder: 'e.g. Oneonta, Cooperstown, Otsego County, or your city',
      },
      {
        key: 'connection',
        label: 'Connection to Oneonta / Upstate NY',
        type: 'select',
        options: [
          'Live here now',
          'Grew up or went to school here',
          'Frequent visitor / Upstate NY fan',
          'Just love hometown songs',
        ],
      },
      {
        key: 'localNote',
        label: 'Note for Seth (Optional)',
        type: 'textarea',
        placeholder: 'Favorite local venue, listening spot, or memory…',
      },
    ],
    thankYouHeading: 'Your Oneonta Listening Postcard is ready.',
    thankYouBody:
      'Download the 2-page Oneonta Listening Postcard PDF below and listen to Little Town anytime.',
    downloadUrl: '/downloads/SPC-Oneonta-Listening-Postcard.pdf',
    downloadLabel: 'Download Oneonta Listening Postcard PDF (2 pages)',
  },
  {
    slug: 'sound-laboratory',
    path: '/sound-laboratory',
    thankYouPath: '/thank-you/sound-laboratory',
    category: 'electronic',
    categoryLabel: 'Electronic Synthesis',
    badge: 'Field Notes',
    title: 'The Sound Laboratory',
    seoTitle: 'The Sound Laboratory Field Notes | Seth Peter Clark Music',
    seoDescription:
      'Download a plain-language 6-page guide to Mutation Synthesis, Direct Digital Synthesis, granular textures, delay design, and pitch bend with audio examples.',
    headline: 'Listen to an idea become a sound.',
    subtitle:
      'A plain-language 6-page field guide to Mutation Synthesis, Direct Digital Synthesis, granular textures, delay architecture, and pitch bend—illustrated with Seth’s own recordings.',
    heroImage: ART_PROMETHEAN,
    deliverableSummary: '6-page Sound Laboratory field guide with synthesis explanations and track links',
    audienceLabel: 'Electronic Listeners & Sound Explorers',
    highlights: [
      'Plain-language walkthrough of Mutation Synthesis developed in the 1990s',
      'How Direct Digital Synthesis and Electronic Percussion Orchestra pieces are built',
      'Real track timestamps and listening cues across Promethean Conception and Mantis',
      'Written for both curious non-technical listeners and fellow sound designers',
    ],
    storyHeading: 'Inside the synthesis workshop',
    storyParagraphs: [
      'Electronic composition does not have to feel opaque. When you hear how two sine waves mutate into an unpredictable rhythmic organism, or how granular delay turns a single strike into a landscape, the whole piece opens up.',
      'The Sound Laboratory Field Notes translate Seth’s decades of synthesis work—from Mills College onward—into clear, listenable examples.',
    ],
    featuredTracks: [
      {
        title: 'Mutation',
        album: 'Mantis',
        note: 'Built on Mutation Synthesis combining two interacting waveforms.',
        href: '/albums/mantis?track=mutation',
      },
      {
        title: 'Oakland Gamelan Experiments',
        album: 'Promethean Conception',
        note: 'Direct Digital Synthesis meets metallic rhythmic counterpoint.',
        href: '/albums/promethean-conception?track=oakland-gamelan-experiments',
      },
    ],
    formTitle: 'Get the Sound Lab Field Notes',
    formSubtitle: 'Tell Seth which synthesis techniques you want to explore.',
    ctaLabel: 'Get the Sound Lab Field Notes',
    optInLabel: 'Send me future Sound Laboratory notes and electronic track breakdowns.',
    extraFields: [
      {
        key: 'synthesisInterest',
        label: 'Synthesis Topic of Interest',
        type: 'select',
        required: true,
        options: [
          'Mutation Synthesis',
          'Granular & Direct Digital Synthesis',
          'Electronic Percussion Orchestra',
          'All of the above',
        ],
      },
      {
        key: 'background',
        label: 'Listener / Creator Background',
        type: 'select',
        options: [
          'Musician / composer',
          'Sound designer / producer',
          'Curious electronic listener',
          'Student / educator',
        ],
      },
      {
        key: 'question',
        label: 'Synthesis Question for Seth (Optional)',
        type: 'textarea',
        placeholder: 'Ask about a specific track texture, waveform technique, or studio process…',
      },
    ],
    thankYouHeading: 'Your Sound Laboratory Field Notes are ready.',
    thankYouBody:
      'Download the 6-page Sound Laboratory Field Notes PDF below and jump into Promethean Conception or Mantis to hear these synthesis techniques in action.',
    downloadUrl: '/downloads/SPC-Sound-Laboratory-Field-Notes.pdf',
    downloadLabel: 'Download Sound Laboratory Field Notes PDF (6 pages)',
  },
  {
    slug: 'mantis-listening-companion',
    path: '/mantis-listening-companion',
    thankYouPath: '/thank-you/mantis-listening-companion',
    category: 'electronic',
    categoryLabel: 'Electronic Synthesis',
    badge: 'Close Listening Map',
    title: 'Mantis: A Close Listening Companion',
    headline: 'Follow the sound closely.',
    subtitle:
      'A 6-page listening map for Mantis—guiding you through all 15 experimental works with texture cues, rhythmic shifts, and comfortable-volume listening prompts.',
    heroImage: ART_MANTIS,
    deliverableSummary: '6-page Mantis close-listening map with texture and rhythm prompts',
    audienceLabel: 'Adventurous Electronic Listeners',
    highlights: [
      'Track-by-track texture and rhythm guide across all 15 works on Mantis',
      'Designed for unhurried, attentive headphone or studio-monitor sessions',
      'Notes on waveform transformation, Mutation Synthesis, and pacing',
      'Personal dedication and context from Seth Peter Clark',
    ],
    storyHeading: 'Music rewarded by unhurried attention',
    storyParagraphs: [
      'Mantis is a fifteen-part electronic sound collage where small shifts in timbre, phase, and pulse carry as much weight as a traditional chorus.',
      'This companion map helps you settle in at a comfortable listening level and notice the subtle details unfolding across each piece.',
    ],
    featuredTracks: [
      {
        title: 'Mutation',
        album: 'Mantis',
        note: 'Opening study in Mutation Synthesis and shifting harmonic motion.',
        href: '/albums/mantis?track=mutation',
      },
      {
        title: 'Explore all 15 works on Mantis',
        album: 'Mantis',
        note: 'Stream the full fifteen-part collection on the Mantis album page.',
        href: '/albums/mantis',
      },
    ],
    formTitle: 'Get the Mantis Listening Map',
    formSubtitle: 'Request the 6-page close-listening guide for your next session.',
    ctaLabel: 'Get the Mantis Listening Map',
    optInLabel: 'Send me electronic listening notes and new experimental releases.',
    extraFields: [
      {
        key: 'listeningSetup',
        label: 'Preferred Listening Setup',
        type: 'select',
        required: true,
        options: [
          'Headphones',
          'Studio monitors / speakers',
          'Quiet evening room',
          'On the go',
        ],
      },
      {
        key: 'familiarity',
        label: 'Have You Heard Mantis Yet?',
        type: 'select',
        options: [
          'First time exploring',
          'Heard a few tracks',
          'Returning for a full close listen',
        ],
      },
      {
        key: 'textureNote',
        label: 'What Textures Interest You Most? (Optional)',
        type: 'textarea',
        placeholder: 'Polyrhythms, evolving drones, micro-percussion, or anything else…',
      },
    ],
    thankYouHeading: 'Your Mantis Listening Map is ready.',
    thankYouBody:
      'Download the 6-page Mantis Close Listening Map PDF below, set a comfortable volume, and explore the full fifteen-part Mantis collection.',
    downloadUrl: '/downloads/SPC-Mantis-Close-Listening-Map.pdf',
    downloadLabel: 'Download Mantis Close Listening Map PDF (6 pages)',
  },
  {
    slug: 'imaginary-forest',
    path: '/imaginary-forest',
    thankYouPath: '/thank-you/imaginary-forest',
    category: 'electronic',
    categoryLabel: 'Electronic Synthesis',
    badge: 'Listening Guide',
    title: 'The Imaginary Forest',
    seoTitle: 'The Imaginary Forest Listening Guide | Seth Peter Clark',
    seoDescription:
      'Explore the narrative electronic percussion sequence in Promethean Conception, where shifting pulse and low resonance build a living woodland in motion.',
    headline: 'What rhythm would a walking forest need?',
    subtitle:
      'Explore the narrative electronic percussion sequence inside Promethean Conception—where shifting pulse, low resonance, and speculative sound design build a living woodland in motion.',
    heroImage: ART_FOREST,
    deliverableSummary: '4-page Imaginary Forest narrative percussion listening guide',
    audienceLabel: 'Science-Fiction & Percussion Listeners',
    highlights: [
      'Guided sequence through Seth’s forest-inspired electronic percussion works',
      'How rhythmic weight and timbre convey scale, footsteps, and atmosphere',
      'Direct links to stream the featured tracks on Promethean Conception',
      'Companion notes for listeners drawn to cinematic and speculative sound worlds',
    ],
    storyHeading: 'Narrative writing with electronic percussion',
    storyParagraphs: [
      'Rather than using percussion purely as a metronome, Seth writes for the Electronic Percussion Orchestra like a storyteller—layering heavy cadence, resonant wooden and metallic timbres, and sudden clearings of quiet.',
      'This 4-page listening guide maps the sequence so you can hear the forest assemble itself from the first pulse to the final echo.',
    ],
    featuredTracks: [
      {
        title: 'The Approaching Forest of the Dawn',
        album: 'Promethean Conception',
        note: 'Slow-building nocturnal-to-daybreak electronic percussion movement.',
        href: '/albums/promethean-conception?track=the-approaching-forest-of-the-dawn',
      },
      {
        title: 'The Ents Marching Song',
        album: 'Promethean Conception',
        note: 'Heavy, stride-driven rhythmic architecture.',
        href: '/albums/promethean-conception?track=the-ents-marching-song',
      },
    ],
    formTitle: 'Enter the Imaginary Forest',
    formSubtitle: 'Request the 4-page narrative percussion listening guide.',
    ctaLabel: 'Enter the Imaginary Forest',
    optInLabel: 'Keep me posted on narrative electronic works and listening guides.',
    extraFields: [
      {
        key: 'favoriteElement',
        label: 'Favorite Narrative Sound Element',
        type: 'select',
        options: [
          'Electronic percussion & polyrhythms',
          'Cinematic / sci-fi atmosphere',
          'Acoustic-electronic contrast',
        ],
      },
      {
        key: 'favoriteTrack',
        label: 'Which Track Are You Most Curious About?',
        type: 'select',
        options: [
          'The Approaching Forest of the Dawn',
          'The Ents Marching Song',
          'Both — excited to hear the sequence',
        ],
      },
      {
        key: 'note',
        label: 'Note for Seth (Optional)',
        type: 'textarea',
        placeholder: 'Tell Seth what kind of cinematic or rhythmic worlds you enjoy…',
      },
    ],
    thankYouHeading: 'Your Imaginary Forest Listening Guide is ready.',
    thankYouBody:
      'Download the 4-page Imaginary Forest Listening Guide PDF below and listen to the featured Promethean Conception tracks right away.',
    downloadUrl: '/downloads/SPC-Imaginary-Forest-Listening-Guide.pdf',
    downloadLabel: 'Download Imaginary Forest Guide PDF (4 pages)',
  },
  {
    slug: 'oakland-tapes',
    path: '/oakland-tapes',
    thankYouPath: '/thank-you/oakland-tapes',
    category: 'stories',
    categoryLabel: 'Archive & History',
    badge: 'Archive Story',
    title: 'Recovered: The Oakland Tapes',
    seoDescription:
      'Trace the 1992 Oakland sessions, 2015 reunion, and 2024 tape recovery that revived collaborative electronic percussion works with Hugo Keith and Grant Miller.',
    headline: 'A lost recording can find its way home.',
    subtitle:
      'Trace the remarkable 1992 Oakland sessions, the 2015 reunion, and the 2024 tape recovery that brought collaborative electronic percussion recordings with Hugo Keith and Grant Miller back into the light.',
    heroImage: ART_ARCHIVE,
    deliverableSummary: '4-page Oakland Tapes archive story and recovery timeline',
    audienceLabel: 'Electronic & Archive Listeners',
    highlights: [
      'Complete 1992 → 2015 → 2024 recovery timeline',
      'Collaborator credits celebrating Hugo Keith and Grant Miller',
      'Direct access to all four current pre-release previews',
      'Honest archival storytelling with zero invented release promises',
    ],
    storyHeading: 'Three decades from Oakland to today',
    storyParagraphs: [
      'Some recordings live quietly in boxes for decades before the right moment brings them back to the studio desk. The Oakland Tapes document a fearless chapter of collaborative electronic percussion and multi-timbral experimentation.',
      'Request the archive story to follow the restoration journey and hear the four previews already available on Electronica For Mammals.',
    ],
    featuredTracks: [
      {
        title: 'Electronica For Mammals Previews',
        album: 'Electronica For Mammals',
        note: 'Stream all four recovered pre-release tracks now.',
        href: '/albums/electronica-for-mammals',
      },
    ],
    formTitle: 'Follow the Recovered Recordings',
    formSubtitle: 'Request the 4-page Oakland Tapes archive story.',
    ctaLabel: 'Follow the Recovered Recordings',
    optInLabel: 'Send me archive updates as restoration milestones happen.',
    extraFields: [
      {
        key: 'archiveDraw',
        label: 'What Draws You to the Archive?',
        type: 'select',
        options: [
          '1990s Mills College / Oakland era',
          'Recovered tape & studio history',
          'Collaborative electronic percussion',
          'All of it',
        ],
      },
      {
        key: 'bayAreaConnection',
        label: 'Were You Part of the Bay Area / Mills Music Scene?',
        type: 'select',
        options: ['Yes', 'No — just love archival recordings'],
      },
      {
        key: 'note',
        label: 'Archive Note or Memory (Optional)',
        type: 'textarea',
        placeholder: 'Share a note or question about the Oakland sessions…',
      },
    ],
    thankYouHeading: 'Your Oakland Tapes Archive Story is ready.',
    thankYouBody:
      'Download the 4-page Oakland Tapes Archive Story PDF below and hear the four current previews on Electronica For Mammals.',
    downloadUrl: '/downloads/SPC-Oakland-Tapes-Archive-Story.pdf',
    downloadLabel: 'Download Oakland Tapes Archive Story PDF (4 pages)',
  },
  {
    slug: 'electronica-for-mammals-updates',
    path: '/electronica-for-mammals-updates',
    thankYouPath: '/thank-you/electronica-for-mammals-updates',
    category: 'electronic',
    categoryLabel: 'Release Updates',
    badge: 'Pre-Release List',
    title: 'Electronica For Mammals Updates',
    seoDescription:
      'Electronica For Mammals is in pre-release with four collaborative tracks streaming now. Join the dedicated list for first notice on upcoming album milestones.',
    headline: 'Hear the previews. Follow what comes next.',
    subtitle:
      'Electronica For Mammals is currently in pre-release with four collaborative tracks streaming now. Join the dedicated update list to hear first whenever new milestones are ready.',
    heroImage: ART_MAMMALS,
    deliverableSummary: 'Dedicated release-milestone updates for Electronica For Mammals',
    audienceLabel: 'Release Followers',
    highlights: [
      'Hear all four current pre-release tracks immediately',
      'Accurate, transparent pre-release status—no hype or invented dates',
      'Option to receive Electronica For Mammals milestones only, or full studio letters',
      'First notice when additional tracks or final album details are announced',
    ],
    storyHeading: 'Collaborative electronic percussion in progress',
    storyParagraphs: [
      'Recorded with collaborators Hugo Keith and Grant Miller, Electronica For Mammals blends kinetic electronic percussion orchestra textures with expansive multi-timbral soundscapes.',
      'Sign up below to be notified directly when the next tracks and release milestones are ready.',
    ],
    featuredTracks: [
      {
        title: 'Listen to the 4 Pre-Release Previews',
        album: 'Electronica For Mammals',
        note: 'Stream the currently available tracks on the pre-release page.',
        href: '/albums/electronica-for-mammals',
      },
    ],
    formTitle: 'Send Me Album Updates',
    formSubtitle: 'Choose whether you want release-only notices or the monthly letter too.',
    ctaLabel: 'Send Me Album Updates',
    optInLabel: 'Also include me in Seth’s monthly studio newsletter.',
    extraFields: [
      {
        key: 'updatePreference',
        label: 'Update Preference',
        type: 'select',
        required: true,
        options: [
          'Electronica For Mammals release milestones only',
          'Release milestones + monthly studio newsletter',
        ],
      },
      {
        key: 'favoritePreview',
        label: 'Favorite Preview Track So Far',
        type: 'select',
        options: [
          'Singing To The Whales',
          'Nighthawks',
          'Electronic Percussion Orchestra',
          'Still exploring the previews',
        ],
      },
      {
        key: 'note',
        label: 'Message for Seth (Optional)',
        type: 'textarea',
        placeholder: 'Any thoughts on the previews so far…',
      },
    ],
    thankYouHeading: 'You’re on the Electronica For Mammals update list.',
    thankYouBody:
      'We’ll reach out as soon as new milestones are ready. In the meantime, stream the four current previews below.',
  },
  {
    slug: 'open-tunings',
    path: '/open-tunings',
    thankYouPath: '/thank-you/open-tunings',
    category: 'acoustic',
    categoryLabel: 'Acoustic Guitar',
    badge: 'Tuning Reference',
    title: 'Open Tunings, Open Possibilities',
    seoDescription:
      'Download a 6-page reference with verified string notes for Open G, Open C, DADGAD, and Standard tuning, paired with examples from Seth’s solo guitar album.',
    headline: 'Change the tuning. Hear the possibilities.',
    subtitle:
      'A 6-page tuning reference with verified string notes for Open G, Open C, DADGAD, and Standard tuning—paired with listening examples from Seth’s solo guitar catalog.',
    heroImage: ART_GUITAR,
    deliverableSummary: '6-page verified string-note reference and listening prompts (not tablature)',
    audienceLabel: 'Guitar Players & Curious Listeners',
    highlights: [
      'Verified string-by-string notes for Open G, Open C, DADGAD, and Standard',
      'Matching listening examples from All New Good Songs for Guitar',
      'Simple ear-training and resonance prompts for players of any level',
      'Clear, approachable reference focused on hearing how each tuning changes the voice of the guitar',
    ],
    storyHeading: 'Every alternate tuning is a new instrument',
    storyParagraphs: [
      'Re-tuning even two strings transforms what your left hand can reach and how open drones ring against a melody. Across All New Good Songs for Guitar, Seth uses alternate tunings to give each piece its own harmonic gravity.',
      'This 6-page reference pairs exact string notes with listening prompts so you can hear—and try—the difference right away.',
    ],
    featuredTracks: [
      {
        title: 'Explore All New Good Songs for Guitar',
        album: 'All New Good Songs for Guitar',
        note: 'Hear all 14 solo compositions spanning standard and open tunings.',
        href: '/albums/all-new-good-songs-for-guitar',
      },
    ],
    formTitle: 'Get the Tuning Listening Guide',
    formSubtitle: 'Tell Seth your playing level and which tunings you want to explore.',
    ctaLabel: 'Get the Tuning Listening Guide',
    optInLabel: 'Send me future guitar craft notes and acoustic listening releases.',
    extraFields: [
      {
        key: 'experienceLevel',
        label: 'Guitar Experience Level',
        type: 'select',
        required: true,
        options: [
          'Beginner',
          'Intermediate',
          'Advanced / performing player',
          'Non-player curious about how tunings sound',
        ],
      },
      {
        key: 'tuningsOfInterest',
        label: 'Tunings You Want to Explore',
        type: 'select',
        options: ['Open G', 'Open C', 'DADGAD', 'All of them'],
      },
      {
        key: 'question',
        label: 'Guitar Question for Seth (Optional)',
        type: 'textarea',
        placeholder: 'Ask about capos, string gauges, tuning transitions, or a specific song…',
      },
    ],
    thankYouHeading: 'Your Open Tunings Listening Reference is ready.',
    thankYouBody:
      'Download the 6-page Open Tunings Listening Reference PDF below and listen to All New Good Songs for Guitar to hear these tunings in motion.',
    downloadUrl: '/downloads/SPC-Open-Tunings-Listening-Reference.pdf',
    downloadLabel: 'Download Open Tunings Reference PDF (6 pages)',
  },
  {
    slug: 'listening-room',
    path: '/listening-room',
    thankYouPath: '/thank-you/listening-room',
    category: 'community',
    categoryLabel: 'Live & Events',
    badge: 'Interest List',
    title: 'Living Room Listening Session',
    seoDescription:
      'Share your interest in an intimate 25–35 minute online Living Room Listening Session with Seth Peter Clark featuring live stories, playback, and listener Q&A.',
    headline: 'A small room for a bigger listening experience.',
    subtitle:
      'Seth is gauging listener interest for an intimate, hosted 25–35 minute online Living Room Listening Session—featuring live stories, playback, and Q&A. Share your preferred focus and time window.',
    heroImage: ART_GUITAR,
    deliverableSummary: 'Interest poll + 2-page listening sheet when the session is scheduled',
    audienceLabel: 'Fans & Event Listeners',
    highlights: [
      'Intimate 25–35 minute hosted listening gathering with Seth Peter Clark',
      'Your vote helps choose the musical focus (guitar, electronic, or both) and best time window',
      'Includes a 2-page companion listening sheet and replay option when scheduled',
      'No obligation—just let Seth know you’d love to be invited',
    ],
    storyHeading: 'Listening together instead of scrolling past',
    storyParagraphs: [
      'Great instrumental music thrives in a quiet room where people actually have time to hear a piece from first note to final resonance and ask how it was made.',
      'Tell us what kind of session you would most enjoy and what time works best in your time zone—you will be the first to receive an invitation once a date is set.',
    ],
    featuredTracks: [
      {
        title: 'All Four Album Collections',
        album: 'Discography',
        note: 'Browse the acoustic and electronic catalog before casting your vote.',
        href: '/albums',
      },
    ],
    formTitle: 'Tell Me You Are Interested',
    formSubtitle: 'Help shape the format and timing of the Living Room Listening Session.',
    ctaLabel: 'Tell Me You Are Interested',
    optInLabel: 'Send me the invitation and replay link once a session date is scheduled.',
    extraFields: [
      {
        key: 'sessionFocus',
        label: 'Preferred Session Focus',
        type: 'select',
        required: true,
        options: [
          'Solo fingerstyle guitar + stories',
          'Electronic synthesis walkthrough + playback',
          'Mix of both acoustic and electronic',
        ],
      },
      {
        key: 'bestTimeWindow',
        label: 'Best Time Window',
        type: 'select',
        required: true,
        options: [
          'Weekday evening',
          'Saturday afternoon',
          'Sunday afternoon',
          'Replay link preferred',
        ],
      },
      {
        key: 'timeZone',
        label: 'Your Time Zone',
        type: 'text',
        placeholder: 'e.g. Eastern (ET), Central (CT), Pacific (PT), UTC',
      },
      {
        key: 'songRequest',
        label: 'Song or Topic You’d Love Included (Optional)',
        type: 'textarea',
        placeholder: 'Suggest a track, story, or synthesis question…',
      },
    ],
    thankYouHeading: 'Your Living Room Listening Session Sheet is ready.',
    thankYouBody:
      'Your session preferences have been recorded, and you can download the 2-page Listening Session Sheet PDF below for your own attentive listening session anytime.',
    downloadUrl: '/downloads/SPC-Listening-Room-Session-Sheet.pdf',
    downloadLabel: 'Download Listening Session Sheet PDF (2 pages)',
  },
  {
    slug: 'guitar-album-download',
    path: '/guitar-album-download',
    thankYouPath: '/thank-you/guitar-album-download',
    category: 'acoustic',
    categoryLabel: 'Acoustic Guitar',
    badge: 'Liner Notes PDF',
    title: 'All New Good Songs: Liner Notes & Download Interest',
    seoTitle: 'Guitar Album Liner Notes & Audio List | Seth Peter Clark',
    seoDescription:
      'Download the 4-page official liner notes PDF for All New Good Songs for Guitar now and share your format preference for the 14-track offline audio edition.',
    headline: 'Keep the guitar collection close.',
    subtitle:
      'Download the 4-page official liner notes PDF for All New Good Songs for Guitar now, and register your format preference for when the 14-track offline audio edition is released.',
    heroImage: ART_GUITAR,
    deliverableSummary: '4-page Guitar Album Liner Notes PDF (instant download) + offline audio format interest',
    audienceLabel: 'Engaged Acoustic Fans',
    highlights: [
      'Complete 14-track solo fingerstyle guitar collection for offline listening',
      'Includes full cover artwork and 4-page companion liner notes',
      'Accurate recording credits and personal listening license',
      'Stream every track right now on the album page while requesting download availability',
    ],
    storyHeading: 'Music worth owning outside the algorithm',
    storyParagraphs: [
      'Streaming is wonderful for discovery, yet there is something irreplaceable about keeping a favorite acoustic record in your own library—ready for long drives, quiet mornings, or evenings offline.',
      'Submit your format preference below to receive the download link and liner notes details directly from Seth.',
    ],
    featuredTracks: [
      {
        title: 'Stream All 14 Tracks',
        album: 'All New Good Songs for Guitar',
        note: 'Preview every composition with full stories and notes.',
        href: '/albums/all-new-good-songs-for-guitar',
      },
    ],
    formTitle: 'Get the Guitar Liner Notes',
    formSubtitle: 'Download the 4-page liner notes PDF now and share your preferred audio format for future offline releases.',
    ctaLabel: 'Get the Guitar Liner Notes',
    optInLabel: 'Let me know when future album downloads or physical editions become available.',
    extraFields: [
      {
        key: 'preferredFormat',
        label: 'Preferred Format',
        type: 'select',
        required: true,
        options: [
          'High-quality 320 kbps MP3 + liner notes',
          'Lossless / archival interest',
          'Streaming + companion booklet',
        ],
      },
      {
        key: 'favoriteTrack',
        label: 'Favorite Track from the Album',
        type: 'select',
        options: [
          'Pet Tiger',
          'Mule',
          'Song For Jay',
          'Little Town',
          'Haven’t picked a favorite yet',
        ],
      },
      {
        key: 'note',
        label: 'Note for Seth (Optional)',
        type: 'textarea',
        placeholder: 'Any questions about formats, credits, or listening…',
      },
    ],
    thankYouHeading: 'Your Guitar Album Liner Notes PDF is ready.',
    thankYouBody:
      'Download the 4-page official liner notes PDF below. Your offline audio format preference has also been recorded, and you can stream all 14 compositions on the album page anytime.',
    downloadUrl: '/downloads/SPC-Guitar-Album-Liner-Notes.pdf',
    downloadLabel: 'Download Guitar Album Liner Notes PDF (4 pages)',
  },
  {
    slug: 'listener-collection',
    path: '/listener-collection',
    thankYouPath: '/thank-you/listener-collection',
    category: 'stories',
    categoryLabel: 'Curated Collection',
    badge: 'Listener Collection',
    title: 'Four Worlds: Listener Collection',
    seoDescription:
      'Discover one representative track from each of Seth Peter Clark’s four albums, paired with an 8-page personal listening booklet made to enjoy and share.',
    headline: 'Four ways into one musical life.',
    subtitle:
      'One representative work from each of Seth Peter Clark’s four collections—paired with an 8-page personal listening booklet made to enjoy and share with a fellow curious listener.',
    heroImage: ART_PROMETHEAN,
    deliverableSummary: 'Four representative works across the catalog plus an 8-page listening booklet',
    audienceLabel: 'Mixed-Interest Fans & Gift Sharers',
    highlights: [
      'A curated bridge across Promethean Conception, All New Good Songs for Guitar, Mantis, and Electronica For Mammals',
      'Includes an 8-page personal introduction and listening booklet',
      'Easy way to introduce a friend to both Seth’s acoustic and electronic worlds',
      'Designed as a year-end and evergreen catalog companion',
    ],
    storyHeading: 'Every album opens a different door',
    storyParagraphs: [
      'Taken together, Seth’s four collections map a lifetime of musical curiosity—from intimate acoustic storytelling to Mills College synthesis and collaborative electronic percussion.',
      'Request the Four Worlds Listener Collection to receive the curated track guide and booklet.',
    ],
    featuredTracks: [
      {
        title: 'Explore All Four Albums',
        album: 'Complete Discography',
        note: 'Compare Promethean Conception, Guitar, Mantis, and Electronica For Mammals.',
        href: '/albums',
      },
    ],
    formTitle: 'Explore the Listener Collection',
    formSubtitle: 'Tell Seth which album world drew you in first.',
    ctaLabel: 'Explore the Listener Collection',
    optInLabel: 'Send me seasonal collections and studio letters from Seth.',
    extraFields: [
      {
        key: 'firstWorld',
        label: 'Which World Pulled You In First?',
        type: 'select',
        required: true,
        options: [
          'Promethean Conception',
          'All New Good Songs for Guitar',
          'Mantis',
          'Electronica For Mammals',
          'Brand new to Seth’s music',
        ],
      },
      {
        key: 'shareWith',
        label: 'Who Might You Share This With?',
        type: 'select',
        options: [
          'A fellow guitar player',
          'An electronic music fan',
          'Family or close friend',
          'Keeping it for my own listening',
        ],
      },
      {
        key: 'note',
        label: 'Note for Seth (Optional)',
        type: 'textarea',
        placeholder: 'Tell Seth what stood out most across the catalog…',
      },
    ],
    thankYouHeading: 'Your Four Worlds Listening Booklet is ready.',
    thankYouBody:
      'Download the 8-page Four Worlds Listening Booklet PDF below and browse all four collections anytime.',
    downloadUrl: '/downloads/SPC-Four-Worlds-Listening-Booklet.pdf',
    downloadLabel: 'Download Four Worlds Listening Booklet PDF (8 pages)',
  },
  {
    slug: 'press-performance',
    path: '/press-performance',
    thankYouPath: '/thank-you/press-performance',
    category: 'community',
    categoryLabel: 'Press & Presenters',
    badge: 'EPK & Booking',
    title: 'Press + Performance Kit',
    seoTitle: 'Press + Performance EPK & Booking | Seth Peter Clark',
    seoDescription:
      'Access Seth Peter Clark’s 2-page EPK, short and long artist biographies, approved portraits, technical summaries, and direct booking or press inquiry routing.',
    headline: 'Music for listening rooms and curious audiences.',
    subtitle:
      'Everything presenters, journalists, educators, and collaborators need—2-page EPK, 50/150/300-word biographies, approved portraits, technical summaries, and direct inquiry routing.',
    heroImage: ART_MANTIS,
    deliverableSummary: '2-page EPK, short/long bios, approved portraits, and technical summary',
    audienceLabel: 'Presenters, Media & Educators',
    highlights: [
      'Ready-to-use 50-word, 150-word, and 300-word artist biographies',
      'Approved high-resolution portraits and album cover artwork',
      'Clear descriptions of solo acoustic guitar sets and electronic playback/talk formats',
      'Direct routing to Seth Peter Clark for press, concerts, workshops, or licensing',
    ],
    storyHeading: 'Built for clear, specific professional inquiries',
    storyParagraphs: [
      'Whether you are curating an intimate listening-room concert, writing a feature, inviting a guest talk on sound synthesis, or exploring a licensing collaboration, this kit puts verified materials in one place.',
      'Share your organization and project details below so Seth can respond with the exact assets and information you need.',
    ],
    featuredTracks: [
      {
        title: 'Read The Complete Journey',
        album: 'Artist Biography',
        note: 'Full narrative background from classical guitar to Mills College synthesis.',
        href: '/about-me/the-complete-journey',
      },
      {
        title: 'Visual Gallery & Portraits',
        album: 'Gallery',
        note: 'View 39 original visual works and artist portraits.',
        href: '/gallery',
      },
    ],
    formTitle: 'Request Performance Information',
    formSubtitle: 'Tell us about your venue, publication, or project.',
    ctaLabel: 'Request Performance Information',
    optInLabel: 'Keep our organization informed about major releases and touring news.',
    extraFields: [
      {
        key: 'organization',
        label: 'Organization / Venue / Publication',
        type: 'text',
        required: true,
        placeholder: 'e.g. Listening Room Series, Radio Program, University Dept.',
      },
      {
        key: 'inquiryType',
        label: 'Inquiry Type',
        type: 'select',
        required: true,
        options: [
          'House concert / listening room',
          'Press / interview / review',
          'Educational talk / workshop',
          'Licensing / sync / collaboration',
        ],
      },
      {
        key: 'timeframe',
        label: 'Target Timeframe',
        type: 'text',
        placeholder: 'e.g. Spring 2027, Fall 2027, Flexible',
      },
      {
        key: 'eventDetails',
        label: 'Project or Event Details',
        type: 'textarea',
        required: true,
        placeholder: 'Share location, format, audience size, publication deadline, or licensing details…',
      },
    ],
    thankYouHeading: 'Your Press + Performance Kit is ready.',
    thankYouBody:
      'Your inquiry has been logged for Seth Peter Clark. Download the 2-page EPK PDF or the complete Press Kit ZIP bundle (bios, approved portraits, official logo, and performance formats) below.',
    downloadUrl: '/downloads/SPC-Press-and-Performance-Kit.pdf',
    downloadLabel: 'Download 2-Page EPK PDF',
    secondaryDownloadUrl: '/downloads/SPC-Press-and-Performance-Kit.zip',
    secondaryDownloadLabel: 'Download Full Press Kit ZIP (Bios, Portraits & Logo)',
  },
];

export const LANDING_PAGE_BY_SLUG: Record<string, LandingPageConfig> =
  Object.fromEntries(LANDING_PAGES.map((p) => [p.slug, p]));

export const LANDING_PAGE_BY_PATH: Record<string, LandingPageConfig> =
  Object.fromEntries(LANDING_PAGES.map((p) => [p.path, p]));
