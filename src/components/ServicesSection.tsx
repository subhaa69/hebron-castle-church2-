import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Languages,
  MapPin,
  Phone,
  Radio,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useNavigation } from '../context/NavigationContext';
import {
  CHURCH_INFO,
  SANCTUARY_VISUALS,
  SUNDAY_SERVICES,
} from '../data/churchData';
import { refreshScrollTriggers } from '../lib/gsapConfig';
import { GoldRule, Reveal, RevealMedia, StaggerGrid } from './Reveal';

const LANGUAGE_FILTERS = [
  'All Services',
  'Tamil & Telugu',
  'Tamil',
  'Tamil & English',
] as const;

type LanguageFilter = (typeof LANGUAGE_FILTERS)[number];

const FILTER_LABELS_TA: Record<LanguageFilter, string> = {
  'All Services': 'அனைத்து ஆராதனைகள்',
  'Tamil & Telugu': 'தமிழ் & தெலுங்கு',
  Tamil: 'தமிழ்',
  'Tamil & English': 'தமிழ் & ஆங்கிலம்',
};

export function ServicesSection() {
  const { lang, t } = useLanguage();
  const { navigateTo } = useNavigation();
  const [selectedLang, setSelectedLang] = useState<LanguageFilter>('All Services');
  const [showVisitPlanner, setShowVisitPlanner] = useState(false);
  const [copiedAddress, setCopiedAddress] = useState(false);
  const [choirImgFailed, setChoirImgFailed] = useState(false);

  useEffect(() => {
    refreshScrollTriggers();
  }, [selectedLang, showVisitPlanner]);

  const filteredServices =
    selectedLang === 'All Services'
      ? SUNDAY_SERVICES
      : SUNDAY_SERVICES.filter((s) => s.languages === selectedLang);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CHURCH_INFO.address.fullSingleLine);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2400);
    } catch {
      setCopiedAddress(false);
    }
  };

  return (
    <section
      id="services"
      className="bg-white py-10 transition-colors duration-200 sm:py-14 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-tamil text-xs font-semibold tracking-[0.18em] text-[#154D99] uppercase dark:text-[#38BDF8]">
                {t('Gather With Us', 'ஒன்றாகக் கூடுவோம்')}
              </p>
              <h2 className="mt-2 font-tamil font-display text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-white">
                {t('Sunday Worship Services', 'ஞாயிறு ஆராதனைகள்')}
              </h2>
              <GoldRule className="mt-4" />
              <p className="mt-4 font-tamil text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {t(
                  'Join our congregation in Nungambakkam, Chennai for reverent praise, prayer, and exposition of Scripture across three Sunday worship gatherings.',
                  'சென்னை நுங்கம்பாக்கத்தில் மூன்று ஞாயிறு ஆராதனைகளில் பயபக்தியான துதி, ஜெபம் மற்றும் தேவ வசன போதனையில் எங்களுடன் இணையுங்கள்.'
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setShowVisitPlanner((prev) => !prev)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 font-tamil text-sm font-semibold text-slate-800 transition-all duration-200 ease-editorial hover:border-[#154D99] hover:text-[#154D99] active:scale-[0.98] whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
              >
                <MapPin className="h-4 w-4 text-[#154D99] dark:text-[#38BDF8]" aria-hidden="true" />
                <span>
                  {showVisitPlanner
                    ? t('Hide Visit Info', 'முகவரியை மறைக்க')
                    : t('Plan Your Visit', 'வருகையைத் திட்டமிடுங்கள்')}
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigateTo('sermons')}
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#154D99] px-5 py-2.5 font-tamil text-sm font-semibold text-white shadow-sm shadow-blue-900/20 transition-all duration-200 ease-editorial hover:bg-[#0F3A75] active:scale-[0.98] whitespace-nowrap"
              >
                <Radio className="h-4 w-4" aria-hidden="true" />
                <span>{t('Sunday Service Live', 'ஞாயிறு ஆராதனை நேரலை')}</span>
              </button>
            </div>
          </div>
        </Reveal>

        {/* Sanctuary Choir Visual Showcase + Interactive Language Filter */}
        <Reveal delay={0.06} className="mt-10">
          <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_14px_40px_-20px_rgba(15,23,42,0.12)] dark:border-slate-800 dark:bg-slate-900">
            <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              <div className="relative aspect-[16/9] overflow-hidden bg-slate-900 lg:col-span-7 lg:aspect-auto lg:min-h-[300px]">
                <RevealMedia parallax className="h-full w-full">
                  {!choirImgFailed ? (
                    <img
                      src={SANCTUARY_VISUALS.choir.src}
                      alt={SANCTUARY_VISUALS.choir.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => setChoirImgFailed(true)}
                      className="h-full w-full object-cover transition-transform duration-700 ease-editorial hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-slate-800 p-8 text-sky-300">
                      <span className="font-display text-xl font-semibold">
                        Hebron Castle Church Sanctuary
                      </span>
                    </div>
                  )}
                </RevealMedia>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  <p className="font-tamil text-xs font-semibold tracking-[0.16em] text-[#154D99] uppercase dark:text-[#38BDF8]">
                    {t('Filter by Language', 'மொழி வாரியாகப் பார்க்க')}
                  </p>
                  <h3 className="mt-1.5 font-tamil font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {t(
                      'Worship in Tamil, Telugu & English',
                      'தமிழ், தெலுங்கு & ஆங்கிலத்தில் ஆராதனை'
                    )}
                  </h3>
                  <p className="mt-2.5 font-tamil text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {t(
                      'Select a language congregation below to view service details. Official timings will be published once confirmed by church leadership.',
                      'கீழே உள்ள மொழிப் பிரிவைத் தேர்ந்தெடுத்து ஆராதனை விவரங்களைப் பார்க்கவும். அதிகாரப்பூர்வ நேரங்கள் விரைவில் உறுதிப்படுத்தப்படும்.'
                    )}
                  </p>

                  <div
                    role="tablist"
                    aria-label={t(
                      'Filter Sunday services by language',
                      'ஞாயிறு ஆராதனைகளை மொழி வாரியாகப் பிரிக்கவும்'
                    )}
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {LANGUAGE_FILTERS.map((filterLang) => {
                      const active = selectedLang === filterLang;
                      return (
                        <button
                          key={filterLang}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          onClick={() => setSelectedLang(filterLang)}
                          className={`rounded-full px-4 py-2 font-tamil text-xs font-semibold transition-all duration-200 ease-editorial whitespace-nowrap ${
                            active
                              ? 'bg-[#154D99] text-white shadow-sm'
                              : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-[#38BDF8]'
                          }`}
                        >
                          {lang === 'ta' ? FILTER_LABELS_TA[filterLang] : filterLang}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {showVisitPlanner && (
                  <div className="mt-6 rounded-2xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-900/60 dark:bg-slate-800/80">
                    <p className="font-tamil text-xs font-semibold tracking-wider text-[#154D99] uppercase dark:text-[#38BDF8]">
                      {t('Sanctuary Visit Details', 'ஆலய வருகை விவரங்கள்')}
                    </p>
                    <p className="mt-1.5 font-tamil text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                      {lang === 'ta'
                        ? CHURCH_INFO.address.linesTa.join(' ')
                        : CHURCH_INFO.address.fullSingleLine}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyAddress}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-tamil text-xs font-semibold text-slate-700 transition-colors hover:border-[#154D99] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                      >
                        {copiedAddress ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#154D99]" aria-hidden="true" />
                            <span>{t('Address Copied', 'நகலெடுக்கப்பட்டது')}</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t('Copy Address', 'முகவரியை நகலெடு')}</span>
                          </>
                        )}
                      </button>
                      <a
                        href={CHURCH_INFO.address.phoneHref}
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold tabular-nums text-slate-700 transition-colors hover:border-[#154D99] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                      >
                        <Phone className="h-3.5 w-3.5 text-[#154D99]" aria-hidden="true" />
                        <span>{CHURCH_INFO.address.phoneDisplay}</span>
                      </a>
                      <a
                        href={CHURCH_INFO.address.mapsQueryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-[#154D99] px-3.5 py-1.5 font-tamil text-xs font-semibold text-white transition-colors hover:bg-[#0F3A75]"
                      >
                        <span>{t('Directions', 'வழிகாட்டி')}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Reveal>

        <StaggerGrid
          depsKey={selectedLang}
          className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {filteredServices.map((service) => (
            <article
              key={service.id}
              className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 transition-[transform,border-color,box-shadow] duration-200 ease-editorial hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700"
            >
              <div>
                <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                  <span className="font-tamil font-display text-lg font-bold text-slate-900 dark:text-white">
                    {lang === 'ta' ? service.serviceLabelTa : service.serviceLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-tamil text-xs font-semibold text-[#154D99] dark:text-[#38BDF8]">
                    <Languages
                      className="h-3.5 w-3.5 transition-transform duration-200 ease-editorial group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span>{lang === 'ta' ? service.languagesTa : service.languages}</span>
                  </span>
                </div>

                <p className="mt-5 font-tamil text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {lang === 'ta' ? service.noteTa : service.note}
                </p>
              </div>

              <div className="mt-6 rounded-xl border border-dashed border-slate-200 bg-slate-50 px-4 py-3 transition-colors duration-200 group-hover:border-sky-200 dark:border-slate-700 dark:bg-slate-800/70">
                <div className="flex items-center gap-2 font-tamil text-xs font-medium text-slate-500 dark:text-slate-300">
                  <Clock className="h-4 w-4 shrink-0 text-[#154D99] dark:text-[#38BDF8]" aria-hidden="true" />
                  <span>
                    {lang === 'ta' ? service.timingPlaceholderTa : service.timingPlaceholder}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
