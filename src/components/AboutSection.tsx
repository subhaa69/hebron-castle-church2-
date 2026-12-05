import { useState } from 'react';
import { MapPin, Phone, UserRound } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { HEBRON_MINISTRIES_INFO, PASTOR_INFO } from '../data/churchData';
import { GoldRule, Reveal, RevealMedia } from './Reveal';

export function AboutSection() {
  const { lang, t } = useLanguage();
  const [portraitFailed, setPortraitFailed] = useState(false);
  const [ministryImgFailed, setMinistryImgFailed] = useState(false);

  const paragraphs =
    lang === 'ta' ? HEBRON_MINISTRIES_INFO.paragraphsTa : HEBRON_MINISTRIES_INFO.paragraphs;
  const ministryLines =
    lang === 'ta'
      ? HEBRON_MINISTRIES_INFO.address.linesTa
      : HEBRON_MINISTRIES_INFO.address.lines;

  return (
    <section
      id="about"
      className="bg-white py-10 transition-colors duration-200 sm:py-14 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-tamil text-xs font-semibold tracking-[0.18em] text-[#154D99] uppercase dark:text-[#38BDF8]">
              {t('Leadership & Calling', 'தலைமைத்துவம் & தேவ அழைப்பு')}
            </p>
            <h2 className="mt-2 font-tamil font-display text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-white">
              {t('About Hebron Castle Church', 'Hebron Castle Church குறித்து')}
            </h2>
            <GoldRule className="mt-4" />
          </div>
        </Reveal>

        {/* Subsection 1: About the Pastor with Real Portrait */}
        <Reveal delay={0.06} className="mt-10">
          <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_14px_40px_-20px_rgba(15,23,42,0.1)] transition-shadow duration-300 hover:shadow-lg lg:grid-cols-12 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col items-center justify-center border-b border-slate-200/80 bg-slate-50/80 p-6 sm:p-8 lg:col-span-4 lg:border-r lg:border-b-0 dark:border-slate-800 dark:bg-slate-800/50">
              <RevealMedia className="aspect-[3/4] w-full max-w-[280px] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md dark:border-slate-700 dark:bg-slate-900">
                {!portraitFailed ? (
                  <img
                    src={PASTOR_INFO.portraitSrc}
                    alt={PASTOR_INFO.portraitAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-editorial hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-slate-50 p-6 text-center dark:bg-slate-800">
                    <UserRound className="h-10 w-10 text-[#154D99]" aria-hidden="true" />
                    <p className="mt-3 font-display text-base font-semibold text-slate-900 dark:text-white">
                      {PASTOR_INFO.name}
                    </p>
                  </div>
                )}
              </RevealMedia>
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-8">
              <p className="font-tamil text-xs font-semibold tracking-[0.16em] text-[#154D99] uppercase dark:text-[#38BDF8]">
                {t('01. About the Pastor', '01. தலைமை போதகர் குறித்து')}
              </p>
              <h3 className="mt-2 font-tamil font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {lang === 'ta' ? PASTOR_INFO.nameTa : PASTOR_INFO.name}
              </h3>
              <p className="mt-1.5 font-tamil text-sm font-medium text-slate-500 dark:text-slate-400">
                {lang === 'ta' ? PASTOR_INFO.designationTa : PASTOR_INFO.designation} ·{' '}
                {lang === 'ta' ? PASTOR_INFO.organizationTa : PASTOR_INFO.organization}
              </p>

              <div className="my-6 h-px w-full bg-slate-200/80 dark:bg-slate-800" aria-hidden="true" />

              <p className="max-w-2xl font-tamil text-base leading-relaxed text-slate-700 dark:text-slate-300">
                {lang === 'ta' ? PASTOR_INFO.bioTa : PASTOR_INFO.bio}
              </p>

              <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-slate-200/80 pt-6 sm:grid-cols-2 dark:border-slate-800">
                <div>
                  <dt className="font-tamil text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    {t('Ministry Association', 'ஊழிய இணைப்பு')}
                  </dt>
                  <dd className="mt-1 font-tamil text-sm font-semibold text-slate-900 dark:text-white">
                    {t(
                      'Hebron Castle Church & Hebron Ministries',
                      'Hebron Castle Church & எபிரோன் ஊழியங்கள்'
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="font-tamil text-xs font-semibold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    {t('Ecclesiastical Fellowship', 'திருச்சபை ஐக்கியம்')}
                  </dt>
                  <dd className="mt-1 font-tamil text-sm font-semibold text-slate-900 dark:text-white">
                    {t(
                      'The Synod of Pentecostal Churches (SPC)',
                      'பெந்தெகொஸ்தே திருச்சபைகளின் மாமன்றம் (SPC)'
                    )}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>

        {/* Subsection 2: About Hebron Ministries + Separate Address */}
        <Reveal delay={0.1} className="mt-8">
          <div className="grid grid-cols-1 gap-8 rounded-3xl border border-slate-200/90 bg-white p-6 shadow-[0_14px_40px_-20px_rgba(15,23,42,0.08)] transition-shadow duration-300 hover:shadow-lg sm:p-10 lg:grid-cols-12 dark:border-slate-800 dark:bg-slate-900">
            <div className="lg:col-span-7">
              <p className="font-tamil text-xs font-semibold tracking-[0.16em] text-[#154D99] uppercase dark:text-[#38BDF8]">
                {t('02. About Hebron Ministries', '02. எபிரோன் ஊழியங்கள் குறித்து')}
              </p>
              <h3 className="mt-2 font-tamil font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {lang === 'ta' ? HEBRON_MINISTRIES_INFO.titleTa : HEBRON_MINISTRIES_INFO.title}
              </h3>

              <div className="mt-5 space-y-4 font-tamil text-base leading-relaxed text-slate-700 dark:text-slate-300">
                {paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Distinct Hebron Ministries Photo + Address & Telephone */}
            <div className="flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/90 lg:col-span-5 dark:border-slate-800 dark:bg-slate-800/70">
              {!ministryImgFailed && (
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-200/80 bg-slate-900 dark:border-slate-700">
                  <RevealMedia className="h-full w-full">
                    <img
                      src="/assets/aistudio/64816db9-1e03-44c9-8244-4fd2365928dc_de3e23b1.jpg"
                      alt="Congregation lifting hands in worship during Hebron Ministries fellowship"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() => setMinistryImgFailed(true)}
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-editorial hover:scale-[1.03]"
                    />
                  </RevealMedia>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="font-tamil text-xs font-semibold tracking-[0.15em] text-[#154D99] uppercase dark:text-[#38BDF8]">
                  {t(
                    'Hebron Ministries — Separate Office',
                    'எபிரோன் ஊழியங்கள் — தனி அலுவலகம்'
                  )}
                </p>
                <h4 className="mt-1.5 font-tamil font-display text-xl font-bold text-slate-900 dark:text-white">
                  {lang === 'ta'
                    ? HEBRON_MINISTRIES_INFO.address.nameTa
                    : HEBRON_MINISTRIES_INFO.address.name}
                </h4>

                <div className="mt-5 flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#154D99] dark:text-[#38BDF8]"
                    aria-hidden="true"
                  />
                  <address className="not-italic font-tamil text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {ministryLines.map((line, i) => (
                      <span key={i} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <Phone
                    className="h-5 w-5 shrink-0 text-[#154D99] dark:text-[#38BDF8]"
                    aria-hidden="true"
                  />
                  <a
                    href={HEBRON_MINISTRIES_INFO.address.phoneHref}
                    className="text-sm font-semibold tabular-nums text-slate-900 transition-colors hover:text-[#154D99] dark:text-white dark:hover:text-[#38BDF8]"
                  >
                    {HEBRON_MINISTRIES_INFO.address.phoneDisplay}
                  </a>
                </div>
              </div>

              <p className="mt-6 border-t border-slate-200/80 pt-4 font-tamil text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                {t(
                  'Dedicated outreach headquarters, distinct from Hebron Castle Church sanctuary address.',
                  'பிரதான திருச்சபை முகவரியிலிருந்து தனித்த நற்செய்தி ஊழியத் தலைமையகம்.'
                )}
              </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
