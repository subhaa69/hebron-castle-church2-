import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Crown,
  Flame,
  HandHeart,
  HeartHandshake,
  HeartPulse,
  Home,
  Library,
  Radio,
  ScrollText,
  Search,
  Shield,
  Sparkles,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useNavigation } from '../context/NavigationContext';
import {
  CATEGORY_LABELS_TA,
  CATEGORY_VISUALS,
  MINISTRIES,
  MINISTRY_CATEGORIES,
  type MinistryCategory,
  type MinistryItem,
} from '../data/churchData';
import { refreshScrollTriggers } from '../lib/gsapConfig';
import { GoldRule, Reveal, StaggerGrid } from './Reveal';

function MinistryIcon({ iconKey }: { iconKey: MinistryItem['iconKey'] }) {
  const props = { className: 'h-5 w-5', 'aria-hidden': true as const };
  switch (iconKey) {
    case 'radio':
      return <Radio {...props} />;
    case 'book-open':
      return <BookOpen {...props} />;
    case 'scroll':
      return <ScrollText {...props} />;
    case 'flame':
      return <Flame {...props} />;
    case 'home':
      return <Home {...props} />;
    case 'sparkles':
      return <Sparkles {...props} />;
    case 'hand-heart':
      return <HandHeart {...props} />;
    case 'shield':
      return <Shield {...props} />;
    case 'crown':
      return <Crown {...props} />;
    case 'users':
      return <Users {...props} />;
    case 'sun':
      return <Sun {...props} />;
    case 'heart-pulse':
      return <HeartPulse {...props} />;
    case 'helping-hand':
      return <HeartHandshake {...props} />;
    case 'library':
      return <Library {...props} />;
  }
}

export function MinistriesSection() {
  const { lang, t } = useLanguage();
  const { navigateTo } = useNavigation();
  const [selectedCategory, setSelectedCategory] = useState<MinistryCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMinistry, setActiveMinistry] = useState<MinistryItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    refreshScrollTriggers();
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    if (!activeMinistry) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveMinistry(null);
    };
    document.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [activeMinistry]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleMinistries = MINISTRIES.filter((item) => {
    const matchesCategory =
      selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch =
      !normalizedQuery ||
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.nameTa.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery) ||
      (item.associationNote?.toLowerCase().includes(normalizedQuery) ?? false);
    return matchesCategory && matchesSearch;
  });

  const featuredVisualMinistries = visibleMinistries.filter((m) => Boolean(m.image));
  const directoryMinistries = visibleMinistries.filter((m) => !m.image);

  const activeCategoryVisual = activeMinistry
    ? CATEGORY_VISUALS[activeMinistry.category]
    : null;

  return (
    <section
      id="ministries"
      className="bg-white py-10 transition-colors duration-200 sm:py-14 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-tamil text-xs font-semibold tracking-[0.18em] text-[#154D99] uppercase dark:text-[#38BDF8]">
              {t('Departments of the House', 'ஆலய ஊழியப் பிரிவுகள்')}
            </p>
            <h2 className="mt-2 font-tamil font-display text-3xl font-bold tracking-tight text-slate-900 [text-wrap:balance] sm:text-4xl dark:text-white">
              {t('Ministries & Church Activities', 'ஊழியங்கள் மற்றும் சபை நிகழ்வுகள்')}
            </h2>
            <GoldRule className="mx-auto mt-4" />
            <p className="mt-4 font-tamil text-base leading-relaxed text-slate-600 dark:text-slate-300">
              {t(
                'Explore all 14 ministries across worship, prayer fellowships, youth armies, compassionate care, and Christian literature.',
                'ஆராதனை, ஜெப ஐக்கியங்கள், வாலிபர் சேனைகள், அக்கறை ஊழியம் மற்றும் இலக்கியப் பணிகள் என அனைத்து 14 ஊழியங்களின் விவரங்களையும் காண்க.'
              )}
            </p>
          </div>
        </Reveal>

        {/* Visual Category Spotlights */}
        <StaggerGrid className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(
            Object.entries(CATEGORY_VISUALS) as Array<
              [
                Exclude<MinistryCategory, 'All'>,
                (typeof CATEGORY_VISUALS)[Exclude<MinistryCategory, 'All'>],
              ]
            >
          ).map(([categoryName, info]) => {
            const isSelected = selectedCategory === categoryName;
            return (
              <button
                key={categoryName}
                type="button"
                onClick={() =>
                  setSelectedCategory((prev) =>
                    prev === categoryName ? 'All' : categoryName
                  )
                }
                className={`group relative overflow-hidden rounded-2xl border text-left transition-all duration-200 ease-editorial hover:-translate-y-0.5 ${
                  isSelected
                    ? 'border-[#154D99] ring-2 ring-[#154D99]/35 shadow-lg dark:border-[#38BDF8]'
                    : 'border-slate-200 hover:border-sky-300 hover:shadow-md dark:border-slate-800 dark:hover:border-sky-700'
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-900">
                  {!failedImages[categoryName] ? (
                    <img
                      src={info.image}
                      alt={info.alt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [categoryName]: true }))
                      }
                      className="h-full w-full object-cover transition-transform duration-500 ease-editorial group-hover:scale-[1.05]"
                    />
                  ) : (
                    <div className="h-full w-full bg-slate-800" />
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <p className="font-tamil text-[11px] font-semibold tracking-wider text-[#38BDF8] uppercase">
                      {isSelected
                        ? t('Selected Filter', 'தேர்ந்தெடுக்கப்பட்டது')
                        : t('Explore Pillar', 'பிரிவைப் பார்க்க')}
                    </p>
                    <h3 className="mt-0.5 font-tamil font-display text-lg font-bold text-white">
                      {lang === 'ta' ? CATEGORY_LABELS_TA[categoryName] : categoryName}
                    </h3>
                    <p className="mt-1 line-clamp-1 font-tamil text-xs text-slate-200">
                      {lang === 'ta' ? info.subtitleTa : info.subtitle}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </StaggerGrid>

        {/* Interactive Category Tabs + Live Search Input */}
        <div className="mt-8 flex flex-col items-stretch justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 lg:flex-row lg:items-center dark:border-slate-800 dark:bg-slate-900">
          <div
            role="tablist"
            aria-label={t('Filter church ministries by category', 'ஊழியங்களை வகைப்படுத்தவும்')}
            className="flex flex-wrap items-center gap-2"
          >
            {MINISTRY_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] rounded-full px-4 py-1.5 font-tamil text-xs font-semibold transition-all duration-200 ease-editorial active:scale-[0.98] whitespace-nowrap shrink-0 ${
                    isSelected
                      ? 'bg-[#154D99] text-white shadow-sm'
                      : 'border border-slate-200 bg-white text-slate-700 hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                  }`}
                >
                  {lang === 'ta' ? CATEGORY_LABELS_TA[category] : category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('Search 14 ministries...', '14 ஊழியங்களைத் தேடுக...')}
              aria-label={t('Search ministries', 'ஊழியங்களைத் தேடுக')}
              className="w-full rounded-full border border-slate-200 bg-white py-2 pr-4 pl-10 font-tamil text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:border-[#154D99] focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
        </div>

        {/* Visual Featured Ministries Grid */}
        {featuredVisualMinistries.length > 0 && (
          <StaggerGrid
            depsKey={`featured-${selectedCategory}-${normalizedQuery}`}
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {featuredVisualMinistries.map((ministry) => (
              <article
                key={ministry.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-[transform,border-color,box-shadow] duration-200 ease-editorial hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700"
              >
                <button
                  type="button"
                  onClick={() => setActiveMinistry(ministry)}
                  className={`relative aspect-[16/10] w-full overflow-hidden text-left ${
                    ministry.isPosterGraphic
                      ? 'bg-slate-50 dark:bg-slate-800'
                      : 'bg-slate-900'
                  }`}
                >
                  {!failedImages[ministry.id] && ministry.image ? (
                    <img
                      src={ministry.image}
                      alt={ministry.imageAlt || ministry.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [ministry.id]: true }))
                      }
                      className={`h-full w-full transition-transform duration-500 ease-editorial group-hover:scale-[1.03] ${
                        ministry.isPosterGraphic ? 'object-contain p-1.5' : 'object-cover'
                      }`}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-slate-100 text-[#154D99] dark:bg-slate-800">
                      <MinistryIcon iconKey={ministry.iconKey} />
                      <span className="mt-2 font-display text-base font-semibold">
                        {lang === 'ta' ? ministry.nameTa : ministry.name}
                      </span>
                    </div>
                  )}
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-tamil text-xs font-semibold tracking-wider text-[#154D99] uppercase dark:text-[#38BDF8]">
                        {lang === 'ta'
                          ? CATEGORY_LABELS_TA[ministry.category]
                          : ministry.category}
                      </p>
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-[#154D99] transition-colors duration-200 group-hover:bg-[#154D99] group-hover:text-white dark:bg-slate-800 dark:text-[#38BDF8]">
                        <MinistryIcon iconKey={ministry.iconKey} />
                      </span>
                    </div>
                    <h3 className="mt-2 font-tamil font-display text-xl font-bold text-slate-900 dark:text-white">
                      {lang === 'ta' ? ministry.nameTa : ministry.name}
                    </h3>
                    <p className="mt-2.5 font-tamil text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {lang === 'ta'
                        ? ministry.descriptionPlaceholderTa
                        : ministry.descriptionPlaceholder}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                    <span className="font-tamil font-medium text-slate-700 dark:text-slate-300">
                      {lang === 'ta'
                        ? ministry.schedulePlaceholderTa
                        : ministry.schedulePlaceholder}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveMinistry(ministry)}
                      className="inline-flex items-center gap-1 font-tamil font-semibold text-[#154D99] transition-colors duration-200 hover:text-[#0F3A75] dark:text-[#38BDF8]"
                    >
                      <span>{t('View Details', 'விவரம் காண்க')}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </StaggerGrid>
        )}

        {/* Structured Grid of Remaining Ministries */}
        {directoryMinistries.length > 0 && (
          <StaggerGrid
            depsKey={`dir-${selectedCategory}-${normalizedQuery}`}
            stagger={0.05}
            className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {directoryMinistries.map((ministry) => (
              <article
                key={ministry.id}
                className="group flex h-full flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 transition-[transform,border-color,box-shadow] duration-200 ease-editorial hover:-translate-y-1 hover:border-sky-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-[#154D99] transition-all duration-200 ease-editorial group-hover:scale-105 group-hover:border-[#154D99] group-hover:bg-[#154D99] group-hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-[#38BDF8]">
                      <MinistryIcon iconKey={ministry.iconKey} />
                    </span>
                    <span className="text-right font-tamil text-xs font-medium text-slate-500 dark:text-slate-400">
                      {lang === 'ta'
                        ? CATEGORY_LABELS_TA[ministry.category]
                        : ministry.category}
                    </span>
                  </div>

                  <h3 className="mt-4 font-tamil font-display text-xl font-bold text-slate-900 dark:text-white">
                    {lang === 'ta' ? ministry.nameTa : ministry.name}
                  </h3>

                  {ministry.associationNote && (
                    <p className="mt-1 font-tamil text-xs font-semibold text-[#154D99] dark:text-[#38BDF8]">
                      {lang === 'ta' ? ministry.associationNoteTa : ministry.associationNote}
                    </p>
                  )}

                  <p className="mt-2.5 font-tamil text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {lang === 'ta'
                      ? ministry.descriptionPlaceholderTa
                      : ministry.descriptionPlaceholder}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5 text-xs dark:border-slate-800">
                  <span className="font-tamil text-slate-500 dark:text-slate-400">
                    {lang === 'ta'
                      ? ministry.schedulePlaceholderTa
                      : ministry.schedulePlaceholder}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveMinistry(ministry)}
                    className="inline-flex shrink-0 items-center gap-1 font-tamil font-semibold text-[#154D99] transition-colors hover:text-[#0F3A75] dark:text-[#38BDF8]"
                  >
                    <span>{t('Details', 'விவரம்')}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </StaggerGrid>
        )}

        {visibleMinistries.length === 0 && (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center dark:border-slate-800 dark:bg-slate-900">
            <p className="font-tamil font-display text-xl font-semibold text-slate-900 dark:text-white">
              {t('No matching ministries found', 'பொருத்தமான ஊழியங்கள் இல்லை')}
            </p>
            <p className="mt-2 font-tamil text-sm text-slate-600 dark:text-slate-300">
              {t(
                'Clear your search filter to browse all 14 ministries of Hebron Castle Church.',
                'அனைத்து 14 ஊழியங்களையும் காண தேடல் வடிப்பானை மீட்டமைக்கவும்.'
              )}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="mt-4 rounded-full bg-[#154D99] px-5 py-2 font-tamil text-xs font-semibold text-white hover:bg-[#0F3A75]"
            >
              {t('Reset Filters', 'அனைத்தையும் காட்டு')}
            </button>
          </div>
        )}

        {/* Participation Invitation Banner */}
        <Reveal delay={0.08} className="mt-12">
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-slate-200 bg-slate-50 px-6 py-8 text-center sm:px-10 md:flex-row md:text-left dark:border-slate-800 dark:bg-slate-900">
            <div className="max-w-2xl">
              <h3 className="font-tamil font-display text-2xl font-bold text-slate-900 dark:text-white">
                {t('Serve & Fellowship With Us', 'எங்களோடு இணைந்து சேவையும் ஐக்கியமும் செய்யுங்கள்')}
              </h3>
              <p className="mt-1.5 font-tamil text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t(
                  'Every believer has a place in the body of Christ. Connect with our church office to join a prayer fellowship, youth army, or outreach ministry.',
                  'கிறிஸ்துவின் சரீரத்தில் ஒவ்வொரு விசுவாசிக்கும் ஓர் இடம் உண்டு. ஜெப ஐக்கியம், வாலிபர் சேனை அல்லது நற்செய்தி ஊழியத்தில் இணைய தொடர்பு கொள்ளுங்கள்.'
                )}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => navigateTo('contact')}
                className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#154D99] px-6 py-2.5 font-tamil text-sm font-semibold text-white shadow-sm shadow-blue-900/20 transition-all duration-200 ease-editorial hover:bg-[#0F3A75] active:scale-[0.98] whitespace-nowrap"
              >
                {t('Connect With Church Office', 'சபை அலுவலகத்தைத் தொடர்பு கொள்ள')}
              </button>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Interactive Ministry Detail Modal */}
      <AnimatePresence>
        {activeMinistry && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ministry-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
            onClick={() => setActiveMinistry(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
            >
              <div
                className={`relative overflow-hidden ${
                  activeMinistry.isPosterGraphic
                    ? 'flex max-h-[360px] items-center justify-center bg-slate-100 dark:bg-slate-800'
                    : 'aspect-[16/8] bg-slate-900'
                }`}
              >
                <img
                  src={activeMinistry.image || activeCategoryVisual?.image}
                  alt={activeMinistry.imageAlt || activeCategoryVisual?.alt || activeMinistry.name}
                  referrerPolicy="no-referrer"
                  className={
                    activeMinistry.isPosterGraphic
                      ? 'max-h-[340px] w-full object-contain'
                      : 'h-full w-full object-cover'
                  }
                />
                {!activeMinistry.isPosterGraphic && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent"
                  />
                )}
                <button
                  type="button"
                  onClick={() => setActiveMinistry(null)}
                  aria-label="Close ministry details"
                  className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-slate-900/60 text-white backdrop-blur-md transition-colors hover:bg-[#154D99]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
                {!activeMinistry.isPosterGraphic && (
                  <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                    <p className="font-tamil text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
                      {lang === 'ta'
                        ? CATEGORY_LABELS_TA[activeMinistry.category]
                        : activeMinistry.category}
                    </p>
                    <h3
                      id="ministry-modal-title"
                      className="mt-1 font-tamil font-display text-2xl font-bold text-white sm:text-3xl"
                    >
                      {lang === 'ta' ? activeMinistry.nameTa : activeMinistry.name}
                    </h3>
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-8">
                {activeMinistry.isPosterGraphic && (
                  <div className="mb-3">
                    <p className="font-tamil text-xs font-semibold tracking-wider text-[#154D99] uppercase dark:text-[#38BDF8]">
                      {lang === 'ta'
                        ? CATEGORY_LABELS_TA[activeMinistry.category]
                        : activeMinistry.category}
                    </p>
                    <h3
                      id="ministry-modal-title"
                      className="mt-1 font-tamil font-display text-2xl font-bold text-slate-900 dark:text-white"
                    >
                      {lang === 'ta' ? activeMinistry.nameTa : activeMinistry.name}
                    </h3>
                  </div>
                )}

                {activeMinistry.associationNote && (
                  <p className="mb-3 font-tamil text-xs font-semibold tracking-wider text-[#154D99] uppercase dark:text-[#38BDF8]">
                    {lang === 'ta'
                      ? activeMinistry.associationNoteTa
                      : activeMinistry.associationNote}
                  </p>
                )}

                <p className="font-tamil text-sm leading-relaxed text-slate-700 sm:text-base dark:text-slate-300">
                  {lang === 'ta'
                    ? activeMinistry.descriptionPlaceholderTa
                    : activeMinistry.descriptionPlaceholder}
                </p>

                <div className="mt-5 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-4 font-tamil text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {t('Gathering Schedule:', 'கூடுகை நேரம்:')}
                  </span>{' '}
                  {lang === 'ta'
                    ? activeMinistry.schedulePlaceholderTa
                    : activeMinistry.schedulePlaceholder}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMinistry(null);
                      navigateTo('prayer-request');
                    }}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 font-tamil text-xs font-semibold text-slate-700 transition-colors hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {t('Submit Prayer Request', 'ஜெப விண்ணப்பம் சமர்ப்பிக்க')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMinistry(null);
                      navigateTo('contact');
                    }}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#154D99] px-5 py-2 font-tamil text-xs font-semibold text-white transition-colors hover:bg-[#0F3A75]"
                  >
                    {t('Enquire at Church Office', 'சபை அலுவலகத்தில் விசாரிக்க')}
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
