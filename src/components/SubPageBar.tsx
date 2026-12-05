import { ArrowLeft, HeartHandshake } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useNavigation, type PageId } from '../context/NavigationContext';

const PAGE_LABELS: Record<Exclude<PageId, 'home'>, { en: string; ta: string }> = {
  about: { en: 'About Us & Leadership', ta: 'எங்களைப் பற்றி & தலைமை' },
  services: { en: 'Sunday Worship Services', ta: 'ஞாயிறு ஆராதனைகள்' },
  sermons: { en: 'Sermons & Word Ministry', ta: 'தேவ செய்திகள்' },
  songs: { en: 'Hebron Songs & Worship', ta: 'எபிரோன் பாடல்கள்' },
  gallery: { en: 'Church Photo Gallery', ta: 'புகைப்படத் தொகுப்பு' },
  ministries: { en: 'Ministries & Activities', ta: 'ஊழியங்கள் & நிகழ்வுகள்' },
  publications: { en: 'Books & Magazine', ta: 'நூல்கள் & இதழ்' },
  membership: { en: 'Membership & Branch Churches', ta: 'அங்கத்துவம் & கிளை சபைகள்' },
  testimonies: { en: 'Faith Testimonies', ta: 'விசுவாச சாட்சிகள்' },
  'prayer-request': { en: 'The Altar of Prayer', ta: 'ஜெப பலிபீடம்' },
  contact: { en: 'Contact & Locations', ta: 'தொடர்பு & முகவரிகள்' },
};

export function SubPageBar() {
  const { lang, t } = useLanguage();
  const { currentPage, navigateTo } = useNavigation();

  if (currentPage === 'home') return null;

  const label = PAGE_LABELS[currentPage];

  return (
    <div className="border-b border-slate-200/80 bg-slate-50/80 transition-colors duration-200 dark:border-slate-800 dark:bg-slate-900/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-2.5 text-xs">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="inline-flex shrink-0 items-center gap-1.5 font-tamil font-semibold text-slate-600 transition-colors hover:text-[#154D99] dark:text-slate-300 dark:hover:text-[#38BDF8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('Home', 'முகப்பு')}</span>
          </button>
          <span className="text-slate-300 dark:text-slate-700" aria-hidden="true">
            /
          </span>
          <span className="truncate font-tamil font-semibold text-[#154D99] dark:text-[#38BDF8]">
            {lang === 'ta' ? label.ta : label.en}
          </span>
        </div>

        {currentPage !== 'prayer-request' && (
          <button
            type="button"
            onClick={() => navigateTo('prayer-request')}
            className="hidden shrink-0 items-center gap-1.5 font-tamil text-xs font-semibold text-slate-600 transition-colors hover:text-[#154D99] sm:inline-flex dark:text-slate-300 dark:hover:text-[#38BDF8]"
          >
            <HeartHandshake className="h-3.5 w-3.5 text-[#154D99]" aria-hidden="true" />
            <span>{t('Prayer Altar', 'ஜெப பலிபீடம்')}</span>
          </button>
        )}
      </div>
    </div>
  );
}
