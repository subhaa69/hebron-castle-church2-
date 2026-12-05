import { useEffect, useRef, useState, type MouseEvent } from 'react';
import {
  BookOpen,
  ChevronDown,
  Church,
  HeartHandshake,
  Images,
  MapPin,
  Menu,
  Moon,
  Music,
  Phone,
  PhoneCall,
  Sparkles,
  Sun,
  Video,
  X,
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useNavigation, type PageId } from '../context/NavigationContext';
import { useTheme } from '../context/ThemeContext';
import { CHURCH_INFO, CHURCH_LOGO } from '../data/churchData';

const NAV_ITEMS: Array<{
  id: PageId;
  en: string;
  ta: string;
  hasMenu?: boolean;
}> = [
  { id: 'home', en: 'Home', ta: 'முகப்பு' },
  { id: 'about', en: 'About Us', ta: 'எங்களைப் பற்றி' },
  { id: 'services', en: 'Services', ta: 'ஆராதனை' },
  { id: 'ministries', en: 'Ministries', ta: 'ஊழியங்கள்', hasMenu: true },
  { id: 'contact', en: 'Contact Us', ta: 'தொடர்பு' },
];

interface MegaMenuItem {
  page: PageId;
  icon: LucideIcon;
  en: string;
  ta: string;
  descEn: string;
  descTa: string;
}

const MINISTRIES_MEGA_ITEMS: MegaMenuItem[] = [
  {
    page: 'ministries',
    icon: Church,
    en: 'All 14 Ministries',
    ta: 'அனைத்து 14 ஊழியங்கள்',
    descEn: 'Prayer fellowships, youth & care',
    descTa: 'ஜெப ஐக்கியம், வாலிபர் & அக்கறை',
  },
  {
    page: 'publications',
    icon: BookOpen,
    en: 'Books & Magazine',
    ta: 'நூல்கள் & இதழ்',
    descEn: 'Aayuthathari & Amazon literature',
    descTa: 'ஆயுததாரி இதழ் & நூல்கள்',
  },
  {
    page: 'sermons',
    icon: Video,
    en: 'Sermons & Word',
    ta: 'தேவ செய்திகள்',
    descEn: 'Sanctuary messages & broadcasts',
    descTa: 'ஆலய செய்திகள் & ஒளிபரப்பு',
  },
  {
    page: 'membership',
    icon: MapPin,
    en: 'Membership & Branches',
    ta: 'அங்கத்துவம் & கிளைகள்',
    descEn: 'Yellow Card & branch sanctuaries',
    descTa: 'மஞ்சள் அட்டை & கிளை சபைகள்',
  },
  {
    page: 'songs',
    icon: Music,
    en: 'Hebron Songs',
    ta: 'எபிரோன் பாடல்கள்',
    descEn: 'Tamil praise & worship hymns',
    descTa: 'தமிழ் ஆராதனை கீதங்கள்',
  },
  {
    page: 'testimonies',
    icon: Sparkles,
    en: 'Faith Testimonies',
    ta: 'விசுவாச சாட்சிகள்',
    descEn: 'Praise reports from believers',
    descTa: 'சபை மக்களின் சாட்சிகள்',
  },
  {
    page: 'gallery',
    icon: Images,
    en: 'Photo Gallery',
    ta: 'புகைப்படத் தொகுப்பு',
    descEn: 'Worship & fellowship moments',
    descTa: 'ஆராதனை & ஐக்கிய நிகழ்வுகள்',
  },
  {
    page: 'prayer-request',
    icon: PhoneCall,
    en: 'Prayer Helpline',
    ta: 'ஜெப பலிபீடம்',
    descEn: 'Share confidential prayer needs',
    descTa: 'ரகசிய ஜெப விண்ணப்பம்',
  },
];

const MINISTRY_GROUP_PAGES: PageId[] = [
  'ministries',
  'sermons',
  'songs',
  'gallery',
  'publications',
  'membership',
  'testimonies',
];

export function Header() {
  const { lang, setLang, t } = useLanguage();
  const { currentPage, navigateTo } = useNavigation();
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: globalThis.MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleNavClick = (
    e: MouseEvent<HTMLAnchorElement>,
    page: PageId,
    closeMobile = false
  ) => {
    e.preventDefault();
    setDropdownOpen(false);
    if (closeMobile) {
      setMobileMenuOpen(false);
    }
    navigateTo(page);
  };

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-200 ease-editorial ${
        scrolled
          ? 'border-slate-200/90 bg-white/95 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.1)] backdrop-blur-md dark:border-slate-800 dark:bg-[#0B1120]/95'
          : 'border-slate-200/70 bg-white dark:border-slate-800/80 dark:bg-[#0B1120]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:h-[72px] lg:gap-5 lg:px-8">
        {/* Zone 1: Frameless Transparent Crest + Single-line English Wordmark */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home', mobileMenuOpen)}
          className="group flex shrink-0 items-center gap-2 whitespace-nowrap focus-visible:rounded-md sm:gap-2.5"
          aria-label="Hebron Castle Church Home"
        >
          <span className="flex h-8 shrink-0 items-center justify-center transition-transform duration-200 ease-editorial group-hover:scale-105 sm:h-10">
            {!logoFailed ? (
              <img
                src={CHURCH_LOGO.src}
                alt={CHURCH_LOGO.alt}
                referrerPolicy="no-referrer"
                onError={() => setLogoFailed(true)}
                className="h-full w-auto object-contain"
              />
            ) : (
              <span className="font-display text-sm font-bold tracking-tight text-[#154D99]">
                HC
              </span>
            )}
          </span>
          <span className="font-brand text-[12px] font-bold tracking-[0.04em] text-slate-900 whitespace-nowrap dark:text-white sm:text-[15px] sm:tracking-[0.055em]">
            {CHURCH_INFO.name}
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Text Navigation + Rich 2-Column Mega-Menu */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {NAV_ITEMS.map((link) => {
            const isActive =
              link.id === 'ministries'
                ? MINISTRY_GROUP_PAGES.includes(currentPage)
                : currentPage === link.id;

            if (link.hasMenu) {
              return (
                <div
                  key={link.id}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="true"
                    className={`group relative inline-flex items-center gap-1 py-2 font-tamil text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                      isActive
                        ? 'text-[#154D99] dark:text-[#38BDF8]'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                  >
                    <span>{lang === 'ta' ? link.ta : link.en}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        dropdownOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-0 h-[2px] origin-center rounded-full bg-[#154D99] transition-transform duration-200 ease-editorial dark:bg-[#38BDF8] ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </button>

                  {/* 2-Column Rich Icon-Card Mega-Dropdown */}
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.985 }}
                        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute top-full left-1/2 z-50 mt-1.5 w-[560px] -translate-x-1/2 rounded-2xl border border-slate-200/90 bg-white p-4 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.16)] dark:border-slate-800 dark:bg-slate-900 dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)]"
                      >
                        <div className="grid grid-cols-2 gap-1.5">
                          {MINISTRIES_MEGA_ITEMS.map((item) => {
                            const Icon = item.icon;
                            const isSubActive = currentPage === item.page;
                            return (
                              <a
                                key={item.page}
                                href={`#${item.page}`}
                                onClick={(e) => handleNavClick(e, item.page)}
                                className={`group/item flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-150 ${
                                  isSubActive
                                    ? 'bg-sky-50/80 dark:bg-slate-800/90'
                                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/60'
                                }`}
                              >
                                <span
                                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-150 ${
                                    isSubActive
                                      ? 'bg-[#154D99] text-white'
                                      : 'bg-sky-50 text-[#154D99] group-hover/item:bg-[#154D99] group-hover/item:text-white dark:bg-sky-950/70 dark:text-[#38BDF8]'
                                  }`}
                                >
                                  <Icon className="h-4 w-4" aria-hidden="true" />
                                </span>
                                <div className="min-w-0">
                                  <p
                                    className={`truncate font-tamil text-[13px] font-semibold transition-colors ${
                                      isSubActive
                                        ? 'text-[#154D99] dark:text-[#38BDF8]'
                                        : 'text-slate-900 group-hover/item:text-[#154D99] dark:text-slate-100 dark:group-hover/item:text-[#38BDF8]'
                                    }`}
                                  >
                                    {lang === 'ta' ? item.ta : item.en}
                                  </p>
                                  <p className="truncate font-tamil text-[11px] text-slate-500 dark:text-slate-400">
                                    {lang === 'ta' ? item.descTa : item.descEn}
                                  </p>
                                </div>
                              </a>
                            );
                          })}
                        </div>

                        <div className="mt-3 border-t border-slate-100 pt-2.5 text-center dark:border-slate-800">
                          <p className="font-tamil text-[11px] text-slate-400 italic dark:text-slate-500">
                            {lang === 'ta'
                              ? '“உத்தம இருதயத்தோடு எபிரோனுக்கு வந்தார்கள்.” — 1 நாளாகமம் 12:38'
                              : '“All these... came to Hebron with a loyal heart.” — 1 Chronicles 12:38'}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`group relative py-2 font-tamil text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  isActive
                    ? 'text-[#154D99] dark:text-[#38BDF8]'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {lang === 'ta' ? link.ta : link.en}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-[2px] origin-center rounded-full bg-[#154D99] transition-transform duration-200 ease-editorial dark:bg-[#38BDF8] ${
                    isActive
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Quick Utility Circles + Compact Language Switcher + Primary CTA */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a
            href={CHURCH_INFO.address.phoneHref}
            aria-label={t('Call church office', 'திருச்சபையை அழைக்க')}
            title={CHURCH_INFO.address.phoneDisplay}
            className="hidden h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-[#154D99] hover:text-[#154D99] xl:inline-flex dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? t('Switch to light mode', 'வெளிச்ச நிலைக்கு மாற்றவும்')
                : t('Switch to dark mode', 'இருண்ட நிலைக்கு மாற்றவும்')
            }
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition-colors hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-[#38BDF8] dark:hover:text-[#38BDF8]"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          {/* Compact Language Switcher beside Prayer Request */}
          <div
            role="group"
            aria-label={t('Change language', 'மொழியை மாற்றவும்')}
            className="inline-flex shrink-0 items-center gap-0.5 rounded-full border border-slate-200 bg-slate-100/90 p-0.5 dark:border-slate-700 dark:bg-slate-800/90"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-full px-2 py-0.5 text-[11px] font-semibold leading-tight transition-colors whitespace-nowrap shrink-0 ${
                lang === 'en'
                  ? 'bg-[#154D99] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <span className="hidden sm:inline">English</span>
              <span className="sm:hidden">EN</span>
            </button>
            <button
              type="button"
              onClick={() => setLang('ta')}
              aria-pressed={lang === 'ta'}
              className={`font-tamil rounded-full px-2 py-0.5 text-[11px] font-semibold leading-tight transition-colors whitespace-nowrap shrink-0 ${
                lang === 'ta'
                  ? 'bg-[#154D99] text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              தமிழ்
            </button>
          </div>

          <a
            href="#prayer-request"
            onClick={(e) => handleNavClick(e, 'prayer-request')}
            className="hidden items-center gap-1.5 rounded-full bg-[#154D99] px-3.5 py-1.5 font-tamil text-xs font-semibold text-white shadow-sm shadow-blue-900/20 transition-all duration-200 ease-editorial hover:bg-[#0F3A75] active:scale-[0.98] whitespace-nowrap shrink-0 sm:inline-flex"
          >
            <HeartHandshake className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('Prayer Request', 'ஜெப விண்ணப்பம்')}</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:border-[#154D99] hover:text-[#154D99] lg:hidden dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-slate-200 bg-white text-slate-800 lg:hidden dark:border-slate-800 dark:bg-[#0B1120] dark:text-slate-100"
          >
            <div className="mx-auto max-w-6xl space-y-1 px-4 py-4 sm:px-6">
              {NAV_ITEMS.map((link) => {
                const isActive = currentPage === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id, true)}
                    className={`flex min-h-[42px] items-center justify-between rounded-xl px-3.5 py-2 font-tamil text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-sky-50 text-[#154D99] dark:bg-slate-800 dark:text-[#38BDF8]'
                        : 'text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <span>{lang === 'ta' ? link.ta : link.en}</span>
                    {isActive && (
                      <span className="text-xs font-semibold text-[#154D99] dark:text-[#38BDF8]">
                        {t('Current', 'தற்போது')}
                      </span>
                    )}
                  </a>
                );
              })}

              <div className="grid grid-cols-2 gap-1.5 border-t border-slate-100 pt-2.5 dark:border-slate-800">
                {MINISTRIES_MEGA_ITEMS.filter((item) => item.page !== 'ministries').map(
                  (sub) => {
                    const Icon = sub.icon;
                    return (
                      <a
                        key={sub.page}
                        href={`#${sub.page}`}
                        onClick={(e) => handleNavClick(e, sub.page, true)}
                        className="flex items-center gap-2 rounded-lg px-2.5 py-2 font-tamil text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-[#154D99] dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-[#38BDF8]"
                      >
                        <Icon className="h-3.5 w-3.5 shrink-0 text-[#154D99]" aria-hidden="true" />
                        <span className="truncate">{lang === 'ta' ? sub.ta : sub.en}</span>
                      </a>
                    );
                  }
                )}
              </div>

              <div className="pt-2.5">
                <a
                  href="#prayer-request"
                  onClick={(e) => handleNavClick(e, 'prayer-request', true)}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#154D99] px-4 py-2 font-tamil text-sm font-semibold text-white transition-colors hover:bg-[#0F3A75]"
                >
                  <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                  <span>{t('Submit Prayer Request', 'ஜெப விண்ணப்பத்தை சமர்ப்பிக்கவும்')}</span>
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
