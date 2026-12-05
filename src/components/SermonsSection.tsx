import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Play, Share2, Video } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SERMONS, type SermonItem } from '../data/churchData';
import {
  ensureGsapRegistered,
  gsap,
  prefersReducedMotion,
} from '../lib/gsapConfig';
import type { ActiveVideo } from './VideoModal';
import { GoldRule, Reveal, RevealMedia, StaggerGrid } from './Reveal';

interface SermonsSectionProps {
  onSelectVideo: (video: ActiveVideo) => void;
}

const SERMON_FALLBACK_PHOTO = '/assets/aistudio/IMG-20220423-WA0011_338080d1.jpg';

function SermonThumbnail({
  youtubeId,
  alt,
}: {
  youtubeId: string;
  alt: string;
}) {
  const [tier, setTier] = useState<'maxres' | 'hq' | 'local' | 'icon'>('maxres');

  useEffect(() => {
    setTier('maxres');
  }, [youtubeId]);

  if (tier === 'icon') {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 p-6 text-center text-white">
        <Video className="h-10 w-10 text-[#38BDF8]" aria-hidden="true" />
        <p className="mt-2 font-display text-sm font-medium text-slate-100">
          Hebron Castle Church Broadcast
        </p>
      </div>
    );
  }

  const src =
    tier === 'maxres'
      ? `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`
      : tier === 'hq'
        ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`
        : SERMON_FALLBACK_PHOTO;

  const advanceTier = () => {
    setTier((prev) =>
      prev === 'maxres' ? 'hq' : prev === 'hq' ? 'local' : 'icon'
    );
  };

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={advanceTier}
      onLoad={(e) => {
        if (tier !== 'local' && e.currentTarget.naturalWidth <= 120) {
          advanceTier();
        }
      }}
      className="h-full w-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.04]"
    />
  );
}

export function SermonsSection({ onSelectVideo }: SermonsSectionProps) {
  const { lang, t } = useLanguage();
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [inlinePlay, setInlinePlay] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const featuredMediaRef = useRef<HTMLDivElement | null>(null);

  const featuredSermon = SERMONS[featuredIndex];

  useEffect(() => {
    const mediaEl = featuredMediaRef.current;
    if (!mediaEl || prefersReducedMotion()) return;

    ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        mediaEl,
        { scale: 1.03, opacity: 0.85 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }, featuredMediaRef);

    return () => ctx.revert();
  }, [featuredIndex]);

  const sermonPlaylist: ActiveVideo[] = SERMONS.map((s) => ({
    youtubeId: s.youtubeId,
    title: lang === 'ta' ? s.labelTa : s.label,
    subtitle: t('Hebron Castle Church · Sermon Archive', 'Hebron Castle Church · தேவ செய்திகள்'),
    externalUrl: s.url,
  }));

  const handleWatchModal = (sermon: SermonItem) => {
    onSelectVideo({
      youtubeId: sermon.youtubeId,
      title: lang === 'ta' ? sermon.labelTa : sermon.label,
      subtitle: t('Hebron Castle Church · Sermon Archive', 'Hebron Castle Church · தேவ செய்திகள்'),
      externalUrl: sermon.url,
      playlist: sermonPlaylist,
    });
  };

  const handleSelectFeatured = (index: number) => {
    setFeaturedIndex(index);
    setInlinePlay(true);
  };

  const handleShare = async (sermon: SermonItem) => {
    try {
      await navigator.clipboard.writeText(sermon.url);
      setCopiedId(sermon.id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="sermons"
      className="bg-white py-10 transition-colors duration-200 sm:py-14 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-tamil text-xs font-semibold tracking-[0.18em] text-[#154D99] uppercase dark:text-[#38BDF8]">
                {t('Sanctuary Broadcasts', 'ஆலய ஒளிபரப்புகள்')}
              </p>
              <h2 className="mt-2 font-tamil font-display text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-white">
                {t('Sermons & Word Ministry', 'தேவ செய்திகள் & திருவசன ஊழியம்')}
              </h2>
              <GoldRule className="mt-4" />
              <p className="mt-4 font-tamil text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {t(
                  'Watch recent messages directly in the featured sanctuary player or select any sermon below.',
                  'சமீபத்திய தேவ செய்திகளை இங்கே நேரடியாகக் காணலாம் அல்லது கீழே உள்ள செய்திகளைத் தேர்ந்தெடுத்துப் பார்க்கலாம்.'
                )}
              </p>
            </div>

            <a
              href="http://www.youtube.com/@HebronCastleChurch"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 font-tamil text-sm font-semibold text-slate-800 transition-all duration-200 ease-editorial hover:border-[#154D99] hover:text-[#154D99] active:scale-[0.98] whitespace-nowrap dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
            >
              <span>{t('View All Sermons', 'அனைத்து செய்திகளையும் காண்க')}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        {/* Featured Sanctuary Video Showcase */}
        <Reveal delay={0.06} className="mt-10">
          <div className="group overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-900 shadow-[0_20px_50px_-20px_rgba(15,23,42,0.3)] transition-shadow duration-300 hover:shadow-xl dark:border-slate-800">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="relative aspect-video overflow-hidden bg-slate-950 lg:col-span-8">
                {inlinePlay ? (
                  <iframe
                    key={featuredSermon.youtubeId}
                    src={`https://www.youtube-nocookie.com/embed/${featuredSermon.youtubeId}?autoplay=1&rel=0`}
                    title={lang === 'ta' ? featuredSermon.labelTa : featuredSermon.label}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                ) : (
                  <RevealMedia className="h-full w-full">
                    <div ref={featuredMediaRef} className="h-full w-full will-change-transform">
                      <SermonThumbnail
                        youtubeId={featuredSermon.youtubeId}
                        alt={`${featuredSermon.label} video preview`}
                      />
                    </div>
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent"
                    />
                    <button
                      type="button"
                      onClick={() => setInlinePlay(true)}
                      aria-label={`Play ${featuredSermon.label} inline`}
                      className="absolute inset-0 flex items-center justify-center focus-visible:outline-none"
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/40 bg-[#154D99]/90 text-white shadow-xl backdrop-blur-sm transition-transform duration-200 ease-editorial group-hover:scale-105">
                        <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                      </span>
                    </button>
                  </RevealMedia>
                )}
              </div>

              <div className="flex flex-col justify-between p-6 text-white sm:p-8 lg:col-span-4">
                <div>
                  <div className="flex flex-wrap gap-1.5">
                    {SERMONS.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => {
                          setFeaturedIndex(idx);
                          setInlinePlay(false);
                        }}
                        className={`rounded-full px-3 py-1 text-xs font-semibold tabular-nums transition-colors ${
                          featuredIndex === idx
                            ? 'bg-[#154D99] text-white'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                        }`}
                      >
                        0{idx + 1}
                      </button>
                    ))}
                  </div>

                  <p className="mt-5 font-tamil text-xs font-semibold tracking-[0.16em] text-[#38BDF8] uppercase">
                    {t('Featured Broadcast', 'சிறப்பு ஒளிபரப்பு')} ·{' '}
                    {lang === 'ta' ? featuredSermon.labelTa : featuredSermon.label}
                  </p>
                  <h3 className="mt-2 font-tamil font-display text-2xl font-bold tracking-tight text-white">
                    {lang === 'ta'
                      ? featuredSermon.titlePlaceholderTa
                      : featuredSermon.titlePlaceholder}
                  </h3>
                  <p className="mt-3 font-tamil text-sm leading-relaxed text-slate-300">
                    {lang === 'ta'
                      ? `${featuredSermon.speakerPlaceholderTa} · ${featuredSermon.datePlaceholderTa}`
                      : `${featuredSermon.speakerPlaceholder} · ${featuredSermon.datePlaceholder}`}
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleWatchModal(featuredSermon)}
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[#154D99] px-5 py-2.5 font-tamil text-sm font-semibold text-white shadow-sm transition-all duration-200 ease-editorial hover:bg-[#0F3A75] active:scale-[0.98] whitespace-nowrap"
                  >
                    <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                    <span>{t('Theater Mode', 'பெரிய திரையில் காண்க')}</span>
                  </button>
                  <a
                    href={featuredSermon.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border border-slate-700 px-4 py-2.5 text-sm font-medium text-slate-200 transition-colors duration-200 hover:border-[#38BDF8] hover:text-white whitespace-nowrap"
                  >
                    <span>YouTube</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Three Integrated Sermon Cards */}
        <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {SERMONS.map((sermon, idx) => {
            const isActive = featuredIndex === idx;
            return (
              <article
                key={sermon.id}
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-[transform,border-color,box-shadow] duration-200 ease-editorial hover:-translate-y-1 hover:shadow-lg dark:bg-slate-900 ${
                  isActive
                    ? 'border-[#154D99] ring-1 ring-[#154D99]/30 dark:border-[#38BDF8]'
                    : 'border-slate-200/90 hover:border-sky-300 dark:border-slate-800 dark:hover:border-sky-700'
                }`}
              >
                <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <SermonThumbnail
                    youtubeId={sermon.youtubeId}
                    alt={`${sermon.label} video thumbnail`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => handleSelectFeatured(idx)}
                    aria-label={`Load ${sermon.label} in featured player`}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/50 bg-[#154D99]/90 text-white shadow-md backdrop-blur-sm transition-all duration-200 ease-editorial group-hover:scale-105 group-hover:bg-[#0F3A75]">
                      <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                    </span>
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-tamil font-semibold tracking-wider text-[#154D99] uppercase dark:text-[#38BDF8]">
                        {lang === 'ta' ? sermon.labelTa : sermon.label}
                      </span>
                      {isActive && (
                        <span className="font-tamil text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {t('Selected', 'தேர்ந்தெடுக்கப்பட்டது')}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1.5 font-tamil font-display text-lg font-bold text-slate-900 dark:text-white">
                      {lang === 'ta' ? sermon.titlePlaceholderTa : sermon.titlePlaceholder}
                    </h3>
                    <p className="mt-2 font-tamil text-xs text-slate-500 dark:text-slate-400">
                      {lang === 'ta'
                        ? `${sermon.speakerPlaceholderTa} · ${sermon.datePlaceholderTa}`
                        : `${sermon.speakerPlaceholder} · ${sermon.datePlaceholder}`}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => handleWatchModal(sermon)}
                      className="inline-flex shrink-0 items-center gap-1.5 font-tamil text-[13px] font-semibold text-[#154D99] transition-colors duration-200 hover:text-[#0F3A75] whitespace-nowrap dark:text-[#38BDF8]"
                    >
                      <Play className="h-3.5 w-3.5 shrink-0 fill-current" aria-hidden="true" />
                      <span>{t('Watch Sermon', 'செய்தியைக் காண்க')}</span>
                    </button>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleShare(sermon)}
                        aria-label={`Copy share link for ${sermon.label}`}
                        className="inline-flex shrink-0 items-center gap-1 font-tamil text-xs font-medium text-slate-500 transition-colors hover:text-[#154D99] whitespace-nowrap dark:text-slate-400 dark:hover:text-[#38BDF8]"
                      >
                        {copiedId === sermon.id ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#154D99]" aria-hidden="true" />
                            <span>{t('Copied', 'நகல்')}</span>
                          </>
                        ) : (
                          <>
                            <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{t('Share', 'பகிர்')}</span>
                          </>
                        )}
                      </button>
                      <a
                        href={sermon.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-slate-500 transition-colors duration-200 hover:text-[#154D99] whitespace-nowrap dark:text-slate-400 dark:hover:text-[#38BDF8]"
                      >
                        <span>YouTube</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}
