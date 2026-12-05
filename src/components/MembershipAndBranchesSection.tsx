import { useState } from 'react';
import { CreditCard, MapPin, PlusCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useNavigation } from '../context/NavigationContext';
import { BRANCH_CHURCHES, MEMBERSHIP_INFO } from '../data/churchData';
import { GoldRule, RevealMedia, StaggerGrid } from './Reveal';

export function MembershipAndBranchesSection() {
  const { lang, t } = useLanguage();
  const { navigateTo } = useNavigation();
  const [failedBranchImg, setFailedBranchImg] = useState<Record<string, boolean>>({});

  return (
    <section
      id="membership"
      className="bg-white py-10 transition-colors duration-200 sm:py-14 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <StaggerGrid className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Membership — Follow Yellow Card */}
          <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-slate-50/70 p-7 shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-sky-300 hover:shadow-lg sm:p-8 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700">
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="font-tamil text-xs font-semibold tracking-[0.18em] text-[#154D99] uppercase dark:text-[#38BDF8]">
                  {lang === 'ta' ? MEMBERSHIP_INFO.badgeLabelTa : MEMBERSHIP_INFO.badgeLabel}
                </p>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-amber-300/70 bg-amber-50 text-amber-600 dark:border-amber-700/60 dark:bg-amber-950/50 dark:text-amber-400">
                  <CreditCard className="h-5 w-5" aria-hidden="true" />
                </span>
              </div>

              <h2 className="mt-3 font-tamil font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {lang === 'ta' ? MEMBERSHIP_INFO.headingTa : MEMBERSHIP_INFO.heading}
              </h2>
              <GoldRule className="mt-4" />

              {/* Visual Yellow Card Reference Frame */}
              <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50/80 p-5 dark:border-amber-800/60 dark:bg-amber-950/30">
                <p className="font-tamil text-xs font-semibold tracking-wider text-amber-800 uppercase dark:text-amber-300">
                  {t('Yellow Card Reference', 'மஞ்சள் அட்டை வழிகாட்டுதல்')}
                </p>
                <p className="mt-2 font-tamil text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  {lang === 'ta'
                    ? MEMBERSHIP_INFO.instructionsPlaceholderTa
                    : MEMBERSHIP_INFO.instructionsPlaceholder}
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-slate-800">
              <button
                type="button"
                onClick={() => navigateTo('contact')}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#154D99] px-6 py-2.5 font-tamil text-sm font-semibold text-white transition-all duration-200 ease-editorial hover:bg-[#0F3A75] active:scale-[0.98]"
              >
                {t('Enquire at Church Office', 'சபை அலுவலகத்தில் விசாரிக்க')}
              </button>
            </div>
          </div>

          {/* Branch Churches Directory */}
          <div
            id="branches"
            className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-7 shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-sky-300 hover:shadow-lg sm:p-8 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700"
          >
            <div>
              <p className="font-tamil text-xs font-semibold tracking-[0.18em] text-[#154D99] uppercase dark:text-[#38BDF8]">
                {t('Fellowship Network', 'திருச்சபை கிளை அமைப்பு')}
              </p>
              <h2 className="mt-2 font-tamil font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
                {t('Branch Churches', 'கிளைத் திருச்சபைகள்')}
              </h2>
              <GoldRule className="mt-4" />
              <p className="mt-4 font-tamil text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t(
                  'Our Kooduvelichavadi branch sanctuary and verified locations of Hebron branch fellowships.',
                  'கூடுவெளிச்சாவடி கிளை எபிரோன் தேவாலயம் மற்றும் உறுதிப்படுத்தப்பட்ட கிளை சபைகளின் விவரங்கள்.'
                )}
              </p>

              {BRANCH_CHURCHES.length > 0 ? (
                <div className="mt-6 space-y-4">
                  {BRANCH_CHURCHES.map((branch) => (
                    <article
                      key={branch.id}
                      className="grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/70 sm:grid-cols-12 dark:border-slate-800 dark:bg-slate-800/50"
                    >
                      <div className="aspect-[4/3] overflow-hidden bg-slate-900 sm:col-span-5 sm:aspect-auto sm:h-full">
                        {branch.image && !failedBranchImg[branch.id] ? (
                          <RevealMedia className="h-full w-full">
                            <img
                              src={branch.image}
                              alt={branch.imageAlt || branch.name}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedBranchImg((prev) => ({
                                  ...prev,
                                  [branch.id]: true,
                                }))
                              }
                              className="h-full w-full object-cover transition-transform duration-500 ease-editorial hover:scale-[1.03]"
                            />
                          </RevealMedia>
                        ) : (
                          <div className="flex h-full min-h-[160px] items-center justify-center bg-sky-50 text-[#154D99] dark:bg-slate-800">
                            <MapPin className="h-8 w-8" aria-hidden="true" />
                          </div>
                        )}
                      </div>

                      <div className="flex flex-col justify-between p-5 sm:col-span-7 sm:p-6">
                        <div>
                          <p className="font-tamil text-[11px] font-semibold tracking-wider text-[#154D99] uppercase dark:text-[#38BDF8]">
                            {t('Verified Branch Sanctuary', 'கிளை ஆலயம்')}
                          </p>
                          <h3 className="mt-1 font-tamil font-display text-xl font-bold text-slate-900 dark:text-white">
                            {lang === 'ta' ? branch.nameTa : branch.name}
                          </h3>
                          <p className="mt-2 font-tamil text-sm text-slate-700 dark:text-slate-200">
                            {lang === 'ta' ? branch.addressTa : branch.address}
                          </p>
                          <p className="mt-1 font-tamil text-xs text-slate-500 dark:text-slate-400">
                            {lang === 'ta' ? branch.cityTa : branch.city}
                          </p>
                        </div>

                        {branch.serviceTimingPlaceholder && (
                          <p className="mt-4 border-t border-slate-200/80 pt-3 font-tamil text-xs text-slate-500 dark:border-slate-700 dark:text-slate-400">
                            {lang === 'ta'
                              ? branch.serviceTimingPlaceholderTa
                              : branch.serviceTimingPlaceholder}
                          </p>
                        )}
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 sm:p-8 dark:border-slate-700 dark:bg-slate-800">
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-sky-50 text-[#154D99]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                        {t('Branch Church Locations', 'கிளை சபை இடங்கள்')}
                      </h3>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 font-tamil text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <PlusCircle className="h-4 w-4 text-[#154D99] dark:text-[#38BDF8]" aria-hidden="true" />
                <span>
                  {t(
                    'Contact church office for additional branch fellowship locations',
                    'மேலும் கிளை சபை விவரங்களுக்கு சபை அலுவலகத்தைத் தொடர்பு கொள்ளவும்'
                  )}
                </span>
              </span>
              <button
                type="button"
                onClick={() => navigateTo('contact')}
                className="font-semibold text-[#154D99] transition-colors duration-200 hover:text-[#0F3A75] dark:text-[#38BDF8]"
              >
                {t('Contact Main Sanctuary →', 'பிரதான ஆலயத்தைத் தொடர்பு கொள்ள →')}
              </button>
            </div>
          </div>
        </StaggerGrid>
      </div>
    </section>
  );
}
