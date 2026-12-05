import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { CHURCH_INFO, HEBRON_MINISTRIES_INFO, SOCIAL_CHANNELS } from '../data/churchData';
import { GoldRule, Reveal } from './Reveal';

type MapFocus = 'church' | 'ministries';

export function ContactSection() {
  const { lang, t } = useLanguage();
  const [mapFocus, setMapFocus] = useState<MapFocus>('church');
  const [copiedTarget, setCopiedTarget] = useState<MapFocus | null>(null);
  const [locationImgFailed, setLocationImgFailed] = useState<Record<MapFocus, boolean>>({
    church: false,
    ministries: false,
  });

  const handleCopyAddress = async (target: MapFocus) => {
    const text =
      target === 'church'
        ? CHURCH_INFO.address.fullSingleLine
        : `${HEBRON_MINISTRIES_INFO.address.name}, ${HEBRON_MINISTRIES_INFO.address.lines.join(' ')}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTarget(target);
      setTimeout(() => setCopiedTarget(null), 2200);
    } catch {
      setCopiedTarget(null);
    }
  };

  const activeMapDetails =
    mapFocus === 'church'
      ? {
          title: CHURCH_INFO.address.name,
          subtitle: t(
            'Main Sanctuary · Nungambakkam, Chennai – 600034',
            'பிரதான ஆலயம் · நுங்கம்பாக்கம், சென்னை – 600034'
          ),
          address:
            lang === 'ta'
              ? CHURCH_INFO.address.linesTa.join(' ')
              : CHURCH_INFO.address.fullSingleLine,
          phoneDisplay: CHURCH_INFO.address.phoneDisplay,
          phoneHref: CHURCH_INFO.address.phoneHref,
          mapsUrl: CHURCH_INFO.address.mapsQueryUrl,
        }
      : {
          title:
            lang === 'ta'
              ? HEBRON_MINISTRIES_INFO.address.nameTa
              : HEBRON_MINISTRIES_INFO.address.name,
          subtitle: t(
            'Separate Ministry Office · Nungambakkam, Chennai – 600034',
            'தனி ஊழிய அலுவலகம் · நுங்கம்பாக்கம், சென்னை – 600034'
          ),
          address:
            lang === 'ta'
              ? HEBRON_MINISTRIES_INFO.address.linesTa.join(' ')
              : HEBRON_MINISTRIES_INFO.address.lines.join(' '),
          phoneDisplay: HEBRON_MINISTRIES_INFO.address.phoneDisplay,
          phoneHref: HEBRON_MINISTRIES_INFO.address.phoneHref,
          mapsUrl:
            'https://www.google.com/maps/search/?api=1&query=No.+53+Near+Loyola+College+Church+Main+Road+2nd+Street+Pushpa+Nagar+Nungambakkam+Chennai+600034',
        };

  const churchAddressLines =
    lang === 'ta' ? CHURCH_INFO.address.linesTa : CHURCH_INFO.address.lines;
  const ministryAddressLines =
    lang === 'ta'
      ? HEBRON_MINISTRIES_INFO.address.linesTa
      : HEBRON_MINISTRIES_INFO.address.lines;

  return (
    <section
      id="contact"
      className="bg-white py-10 transition-colors duration-200 sm:py-14 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-tamil text-xs font-semibold tracking-[0.18em] text-[#154D99] uppercase dark:text-[#38BDF8]">
              {t('Visit & Reach Out', 'வருகை & தொடர்புக்கு')}
            </p>
            <h2 className="mt-2 font-tamil font-display text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-white">
              {t('Contact & Location', 'தொடர்பு மற்றும் முகவரி')}
            </h2>
            <GoldRule className="mt-4" />
            <p className="mt-4 font-tamil text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t(
                'We welcome you to worship with us in Nungambakkam, Chennai, or reach out to our church and ministry offices directly.',
                'சென்னை நுங்கம்பாக்கத்தில் எங்களோடு இணைந்து ஆராதிக்க அன்புடன் வரவேற்கிறோம்.'
              )}
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Column 1: Hebron Castle Church + Hebron Ministries Distinct Cards */}
          <div className="space-y-6 lg:col-span-6">
            {/* Hebron Castle Church Card */}
            <Reveal delay={0.05}>
              <article
                className={`rounded-3xl border bg-slate-50/70 p-7 shadow-sm transition-all duration-200 hover:shadow-lg dark:bg-slate-900 ${
                  mapFocus === 'church'
                    ? 'border-[#154D99] dark:border-[#38BDF8]'
                    : 'border-slate-200/90 dark:border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-tamil text-xs font-semibold tracking-[0.16em] text-[#154D99] uppercase dark:text-[#38BDF8]">
                      {t('Main Sanctuary', 'பிரதான ஆலயம்')}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-bold text-slate-900 dark:text-white">
                      {CHURCH_INFO.address.name}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyAddress('church')}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-tamil text-xs font-medium text-slate-700 transition-colors hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {copiedTarget === 'church' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#154D99]" aria-hidden="true" />
                        <span>{t('Copied', 'நகல்')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t('Copy', 'நகலெடு')}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-5 space-y-4 font-tamil text-sm text-slate-700 dark:text-slate-300">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#154D99] dark:text-[#38BDF8]"
                      aria-hidden="true"
                    />
                    <address className="not-italic leading-relaxed">
                      {churchAddressLines.map((line, i) => (
                        <span key={i} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone
                      className="h-5 w-5 shrink-0 text-[#154D99] dark:text-[#38BDF8]"
                      aria-hidden="true"
                    />
                    <a
                      href={CHURCH_INFO.address.phoneHref}
                      className="font-semibold tabular-nums text-slate-900 transition-colors hover:text-[#154D99] dark:text-white dark:hover:text-[#38BDF8]"
                    >
                      {CHURCH_INFO.address.phoneDisplay}
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail
                      className="h-5 w-5 shrink-0 text-slate-400"
                      aria-hidden="true"
                    />
                    <span className="rounded-lg border border-dashed border-slate-200 bg-white px-3 py-1 font-tamil text-xs text-slate-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400">
                      {lang === 'ta'
                        ? CHURCH_INFO.address.emailPlaceholderTa
                        : CHURCH_INFO.address.emailPlaceholder}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                  <a
                    href={CHURCH_INFO.address.phoneHref}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#154D99] px-5 py-2.5 font-tamil text-sm font-semibold text-white transition-all duration-200 ease-editorial hover:bg-[#0F3A75] active:scale-[0.98]"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>{t('Call Sanctuary', 'ஆலயத்தை அழைக்க')}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setMapFocus('church')}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 font-tamil text-sm font-semibold text-slate-700 transition-colors duration-200 hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <span>{t('Focus on Map', 'வரைபடத்தில் காண்க')}</span>
                  </button>
                </div>
              </article>
            </Reveal>

            {/* Hebron Ministries Separate Office Card */}
            <Reveal delay={0.1}>
              <article
                className={`rounded-3xl border bg-slate-50/70 p-7 transition-all duration-200 hover:shadow-lg dark:bg-slate-900 ${
                  mapFocus === 'ministries'
                    ? 'border-[#154D99] shadow-sm dark:border-[#38BDF8]'
                    : 'border-slate-200/90 dark:border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-tamil text-xs font-semibold tracking-[0.16em] text-slate-500 uppercase dark:text-slate-400">
                      {t('Separate Ministry Office', 'தனி ஊழிய அலுவலகம்')}
                    </p>
                    <h3 className="mt-1.5 font-tamil font-display text-xl font-bold text-slate-900 dark:text-white">
                      {lang === 'ta'
                        ? HEBRON_MINISTRIES_INFO.titleTa
                        : HEBRON_MINISTRIES_INFO.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyAddress('ministries')}
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-tamil text-xs font-medium text-slate-700 transition-colors hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {copiedTarget === 'ministries' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#154D99]" aria-hidden="true" />
                        <span>{t('Copied', 'நகல்')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t('Copy', 'நகலெடு')}</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-4 space-y-3 font-tamil text-sm text-slate-700 dark:text-slate-300">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#154D99] dark:text-[#38BDF8]"
                      aria-hidden="true"
                    />
                    <address className="not-italic leading-relaxed">
                      {ministryAddressLines.map((line, i) => (
                        <span key={i} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone
                      className="h-5 w-5 shrink-0 text-[#154D99] dark:text-[#38BDF8]"
                      aria-hidden="true"
                    />
                    <a
                      href={HEBRON_MINISTRIES_INFO.address.phoneHref}
                      className="font-semibold tabular-nums text-slate-900 transition-colors hover:text-[#154D99] dark:text-white dark:hover:text-[#38BDF8]"
                    >
                      {HEBRON_MINISTRIES_INFO.address.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-200/80 pt-4 dark:border-slate-800">
                  <a
                    href={HEBRON_MINISTRIES_INFO.address.phoneHref}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#154D99] bg-white px-4 py-2 font-tamil text-xs font-semibold text-[#154D99] transition-colors hover:bg-[#154D99] hover:text-white dark:border-[#38BDF8] dark:bg-slate-800 dark:text-[#38BDF8]"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t('Call Ministry Office', 'அலுவலகத்தை அழைக்க')}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setMapFocus('ministries')}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 font-tamil text-xs font-semibold text-slate-700 transition-colors hover:border-[#154D99] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    <span>{t('Focus on Map', 'வரைபடத்தில் காண்க')}</span>
                  </button>
                </div>
              </article>
            </Reveal>
          </div>

          {/* Column 2: Interactive Location Switcher + Map Area + Social Links */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-slate-50/70 p-7 transition-shadow duration-200 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="font-tamil text-xs font-semibold tracking-[0.16em] text-[#154D99] uppercase dark:text-[#38BDF8]">
                      {t('Interactive Location View', 'வரைபடத் தேர்வு')}
                    </p>
                    <h3 className="mt-1 font-tamil font-display text-xl font-bold text-slate-900 dark:text-white">
                      {activeMapDetails.title}
                    </h3>
                  </div>

                  <div
                    role="group"
                    aria-label="Switch map location"
                    className="inline-flex rounded-full border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-800"
                  >
                    <button
                      type="button"
                      onClick={() => setMapFocus('church')}
                      className={`rounded-full px-3.5 py-1 font-tamil text-xs font-semibold transition-colors ${
                        mapFocus === 'church'
                          ? 'bg-[#154D99] text-white'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                      }`}
                    >
                      {t('Church', 'ஆலயம்')}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMapFocus('ministries')}
                      className={`rounded-full px-3.5 py-1 font-tamil text-xs font-semibold transition-colors ${
                        mapFocus === 'ministries'
                          ? 'bg-[#154D99] text-white'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                      }`}
                    >
                      {t('Ministries', 'ஊழியங்கள்')}
                    </button>
                  </div>
                </div>

                {/* Location Card with Authentic Sanctuary Visual */}
                <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-800/60">
                  <div className="relative aspect-[16/7] w-full overflow-hidden bg-slate-900">
                    {!locationImgFailed[mapFocus] ? (
                      <img
                        src={
                          mapFocus === 'church'
                            ? '/assets/aistudio/IMG-20220423-WA0024_69dcc64a.jpg'
                            : '/assets/aistudio/13cb0647-0961-499d-ba1b-391750ccd900_a14cb6a5.jpg'
                        }
                        alt={
                          mapFocus === 'church'
                            ? 'Hebron Castle Church main sanctuary congregation in Nungambakkam, Chennai'
                            : 'Hebron Ministries fellowship hall gathering in Nungambakkam, Chennai'
                        }
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setLocationImgFailed((prev) => ({
                            ...prev,
                            [mapFocus]: true,
                          }))
                        }
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-editorial hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-sky-950/60 text-sky-300">
                        <MapPin className="h-10 w-10" aria-hidden="true" />
                      </div>
                    )}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center gap-2.5 p-4 text-white">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#154D99] text-white shadow-sm">
                        <MapPin className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate font-tamil font-display text-sm font-bold text-white">
                          {activeMapDetails.title}
                        </p>
                        <p className="truncate font-tamil text-[11px] text-sky-200">
                          {activeMapDetails.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 text-center">
                    <p className="mx-auto max-w-md font-tamil text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {activeMapDetails.address}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                      <a
                        href={activeMapDetails.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full bg-[#154D99] px-5 py-2 font-tamil text-xs font-semibold text-white transition-colors hover:bg-[#0F3A75] whitespace-nowrap"
                      >
                        <span>{t('Open in Google Maps', 'கூகுள் வரைபடத்தில் திறக்க')}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <a
                        href={activeMapDetails.phoneHref}
                        className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold tabular-nums text-slate-800 transition-colors hover:border-[#154D99] hover:text-[#154D99] whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{activeMapDetails.phoneDisplay}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800">
                <p className="font-tamil text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  {t('Official Links', 'அதிகாரப்பூர்வ இணைப்புகள்')}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SOCIAL_CHANNELS.map((channel) => (
                    <a
                      key={channel.id}
                      href={channel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-tamil text-xs font-medium text-slate-700 transition-colors duration-200 hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <span>{lang === 'ta' ? channel.nameTa : channel.name}</span>
                      <ArrowUpRight className="h-3 w-3 text-[#154D99]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
