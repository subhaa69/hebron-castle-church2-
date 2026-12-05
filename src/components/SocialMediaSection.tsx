import {
  ArrowUpRight,
  Disc3,
  Facebook,
  Instagram,
  Music2,
  Youtube,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SOCIAL_CHANNELS, type SocialChannel } from '../data/churchData';
import { GoldRule, Reveal, StaggerGrid } from './Reveal';

function ChannelIcon({ platform }: { platform: SocialChannel['platform'] }) {
  switch (platform) {
    case 'YouTube':
      return <Youtube className="h-5 w-5" aria-hidden="true" />;
    case 'Facebook':
      return <Facebook className="h-5 w-5" aria-hidden="true" />;
    case 'Instagram':
      return <Instagram className="h-5 w-5" aria-hidden="true" />;
    case 'Spotify':
      return <Disc3 className="h-5 w-5" aria-hidden="true" />;
    case 'Apple Music':
      return <Music2 className="h-5 w-5" aria-hidden="true" />;
    case 'X':
      return (
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4 fill-current"
          aria-hidden="true"
        >
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
  }
}

export function SocialMediaSection() {
  const { lang, t } = useLanguage();

  return (
    <section
      id="connect"
      className="border-t border-slate-200/80 bg-slate-50/70 py-10 transition-colors duration-200 sm:py-14 dark:border-slate-800 dark:bg-[#0F172A]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-tamil text-xs font-semibold tracking-[0.18em] text-[#154D99] uppercase dark:text-[#38BDF8]">
                {t('Official Digital Channels', 'அதிகாரப்பூர்வ சமூக வலைதளங்கள்')}
              </p>
              <h2 className="mt-2 font-tamil font-display text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-white">
                {t(
                  'Connect Across Official Platforms',
                  'அதிகாரப்பூர்வ தளங்களில் இணைந்திடுங்கள்'
                )}
              </h2>
              <GoldRule className="mt-4" />
            </div>
            <p className="max-w-md font-tamil text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {t(
                'Follow verified sermons, worship releases, and fellowship announcements across our official ministry channels.',
                'அதிகாரப்பூர்வ தேவ செய்திகள், ஆராதனைப் பாடல்கள் மற்றும் சபை அறிவிப்புகளைத் தொடர்ந்து அறிந்திட இணைந்திடுங்கள்.'
              )}
            </p>
          </div>
        </Reveal>

        <StaggerGrid
          stagger={0.045}
          className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SOCIAL_CHANNELS.map((channel) => (
            <a
              key={channel.id}
              href={channel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 transition-[transform,border-color,box-shadow] duration-200 ease-editorial hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#154D99] transition-colors duration-200 group-hover:bg-[#154D99] group-hover:text-white dark:bg-slate-800 dark:text-[#38BDF8]">
                  <ChannelIcon platform={channel.platform} />
                </span>
                <div className="min-w-0">
                  <h3 className="truncate font-tamil text-sm font-semibold text-slate-900 dark:text-white">
                    {lang === 'ta' ? channel.nameTa : channel.name}
                  </h3>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {channel.platform} · {channel.handleLabel}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-200 ease-editorial group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#154D99] dark:group-hover:text-[#38BDF8]"
                aria-hidden="true"
              />
            </a>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
