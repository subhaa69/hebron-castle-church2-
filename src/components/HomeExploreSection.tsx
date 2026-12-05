import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarClock,
  Church,
  HeartHandshake,
  MapPin,
  Music,
  UserRound,
  Video,
  type LucideIcon,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useNavigation, type PageId } from '../context/NavigationContext';
import { GoldRule, Reveal, StaggerGrid } from './Reveal';

interface GatewayCard {
  page: PageId;
  icon: LucideIcon;
  titleEn: string;
  titleTa: string;
  descEn: string;
  descTa: string;
  image?: string;
  imageAlt?: string;
}

const GATEWAY_CARDS: GatewayCard[] = [
  {
    page: 'services',
    icon: CalendarClock,
    titleEn: 'Sunday Services',
    titleTa: 'ஞாயிறு ஆராதனைகள்',
    descEn: 'Three congregational worship services in Tamil, Telugu & English.',
    descTa: 'தமிழ், தெலுங்கு & ஆங்கிலத்தில் மூன்று ஞாயிறு ஆராதனைகள்.',
    image: '/assets/aistudio/IMG-20220423-WA0021_91be0a0d.jpg',
    imageAlt: 'Sanctuary worship choir leading congregation during Sunday service',
  },
  {
    page: 'ministries',
    icon: Church,
    titleEn: '14 Ministries',
    titleTa: '14 திருச்சபை ஊழியங்கள்',
    descEn: 'Prayer fellowships, youth armies, care outreach & teaching.',
    descTa: 'ஜெப ஐக்கியங்கள், வாலிபர் சேனைகள் & அக்கறை ஊழியங்கள்.',
    image: '/assets/aistudio/IMG-20220423-WA0024_69dcc64a.jpg',
    imageAlt: 'Full congregation standing in prayer and fellowship at Hebron Castle Church',
  },
  {
    page: 'sermons',
    icon: Video,
    titleEn: 'Sermons & Word',
    titleTa: 'தேவ செய்திகள்',
    descEn: 'Watch weekly sanctuary sermons and scriptural expositions.',
    descTa: 'வாராந்திர ஆலய செய்திகள் மற்றும் வேத போதனைகளைக் காண்க.',
    image: '/src/assets/images/sunday_worship_sanctuary_1796273978193.jpg',
    imageAlt: 'Church sanctuary pulpit and altar prepared for Word ministry',
  },
  {
    page: 'songs',
    icon: Music,
    titleEn: 'Hebron Songs',
    titleTa: 'எபிரோன் பாடல்கள்',
    descEn: 'Original Tamil worship hymns and devotional recordings.',
    descTa: 'தமிழ் ஆராதனைப் பாடல்கள் மற்றும் பக்தி கீதங்கள்.',
    image: '/src/assets/images/worship_sanctuary_choir_1796274593812.jpg',
    imageAlt: 'Sanctuary choir stalls and sunlit worship hall',
  },
  {
    page: 'about',
    icon: UserRound,
    titleEn: 'About & Leadership',
    titleTa: 'போதகர் & திருச்சபை',
    descEn: 'Bishop Rev. Dr. K. B. Edison & Hebron Ministries.',
    descTa: 'பிஷப் ரெவ். டாக்டர் கே. பி. எடிசன் & ஊழியங்கள்.',
  },
  {
    page: 'publications',
    icon: BookOpen,
    titleEn: 'Books & Magazine',
    titleTa: 'நூல்கள் & ஆயுததாரி இதழ்',
    descEn: 'Christian books on Amazon and Aayuthathari monthly magazine.',
    descTa: 'ஆன்மீக நூல்கள் மற்றும் ஆயுததாரி மாத இதழ்.',
  },
  {
    page: 'membership',
    icon: MapPin,
    titleEn: 'Membership & Branches',
    titleTa: 'அங்கத்துவம் & கிளைகள்',
    descEn: 'Follow Yellow Card guidance & Kooduvelichavadi branch church.',
    descTa: 'மஞ்சள் அட்டை வழிகாட்டுதல் & கூடுவெளிச்சாவடி கிளை சபை.',
  },
  {
    page: 'contact',
    icon: HeartHandshake,
    titleEn: 'Visit & Prayer Altar',
    titleTa: 'வருகை & ஜெப பலிபீடம்',
    descEn: 'Nungambakkam addresses, phone lines & confidential prayer form.',
    descTa: 'நுங்கம்பாக்கம் முகவரிகள், தொடர்பு எண்கள் & ஜெப விண்ணப்பம்.',
  },
];

export function HomeExploreSection() {
  const { lang, t } = useLanguage();
  const { navigateTo } = useNavigation();
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section className="border-t border-slate-200/80 bg-slate-50/70 py-12 transition-colors duration-200 sm:py-14 dark:border-slate-800 dark:bg-[#0F172A]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-tamil text-xs font-semibold tracking-[0.18em] text-[#154D99] uppercase dark:text-[#38BDF8]">
                {t('Explore Hebron Castle Church', 'திருச்சபையை அறிந்துகொள்ளுங்கள்')}
              </p>
              <h2 className="mt-1.5 font-tamil font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {t('Worship, Word & Fellowship', 'ஆராதனை, திருவசனம் & ஐக்கியம்')}
              </h2>
              <GoldRule className="mt-3" />
            </div>
            <p className="max-w-md font-tamil text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-slate-300">
              {t(
                'Select any sanctuary section below for dedicated worship details, media archives, and outreach updates.',
                'ஆராதனை நேரங்கள், செய்திகள், பாடல்கள் மற்றும் ஊழிய விவரங்களைப் பார்க்கக் கீழே உள்ள பிரிவுகளைத் தேர்வு செய்யவும்.'
              )}
            </p>
          </div>
        </Reveal>

        <StaggerGrid
          stagger={0.04}
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {GATEWAY_CARDS.map((card) => {
            const Icon = card.icon;
            const showPhoto = Boolean(card.image) && !failedImages[card.page];
            return (
              <button
                key={card.page}
                type="button"
                onClick={() => navigateTo(card.page)}
                className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-left transition-[transform,border-color,box-shadow] duration-200 ease-editorial hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700"
              >
                <div>
                  {card.image && (
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
                      {showPhoto ? (
                        <img
                          src={card.image}
                          alt={card.imageAlt || card.titleEn}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [card.page]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.05]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-sky-950/60 text-sky-300">
                          <Icon className="h-8 w-8" aria-hidden="true" />
                        </div>
                      )}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent"
                      />
                    </div>
                  )}

                  <div className="p-5 pb-0">
                    {!card.image && (
                      <span className="mb-3.5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-50 text-[#154D99] transition-colors duration-200 group-hover:bg-[#154D99] group-hover:text-white dark:bg-sky-950/70 dark:text-[#38BDF8]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                    )}
                    <div className="flex items-center gap-2">
                      {card.image && (
                        <Icon
                          className="h-4 w-4 shrink-0 text-[#154D99] dark:text-[#38BDF8]"
                          aria-hidden="true"
                        />
                      )}
                      <h3 className="font-tamil font-display text-base font-bold text-slate-900 transition-colors group-hover:text-[#154D99] dark:text-white dark:group-hover:text-[#38BDF8]">
                        {lang === 'ta' ? card.titleTa : card.titleEn}
                      </h3>
                    </div>
                    <p className="mt-1.5 font-tamil text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {lang === 'ta' ? card.descTa : card.descEn}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-4">
                  <span className="inline-flex items-center gap-1 font-tamil text-xs font-semibold text-[#154D99] dark:text-[#38BDF8]">
                    <span>{t('Open Page', 'திறக்க')}</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </button>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
