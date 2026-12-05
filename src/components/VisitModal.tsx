import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Languages,
  MapPin,
  Phone,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { useNavigation } from '../context/NavigationContext';
import {
  CHURCH_INFO,
  SANCTUARY_VISUALS,
  SUNDAY_SERVICES,
} from '../data/churchData';

interface VisitModalProps {
  open: boolean;
  onClose: () => void;
}

export function VisitModal({ open, onClose }: VisitModalProps) {
  const { lang, t } = useLanguage();
  const { navigateTo } = useNavigation();
  const [selectedServiceId, setSelectedServiceId] = useState(SUNDAY_SERVICES[0].id);
  const [copiedAddress, setCopiedAddress] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  const activeService =
    SUNDAY_SERVICES.find((s) => s.id === selectedServiceId) ?? SUNDAY_SERVICES[0];

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CHURCH_INFO.address.fullSingleLine);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2200);
    } catch {
      setCopiedAddress(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="visit-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="relative aspect-[16/7] overflow-hidden bg-slate-900">
              <img
                src={SANCTUARY_VISUALS.choir.src}
                alt={SANCTUARY_VISUALS.choir.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Plan Your Visit dialog"
                className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-slate-900/60 text-white backdrop-blur-md transition-colors hover:bg-[#154D99]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                <p className="font-tamil text-xs font-semibold tracking-[0.18em] text-[#38BDF8] uppercase">
                  {t('Nungambakkam · Chennai', 'நுங்கம்பாக்கம் · சென்னை')}
                </p>
                <h3
                  id="visit-modal-title"
                  className="mt-1 font-tamil font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {t('Plan Your Sunday Visit', 'உங்கள் ஞாயிறு வருகையைத் திட்டமிடுங்கள்')}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-8">
              <p className="font-tamil text-xs font-semibold tracking-wider text-[#154D99] uppercase dark:text-[#38BDF8]">
                {t('Select Your Preferred Service Language', 'விரும்பும் ஆராதனை மொழியைத் தேர்வு செய்க')}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SUNDAY_SERVICES.map((service) => {
                  const active = service.id === selectedServiceId;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => setSelectedServiceId(service.id)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-tamil text-xs font-semibold transition-all ${
                        active
                          ? 'bg-[#154D99] text-white shadow-sm'
                          : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#154D99] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {lang === 'ta'
                          ? `${service.serviceLabelTa}: ${service.languagesTa}`
                          : `${service.serviceLabel}: ${service.languages}`}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/60">
                <p className="font-tamil text-sm font-medium text-slate-900 dark:text-white">
                  {lang === 'ta' ? activeService.noteTa : activeService.note}
                </p>
                <p className="mt-2 flex items-center gap-2 font-tamil text-xs text-slate-500 dark:text-slate-400">
                  <Clock className="h-4 w-4 text-[#154D99] dark:text-[#38BDF8]" aria-hidden="true" />
                  <span>
                    {lang === 'ta'
                      ? activeService.timingPlaceholderTa
                      : activeService.timingPlaceholder}
                  </span>
                </p>
              </div>

              <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-4 dark:border-sky-900/50 dark:bg-slate-800">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#154D99] dark:text-[#38BDF8]"
                      aria-hidden="true"
                    />
                    <div className="font-tamil text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                      <p className="font-semibold text-slate-900 dark:text-white">
                        {CHURCH_INFO.address.name}
                      </p>
                      <p>
                        {lang === 'ta'
                          ? CHURCH_INFO.address.linesTa.join(' ')
                          : CHURCH_INFO.address.fullSingleLine}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-tamil text-xs font-semibold text-slate-700 hover:border-[#154D99] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                  >
                    {copiedAddress ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#154D99]" aria-hidden="true" />
                        <span>{t('Copied', 'நகல்')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t('Copy', 'நகலெடு')}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                <a
                  href={CHURCH_INFO.address.phoneHref}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 font-tamil text-xs font-semibold tabular-nums text-slate-700 transition-colors hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {t('Call', 'அழைக்க')} {CHURCH_INFO.address.phoneDisplay}
                  </span>
                </a>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigateTo('prayer-request');
                    }}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 font-tamil text-xs font-semibold text-slate-700 transition-colors hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {t('Submit Prayer Request', 'ஜெப விண்ணப்பம்')}
                  </button>
                  <a
                    href={CHURCH_INFO.address.mapsQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#154D99] px-5 py-2 font-tamil text-xs font-semibold text-white transition-colors hover:bg-[#0F3A75]"
                  >
                    <span>{t('Open Directions', 'வழிகாட்டி திறக்க')}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
