import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Lock, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { SANCTUARY_VISUALS } from '../data/churchData';
import { refreshScrollTriggers } from '../lib/gsapConfig';
import { Reveal } from './Reveal';

type PrayerLanguage = 'bilingual' | 'en' | 'ta';

interface FormErrors {
  name?: string;
  contactNumber?: string;
  prayerRequest?: string;
}

const COPY_BY_LANG = {
  bilingual: {
    eyebrow: 'ஜெப பலிபீடம் · The Altar of Prayer',
    heading: 'Submit Your Prayer Request',
    subtitle:
      'பெயர், தொடர்பு எண் மற்றும் ஜெப விண்ணப்பத்தைத் தமிழிலோ அல்லது ஆங்கிலத்திலோ சமர்ப்பிக்கலாம். Share your prayer need in Tamil or English.',
    nameLabel: 'பெயர் / Name',
    namePlaceholder: 'உங்கள் பெயர் / Your full name',
    phoneLabel: 'தொடர்பு எண் / Contact Number',
    phonePlaceholder: '+91 98XXX XXXXX',
    requestLabel: 'ஜெப விண்ணப்பம் / Prayer Request',
    requestPlaceholder:
      'உங்கள் ஜெப விண்ணப்பத்தை இங்கே எழுதவும் / Write your prayer request here...',
    consentLabel:
      'ஜெப வீரர்களால் உங்களை தொடர்புகொண்டு ஜெபிக்க விரும்புகிறீர்களா? / Would you like Hebron Prayer Warriors to contact you for prayer?',
    submitBtn: 'ஜெப விண்ணப்பத்தை சமர்ப்பிக்கவும் / Submit Prayer Request',
    privacyNote:
      'Strictly confidential. Prayer requests are never displayed publicly and personal details are protected.',
  },
  en: {
    eyebrow: 'The Altar of Prayer',
    heading: 'Let Us Stand With You in Prayer',
    subtitle:
      'Share your prayer need with confidence. All requests remain strictly confidential.',
    nameLabel: 'Name',
    namePlaceholder: 'Enter your full name',
    phoneLabel: 'Contact Number',
    phonePlaceholder: '+91 98XXX XXXXX',
    requestLabel: 'Prayer Request',
    requestPlaceholder: 'Share your prayer request or thanksgiving...',
    consentLabel:
      'Would you like Hebron Prayer Warriors to contact you for prayer?',
    submitBtn: 'Submit Prayer Request',
    privacyNote:
      'Strictly confidential. Prayer requests are never shared publicly or exposed to other visitors.',
  },
  ta: {
    eyebrow: 'ஜெப பலிபீடம்',
    heading: 'உங்கள் ஜெப விண்ணப்பத்தை சமர்ப்பிக்கவும்',
    subtitle:
      'உங்கள் ஜெபத் தேவைகளை நம்பிக்கையுடன் பகிருங்கள். அனைத்து விண்ணப்பங்களும் ரகசியமாகப் பாதுகாக்கப்படும்.',
    nameLabel: 'பெயர்',
    namePlaceholder: 'உங்கள் பெயரை உள்ளிடவும்',
    phoneLabel: 'தொடர்பு எண்',
    phonePlaceholder: '+91 98XXX XXXXX',
    requestLabel: 'ஜெப விண்ணப்பம்',
    requestPlaceholder: 'உங்கள் ஜெப விண்ணப்பத்தை இங்கே எழுதவும்...',
    consentLabel:
      'ஜெப வீரர்களால் உங்களை தொடர்புகொண்டு ஜெபிக்க விரும்புகிறீர்களா?',
    submitBtn: 'ஜெப விண்ணப்பத்தை சமர்ப்பிக்கவும்',
    privacyNote:
      'முழுமையான ரகசியம் காக்கப்படும். ஜெப விண்ணப்பங்கள் பொதுவில் பகிரப்படாது.',
  },
};

export function PrayerRequestSection() {
  const { lang: siteLang } = useLanguage();
  const [language, setLanguage] = useState<PrayerLanguage>('bilingual');
  const [name, setName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [prayerRequest, setPrayerRequest] = useState('');
  const [wantContact, setWantContact] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [altarImgFailed, setAltarImgFailed] = useState(false);

  useEffect(() => {
    setLanguage(siteLang === 'ta' ? 'ta' : 'bilingual');
  }, [siteLang]);

  const copy = COPY_BY_LANG[language];

  useEffect(() => {
    refreshScrollTriggers();
  }, [submitted]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!name.trim()) {
      nextErrors.name =
        language === 'ta'
          ? 'தயவுசெய்து உங்கள் பெயரை உள்ளிடவும்.'
          : 'Please enter your name / பெயரை உள்ளிடவும்.';
    }

    const digitsOnly = contactNumber.replace(/[^\d+]/g, '');
    if (wantContact && digitsOnly.length < 7) {
      nextErrors.contactNumber =
        language === 'ta'
          ? 'ஜெப வீரர்கள் தொடர்புகொள்ள சரியான தொலைபேசி எண்ணை உள்ளிடவும்.'
          : 'Please enter a valid contact number so Prayer Warriors can reach you.';
    } else if (contactNumber.trim() && digitsOnly.length < 7) {
      nextErrors.contactNumber =
        language === 'ta'
          ? 'சரியான தொலைபேசி எண்ணை உள்ளிடவும்.'
          : 'Please enter a valid contact number.';
    }

    if (!prayerRequest.trim() || prayerRequest.trim().length < 5) {
      nextErrors.prayerRequest =
        language === 'ta'
          ? 'தயவுசெய்து உங்கள் ஜெப விண்ணப்பத்தை உள்ளிடவும்.'
          : 'Please enter your prayer request / ஜெப விண்ணப்பத்தை உள்ளிடவும்.';
    }

    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setContactNumber('');
    setPrayerRequest('');
    setWantContact(false);
    setErrors({});
    setSubmitted(false);
  };

  const handleDownloadSummary = () => {
    const lines = [
      'HEBRON CASTLE CHURCH — PERSONAL PRAYER SUMMARY',
      `Name: ${name.trim()}`,
      contactNumber.trim() ? `Contact Number: ${contactNumber.trim()}` : 'Contact Number: Not provided',
      `Prayer Warriors Contact Requested: ${wantContact ? 'Yes' : 'No'}`,
      '',
      'Prayer Request:',
      prayerRequest.trim(),
      '',
      'Note: Personal copy generated locally in browser. Connect backend endpoint to transmit requests.',
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'hebron-prayer-request-copy.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="prayer-request"
      className="bg-white py-10 transition-colors duration-200 sm:py-14 dark:bg-[#0B1120]"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-slate-200/90 bg-white shadow-[0_20px_50px_-20px_rgba(15,23,42,0.16)] dark:border-slate-800 dark:bg-slate-900">
            {/* Sanctuary Prayer Altar Visual Strip */}
            <div className="relative h-48 overflow-hidden bg-slate-900 sm:h-56">
              {!altarImgFailed ? (
                <img
                  src={SANCTUARY_VISUALS.prayerAltar.src}
                  alt={SANCTUARY_VISUALS.prayerAltar.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={() => setAltarImgFailed(true)}
                  className="h-full w-full object-cover object-center opacity-85"
                />
              ) : (
                <div className="h-full w-full bg-slate-900" />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-3 p-6 text-white sm:flex-row sm:items-end sm:px-10">
                <div>
                  <p className="font-tamil text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
                    {copy.eyebrow}
                  </p>
                  <h2 className="mt-1 font-tamil font-display text-2xl font-bold text-white sm:text-3xl">
                    {copy.heading}
                  </h2>
                </div>

                <div
                  role="group"
                  aria-label="Select prayer request form language"
                  className="inline-flex shrink-0 self-start rounded-full border border-white/25 bg-slate-950/70 p-1 backdrop-blur-md sm:self-auto"
                >
                  <button
                    type="button"
                    onClick={() => setLanguage('bilingual')}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      language === 'bilingual'
                        ? 'bg-[#154D99] text-white'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    தமிழ் / EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('ta')}
                    className={`font-tamil rounded-full px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      language === 'ta'
                        ? 'bg-[#154D99] text-white'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    தமிழ்
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('en')}
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      language === 'en'
                        ? 'bg-[#154D99] text-white'
                        : 'text-slate-200 hover:text-white'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-10 lg:p-12">
              <p className="font-tamil text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {copy.subtitle}
              </p>

              {submitted ? (
                <motion.div
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, scale: 0.98, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-8 rounded-2xl border border-sky-200 bg-sky-50/70 p-8 text-center dark:border-sky-900/50 dark:bg-slate-800"
                >
                  <CheckCircle2
                    className="mx-auto h-11 w-11 text-[#154D99] dark:text-[#38BDF8]"
                    aria-hidden="true"
                  />
                  <h3 className="mt-4 font-tamil font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {language === 'ta'
                      ? 'விண்ணப்பம் சரிபார்க்கப்பட்டது'
                      : 'Prayer Request Prepared & Validated'}
                  </h3>
                  <p className="mx-auto mt-3 max-w-lg font-tamil text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {language === 'ta'
                      ? 'உங்கள் ஜெப விண்ணப்பம் இந்த இணையதள மாதிரியில் சரிபார்க்கப்பட்டது. சர்ச் பாதுகாப்பான சேவையகத்துடன் (Backend) இணைக்கப்பட்ட பிறகு இது நேரடியாக ஜெபக் குழுவுக்கு அனுப்பப்படும்.'
                      : 'Your bilingual prayer request has been validated locally. No personal details are stored or exposed publicly. Connect the form action to the church’s secure backend to deliver submissions to the Prayer Warriors team.'}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleDownloadSummary}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-slate-200 bg-white px-5 py-2.5 font-tamil text-sm font-semibold text-slate-800 transition-colors hover:border-[#154D99] hover:text-[#154D99] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                    >
                      {language === 'ta'
                        ? 'தனிப்பட்ட நகலை சேமி (.txt)'
                        : 'Save Personal Copy (.txt)'}
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#154D99] px-6 py-2.5 font-tamil text-sm font-semibold text-white transition-all duration-200 ease-editorial hover:bg-[#0F3A75] active:scale-[0.98]"
                    >
                      {language === 'ta'
                        ? 'மற்றொரு விண்ணப்பத்தைத் தயாரிக்க'
                        : 'Prepare Another Request'}
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="prayer-name"
                        className="block font-tamil text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-300"
                      >
                        {copy.nameLabel} <span className="text-rose-600">*</span>
                      </label>
                      <input
                        id="prayer-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder={copy.namePlaceholder}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'prayer-name-error' : undefined}
                        className={`mt-2 w-full rounded-xl border bg-slate-50 px-4 py-3 font-tamil text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:bg-white focus:outline-none dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800 ${
                          errors.name
                            ? 'border-rose-500'
                            : 'border-slate-200 focus:border-[#154D99] dark:border-slate-700 dark:focus:border-[#38BDF8]'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="prayer-name-error"
                          role="alert"
                          className="mt-1.5 font-tamil text-xs font-medium text-rose-600 dark:text-rose-400"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="prayer-phone"
                        className="block font-tamil text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-300"
                      >
                        {copy.phoneLabel}
                        {wantContact && <span className="text-rose-600"> *</span>}
                      </label>
                      <input
                        id="prayer-phone"
                        type="tel"
                        value={contactNumber}
                        onChange={(e) => {
                          setContactNumber(e.target.value);
                          if (errors.contactNumber) {
                            setErrors((prev) => ({ ...prev, contactNumber: undefined }));
                          }
                        }}
                        placeholder={copy.phonePlaceholder}
                        aria-invalid={Boolean(errors.contactNumber)}
                        aria-describedby={
                          errors.contactNumber ? 'prayer-phone-error' : undefined
                        }
                        className={`mt-2 w-full rounded-xl border bg-slate-50 px-4 py-3 text-sm tabular-nums text-slate-900 transition-colors placeholder:text-slate-400 focus:bg-white focus:outline-none dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800 ${
                          errors.contactNumber
                            ? 'border-rose-500'
                            : 'border-slate-200 focus:border-[#154D99] dark:border-slate-700 dark:focus:border-[#38BDF8]'
                        }`}
                      />
                      {errors.contactNumber && (
                        <p
                          id="prayer-phone-error"
                          role="alert"
                          className="mt-1.5 font-tamil text-xs font-medium text-rose-600 dark:text-rose-400"
                        >
                          {errors.contactNumber}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="prayer-message"
                        className="block font-tamil text-xs font-semibold tracking-wide text-slate-700 dark:text-slate-300"
                      >
                        {copy.requestLabel} <span className="text-rose-600">*</span>
                      </label>
                      <span className="text-[11px] tabular-nums text-slate-500 dark:text-slate-400">
                        {prayerRequest.length} chars
                      </span>
                    </div>
                    <textarea
                      id="prayer-message"
                      rows={5}
                      required
                      value={prayerRequest}
                      onChange={(e) => {
                        setPrayerRequest(e.target.value);
                        if (errors.prayerRequest) {
                          setErrors((prev) => ({ ...prev, prayerRequest: undefined }));
                        }
                      }}
                      placeholder={copy.requestPlaceholder}
                      aria-invalid={Boolean(errors.prayerRequest)}
                      aria-describedby={
                        errors.prayerRequest ? 'prayer-message-error' : undefined
                      }
                      className={`mt-2 w-full rounded-xl border bg-slate-50 px-4 py-3 font-tamil text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:bg-white focus:outline-none dark:bg-slate-800 dark:text-white dark:focus:bg-slate-800 ${
                        errors.prayerRequest
                          ? 'border-rose-500'
                          : 'border-slate-200 focus:border-[#154D99] dark:border-slate-700 dark:focus:border-[#38BDF8]'
                      }`}
                    />
                    {errors.prayerRequest && (
                      <p
                        id="prayer-message-error"
                        role="alert"
                        className="mt-1.5 font-tamil text-xs font-medium text-rose-600 dark:text-rose-400"
                      >
                        {errors.prayerRequest}
                      </p>
                    )}
                  </div>

                  {/* Optional Contact Consent Checkbox */}
                  <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 transition-colors hover:border-sky-300 dark:border-slate-800 dark:bg-slate-800/60">
                    <label
                      htmlFor="prayer-warrior-consent"
                      className="flex cursor-pointer items-start gap-3"
                    >
                      <input
                        id="prayer-warrior-consent"
                        type="checkbox"
                        checked={wantContact}
                        onChange={(e) => setWantContact(e.target.checked)}
                        className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#154D99]"
                      />
                      <span className="font-tamil text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                        {copy.consentLabel}
                      </span>
                    </label>
                  </div>

                  <div className="flex flex-col justify-between gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center dark:border-slate-800">
                    <p className="flex items-center gap-2 font-tamil text-xs text-slate-500 dark:text-slate-400">
                      <Lock className="h-4 w-4 shrink-0 text-[#154D99] dark:text-[#38BDF8]" aria-hidden="true" />
                      <span>{copy.privacyNote}</span>
                    </p>

                    <button
                      type="submit"
                      className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#154D99] px-6 py-3 font-tamil text-sm font-semibold text-white shadow-sm shadow-blue-900/25 transition-all duration-200 ease-editorial hover:bg-[#0F3A75] active:scale-[0.98]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{copy.submitBtn}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
