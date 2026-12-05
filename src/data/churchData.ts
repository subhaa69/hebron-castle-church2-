export interface SermonItem {
  id: string;
  youtubeId: string;
  url: string;
  label: string;
  labelTa: string;
  titlePlaceholder: string;
  titlePlaceholderTa: string;
  speakerPlaceholder: string;
  speakerPlaceholderTa: string;
  datePlaceholder: string;
  datePlaceholderTa: string;
}

export interface SongItem {
  id: string;
  title: string;
  titleTa: string;
  youtubeId: string;
  url: string;
}

export interface BookItem {
  id: string;
  title: string;
  titleTa: string;
  amazonUrl: string;
  image: string;
  imageAlt: string;
  coverPlaceholderNote: string;
  coverPlaceholderNoteTa: string;
}

export type MinistryCategory =
  | 'All'
  | 'Worship & Word'
  | 'Prayer Fellowships'
  | 'Generations & Youth'
  | 'Outreach & Literature';

export interface MinistryItem {
  id: string;
  name: string;
  nameTa: string;
  category: Exclude<MinistryCategory, 'All'>;
  iconKey:
    | 'radio'
    | 'book-open'
    | 'scroll'
    | 'flame'
    | 'home'
    | 'sparkles'
    | 'hand-heart'
    | 'shield'
    | 'crown'
    | 'users'
    | 'sun'
    | 'heart-pulse'
    | 'helping-hand'
    | 'library';
  associationNote?: string;
  associationNoteTa?: string;
  image?: string;
  imageAlt?: string;
  isPosterGraphic?: boolean;
  descriptionPlaceholder: string;
  descriptionPlaceholderTa: string;
  schedulePlaceholder: string;
  schedulePlaceholderTa: string;
}

export interface SocialChannel {
  id: string;
  name: string;
  nameTa: string;
  platform: 'YouTube' | 'Facebook' | 'Instagram' | 'X' | 'Spotify' | 'Apple Music';
  url: string;
  handleLabel: string;
}

export interface SundayServiceItem {
  id: string;
  serviceLabel: string;
  serviceLabelTa: string;
  languages: string;
  languagesTa: string;
  timingPlaceholder: string;
  timingPlaceholderTa: string;
  note: string;
  noteTa: string;
}

export interface BranchChurchItem {
  id: string;
  name: string;
  nameTa: string;
  address: string;
  addressTa: string;
  city: string;
  cityTa: string;
  image?: string;
  imageAlt?: string;
  phone?: string;
  serviceTimingPlaceholder?: string;
  serviceTimingPlaceholderTa?: string;
}

export interface TestimonyItem {
  id: string;
  authorName: string;
  location: string;
  quote: string;
}

export type GalleryCategory =
  | 'All'
  | 'Worship & Congregation'
  | 'Kingdom Kids & VBS'
  | 'Ministries & Flyers'
  | 'Outreach & Branch';

export interface GalleryPhotoItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  titleTa: string;
  caption: string;
  captionTa: string;
  category: Exclude<GalleryCategory, 'All'>;
  isPosterGraphic?: boolean;
}

export const CHURCH_LOGO = {
  src: '/assets/aistudio/1599115761397_hcc_logo__2__cbfb01c2.png',
  alt: 'Official crest of Hebron Castle Church featuring the white dove, globe, HC monogram, and gold ribbon',
};

export const CHURCH_INFO = {
  name: 'HEBRON CASTLE CHURCH',
  nameTa: 'எபிரோன் கோட்டை திருச்சபை',
  shortName: 'Hebron Castle Church',
  shortNameTa: 'எபிரோன் கோட்டை திருச்சபை',
  motto: 'Came to Hebron with a loyal heart',
  mottoTa: 'உத்தம இருதயத்தோடு எபிரோனுக்கு வந்தார்கள்',
  mottoReference: '1 Chronicles 12:38',
  mottoReferenceTa: '1 நாளாகமம் 12:38',
  heroSupportingCopy:
    'A place of faith, worship, prayer and spiritual fellowship. Join us as we grow together in Christ and serve the Living Lord.',
  heroSupportingCopyTa:
    'விசுவாசம், ஆராதனை, ஜெபம் மற்றும் ஆவிக்குரிய ஐக்கியத்தின் இடம். கிறிஸ்துவுக்குள் வளர்ந்து ஜீவனுள்ள தேவனை சேவிக்க எங்களுடன் இணையுங்கள்.',
  address: {
    name: 'Hebron Castle Church',
    nameTa: 'எபிரோன் கோட்டை திருச்சபை',
    lines: [
      'No. 7, Pushpa Nagar Main Road,',
      'Nungambakkam,',
      'Chennai – 600034,',
      'Tamil Nadu, India.',
    ],
    linesTa: [
      'எண் 7, புஷ்பா நகர் மெயின் ரோடு,',
      'நுங்கம்பாக்கம்,',
      'சென்னை – 600034,',
      'தமிழ்நாடு, இந்தியா.',
    ],
    fullSingleLine:
      'No. 7, Pushpa Nagar Main Road, Nungambakkam, Chennai – 600034, Tamil Nadu, India.',
    phoneDisplay: '+91 99620 00469',
    phoneHref: 'tel:+919962000469',
    emailPlaceholder: 'Phone enquiries open (+91 99620 00469) · Official email coming soon',
    emailPlaceholderTa: 'தொலைபேசி தொடர்புக்கு (+91 99620 00469) · மின்னஞ்சல் விரைவில்',
    mapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=No.+7+Pushpa+Nagar+Main+Road+Nungambakkam+Chennai+600034',
  },
};

export const PASTOR_INFO = {
  name: 'Bishop Rev. Dr. K. B. Edison',
  nameTa: 'பிஷப் ரெவ். டாக்டர் கே. பி. எடிசன்',
  designation: 'Founder & Senior Pastor',
  designationTa: 'நிறுவனர் மற்றும் தலைமை போதகர்',
  organization: 'Hebron Ministries',
  organizationTa: 'எபிரோன் ஊழியங்கள்',
  portraitSrc: '/assets/aistudio/Pastor_edison_f9d32694.jpg',
  portraitAlt: 'Official portrait of Bishop Rev. Dr. K. B. Edison, Founder and Senior Pastor',
  bio: 'Rev. Dr. K. B. Edison is a Founder & senior pastor, and religious leader based in Chennai, Tamil Nadu, associated with Hebron Castle Church and The Synod of Pentecostal Churches (SPC).',
  bioTa: 'ரெவ். டாக்டர் கே. பி. எடிசன் அவர்கள் தமிழ்நாடு, சென்னையைத் தலைமையிடமாகக் கொண்டு செயல்படும் எபிரோன் கோட்டை திருச்சபையின் நிறுவனர் மற்றும் தலைமைப் போதகராகவும், பெந்தெகொஸ்தே திருச்சபைகளின் மாமன்றத்துடன் (SPC) இணைந்து ஊழியம் செய்பவராகவும் திகழ்கிறார்.',
};

export const HEBRON_MINISTRIES_INFO = {
  title: 'Hebron Ministries',
  titleTa: 'எபிரோன் ஊழியங்கள்',
  paragraphs: [
    'Hebron Ministries is a powerful outreach ministry with a divine vision of planting churches and winning souls for the Lord.',
    'This was envisioned and founded by the man of God, Rev. K. B. Edison. His life exemplifies the spirit of sacrifice for the sake of Christ. His humble nature and zeal for God has encouraged many people across the social strata to dedicate themselves in serving the Living Lord.',
  ],
  paragraphsTa: [
    'எபிரோன் ஊழியங்கள் என்பது திருச்சபைகளை நிறுவுவதும், ஆண்டவருக்கென்று ஆத்துமாக்களை ஆதாயப்படுத்துவதும் ஆகிய தெய்வீக தரிசனத்துடன் செயல்படும் வல்லமையுள்ள ஊழியமாகும்.',
    'இது தேவ மனிதர் ரெவ். கே. பி. எடிசன் அவர்களால் தரிசனத்தோடு நிறுவப்பட்டது. கிறிஸ்துவுக்காகத் தியாகம் செய்யும் மனநிலைக்கு அவரது வாழ்க்கை முன்மாதிரியாகத் திகழ்கிறது. அவரது தாழ்மையும் தேவ பக்தியும் அனைத்துத் தரப்பு மக்களையும் ஜீவனுள்ள தேவனைச் சேவிக்கத் தங்களை அர்ப்பணிக்க ஊக்கப்படுத்தியுள்ளது.',
  ],
  address: {
    name: 'Hebron Ministries Office',
    nameTa: 'எபிரோன் ஊழியங்கள் அலுவலகம்',
    lines: [
      'No. 53, Near Loyola College Church Main Road,',
      '2nd Street, Pushpa Nagar,',
      'Nungambakkam,',
      'Chennai, Tamil Nadu – 600034.',
    ],
    linesTa: [
      'எண் 53, லயோலா கல்லூரி சர்ச் மெயின் ரோடு அருகில்,',
      '2-வது தெரு, புஷ்பா நகர்,',
      'நுங்கம்பாக்கம்,',
      'சென்னை, தமிழ்நாடு – 600034.',
    ],
    phoneDisplay: '044 2817 2323',
    phoneHref: 'tel:+914428172323',
  },
};

export const SUNDAY_SERVICES: SundayServiceItem[] = [
  {
    id: 'service-1',
    serviceLabel: 'Service 1',
    serviceLabelTa: 'ஆராதனை 1',
    languages: 'Tamil & Telugu',
    languagesTa: 'தமிழ் & தெலுங்கு',
    timingPlaceholder: 'Every Sunday · Contact +91 99620 00469 for timing',
    timingPlaceholderTa: 'ஒவ்வொரு ஞாயிறும் · நேர விவரத்திற்கு +91 99620 00469',
    note: 'Bilingual Tamil & Telugu Sunday worship gathering.',
    noteTa: 'தமிழ் மற்றும் தெலுங்கு இருமொழி ஞாயிறு ஆராதனை கூடுகை.',
  },
  {
    id: 'service-2',
    serviceLabel: 'Service 2',
    serviceLabelTa: 'ஆராதனை 2',
    languages: 'Tamil',
    languagesTa: 'தமிழ்',
    timingPlaceholder: 'Every Sunday · Contact +91 99620 00469 for timing',
    timingPlaceholderTa: 'ஒவ்வொரு ஞாயிறும் · நேர விவரத்திற்கு +91 99620 00469',
    note: 'Main Tamil congregation Sunday worship service.',
    noteTa: 'பிரதான தமிழ் சபை ஞாயிறு ஆராதனை வழிபாடு.',
  },
  {
    id: 'service-3',
    serviceLabel: 'Service 3',
    serviceLabelTa: 'ஆராதனை 3',
    languages: 'Tamil & English',
    languagesTa: 'தமிழ் & ஆங்கிலம்',
    timingPlaceholder: 'Every Sunday · Contact +91 99620 00469 for timing',
    timingPlaceholderTa: 'ஒவ்வொரு ஞாயிறும் · நேர விவரத்திற்கு +91 99620 00469',
    note: 'Bilingual Tamil & English Sunday worship service.',
    noteTa: 'தமிழ் மற்றும் ஆங்கிலம் இருமொழி ஞாயிறு ஆராதனை.',
  },
];

export const SERMONS: SermonItem[] = [
  {
    id: 'sermon-1',
    youtubeId: '8hiWd3vLDac',
    url: 'https://www.youtube.com/watch?v=8hiWd3vLDac',
    label: 'Sermon Message 01',
    labelTa: 'தேவ செய்தி 01',
    titlePlaceholder: 'Promise Word Sermon — Isaiah 65:18',
    titlePlaceholderTa: 'வாக்குத்தத்த தேவ செய்தி — ஏசாயா 65:18',
    speakerPlaceholder: 'Bishop Rev. Dr. K. B. Edison',
    speakerPlaceholderTa: 'பிஷப் ரெவ். டாக்டர் கே. பி. எடிசன்',
    datePlaceholder: 'Hebron Castle Church',
    datePlaceholderTa: 'எபிரோன் கோட்டை திருச்சபை',
  },
  {
    id: 'sermon-2',
    youtubeId: 'V85EThqGJLE',
    url: 'https://youtu.be/V85EThqGJLE?si=IH70ydXkjZ-udGfK',
    label: 'Sermon Message 02',
    labelTa: 'தேவ செய்தி 02',
    titlePlaceholder: 'April Promise Word — Sanctuary Message',
    titlePlaceholderTa: 'வாக்குத்தத்த ஆராதனை — தேவ செய்தி',
    speakerPlaceholder: 'Bishop Rev. Dr. K. B. Edison',
    speakerPlaceholderTa: 'பிஷப் ரெவ். டாக்டர் கே. பி. எடிசன்',
    datePlaceholder: 'Hebron Castle Church',
    datePlaceholderTa: 'எபிரோன் கோட்டை திருச்சபை',
  },
  {
    id: 'sermon-3',
    youtubeId: 'Piv9rnuOAis',
    url: 'https://youtu.be/Piv9rnuOAis?si=IIUzDbT1r5v3IRDL',
    label: 'Sermon Message 03',
    labelTa: 'தேவ செய்தி 03',
    titlePlaceholder: 'The Tribulation (Part 2) — Sunday Service',
    titlePlaceholderTa: 'உபத்திரவ காலம் (பகுதி 2) — ஞாயிறு செய்தி',
    speakerPlaceholder: 'Bishop Rev. Dr. K. B. Edison',
    speakerPlaceholderTa: 'பிஷப் ரெவ். டாக்டர் கே. பி. எடிசன்',
    datePlaceholder: 'Sunday Service Archive',
    datePlaceholderTa: 'ஞாயிறு ஆராதனை தொகுப்பு',
  },
];

export const SONGS: SongItem[] = [
  {
    id: 'song-1',
    title: 'Megasthambame',
    titleTa: 'மேகஸ்தம்பமே',
    youtubeId: 'xpxmxQxYlf8',
    url: 'https://youtu.be/xpxmxQxYlf8?si=_J_6FM_c0MagFB7A',
  },
  {
    id: 'song-2',
    title: 'Aayutha thari',
    titleTa: 'ஆயுததாரி',
    youtubeId: 'Qpj4HPpNBTg',
    url: 'https://youtu.be/Qpj4HPpNBTg?si=tNeqs6DOCbXjpkCN',
  },
  {
    id: 'song-3',
    title: 'Abraham visuvassam',
    titleTa: 'ஆபிரகாம் விசுவாசம்',
    youtubeId: 'e14SimwRGV4',
    url: 'https://youtu.be/e14SimwRGV4?si=7aTB_KRF4Pj8jNc',
  },
  {
    id: 'song-4',
    title: 'Ummodu inainthida',
    titleTa: 'உம்மோடு இணைந்திட',
    youtubeId: 'O5PRrqTqqVk',
    url: 'https://youtu.be/O5PRrqTqqVk?si=a3ZWyXCPQ7ykqtPG',
  },
];

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'yt-sermons',
    name: 'Hebron Sermon YouTube',
    nameTa: 'எபிரோன் தேவ செய்திகள் YouTube',
    platform: 'YouTube',
    url: 'http://www.youtube.com/@HebronCastleChurch',
    handleLabel: '@HebronCastleChurch',
  },
  {
    id: 'yt-songs',
    name: 'Hebron Songs YouTube',
    nameTa: 'எபிரோன் பாடல்கள் YouTube',
    platform: 'YouTube',
    url: 'https://www.youtube.com/@songsofhebron',
    handleLabel: '@songsofhebron',
  },
  {
    id: 'yt-richie',
    name: 'Pastor Richie YouTube',
    nameTa: 'போதகர் ரிச்சி YouTube',
    platform: 'YouTube',
    url: 'https://www.youtube.com/@richieedison07',
    handleLabel: '@richieedison07',
  },
  {
    id: 'fb',
    name: 'Facebook',
    nameTa: 'முகநூல் (Facebook)',
    platform: 'Facebook',
    url: 'https://www.facebook.com/HebronCastleChurch/',
    handleLabel: '/HebronCastleChurch',
  },
  {
    id: 'ig',
    name: 'Instagram',
    nameTa: 'இன்ஸ்டாகிராம் (Instagram)',
    platform: 'Instagram',
    url: 'https://www.instagram.com/hebroncastlechurch/?hl=en',
    handleLabel: '@hebroncastlechurch',
  },
  {
    id: 'x',
    name: 'Twitter / X',
    nameTa: 'எக்ஸ் (Twitter / X)',
    platform: 'X',
    url: 'https://x.com/hebroncastle?lang=en',
    handleLabel: '@hebroncastle',
  },
  {
    id: 'spotify',
    name: 'Spotify',
    nameTa: 'ஸ்பாட்டிஃபை (Spotify)',
    platform: 'Spotify',
    url: 'https://open.spotify.com/album/3aBKdX4j4mWqi5CG9Em2qL?si=IIZ_V7LXTBGUpDe52o1tAA',
    handleLabel: 'Official Worship Album',
  },
  {
    id: 'apple-music',
    name: 'Apple Music',
    nameTa: 'ஆப்பிள் மியூசிக் (Apple Music)',
    platform: 'Apple Music',
    url: 'https://music.apple.com/us/artist/k-b-edison/1840116867',
    handleLabel: 'K. B. Edison',
  },
];

export const BOOKS: BookItem[] = [
  {
    id: 'book-1',
    title: 'Power of Tears',
    titleTa: 'கண்ணீரின் வல்லமை (Power of Tears)',
    amazonUrl: 'https://amzn.in/d/0gP2el2S',
    image: '/src/assets/images/book_power_of_tears_editorial_1796274595099.jpg',
    imageAlt: 'Royal blue cloth-bound devotional book presentation for Power of Tears',
    coverPlaceholderNote: 'Hebron Literature · Available on Amazon India',
    coverPlaceholderNoteTa: 'எபிரோன் இலக்கியம் · அமேசான் இந்தியாவில் கிடைக்கும்',
  },
  {
    id: 'book-2',
    title: 'Oppatra namangal',
    titleTa: 'ஒப்பற்ற நாமங்கள் (Oppatra namangal)',
    amazonUrl: 'https://amzn.in/d/04TpC9rw',
    image: '/src/assets/images/book_oppatra_namangal_editorial_1796274595842.jpg',
    imageAlt: 'Burgundy cloth-bound Christian book presentation for Oppatra namangal',
    coverPlaceholderNote: 'Hebron Literature · Available on Amazon India',
    coverPlaceholderNoteTa: 'எபிரோன் இலக்கியம் · அமேசான் இந்தியாவில் கிடைக்கும்',
  },
];

export const SANCTUARY_VISUALS = {
  choir: {
    src: '/assets/aistudio/IMG-20220423-WA0021_91be0a0d.jpg',
    alt: 'Hebron Castle Church worship choir and congregation singing together in the main sanctuary',
  },
  pulpit: {
    src: '/assets/aistudio/IMG-20220423-WA0011_338080d1.jpg',
    alt: 'Bishop Rev. Dr. K. B. Edison ministering from the pulpit to the gathered congregation',
  },
  prayerAltar: {
    src: '/src/assets/images/altar_prayer_candles_1796274594405.jpg',
    alt: 'Serene sanctuary prayer altar with warm candles and open Scripture',
  },
  youthHall: {
    src: '/assets/aistudio/sunday_class_1_45ea7e64.JPG',
    alt: 'Children and youth gathered during Hebron Kingdom Kids fellowship in Chennai',
  },
  literatureArchive: {
    src: '/src/assets/images/literature_outreach_archive_1796274595709.jpg',
    alt: 'Classic church study and literature center reading table with bound volumes',
  },
};

export const MINISTRY_CATEGORIES: MinistryCategory[] = [
  'All',
  'Worship & Word',
  'Prayer Fellowships',
  'Generations & Youth',
  'Outreach & Literature',
];

export const CATEGORY_LABELS_TA: Record<MinistryCategory, string> = {
  All: 'அனைத்து ஊழியங்கள்',
  'Worship & Word': 'ஆராதனை & திருவசனம்',
  'Prayer Fellowships': 'ஜெப ஐக்கியங்கள்',
  'Generations & Youth': 'வாலிபர் & சிறுவர்',
  'Outreach & Literature': 'நற்செய்தி & இலக்கியம்',
};

export const CATEGORY_VISUALS: Record<
  Exclude<MinistryCategory, 'All'>,
  { image: string; alt: string; subtitle: string; subtitleTa: string }
> = {
  'Worship & Word': {
    image: '/assets/aistudio/IMG-20220423-WA0011_338080d1.jpg',
    alt: 'Main sanctuary worship and exposition of Scripture at Hebron Castle Church',
    subtitle: 'Sunday Service Live, Promise Word Service & Bible Study',
    subtitleTa: 'ஞாயிறு ஆராதனை நேரலை, வாக்குத்தத்த ஆராதனை & வேத பாடம்',
  },
  'Prayer Fellowships': {
    image: '/assets/aistudio/IMG-20220423-WA0024_69dcc64a.jpg',
    alt: 'Congregation united in earnest prayer inside Hebron Castle Church',
    subtitle: 'Fasting, Family, Breakthru & Special Miracle Prayer',
    subtitleTa: 'உபவாசம், குடும்ப ஜெபம், திறப்பின் வாசல் & அற்புத ஜெபம்',
  },
  'Generations & Youth': {
    image: '/assets/aistudio/Sunday_class__1__5c58864b.JPG',
    alt: 'Hebron Kingdom Kids VBS and youth generation fellowship in Chennai',
    subtitle: "Gideon Army, Deborah Army, Women's Fellowship & Kingdom Kids",
    subtitleTa: 'கிதியோன் சேனை, தெபோரா சேனை, பெண்கள் ஐக்கியம் & கிங்டம் கிட்ஸ்',
  },
  'Outreach & Literature': {
    image: '/assets/aistudio/care_ministry_6385afa5.jpeg',
    alt: 'Hebron Care Ministry serving community members with essential provisions',
    subtitle: 'Hospital Ministry, Care Ministry & Literature Center',
    subtitleTa: 'மருத்துவமனை ஊழியம், அக்கறை ஊழியம் & இலக்கிய மையம்',
  },
};

export const MINISTRIES: MinistryItem[] = [
  {
    id: 'sunday-service-live',
    name: 'Sunday Service Live',
    nameTa: 'ஞாயிறு ஆராதனை நேரலை',
    category: 'Worship & Word',
    iconKey: 'radio',
    image: '/assets/aistudio/IMG-20220423-WA0024_69dcc64a.jpg',
    imageAlt: 'Congregation gathered for Sunday worship service at Hebron Castle Church',
    descriptionPlaceholder:
      'Live sanctuary worship, Scripture preaching, and bilingual praise services broadcasted from Nungambakkam, Chennai.',
    descriptionPlaceholderTa:
      'சென்னை நுங்கம்பாக்கம் பிரதான ஆலயத்திலிருந்து ஞாயிறு ஆராதனை மற்றும் திருவசன செய்தி நேரலையாக வழங்கப்படுகிறது.',
    schedulePlaceholder: 'Every Sunday · Live Sanctuary Broadcast',
    schedulePlaceholderTa: 'ஒவ்வொரு ஞாயிறும் · ஆலய நேரலை',
  },
  {
    id: 'promise-word-service',
    name: 'Promise Word Service',
    nameTa: 'மாத முதல் நாள் வாக்குத்தத்த ஆராதனை',
    category: 'Worship & Word',
    iconKey: 'scroll',
    image: '/assets/aistudio/Promise_word_image_34d4aff2.png',
    imageAlt: 'Promise Word Service announcement for the first of every month with Rev. Dr. K. B. Edison',
    isPosterGraphic: true,
    descriptionPlaceholder:
      'Monthly consecration and Promise Word gathering led by Rev. Dr. K. B. Edison at Peter Mansion, Pushpanagar, Nungambakkam.',
    descriptionPlaceholderTa:
      'ஒவ்வொரு மாதத்தின் முதல் நாளும் புஷ்பா நகர் பீட்டர் மேன்ஷனில் ரெவ். டாக்டர் கே. பி. எடிசன் அவர்களால் நடத்தப்படும் வாக்குத்தத்த ஆராதனை.',
    schedulePlaceholder: '1st of Every Month · 6:00–7:30 AM & 6:00–8:00 PM',
    schedulePlaceholderTa: 'மாதத்தின் 1-ஆம் தேதி · காலை 6:00–7:30 & மாலை 6:00–8:00',
  },
  {
    id: 'bible-study',
    name: 'Bible Study',
    nameTa: 'வாராந்திர வேத பாடம்',
    category: 'Worship & Word',
    iconKey: 'book-open',
    image: '/assets/aistudio/bible_study_c6c9ad20.jpg',
    imageAlt: 'Hebron Castle Church Bible Study every Tuesday 6 PM to 8 PM with Rev. Dr. K. B. Edison',
    isPosterGraphic: true,
    descriptionPlaceholder:
      'Weekly verse-by-verse Scripture study with Rev. Dr. K. B. Edison at Peter Mansion (Edi Builders), No. 7 Pushpa Nagar Main Road.',
    descriptionPlaceholderTa:
      'ரெவ். டாக்டர் கே. பி. எடிசன் அவர்களுடன் பீட்டர் மேன்ஷனில் (எண் 7, புஷ்பா நகர் மெயின் ரோடு) வாரந்தோறும் நடைபெறும் வேத பாடம்.',
    schedulePlaceholder: 'Every Tuesday · 6:00 PM – 8:00 PM (Chennai-34)',
    schedulePlaceholderTa: 'ஒவ்வொரு செவ்வாய்க்கிழமையும் · மாலை 6:00 – 8:00',
  },
  {
    id: 'fasting-prayer',
    name: 'Fasting Prayer',
    nameTa: 'உபவாச ஜெபம்',
    category: 'Prayer Fellowships',
    iconKey: 'flame',
    image: '/src/assets/images/altar_prayer_candles_1796274594405.jpg',
    imageAlt: 'Sanctuary altar prepared for earnest fasting prayer and intercession',
    descriptionPlaceholder:
      'Dedicated congregation fasting and intercessory prayer gathering seeking God’s grace, guidance, and spiritual renewal.',
    descriptionPlaceholderTa:
      'தேவ கிருபை, வழிநடத்துதல் மற்றும் ஆவிக்குரிய எழுப்புதலுக்காக சபையார் கூடி ஜெபிக்கும் உபவாச ஜெபம்.',
    schedulePlaceholder: 'Contact church office for schedule',
    schedulePlaceholderTa: 'நேர விவரத்திற்கு சபை அலுவலகத்தை அணுகவும்',
  },
  {
    id: 'family-prayer-wednesday',
    name: 'Family Prayer Wednesday',
    nameTa: 'புதன் குடும்ப ஜெபம்',
    category: 'Prayer Fellowships',
    iconKey: 'home',
    image: '/assets/aistudio/64816db9-1e03-44c9-8244-4fd2365928dc_de3e23b1.jpg',
    imageAlt: 'Believers lifting hands in prayer during family fellowship worship',
    descriptionPlaceholder:
      'Midweek Wednesday fellowship dedicated to strengthening Christian families in prayer, blessing, and Scripture.',
    descriptionPlaceholderTa:
      'குடும்பங்களின் ஆசீர்வாதத்திற்கும் ஆவிக்குரிய வளர்ச்சிக்கும் ஒவ்வொரு புதன்கிழமையும் நடைபெறும் குடும்ப ஜெபம்.',
    schedulePlaceholder: 'Every Wednesday · Midweek Fellowship',
    schedulePlaceholderTa: 'ஒவ்வொரு புதன்கிழமையும் · வார நடு ஜெபம்',
  },
  {
    id: 'breakthru-prayer',
    name: 'Breakthru Prayer',
    nameTa: 'தடைகளை உடைக்கும் ஜெபம் (Breakthru)',
    category: 'Prayer Fellowships',
    iconKey: 'sparkles',
    image: '/src/assets/images/hero_sanctuary_cathedral_1796273976750.jpg',
    imageAlt: 'Bright peaceful church sanctuary bathed in morning light for prayer',
    descriptionPlaceholder:
      'Focused faith and intercessory prayer gathering standing in the gap for spiritual breakthrough and deliverance.',
    descriptionPlaceholderTa:
      'ஆவிக்குரிய விடுதலைக்காகவும் வாழ்க்கையின் தடைகள் உடையவும் ஏறெடுக்கப்படும் விசுவாச ஜெப ஐக்கியம்.',
    schedulePlaceholder: 'Contact church office for schedule',
    schedulePlaceholderTa: 'நேர விவரத்திற்கு சபை அலுவலகத்தை அணுகவும்',
  },
  {
    id: 'special-miracle-prayer-richie',
    name: 'Special Miracle Prayer – Richie',
    nameTa: 'சிறப்பு அற்புத ஜெபம் – போதகர் ரிச்சி',
    category: 'Prayer Fellowships',
    iconKey: 'hand-heart',
    image: '/assets/aistudio/2b01283f-ee3a-4eec-bd78-a4addc6a3a91_d3e85302.jpg',
    imageAlt: 'Worship leaders and believers gathered on the sanctuary platform',
    associationNote: 'Associated with Richie',
    associationNoteTa: 'போதகர் ரிச்சி அவர்களுடன் இணைந்த ஊழியம்',
    descriptionPlaceholder:
      'Special Miracle Prayer service ministered in association with Pastor Richie Edison for healing, restoration, and prayer needs.',
    descriptionPlaceholderTa:
      'சுகம், மறுமலர்ச்சி மற்றும் அற்புதங்களுக்காக போதகர் ரிச்சி எடிசன் அவர்களுடன் இணைந்து நடத்தப்படும் சிறப்பு ஜெபக் கூட்டம்.',
    schedulePlaceholder: 'Special Sanctuary Gatherings',
    schedulePlaceholderTa: 'சிறப்பு ஜெபக் கூடுகைகள்',
  },
  {
    id: 'gideon-army',
    name: 'Gideon Army – Youth Boys Meeting',
    nameTa: 'கிதியோன் சேனை – வாலிப சகோதரர்கள் கூட்டம்',
    category: 'Generations & Youth',
    iconKey: 'shield',
    image: '/assets/aistudio/13cb0647-0961-499d-ba1b-391750ccd900_a14cb6a5.jpg',
    imageAlt: 'Young men and elders gathered together inside Hebron Castle Church hall',
    descriptionPlaceholder:
      'Mentoring young men in godly character, Scripture devotion, bold faith, and active service for Christ.',
    descriptionPlaceholderTa:
      'வாலிப சகோதரர்களை தேவ பக்தியிலும் வேத சத்தியத்திலும் கிறிஸ்துவுக்கான சேவையிலும் வழிநடத்தும் ஐக்கியம்.',
    schedulePlaceholder: 'Youth Boys Fellowship · Chennai',
    schedulePlaceholderTa: 'வாலிப சகோதரர்கள் ஐக்கியம் · சென்னை',
  },
  {
    id: 'deborah-army',
    name: 'Deborah Army – Youth Girls Meeting',
    nameTa: 'தெபோரா சேனை – இளம் பெண்கள் கூட்டம்',
    category: 'Generations & Youth',
    iconKey: 'crown',
    image: '/assets/aistudio/deborah_army_69c60f6e.png',
    imageAlt: 'Deborah Army Youth Girls Meeting banner based on Judges 4:4 from 9:00 to 10:00 AM',
    isPosterGraphic: true,
    descriptionPlaceholder:
      'Empowering young women in Scripture, prayer, and godly purpose ("Arise! Shine! Serve for Christ!" — Judges 4:4).',
    descriptionPlaceholderTa:
      'வேத வசனம், ஜெபம் மற்றும் கிறிஸ்துவுக்குள்ளான சேவையில் இளம் பெண்களை வளர்க்கும் ஐக்கியம் (நியாயாதிபதிகள் 4:4).',
    schedulePlaceholder: '9:00 AM – 10:00 AM',
    schedulePlaceholderTa: 'காலை 9:00 – 10:00 மணி',
  },
  {
    id: 'womens-fellowship',
    name: "Women's Fellowship",
    nameTa: 'எபிரோன் பெண்கள் ஐக்கியம்',
    category: 'Generations & Youth',
    iconKey: 'users',
    image: '/assets/aistudio/women_s_ministry_317d2c6f.jpeg',
    imageAlt: "Hebron Women's Fellowship graphic featuring Matthew 18:20",
    isPosterGraphic: true,
    descriptionPlaceholder:
      'Sisters gathering in fellowship to pray, study the Word, encourage one another, and serve the Lord (Matthew 18:20).',
    descriptionPlaceholderTa:
      'ஜெபிக்கவும், வேதத்தைக் கற்கவும், ஒருவரையொருவர் உற்சாகப்படுத்தவும், கர்த்தருக்கு ஊழியம் செய்யவும் கூடும் பெண்கள் ஐக்கியம் (மத்தேயு 18:20).',
    schedulePlaceholder: 'Women’s Prayer Fellowship',
    schedulePlaceholderTa: 'பெண்கள் ஜெப ஐக்கியம்',
  },
  {
    id: 'hebron-kingdom-kids',
    name: 'Hebron Kingdom Kids',
    nameTa: 'எபிரோன் கிங்டம் கிட்ஸ் (ஞாயிறு பள்ளி)',
    category: 'Generations & Youth',
    iconKey: 'sun',
    image: '/assets/aistudio/sunday_class_e3bf737c.jpg',
    imageAlt: 'Hebron Kingdom Kids Sunday School Every Sunday 10:30 to 11:30 AM at Edi Builders 3rd Floor',
    isPosterGraphic: true,
    descriptionPlaceholder:
      'Sunday School fellowship for children of God at Edi Builders 3rd Floor, Nungambakkam. Enquiries: 9962082528 / 9941452548.',
    descriptionPlaceholderTa:
      'நுங்கம்பாக்கம் எடி பில்டர்ஸ் 3-வது தளத்தில் சிறுவர்களுக்கான ஞாயிறு வேத பள்ளி. தொடர்புக்கு: 9962082528 / 9941452548.',
    schedulePlaceholder: 'Every Sunday · 10:30 AM – 11:30 AM · Edi Builders 3rd Floor',
    schedulePlaceholderTa: 'ஒவ்வொரு ஞாயிறும் · காலை 10:30 – 11:30 · எடி பில்டர்ஸ் 3-வது தளம்',
  },
  {
    id: 'hebron-hospital-ministry',
    name: 'Hebron Hospital Ministry',
    nameTa: 'எபிரோன் மருத்துவமனை ஊழியம்',
    category: 'Outreach & Literature',
    iconKey: 'heart-pulse',
    image: '/src/assets/images/sunday_worship_sanctuary_1796273978193.jpg',
    imageAlt: 'Church sanctuary care and hospital visitation ministry',
    descriptionPlaceholder:
      'Bringing the comfort of prayer, encouragement, and Christ’s compassion to patients and families in Chennai hospitals.',
    descriptionPlaceholderTa:
      'மருத்துவமனைகளில் சிகிச்சை பெறும் நோயாளிகளுக்கும் குடும்பங்களுக்கும் ஜெப ஆறுதலும் அன்பும் வழங்கும் ஊழியம்.',
    schedulePlaceholder: 'Visitation & Prayer Outreach',
    schedulePlaceholderTa: 'மருத்துவமனை சந்திப்பு & ஜெப ஊழியம்',
  },
  {
    id: 'hebron-care-ministry',
    name: 'Hebron Care Ministry',
    nameTa: 'எபிரோன் அக்கறை மற்றும் நலத்திட்ட ஊழியம்',
    category: 'Outreach & Literature',
    iconKey: 'helping-hand',
    image: '/assets/aistudio/care_ministry_6385afa5.jpeg',
    imageAlt: 'Hebron Care Ministry volunteers distributing essential provisions to elderly and community members',
    descriptionPlaceholder:
      'Compassionate outreach serving widows, elderly believers, and families in need with practical care and fellowship.',
    descriptionPlaceholderTa:
      'முதியோர், விதவைகள் மற்றும் தேவைப்படும் குடும்பங்களுக்கு அத்தியாவசியப் பொருட்கள் மற்றும் அன்பின் உதவிகளை வழங்கும் கருணை ஊழியம்.',
    schedulePlaceholder: 'Community Care & Relief Outreach',
    schedulePlaceholderTa: 'சமூக நல மற்றும் நிவாரண ஊழியம்',
  },
  {
    id: 'hebron-literature-center',
    name: 'Hebron Literature Center – History',
    nameTa: 'எபிரோன் இலக்கிய மையம் – வரலாறு',
    category: 'Outreach & Literature',
    iconKey: 'library',
    image: '/src/assets/images/literature_outreach_archive_1796274595709.jpg',
    imageAlt: 'Hebron Literature Center reading archive and Christian books',
    descriptionPlaceholder:
      'Christian books, Aayuthathari magazine heritage, and published spiritual resources authored to nurture faith.',
    descriptionPlaceholderTa:
      'கிறிஸ்தவ நூல்கள், ஆயுததாரி மாத இதழ் பாரம்பரியம் மற்றும் விசுவாசத்தை வளர்க்கும் ஆவிக்குரிய வெளியீடுகள்.',
    schedulePlaceholder: 'Publications & Historical Archive',
    schedulePlaceholderTa: 'வெளியீடுகள் & வரலாற்று ஆவணகம்',
  },
];

export const MAGAZINE_CONFIG = {
  title: 'Aayuthathari – Hebron Magazine',
  titleTa: 'ஆயுததாரி – எபிரோன் மாத இதழ்',
  image: '/src/assets/images/magazine_editorial_print_1796273978985.jpg',
  whatsappNumber: '', // Editable: Add official WhatsApp number in international format without + (e.g., 919962000469) once confirmed by client
  defaultEnquiryMessage:
    'Greetings! I would like to enquire about purchasing Aayuthathari – Hebron Magazine.',
  placeholderNote:
    'Enter an official church WhatsApp number below to launch direct chat, or copy your customized enquiry message.',
  placeholderNoteTa:
    'நேரடி வாட்ஸ்அப் உரையாடலுக்கு எண்ணை உள்ளிடவும் அல்லது விசாரணை செய்தியை நகலெடுக்கவும்.',
};

export const MEMBERSHIP_INFO = {
  heading: 'Membership – follow Yellow card',
  headingTa: 'திருச்சபை அங்கத்துவம் – மஞ்சள் அட்டை (Yellow Card)',
  badgeLabel: 'Church Membership',
  badgeLabelTa: 'சபை அங்கத்துவம்',
  instructionsPlaceholder:
    'Official membership guidance, Yellow Card registration details, and church office instructions will be added here upon client confirmation.',
  instructionsPlaceholderTa:
    'திருச்சபை அங்கத்துவ வழிகாட்டுதல், மஞ்சள் அட்டை பதிவு விவரங்கள் மற்றும் சபை அலுவலக வழிமுறைகள் விரைவில் இங்கே இணைக்கப்படும்.',
};

export const BRANCH_CHURCHES: BranchChurchItem[] = [
  {
    id: 'branch-kooduvelichavadi',
    name: 'Hebron Church – Kooduvelichavadi',
    nameTa: 'எபிரோன் தேவாலயம் – கூடுவெளிச்சாவடி',
    address: 'Hebron Church (எபிரோன் தேவாலயம்), Kooduvelichavadi',
    addressTa: 'எபிரோன் தேவாலயம், கூடுவெளிச்சாவடி',
    city: 'Kooduvelichavadi, Tamil Nadu',
    cityTa: 'கூடுவெளிச்சாவடி, தமிழ்நாடு',
    image: '/assets/aistudio/Branch_church_74cf5214.jpeg',
    imageAlt: 'Hebron Church branch building in Kooduvelichavadi with Tamil and English signage',
    serviceTimingPlaceholder: 'Branch contact & Sunday worship timing editable by church office',
    serviceTimingPlaceholderTa: 'கிளை சபை தொடர்பு எண் மற்றும் ஆராதனை நேரம் விரைவில் இணைக்கப்படும்',
  },
];

export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: 'gal-pulpit',
    src: '/assets/aistudio/IMG-20220423-WA0011_338080d1.jpg',
    alt: 'Senior Pastor preaching from the pulpit facing the gathered congregation hall',
    title: 'Word Ministry & Sanctuary Worship',
    titleTa: 'திருவசன ஊழியம் & ஆலய ஆராதனை',
    caption: 'Bishop Rev. Dr. K. B. Edison ministering the Word before the congregation in Chennai.',
    captionTa: 'சென்னை பிரதான ஆலயத்தில் சபையார் மத்தியில் தேவ செய்தியைப் பகிரும் காட்சி.',
    category: 'Worship & Congregation',
  },
  {
    id: 'gal-flags',
    src: '/assets/aistudio/2b01283f-ee3a-4eec-bd78-a4addc6a3a91_d3e85302.jpg',
    alt: 'Praise and worship team with children holding worship banners on the sanctuary platform',
    title: 'United Praise & Banner Procession',
    titleTa: 'துதி மற்றும் கொடியேந்திய ஆராதனை',
    caption: 'Worship leaders and young flag bearers lifting praise on the main sanctuary stage.',
    captionTa: 'துதி வீரர்கள் மற்றும் சிறுவர்கள் இணைந்து தேவனைத் துதிக்கும் ஆராதனை வேளை.',
    category: 'Worship & Congregation',
  },
  {
    id: 'gal-congregation-full',
    src: '/assets/aistudio/IMG-20220423-WA0024_69dcc64a.jpg',
    alt: 'Large congregation standing together in prayer and worship inside Hebron Castle Church',
    title: 'Wholehearted Sunday Fellowship',
    titleTa: 'ஞாயிறு சபை கூடுகை',
    caption: 'Hundreds of believers standing in unity during Sunday worship and intercession.',
    captionTa: 'ஒருமனதோடு நின்று தேவனை ஆராதிக்கும் திருச்சபை மக்கள்.',
    category: 'Worship & Congregation',
  },
  {
    id: 'gal-choir-women',
    src: '/assets/aistudio/IMG-20220423-WA0021_91be0a0d.jpg',
    alt: 'Sisters worship choir leading praise in front of the congregation',
    title: 'Sanctuary Choir & Sisters in Worship',
    titleTa: 'ஆலய பாடகர் குழு & துதி வழிநடத்துதல்',
    caption: 'Choir leaders guiding the congregation in Tamil hymns and heartfelt worship.',
    captionTa: 'சபையாரைத் துதியிலும் கீதங்களிலும் வழிநடத்தும் சகோதரிகள் பாடகர் குழு.',
    category: 'Worship & Congregation',
  },
  {
    id: 'gal-congregation-men',
    src: '/assets/aistudio/13cb0647-0961-499d-ba1b-391750ccd900_a14cb6a5.jpg',
    alt: 'Men and elders attending worship inside the main sanctuary hall',
    title: 'Brothers & Elders in Prayer',
    titleTa: 'சகோதரர்கள் மற்றும் மூப்பர்கள் ஜெப ஐக்கியம்',
    caption: 'Fathers, youth, and elders gathered attentively during sanctuary worship.',
    captionTa: 'ஆலய வழிபாட்டில் பக்தியுடன் பங்கேற்கும் சகோதரர்கள் மற்றும் மூப்பர்கள்.',
    category: 'Worship & Congregation',
  },
  {
    id: 'gal-congregation-sisters',
    src: '/assets/aistudio/64816db9-1e03-44c9-8244-4fd2365928dc_de3e23b1.jpg',
    alt: 'Sisters worshipping with raised hands inside the main auditorium',
    title: 'Sisters Lifting Hands in Praise',
    titleTa: 'கரங்களை உயர்த்தித் துதிக்கும் சகோதரிகள்',
    caption: 'Sisters and choir singers joining together in joyful reverence during service.',
    captionTa: 'ஆலயத்தில் மனமகிழ்ச்சியோடும் பக்தியோடும் தேவனைத் துதிக்கும் சகோதரிகள்.',
    category: 'Worship & Congregation',
  },
  {
    id: 'gal-sunday-class',
    src: '/assets/aistudio/sunday_class_1_45ea7e64.JPG',
    alt: 'Children seated attentively at Hebron Kingdom Kids Sunday School hall',
    title: 'Hebron Kingdom Kids Sunday Class',
    titleTa: 'எபிரோன் கிங்டம் கிட்ஸ் ஞாயிறு வகுப்பு',
    caption: 'Sunday School children learning Scripture lessons in the decorated fellowship hall.',
    captionTa: 'ஞாயிறு வேத பாட வகுப்பில் ஆர்வத்துடன் கற்றுக்கொள்ளும் சிறுவர்கள்.',
    category: 'Kingdom Kids & VBS',
  },
  {
    id: 'gal-vbs',
    src: '/assets/aistudio/Sunday_class__1__5c58864b.JPG',
    alt: 'Vacation Bible School Abide in Jesus session for children at Hebron Castle Church',
    title: 'Hebron Kingdom Kids VBS – Abide in Jesus',
    titleTa: 'வி.பி.எஸ் (VBS) – இயேசுவில் நிலைத்திருங்கள்',
    caption: 'Vibrant Vacation Bible School gathering inspiring children to abide in Christ.',
    captionTa: 'சிறுவர்களை கிறிஸ்துவின் அன்பில் வளர்க்கும் கோடைக்கால வேத பள்ளி.',
    category: 'Kingdom Kids & VBS',
  },
  {
    id: 'gal-sunday-school-flyer',
    src: '/assets/aistudio/sunday_class_e3bf737c.jpg',
    alt: 'Hebron Kingdom Kids Sunday School flyer every Sunday 10:30 AM to 11:30 AM',
    title: 'Kingdom Kids Schedule (Sun 10:30 AM)',
    titleTa: 'கிங்டம் கிட்ஸ் நேரம் (ஞாயிறு 10:30 AM)',
    caption: 'Every Sunday 10:30–11:30 AM at Edi Builders 3rd Floor, Nungambakkam.',
    captionTa: 'ஒவ்வொரு ஞாயிறும் காலை 10:30 – 11:30, எடி பில்டர்ஸ் 3-வது தளம், நுங்கம்பாக்கம்.',
    category: 'Kingdom Kids & VBS',
    isPosterGraphic: true,
  },
  {
    id: 'gal-care',
    src: '/assets/aistudio/care_ministry_6385afa5.jpeg',
    alt: 'Hebron Care Ministry sharing provision bags with elderly sisters in the community',
    title: 'Hebron Care Ministry Outreach',
    titleTa: 'எபிரோன் அக்கறை ஊழிய நலத்திட்டம்',
    caption: 'Serving families and senior members with monthly provisions and compassionate care.',
    captionTa: 'முதியோர்கள் மற்றும் குடும்பங்களுக்கு அன்புடன் அத்தியாவசியப் பொருட்கள் வழங்கும் காட்சி.',
    category: 'Outreach & Branch',
  },
  {
    id: 'gal-branch',
    src: '/assets/aistudio/Branch_church_74cf5214.jpeg',
    alt: 'Hebron Church Kooduvelichavadi branch building exterior',
    title: 'Branch Church – Kooduvelichavadi',
    titleTa: 'கிளை சபை – கூடுவெளிச்சாவடி எபிரோன் தேவாலயம்',
    caption: 'Hebron Church sanctuary serving believers in Kooduvelichavadi, Tamil Nadu.',
    captionTa: 'தமிழ்நாடு கூடுவெளிச்சாவடியில் செயல்படும் எபிரோன் தேவாலய கிளை சபை.',
    category: 'Outreach & Branch',
  },
  {
    id: 'gal-bible-study',
    src: '/assets/aistudio/bible_study_c6c9ad20.jpg',
    alt: 'Bible Study every Tuesday 6:00 PM to 8:00 PM at Peter Mansion Chennai',
    title: 'Tuesday Bible Study (6:00–8:00 PM)',
    titleTa: 'செவ்வாய் வேத பாடம் (மாலை 6:00–8:00)',
    caption: 'Weekly Scripture exposition with Rev. Dr. K. B. Edison at Peter Mansion (Edi Builders).',
    captionTa: 'பீட்டர் மேன்ஷனில் வாரந்தோறும் செவ்வாய் மாலை நடைபெறும் வேத பாடம்.',
    category: 'Ministries & Flyers',
    isPosterGraphic: true,
  },
  {
    id: 'gal-promise-word',
    src: '/assets/aistudio/Promise_word_image_34d4aff2.png',
    alt: 'Promise Word Service first of every month Morning 6:00 to 7:30 AM and Evening 6:00 to 8:00 PM',
    title: 'Promise Word Service (1st of Month)',
    titleTa: 'மாத முதல் நாள் வாக்குத்தத்த ஆராதனை',
    caption: 'First of every month at Peter Mansion: Morning 6:00–7:30 AM & Evening 6:00–8:00 PM.',
    captionTa: 'மாதத்தின் முதல் தேதி காலை 6:00–7:30 & மாலை 6:00–8:00 வாக்குத்தத்த ஆராதனை.',
    category: 'Ministries & Flyers',
    isPosterGraphic: true,
  },
  {
    id: 'gal-deborah',
    src: '/assets/aistudio/deborah_army_69c60f6e.png',
    alt: 'Deborah Army Youth Girls Meeting banner based on Judges 4:4',
    title: 'Deborah Army – Youth Girls Meeting',
    titleTa: 'தெபோரா சேனை – இளம் பெண்கள் கூட்டம்',
    caption: 'Youth girls fellowship from 9:00 to 10:00 AM encouraging faith and service.',
    captionTa: 'காலை 9:00 – 10:00 மணி வரை நடைபெறும் இளம் பெண்கள் ஆவிக்குரிய கூட்டம்.',
    category: 'Ministries & Flyers',
    isPosterGraphic: true,
  },
  {
    id: 'gal-womens',
    src: '/assets/aistudio/women_s_ministry_317d2c6f.jpeg',
    alt: "Hebron Women's Fellowship graphic featuring Matthew 18:20",
    title: "Hebron Women's Fellowship",
    titleTa: 'எபிரோன் பெண்கள் ஐக்கியம்',
    caption: 'Pray, Study, Encourage, Serve — sisters gathering in the name of Jesus Christ.',
    captionTa: 'ஜெபம், வேத கற்றல், உற்சாகம் மற்றும் சேவையில் இணைந்திருக்கும் பெண்கள் ஐக்கியம்.',
    category: 'Ministries & Flyers',
    isPosterGraphic: true,
  },
];

export const TESTIMONIES: TestimonyItem[] = [];

export interface HeroSlideItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  captionTa: string;
}

export const HERO_SLIDES: HeroSlideItem[] = [
  {
    id: 'slide-stage-flags',
    src: '/assets/aistudio/2b01283f-ee3a-4eec-bd78-a4addc6a3a91_d3e85302.jpg',
    alt: 'Praise and worship ministry with children holding worship banners at Hebron Castle Church',
    caption: 'United Praise & Sanctuary Worship',
    captionTa: 'துதி மற்றும் ஆலய ஆராதனை',
  },
  {
    id: 'slide-pulpit',
    src: '/assets/aistudio/IMG-20220423-WA0011_338080d1.jpg',
    alt: 'Bishop Rev. Dr. K. B. Edison ministering the Word before the gathered congregation hall',
    caption: 'Word Ministry & Congregation',
    captionTa: 'திருவசன ஊழியம் & சபை கூடுகை',
  },
  {
    id: 'slide-choir-worship',
    src: '/assets/aistudio/IMG-20220423-WA0021_91be0a0d.jpg',
    alt: 'Sanctuary worship choir leading the congregation in song',
    caption: 'Sanctuary Choir & Praise',
    captionTa: 'ஆலய பாடகர் குழு ஆராதனை',
  },
  {
    id: 'slide-full-sanctuary',
    src: '/assets/aistudio/IMG-20220423-WA0024_69dcc64a.jpg',
    alt: 'Full congregation standing in prayer and unity inside Hebron Castle Church',
    caption: 'Wholehearted Sunday Fellowship',
    captionTa: 'ஞாயிறு சபை ஐக்கியம்',
  },
  {
    id: 'slide-sisters-worship',
    src: '/assets/aistudio/64816db9-1e03-44c9-8244-4fd2365928dc_de3e23b1.jpg',
    alt: 'Believers worshipping with raised hands inside Hebron Castle Church sanctuary',
    caption: 'Reverent Prayer & Devotion',
    captionTa: 'பயபக்தியான ஜெப ஆராதனை',
  },
];

export const HERO_IMAGE = {
  src: HERO_SLIDES[0].src,
  alt: HERO_SLIDES[0].alt,
};
