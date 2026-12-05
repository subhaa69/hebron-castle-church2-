import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Church,
  Copy,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useNavigation } from '../context/NavigationContext';
import { CHURCH_INFO, HERO_SLIDES } from '../data/churchData';
import {
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
} from '../lib/gsapConfig';

interface HeroProps {
  onOpenVisitModal?: () => void;
}

const FULL_VERSE_EN =
  'All these men of war, who could keep ranks, came to Hebron with a loyal heart, to make David king over all Israel. — 1 Chronicles 12:38';
const FULL_VERSE_TA =
  'போருக்கு அணிவகுத்து நிற்கத்தக்க அந்த யுத்த வீரரெல்லாரும் தாவீதை இஸ்ரவேலின் மேல் ராஜாவாக்க உத்தம இருதயத்தோடு எபிரோனுக்கு வந்தார்கள். — 1 நாளாகமம் 12:38';

const SLIDE_INTERVAL_MS = 5200;

export function Hero({ onOpenVisitModal }: HeroProps) {
  const { lang, t } = useLanguage();
  const { navigateTo } = useNavigation();
  const [activeSlide, setActiveSlide] = useState(0);
  const [slideDirection, setSlideDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});
  const [verseModalOpen, setVerseModalOpen] = useState(false);
  const [copiedVerse, setCopiedVerse] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const heroIdentityRef = useRef<HTMLDivElement | null>(null);
  const bannerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
  }, []);

  useEffect(() => {
    if (reducedMotion || isPaused || verseModalOpen || HERO_SLIDES.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      setSlideDirection(1);
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [reducedMotion, isPaused, verseModalOpen]);

  useEffect(() => {
    if (!verseModalOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setVerseModalOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [verseModalOpen]);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    ensureGsapRegistered();

    const heroCtx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: 'power3.out', clearProps: 'transform,opacity' },
      });

      tl.fromTo(
        '[data-hero-showcase]',
        { opacity: 0, y: 14, scale: 0.99 },
        { opacity: 1, y: 0, scale: 1, duration: 0.55 },
        0.04
      ).fromTo(
        '[data-hero-cta]',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.06 },
        0.18
      );
    }, heroIdentityRef);

    const bannerCtx = gsap.context(() => {
      if (!bannerRef.current) return;
      gsap.fromTo(
        bannerRef.current,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: bannerRef.current,
            start: 'top 90%',
            once: true,
          },
        }
      );
    }, bannerRef);

    return () => {
      heroCtx.revert();
      bannerCtx.revert();
    };
  }, []);

  const totalSlides = HERO_SLIDES.length;
  const prevIndex = (activeSlide - 1 + totalSlides) % totalSlides;
  const nextIndex = (activeSlide + 1) % totalSlides;

  const prevSlide = HERO_SLIDES[prevIndex];
  const currentSlide = HERO_SLIDES[activeSlide] ?? HERO_SLIDES[0];
  const nextSlide = HERO_SLIDES[nextIndex];

  const handlePrevSlide = () => {
    setSlideDirection(-1);
    setActiveSlide(prevIndex);
  };

  const handleNextSlide = () => {
    setSlideDirection(1);
    setActiveSlide(nextIndex);
  };

  const handleGoToSlide = (index: number) => {
    setSlideDirection(index >= activeSlide ? 1 : -1);
    setActiveSlide(index);
  };

  const handleCopyVerse = async () => {
    try {
      await navigator.clipboard.writeText(lang === 'ta' ? FULL_VERSE_TA : FULL_VERSE_EN);
      setCopiedVerse(true);
      setTimeout(() => setCopiedVerse(false), 2200);
    } catch {
      setCopiedVerse(false);
    }
  };

  return (
    <section
      id="home"
      ref={heroIdentityRef}
      className="overflow-hidden bg-white pt-5 pb-9 transition-colors duration-200 sm:pt-6 sm:pb-10 dark:bg-[#0B1120]"
    >
      <h1 className="sr-only">{CHURCH_INFO.name}</h1>
      {/* Compact Panoramic 3-Frame Peek Coverflow Showcase */}
      <div data-hero-showcase className="relative mx-auto w-full max-w-[1560px]">
        <div className="relative flex items-center justify-center gap-3 px-3 sm:gap-5 sm:px-6 lg:gap-7">
          {/* Left Frosted Peek Frame */}
          <button
            type="button"
            onClick={handlePrevSlide}
            aria-label={t('View previous photo', 'முந்தைய படத்தைக் காண்க')}
            className="group relative hidden h-[270px] w-[14%] shrink-0 overflow-hidden rounded-[20px] bg-slate-100 transition-opacity duration-300 md:block lg:h-[390px] xl:h-[420px] dark:bg-slate-900"
          >
            {!failedSlides[`peek-prev-${prevSlide.id}`] ? (
              <img
                src={prevSlide.src}
                alt={prevSlide.alt}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedSlides((prev) => ({
                    ...prev,
                    [`peek-prev-${prevSlide.id}`]: true,
                  }))
                }
                className="h-full w-full object-cover object-center opacity-50 transition-transform duration-500 ease-editorial group-hover:scale-105 group-hover:opacity-70"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-slate-100 dark:bg-slate-900">
                <Church className="h-8 w-8 text-sky-400/40" aria-hidden="true" />
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-white/85 via-white/40 to-transparent dark:from-[#0B1120]/85 dark:via-[#0B1120]/45"
            />
          </button>

          {/* Center Vivid Sanctuary Showcase Card */}
          <div className="relative aspect-[16/9] w-full max-w-[980px] shrink-0 overflow-hidden rounded-[22px] bg-slate-900 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.2)] md:aspect-auto md:h-[300px] md:w-[70%] lg:h-[410px] xl:h-[440px] dark:shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)]">
            <AnimatePresence initial={false} custom={slideDirection}>
              <motion.div
                key={currentSlide.id}
                custom={slideDirection}
                initial={
                  reducedMotion
                    ? { opacity: 0.4 }
                    : { x: slideDirection > 0 ? '100%' : '-100%', opacity: 0.8 }
                }
                animate={reducedMotion ? { opacity: 1 } : { x: '0%', opacity: 1 }}
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { x: slideDirection > 0 ? '-100%' : '100%', opacity: 0.8 }
                }
                transition={{
                  duration: reducedMotion ? 0.15 : 0.7,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-0 h-full w-full"
              >
                {!failedSlides[currentSlide.id] ? (
                  <img
                    src={currentSlide.src}
                    alt={currentSlide.alt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedSlides((prev) => ({ ...prev, [currentSlide.id]: true }))
                    }
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900">
                    <Church className="h-20 w-20 text-sky-400/30" aria-hidden="true" />
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/65 via-slate-950/20 to-transparent"
                />
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={handlePrevSlide}
              aria-label={t('Previous sanctuary photo', 'முந்தைய ஆலயப் படம்')}
              className="absolute top-1/2 left-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-slate-900/25 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-slate-900/50 sm:left-4"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNextSlide}
              aria-label={t('Next sanctuary photo', 'அடுத்த ஆலயப் படம்')}
              className="absolute top-1/2 right-3 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/40 bg-slate-900/25 text-white backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-slate-900/50 sm:right-4"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-4 px-5 py-3.5 sm:px-6 sm:py-4">
              <p className="font-tamil text-xs font-medium tracking-wide text-white/95 drop-shadow sm:text-sm">
                {lang === 'ta' ? currentSlide.captionTa : currentSlide.caption}
              </p>

              <div className="flex items-center gap-2">
                <div
                  role="tablist"
                  aria-label={t('Choose sanctuary slide', 'ஆலயப் படத்தைத் தேர்ந்தெடுக்கவும்')}
                  className="flex items-center gap-1.5"
                >
                  {HERO_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeSlide;
                    return (
                      <button
                        key={slide.id}
                        role="tab"
                        type="button"
                        aria-selected={isActive}
                        aria-label={`${idx + 1}. ${slide.caption}`}
                        onClick={() => handleGoToSlide(idx)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          isActive
                            ? 'w-6 bg-white shadow-sm'
                            : 'w-2 bg-white/45 hover:bg-white/80'
                        }`}
                      />
                    );
                  })}
                </div>

                {!reducedMotion && (
                  <button
                    type="button"
                    onClick={() => setIsPaused((prev) => !prev)}
                    aria-label={
                      isPaused
                        ? t('Play slideshow', 'பட மாற்றத்தைத் தொடரவும்')
                        : t('Pause slideshow', 'பட மாற்றத்தை நிறுத்தவும்')
                    }
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/35 bg-slate-900/30 text-white backdrop-blur-sm transition-colors hover:bg-slate-900/55"
                  >
                    {isPaused ? (
                      <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                    ) : (
                      <Pause className="h-3 w-3" aria-hidden="true" />
                    )}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Right Frosted Peek Frame */}
          <button
            type="button"
            onClick={handleNextSlide}
            aria-label={t('View next photo', 'அடுத்த படத்தைக் காண்க')}
            className="group relative hidden h-[270px] w-[14%] shrink-0 overflow-hidden rounded-[20px] bg-slate-100 transition-opacity duration-300 md:block lg:h-[390px] xl:h-[420px] dark:bg-slate-900"
          >
            {!failedSlides[`peek-next-${nextSlide.id}`] ? (
              <img
                src={nextSlide.src}
                alt={nextSlide.alt}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedSlides((prev) => ({
                    ...prev,
                    [`peek-next-${nextSlide.id}`]: true,
                  }))
                }
                className="h-full w-full object-cover object-center opacity-50 transition-transform duration-500 ease-editorial group-hover:scale-105 group-hover:opacity-70"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-slate-100 dark:bg-slate-900">
                <Church className="h-8 w-8 text-sky-400/40" aria-hidden="true" />
              </div>
            )}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-l from-white/85 via-white/40 to-transparent dark:from-[#0B1120]/85 dark:via-[#0B1120]/45"
            />
          </button>
        </div>
      </div>

      {/* Aligned Action Strip */}
      <div className="mx-auto mt-6 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
          <button
            data-hero-cta
            type="button"
            onClick={() => navigateTo('services')}
            className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#154D99] px-6 py-2.5 font-tamil text-sm font-semibold text-white shadow-sm shadow-blue-900/20 transition-all duration-200 ease-editorial hover:bg-[#0F3A75] active:scale-[0.98] whitespace-nowrap"
          >
            {t('Join Our Worship', 'ஆராதனையில் இணையுங்கள்')}
          </button>
          <button
            data-hero-cta
            type="button"
            onClick={() => navigateTo('prayer-request')}
            className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-2.5 font-tamil text-sm font-semibold text-slate-800 transition-all duration-200 ease-editorial hover:border-[#154D99] hover:text-[#154D99] active:scale-[0.98] whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
          >
            {t('Submit Prayer Request', 'ஜெப விண்ணப்பம் சமர்ப்பிக்கவும்')}
          </button>
          {onOpenVisitModal && (
            <button
              data-hero-cta
              type="button"
              onClick={onOpenVisitModal}
              className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-slate-100 px-5 py-2.5 font-tamil text-sm font-semibold text-slate-700 transition-all duration-200 ease-editorial hover:bg-sky-50 hover:text-[#154D99] active:scale-[0.98] whitespace-nowrap dark:bg-slate-800/80 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-[#38BDF8]"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>{t('Plan a Visit', 'வருகையைத் திட்டமிடுங்கள்')}</span>
            </button>
          )}
        </div>
      </div>

      {/* Compact Horizontal Scripture Motto Card */}
      <div id="motto-banner" className="mx-auto mt-6 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={bannerRef}
          className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-slate-200/90 bg-slate-50/90 px-6 py-6 sm:px-8 lg:grid-cols-12 dark:border-slate-800 dark:bg-slate-900/80"
        >
          <div className="lg:col-span-4">
            <p className="font-tamil text-[11px] font-semibold tracking-[0.16em] text-[#154D99] uppercase dark:text-[#38BDF8]">
              {t('Church Foundation', 'திருச்சபை அஸ்திபாரம்')}
            </p>
            <h2 className="mt-1 font-tamil font-display text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-white">
              {t('Faith, Worship & Loyal Fellowship', 'விசுவாசம், ஆராதனை & உத்தம ஐக்கியம்')}
            </h2>
          </div>

          <div className="border-t border-slate-200 pt-4 lg:col-span-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8 dark:border-slate-800">
            <blockquote className="font-tamil font-display text-base leading-snug font-semibold text-slate-900 sm:text-lg dark:text-white">
              {lang === 'ta'
                ? '“போருக்கு அணிவகுத்து நிற்கத்தக்க அந்த யுத்த வீரரெல்லாரும் தாவீதை இஸ்ரவேலின் மேல் ராஜாவாக்க உத்தம இருதயத்தோடு எபிரோனுக்கு வந்தார்கள்.”'
                : '“All these men of war, who could keep ranks, came to Hebron with a loyal heart, to make David king over all Israel.”'}
            </blockquote>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2 text-slate-500 dark:text-slate-400">
                <span className="font-tamil font-semibold tracking-wider text-[#154D99] uppercase dark:text-[#38BDF8]">
                  {lang === 'ta' ? CHURCH_INFO.mottoReferenceTa : CHURCH_INFO.mottoReference}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-tamil">
                  {t('Hebron Castle Church · Chennai', 'Hebron Castle Church · சென்னை')}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setVerseModalOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1 font-tamil text-xs font-semibold text-slate-700 transition-colors hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('Read Motto Reflection', 'வசன விளக்கம்')}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Scripture Motto Pop-Up Modal */}
      <AnimatePresence>
        {verseModalOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="verse-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setVerseModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-slate-950/60">
                <div>
                  <p className="font-tamil text-[11px] font-semibold tracking-[0.16em] text-[#154D99] uppercase dark:text-[#38BDF8]">
                    {t('Church Motto Scripture', 'திருச்சபை ஆதார வசனம்')}
                  </p>
                  <h3
                    id="verse-modal-title"
                    className="font-tamil font-display text-xl font-bold text-slate-900 dark:text-white"
                  >
                    {lang === 'ta' ? CHURCH_INFO.mottoReferenceTa : CHURCH_INFO.mottoReference}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setVerseModalOpen(false)}
                  aria-label="Close scripture reflection"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 sm:p-7">
                <blockquote className="rounded-2xl border border-slate-200 bg-slate-50 p-5 font-tamil font-display text-lg leading-relaxed font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-800/60 dark:text-white">
                  {lang === 'ta'
                    ? '“போருக்கு அணிவகுத்து நிற்கத்தக்க அந்த யுத்த வீரரெல்லாரும் தாவீதை இஸ்ரவேலின் மேல் ராஜாவாக்க உத்தம இருதயத்தோடு எபிரோனுக்கு வந்தார்கள்.”'
                    : '“All these men of war, who could keep ranks, came to Hebron with a loyal heart, to make David king over all Israel.”'}
                </blockquote>

                <p className="mt-4 font-tamil text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {t(
                    `This verse forms the spiritual motto of ${CHURCH_INFO.shortName} — calling believers to gather in unity, faithfulness, and wholehearted devotion to the Lord.`,
                    `இந்த வேத வசனமே ${CHURCH_INFO.shortName}-ன் ஆவிக்குரிய இலக்காகும் — விசுவாசிகள் ஒருமனதோடும் உண்மையோடும் முழு இருதயத்தோடும் ஆண்டவரைச் சேவிக்க அழைக்கிறது.`
                  )}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={handleCopyVerse}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 font-tamil text-xs font-semibold text-slate-700 transition-colors hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {copiedVerse ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#154D99]" aria-hidden="true" />
                        <span>{t('Verse Copied', 'வசனம் நகலெடுக்கப்பட்டது')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t('Copy Scripture', 'வசனத்தை நகலெடு')}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setVerseModalOpen(false);
                      navigateTo('prayer-request');
                    }}
                    className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#154D99] px-5 py-2 font-tamil text-xs font-semibold text-white transition-colors hover:bg-[#0F3A75]"
                  >
                    {t('Enter Prayer Altar', 'ஜெப பலிபீடத்திற்குச் செல்லவும்')}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
