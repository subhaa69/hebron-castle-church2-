import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { TESTIMONIES } from '../data/churchData';
import { refreshScrollTriggers } from '../lib/gsapConfig';
import { GoldRule, Reveal } from './Reveal';

export function TestimoniesSection() {
  const { t } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [testimonyText, setTestimonyText] = useState('');
  const [previewSubmitted, setPreviewSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [bannerImgFailed, setBannerImgFailed] = useState(false);

  const hasTestimonies = TESTIMONIES.length > 0;

  useEffect(() => {
    refreshScrollTriggers();
  }, [showSubmitForm, previewSubmitted]);

  const handleNext = () => {
    if (!hasTestimonies) return;
    setActiveSlide((prev) => (prev + 1) % TESTIMONIES.length);
  };

  const handlePrev = () => {
    if (!hasTestimonies) return;
    setActiveSlide((prev) => (prev - 1 + TESTIMONIES.length) % TESTIMONIES.length);
  };

  const handlePreviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !testimonyText.trim()) {
      setFormError(
        t(
          'Please provide both your name and your testimony message.',
          'தயவுசெய்து உங்கள் பெயரையும் சாட்சியையும் உள்ளிடவும்.'
        )
      );
      return;
    }
    setFormError(null);
    setPreviewSubmitted(true);
  };

  return (
    <section
      id="testimonies"
      className="bg-white py-10 transition-colors duration-200 sm:py-14 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="text-center">
            <p className="font-tamil text-xs font-semibold tracking-[0.18em] text-[#154D99] uppercase dark:text-[#38BDF8]">
              {t('Faith & Praise Reports', 'விசுவாசம் & துதி அறிக்கைகள்')}
            </p>
            <h2 className="mt-2 font-tamil font-display text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-white">
              {t('Testimonies', 'சாட்சிகள்')}
            </h2>
            <GoldRule className="mx-auto mt-4" />
          </div>
        </Reveal>

        <Reveal delay={0.08} className="mt-10">
          <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="relative h-44 overflow-hidden bg-slate-900 sm:h-52">
              {!bannerImgFailed ? (
                <img
                  src="/src/assets/images/bible_study_scripture_1796273978287.jpg"
                  alt="Open Holy Bible illuminated by warm sanctuary lamp for faith testimonies"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setBannerImgFailed(true)}
                  className="h-full w-full object-cover object-center opacity-85"
                />
              ) : (
                <div className="h-full w-full bg-gradient-to-br from-slate-800 to-slate-950" />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 px-6 pb-5 text-white sm:px-10">
                <p className="font-tamil text-[11px] font-semibold tracking-[0.16em] text-[#38BDF8] uppercase">
                  {t('Words of Thanksgiving', 'நன்றியின் சாட்சிகள்')}
                </p>
                <p className="mt-0.5 font-tamil text-sm text-slate-200">
                  {t(
                    'Declaring the goodness and faithfulness of the Lord in our congregation.',
                    'சபையில் கர்த்தர் செய்த நன்மைகளையும் உண்மையையும் அறிவிக்கும் சாட்சிகள்.'
                  )}
                </p>
              </div>
            </div>

            <div className="p-8 sm:p-12">
            {hasTestimonies ? (
              <div className="text-center">
                <Quote
                  className="mx-auto h-8 w-8 text-[#154D99] dark:text-[#38BDF8]"
                  aria-hidden="true"
                />
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSlide}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <blockquote className="mx-auto mt-4 max-w-2xl font-display text-xl leading-relaxed font-semibold text-slate-900 sm:text-2xl dark:text-white">
                      “{TESTIMONIES[activeSlide].quote}”
                    </blockquote>
                    <p className="mt-5 text-sm font-semibold text-slate-700 dark:text-slate-200">
                      {TESTIMONIES[activeSlide].authorName} ·{' '}
                      <span className="font-normal text-slate-500 dark:text-slate-400">
                        {TESTIMONIES[activeSlide].location}
                      </span>
                    </p>
                  </motion.div>
                </AnimatePresence>

                {TESTIMONIES.length > 1 && (
                  <div className="mt-6 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous testimony"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next testimony"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="mx-auto max-w-2xl text-center">
                <Quote
                  className="mx-auto h-9 w-9 text-[#154D99] dark:text-[#38BDF8]"
                  aria-hidden="true"
                />
                <p className="mt-4 font-tamil font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {t(
                    '“Your testimony could encourage someone in faith.”',
                    '“உங்கள் சாட்சி மற்றொருவரின் விசுவாசத்தை ஊக்கப்படுத்தக்கூடும்.”'
                  )}
                </p>
                <p className="mt-3 font-tamil text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {t(
                    'Approved congregation testimonies will be curated and published here by church leadership. Use the submission structure below to share a praise report for pastoral review.',
                    'திருச்சபைத் தலைமையால் அங்கீகரிக்கப்பட்ட சபை மக்களின் சாட்சிகள் இங்கே வெளியிடப்படும். உங்கள் சாட்சியைப் பகிர கீழே உள்ள படிவத்தைப் பயன்படுத்தலாம்.'
                  )}
                </p>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => {
                      setShowSubmitForm((prev) => !prev);
                      setPreviewSubmitted(false);
                      setFormError(null);
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-2.5 font-tamil text-sm font-semibold text-slate-800 transition-all duration-200 ease-editorial hover:border-[#154D99] hover:bg-[#154D99] hover:text-white active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  >
                    {showSubmitForm
                      ? t('Close Testimony Form', 'படிவத்தை மூடு')
                      : t('Share Your Testimony', 'உங்கள் சாட்சியைப் பகிரவும்')}
                  </button>
                </div>
              </div>
            )}

            <AnimatePresence>
              {showSubmitForm && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="mx-auto mt-8 max-w-xl border-t border-slate-200 pt-8 dark:border-slate-800">
                    {previewSubmitted ? (
                      <div
                        role="status"
                        className="rounded-2xl border border-sky-200 bg-sky-50/70 p-6 text-center dark:border-sky-900/50 dark:bg-slate-800"
                      >
                        <CheckCircle2
                          className="mx-auto h-8 w-8 text-[#154D99] dark:text-[#38BDF8]"
                          aria-hidden="true"
                        />
                        <h3 className="mt-3 font-tamil font-display text-xl font-bold text-slate-900 dark:text-white">
                          {t('Testimony Draft Validated', 'சாட்சி வரைவு சரிபார்க்கப்பட்டது')}
                        </h3>
                        <p className="mt-2 font-tamil text-sm text-slate-600 dark:text-slate-300">
                          {t(
                            'Your testimony has been validated locally. Once connected to the church publishing backend, testimonies are sent for pastoral review prior to appearing on the website.',
                            'உங்கள் சாட்சி சரிபார்க்கப்பட்டது. திருச்சபையின் அதிகாரப்பூர்வ சேவையகத்துடன் இணைக்கப்பட்ட பிறகு இது ஆயர்களின் பார்வைக்கு அனுப்பப்படும்.'
                          )}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setAuthorName('');
                            setTestimonyText('');
                            setPreviewSubmitted(false);
                          }}
                          className="mt-4 font-tamil text-xs font-semibold text-[#154D99] underline dark:text-[#38BDF8]"
                        >
                          {t('Draft another testimony', 'மற்றொரு சாட்சியை எழுத')}
                        </button>
                      </div>
                    ) : (
                      <form onSubmit={handlePreviewSubmit} noValidate className="space-y-4">
                        <div>
                          <label
                            htmlFor="testimony-name"
                            className="block font-tamil text-xs font-semibold tracking-wider text-slate-700 uppercase dark:text-slate-300"
                          >
                            {t('Your Name', 'உங்கள் பெயர்')}
                          </label>
                          <input
                            id="testimony-name"
                            type="text"
                            value={authorName}
                            onChange={(e) => setAuthorName(e.target.value)}
                            placeholder={t('Enter your name', 'உங்கள் பெயரை உள்ளிடவும்')}
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 font-tamil text-sm text-slate-900 transition-colors focus:border-[#154D99] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="testimony-message"
                            className="block font-tamil text-xs font-semibold tracking-wider text-slate-700 uppercase dark:text-slate-300"
                          >
                            {t('Testimony', 'சாட்சி')}
                          </label>
                          <textarea
                            id="testimony-message"
                            rows={4}
                            value={testimonyText}
                            onChange={(e) => setTestimonyText(e.target.value)}
                            placeholder={t(
                              'Share what God has done in your life...',
                              'தேவன் உங்கள் வாழ்வில் செய்த நன்மைகளைப் பகிரவும்...'
                            )}
                            className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 font-tamil text-sm text-slate-900 transition-colors focus:border-[#154D99] focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                          />
                        </div>
                        {formError && (
                          <p role="alert" className="font-tamil text-xs font-medium text-rose-600 dark:text-rose-400">
                            {formError}
                          </p>
                        )}
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="font-tamil text-xs text-slate-500 dark:text-slate-400">
                            {t(
                              'Reviewed by church leadership before publishing.',
                              'வெளியிடுவதற்கு முன் திருச்சபைத் தலைமையால் சரிபார்க்கப்படும்.'
                            )}
                          </span>
                          <button
                            type="submit"
                            className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#154D99] px-6 py-2.5 font-tamil text-sm font-semibold text-white transition-all duration-200 ease-editorial hover:bg-[#0F3A75] active:scale-[0.98]"
                          >
                            {t('Submit for Review', 'சரிபார்ப்பிற்கு அனுப்புக')}
                          </button>
                        </div>
                      </form>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
