import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Images,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useNavigation } from '../context/NavigationContext';
import {
  GALLERY_PHOTOS,
  type GalleryCategory,
  type GalleryPhotoItem,
} from '../data/churchData';
import {
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
  refreshScrollTriggers,
} from '../lib/gsapConfig';
import { GoldRule, Reveal } from './Reveal';

const GALLERY_CATEGORIES: Array<{
  id: GalleryCategory;
  en: string;
  ta: string;
}> = [
  { id: 'All', en: 'All Photos', ta: 'அனைத்துப் படங்கள்' },
  {
    id: 'Worship & Congregation',
    en: 'Worship & Congregation',
    ta: 'ஆராதனை & சபை',
  },
  { id: 'Kingdom Kids & VBS', en: 'Kingdom Kids & VBS', ta: 'சிறுவர் & வி.பி.எஸ்' },
  { id: 'Ministries & Flyers', en: 'Ministries & Flyers', ta: 'ஊழிய அறிவிப்புகள்' },
  { id: 'Outreach & Branch', en: 'Outreach & Branch', ta: 'நலத்திட்டம் & கிளை' },
];

export function GallerySection({ compact = false }: { compact?: boolean }) {
  const { lang, t } = useLanguage();
  const { navigateTo } = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [isPaused, setIsPaused] = useState(false);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxPhoto, setLightboxPhoto] = useState<GalleryPhotoItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [reducedMotion, setReducedMotion] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  const filteredPhotos =
    selectedCategory === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === selectedCategory);

  const loopedPhotos =
    filteredPhotos.length > 0 ? [...filteredPhotos, ...filteredPhotos] : [];

  useEffect(() => {
    setReducedMotion(prefersReducedMotion());
  }, []);

  useEffect(() => {
    setActiveIndex(0);
    refreshScrollTriggers();
  }, [selectedCategory]);

  // Continuous smooth Left -> Right GSAP marquee animation
  useEffect(() => {
    const trackEl = trackRef.current;
    if (!trackEl || reducedMotion || filteredPhotos.length <= 1) {
      if (tweenRef.current) {
        tweenRef.current.kill();
        tweenRef.current = null;
      }
      return;
    }

    ensureGsapRegistered();

    const durationSeconds = Math.max(24, filteredPhotos.length * 4.2);

    const ctx = gsap.context(() => {
      const tween = gsap.fromTo(
        trackEl,
        { xPercent: -50 },
        {
          xPercent: 0,
          duration: durationSeconds,
          ease: 'none',
          repeat: -1,
        }
      );
      tweenRef.current = tween;
    }, trackRef);

    return () => {
      tweenRef.current?.kill();
      tweenRef.current = null;
      ctx.revert();
    };
  }, [filteredPhotos.length, selectedCategory, reducedMotion]);

  useEffect(() => {
    const tween = tweenRef.current;
    if (!tween) return;
    if (isPaused || hoverPaused || lightboxPhoto) {
      tween.pause();
    } else {
      tween.play();
    }
  }, [isPaused, hoverPaused, lightboxPhoto]);

  useEffect(() => {
    if (!lightboxPhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxPhoto(null);
      } else if (e.key === 'ArrowRight') {
        const idx = filteredPhotos.findIndex((p) => p.id === lightboxPhoto.id);
        if (idx >= 0) {
          setLightboxPhoto(filteredPhotos[(idx + 1) % filteredPhotos.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = filteredPhotos.findIndex((p) => p.id === lightboxPhoto.id);
        if (idx >= 0) {
          setLightboxPhoto(
            filteredPhotos[(idx - 1 + filteredPhotos.length) % filteredPhotos.length]
          );
        }
      }
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightboxPhoto, filteredPhotos]);

  const handleStep = (direction: 'prev' | 'next') => {
    if (filteredPhotos.length === 0) return;
    const nextIdx =
      direction === 'next'
        ? (activeIndex + 1) % filteredPhotos.length
        : (activeIndex - 1 + filteredPhotos.length) % filteredPhotos.length;
    setActiveIndex(nextIdx);

    const tween = tweenRef.current;
    if (tween) {
      const stepDelta = 1 / filteredPhotos.length;
      const currentProgress = tween.progress();
      const targetProgress =
        direction === 'next'
          ? (currentProgress + stepDelta) % 1
          : (currentProgress - stepDelta + 1) % 1;
      gsap.to(tween, {
        progress: targetProgress,
        duration: 0.45,
        ease: 'power2.out',
      });
    }
  };

  const lightboxIndex = lightboxPhoto
    ? filteredPhotos.findIndex((p) => p.id === lightboxPhoto.id)
    : -1;

  return (
    <section
      id="gallery"
      className={`border-t border-slate-200/80 transition-colors duration-200 dark:border-slate-800 ${
        compact
          ? 'bg-white py-12 sm:py-14 dark:bg-[#0B1120]'
          : 'bg-slate-50/70 py-10 sm:py-14 dark:bg-[#0F172A]'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-tamil text-xs font-semibold tracking-[0.18em] text-[#154D99] uppercase dark:text-[#38BDF8]">
                {t('Fellowship Moments & Memories', 'திருச்சபை ஐக்கிய நிகழ்வுகள்')}
              </p>
              <h2 className="mt-1.5 font-tamil font-display text-2xl font-bold tracking-tight text-slate-900 [text-wrap:balance] sm:text-3xl dark:text-white">
                {t('Church Photo Gallery', 'திருச்சபை புகைப்படத் தொகுப்பு')}
              </h2>
              <GoldRule className="mt-3" />
              {!compact && (
                <p className="mt-3 font-tamil text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {t(
                    'Moments of sanctuary worship, Kingdom Kids VBS, caring outreach, and ministry announcements sliding across our gallery. Click any photo to expand.',
                    'ஆலய ஆராதனை, கிங்டம் கிட்ஸ் வி.பி.எஸ், அக்கறை ஊழியம் மற்றும் திருச்சபை நிகழ்வுகளின் தொகுப்பு. படத்தை அழுத்திப் பெரிதாகப் பார்க்கலாம்.'
                  )}
                </p>
              )}
            </div>

            {/* Interactive Slider Controls */}
            <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
              <span className="mr-1 font-mono text-xs font-semibold tabular-nums text-slate-500 dark:text-slate-400">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(filteredPhotos.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={() => handleStep('prev')}
                aria-label={t('Previous gallery photo', 'முந்தைய புகைப்படம்')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#38BDF8]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleStep('next')}
                aria-label={t('Next gallery photo', 'அடுத்த புகைப்படம்')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#38BDF8]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
              {!reducedMotion && (
                <button
                  type="button"
                  onClick={() => setIsPaused((prev) => !prev)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-tamil text-xs font-semibold text-slate-700 transition-colors hover:border-[#154D99] hover:text-[#154D99] whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#38BDF8]"
                >
                  {isPaused ? (
                    <>
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>{t('Resume', 'தொடரவும்')}</span>
                    </>
                  ) : (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t('Pause', 'நிறுத்தவும்')}</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </Reveal>

        {/* Category Filter Segmented Bar */}
        {!compact && (
          <div
            role="tablist"
            aria-label={t('Filter gallery photos by category', 'புகைப்படத் தொகுப்பை வகைப்படுத்தவும்')}
            className="mt-6 flex flex-wrap gap-2"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`min-h-[36px] rounded-full px-3.5 py-1.5 font-tamil text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#154D99] text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-[#38BDF8]'
                  }`}
                >
                  {lang === 'ta' ? cat.ta : cat.en}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Left-to-Right Sliding Gallery Viewport */}
      <div
        className="relative mt-8 overflow-hidden"
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-gradient-to-r to-transparent sm:block ${
            compact
              ? 'from-white dark:from-[#0B1120]'
              : 'from-slate-50 dark:from-[#0F172A]'
          }`}
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-gradient-to-l to-transparent sm:block ${
            compact
              ? 'from-white dark:from-[#0B1120]'
              : 'from-slate-50 dark:from-[#0F172A]'
          }`}
        />

        {reducedMotion ? (
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3 lg:px-8">
            {filteredPhotos.map((photo) => (
              <GalleryCard
                key={photo.id}
                photo={photo}
                failed={Boolean(failedImages[photo.id])}
                onError={() =>
                  setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                }
                onSelect={() => setLightboxPhoto(photo)}
              />
            ))}
          </div>
        ) : (
          <div
            ref={trackRef}
            className="flex w-max items-stretch will-change-transform"
          >
            {loopedPhotos.map((photo, index) => (
              <div
                key={`${photo.id}-${index}`}
                className="w-[290px] shrink-0 px-2.5 sm:w-[340px] lg:w-[380px]"
              >
                <GalleryCard
                  photo={photo}
                  failed={Boolean(failedImages[photo.id])}
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [photo.id]: true }))
                  }
                  onSelect={() => setLightboxPhoto(photo)}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Compact Quick-Jump Strip */}
      <div className="mx-auto mt-6 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200/80 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
          <p className="font-tamil">
            {hoverPaused || isPaused
              ? t(
                  'Gallery paused for closer viewing · Click any card to inspect full frame',
                  'பார்க்க வசதியாக நிறுத்தப்பட்டுள்ளது · முழுமையாகப் பார்க்க படத்தை அழுத்தவும்'
                )
              : t(
                  'Streaming smoothly left to right · Hover or click any card to view full details',
                  'இடமிருந்து வலமாகத் தொடர்ச்சியாக நகர்கிறது · முழுமையாகப் பார்க்க படத்தை அழுத்தவும்'
                )}
          </p>
          <div className="flex items-center gap-4">
            {filteredPhotos[activeIndex] && (
              <button
                type="button"
                onClick={() => setLightboxPhoto(filteredPhotos[activeIndex])}
                className="hidden shrink-0 items-center gap-1.5 font-tamil font-semibold text-slate-600 transition-colors hover:text-[#154D99] sm:inline-flex whitespace-nowrap dark:text-slate-300 dark:hover:text-[#38BDF8]"
              >
                <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('Open Highlighted Photo', 'முழுத் திரையில் காண்க')}</span>
              </button>
            )}
            {compact && (
              <button
                type="button"
                onClick={() => navigateTo('gallery')}
                className="inline-flex shrink-0 items-center gap-1.5 font-tamil font-semibold text-[#154D99] transition-colors hover:text-[#0F3A75] whitespace-nowrap dark:text-[#38BDF8]"
              >
                <span>{t('View Full Gallery', 'முழுத் தொகுப்பைக் காண்க')}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Interactive Full-Screen Photo Lightbox Modal */}
      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-lightbox-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl overflow-hidden rounded-3xl border border-slate-200 bg-white text-slate-900 shadow-2xl dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            >
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="min-w-0">
                  <p className="font-tamil text-[11px] font-semibold tracking-[0.16em] text-[#154D99] uppercase dark:text-[#38BDF8]">
                    {lightboxPhoto.category} ·{' '}
                    <span className="tabular-nums">
                      {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                      {String(filteredPhotos.length).padStart(2, '0')}
                    </span>
                  </p>
                  <h3
                    id="gallery-lightbox-title"
                    className="truncate font-display text-lg font-bold sm:text-xl"
                  >
                    {lang === 'ta' ? lightboxPhoto.titleTa : lightboxPhoto.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxPhoto(null)}
                  aria-label={t('Close photo viewer', 'மூடுக')}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="relative flex max-h-[68vh] items-center justify-center bg-slate-950 p-3 sm:p-5">
                <img
                  src={lightboxPhoto.src}
                  alt={lightboxPhoto.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-[62vh] w-auto max-w-full rounded-xl object-contain shadow-lg"
                />

                {filteredPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxPhoto(
                          filteredPhotos[
                            (lightboxIndex - 1 + filteredPhotos.length) %
                              filteredPhotos.length
                          ]
                        )
                      }
                      aria-label={t('Previous photo', 'முந்தைய படம்')}
                      className="absolute top-1/2 left-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-slate-900/60 text-white backdrop-blur-md transition-colors hover:bg-[#154D99]"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxPhoto(
                          filteredPhotos[(lightboxIndex + 1) % filteredPhotos.length]
                        )
                      }
                      aria-label={t('Next photo', 'அடுத்த படம்')}
                      className="absolute top-1/2 right-3 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-slate-900/60 text-white backdrop-blur-md transition-colors hover:bg-[#154D99]"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col justify-between gap-3 px-6 py-4 sm:flex-row sm:items-center">
                <p className="font-tamil text-sm text-slate-700 dark:text-slate-300">
                  {lang === 'ta' ? lightboxPhoto.captionTa : lightboxPhoto.caption}
                </p>
                <span className="shrink-0 font-tamil text-xs text-slate-500 dark:text-slate-400">
                  {t('Hebron Castle Church · Chennai', 'Hebron Castle Church · சென்னை')}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function GalleryCard({
  photo,
  failed,
  onError,
  onSelect,
}: {
  photo: GalleryPhotoItem;
  failed: boolean;
  onError: () => void;
  onSelect: () => void;
}) {
  const { lang } = useLanguage();

  return (
    <button
      type="button"
      onClick={onSelect}
      className="group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white text-left shadow-sm transition-all duration-200 ease-editorial hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-[#154D99] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700"
    >
      <div
        className={`relative aspect-[4/3] w-full overflow-hidden ${
          photo.isPosterGraphic
            ? 'bg-slate-50 dark:bg-slate-800'
            : 'bg-slate-900'
        }`}
      >
        {!failed ? (
          <img
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={onError}
            className={`h-full w-full transition-transform duration-500 ease-editorial group-hover:scale-[1.04] ${
              photo.isPosterGraphic ? 'object-contain p-1.5' : 'object-cover object-center'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-[#154D99]">
            <Images className="h-8 w-8" aria-hidden="true" />
            <span className="mt-2 font-display text-sm font-semibold">{photo.title}</span>
          </div>
        )}
        <span
          aria-hidden="true"
          className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/50 bg-slate-900/60 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
        >
          <Expand className="h-3.5 w-3.5" />
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <p className="text-[11px] font-semibold tracking-wider text-[#154D99] uppercase dark:text-[#38BDF8]">
            {photo.category}
          </p>
          <h3 className="mt-1 line-clamp-1 font-display text-base font-bold text-slate-900 sm:text-lg dark:text-white">
            {lang === 'ta' ? photo.titleTa : photo.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 font-tamil text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {lang === 'ta' ? photo.captionTa : photo.caption}
          </p>
        </div>
      </div>
    </button>
  );
}
