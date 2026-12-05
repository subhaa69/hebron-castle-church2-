import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Disc3, Music, Play, Share2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SONGS, type SongItem } from '../data/churchData';
import type { ActiveVideo } from './VideoModal';
import { GoldRule, Reveal, StaggerGrid } from './Reveal';

interface SongsSectionProps {
  onSelectVideo: (video: ActiveVideo) => void;
}

const SONG_FALLBACK_PHOTO = '/assets/aistudio/IMG-20220423-WA0021_91be0a0d.jpg';

function SongThumbnail({ youtubeId, title }: { youtubeId: string; title: string }) {
  const [tier, setTier] = useState<'maxres' | 'hq' | 'local' | 'icon'>('maxres');

  useEffect(() => {
    setTier('maxres');
  }, [youtubeId]);

  if (tier === 'icon') {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-sky-600 to-slate-900 p-4 text-white">
        <Music className="h-8 w-8 text-sky-200" aria-hidden="true" />
      </div>
    );
  }

  const src =
    tier === 'maxres'
      ? `https://i.ytimg.com/vi/${youtubeId}/maxresdefault.jpg`
      : tier === 'hq'
        ? `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`
        : SONG_FALLBACK_PHOTO;

  const advanceTier = () => {
    setTier((prev) =>
      prev === 'maxres' ? 'hq' : prev === 'hq' ? 'local' : 'icon'
    );
  };

  return (
    <img
      src={src}
      alt={`${title} worship song thumbnail`}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={advanceTier}
      onLoad={(e) => {
        if (tier !== 'local' && e.currentTarget.naturalWidth <= 120) {
          advanceTier();
        }
      }}
      className="h-full w-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.05]"
    />
  );
}

export function SongsSection({ onSelectVideo }: SongsSectionProps) {
  const { lang, t } = useLanguage();
  const [selectedSongId, setSelectedSongId] = useState<string>(SONGS[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selectedSong = SONGS.find((s) => s.id === selectedSongId) ?? SONGS[0];

  const songPlaylist: ActiveVideo[] = SONGS.map((s) => ({
    youtubeId: s.youtubeId,
    title: lang === 'ta' ? s.titleTa : s.title,
    subtitle: t('Hebron Songs · Worship Music', 'எபிரோன் பாடல்கள் · ஆராதனை கீதங்கள்'),
    externalUrl: s.url,
  }));

  const handlePlay = (song: SongItem) => {
    setSelectedSongId(song.id);
    onSelectVideo({
      youtubeId: song.youtubeId,
      title: lang === 'ta' ? song.titleTa : song.title,
      subtitle: t('Hebron Songs · Worship Music', 'எபிரோன் பாடல்கள் · ஆராதனை கீதங்கள்'),
      externalUrl: song.url,
      playlist: songPlaylist,
    });
  };

  const handleShareSong = async (song: SongItem) => {
    try {
      await navigator.clipboard.writeText(song.url);
      setCopiedId(song.id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="songs"
      className="bg-white py-10 transition-colors duration-200 sm:py-14 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-tamil text-xs font-semibold tracking-[0.18em] text-[#154D99] uppercase dark:text-[#38BDF8]">
                {t('Sacred Praise & Worship', 'பரிசுத்த துதி & ஆராதனை')}
              </p>
              <h2 className="mt-2 font-tamil font-display text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-white">
                {t('Hebron Songs & Worship Music', 'எபிரோன் பாடல்கள் & ஆராதனை கீதங்கள்')}
              </h2>
              <GoldRule className="mt-4" />
              <p className="mt-4 font-tamil text-base leading-relaxed text-slate-600 dark:text-slate-300">
                {t(
                  'Listen to original Tamil worship hymns and devotional songs from Hebron Ministries, streaming on the official Hebron Songs YouTube channel.',
                  'எபிரோன் ஊழியங்களின் தமிழ் ஆராதனைப் பாடல்கள் மற்றும் பக்தி கீதங்களை அதிகாரப்பூர்வ YouTube அலைவரிசையில் கேட்டு மகிழுங்கள்.'
                )}
              </p>
            </div>

            <a
              href="https://www.youtube.com/@songsofhebron"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full bg-[#154D99] px-5 py-2.5 font-tamil text-sm font-semibold text-white shadow-sm shadow-blue-900/20 transition-all duration-200 ease-editorial hover:bg-[#0F3A75] active:scale-[0.98] whitespace-nowrap"
            >
              <span>{t('Explore Hebron Songs Channel', 'எபிரோன் பாடல்கள் அலைவரிசை')}</span>
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </Reveal>

        {/* Interactive Worship Quick-Bar */}
        <Reveal delay={0.05} className="mt-8">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-3.5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#154D99] text-white shadow-sm">
                <Disc3 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-tamil text-xs font-semibold tracking-wider text-[#154D99] uppercase dark:text-[#38BDF8]">
                  {t('Selected Worship Track', 'தேர்ந்தெடுக்கப்பட்ட பாடல்')}
                </p>
                <p className="font-tamil font-display text-lg font-bold text-slate-900 dark:text-white">
                  {lang === 'ta' ? selectedSong.titleTa : selectedSong.title}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {SONGS.map((song) => (
                <button
                  key={song.id}
                  type="button"
                  onClick={() => setSelectedSongId(song.id)}
                  className={`rounded-full px-3.5 py-1.5 font-tamil text-xs font-semibold transition-colors ${
                    song.id === selectedSongId
                      ? 'bg-slate-900 text-white dark:bg-[#154D99]'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-[#154D99] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {lang === 'ta' ? song.titleTa : song.title}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handlePlay(selectedSong)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#154D99] px-4 py-1.5 font-tamil text-xs font-semibold text-white transition-colors hover:bg-[#0F3A75] whitespace-nowrap"
              >
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                <span>{t('Play Now', 'இப்போது கேட்க')}</span>
              </button>
            </div>
          </div>
        </Reveal>

        <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SONGS.map((song, index) => {
            const isSelected = song.id === selectedSongId;
            return (
              <article
                key={song.id}
                className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-[transform,border-color,box-shadow] duration-200 ease-editorial hover:-translate-y-1 hover:shadow-lg dark:bg-slate-900 ${
                  isSelected
                    ? 'border-[#154D99] ring-1 ring-[#154D99]/30 dark:border-[#38BDF8]'
                    : 'border-slate-200/90 hover:border-sky-300 dark:border-slate-800 dark:hover:border-sky-700'
                }`}
              >
                <div className="relative aspect-video overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <SongThumbnail youtubeId={song.youtubeId} title={song.title} />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => handlePlay(song)}
                    aria-label={`Play ${song.title}`}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/50 bg-[#154D99]/90 text-white shadow-md backdrop-blur-sm transition-transform duration-200 ease-editorial group-hover:scale-105">
                      <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                    </span>
                  </button>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-tamil text-xs font-medium text-slate-500 dark:text-slate-400">
                      {t(
                        `Song ${String(index + 1).padStart(2, '0')} · Hebron Songs`,
                        `பாடல் ${String(index + 1).padStart(2, '0')} · எபிரோன் கீதங்கள்`
                      )}
                    </p>
                    <h3 className="mt-1 font-tamil font-display text-xl font-bold text-slate-900 dark:text-white">
                      {lang === 'ta' ? song.titleTa : song.title}
                    </h3>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => handlePlay(song)}
                      className="inline-flex shrink-0 items-center gap-1.5 font-tamil text-[13px] font-semibold text-[#154D99] transition-colors duration-200 hover:text-[#0F3A75] whitespace-nowrap dark:text-[#38BDF8]"
                    >
                      <Play className="h-3.5 w-3.5 shrink-0 fill-current" aria-hidden="true" />
                      <span>{t('Watch & Listen', 'பாடலைக் கேட்க')}</span>
                    </button>
                    <div className="flex shrink-0 items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => handleShareSong(song)}
                        aria-label={`Copy share link for ${song.title}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#154D99] dark:text-slate-400 dark:hover:text-[#38BDF8]"
                      >
                        {copiedId === song.id ? (
                          <Check className="h-3.5 w-3.5 text-[#154D99]" aria-hidden="true" />
                        ) : (
                          <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                      <a
                        href={song.url}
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
