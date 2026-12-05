import { useState, type MouseEvent } from 'react';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useNavigation, type PageId } from '../context/NavigationContext';
import {
  CHURCH_INFO,
  CHURCH_LOGO,
  HEBRON_MINISTRIES_INFO,
  MINISTRIES,
  SOCIAL_CHANNELS,
} from '../data/churchData';

const FOOTER_NAV: Array<{ page: PageId; en: string; ta: string }> = [
  { page: 'home', en: 'Home', ta: 'முகப்பு' },
  { page: 'about', en: 'About Us', ta: 'எங்களைப் பற்றி' },
  { page: 'services', en: 'Sunday Services', ta: 'ஞாயிறு ஆராதனைகள்' },
  { page: 'sermons', en: 'Sermons', ta: 'தேவ செய்திகள்' },
  { page: 'songs', en: 'Hebron Songs', ta: 'எபிரோன் பாடல்கள்' },
  { page: 'gallery', en: 'Photo Gallery', ta: 'புகைப்படத் தொகுப்பு' },
  { page: 'publications', en: 'Books & Magazine', ta: 'நூல்கள் & இதழ்' },
  { page: 'membership', en: 'Membership & Branches', ta: 'அங்கத்துவம் & கிளைகள்' },
  { page: 'testimonies', en: 'Testimonies', ta: 'சாட்சிகள்' },
  { page: 'contact', en: 'Contact', ta: 'தொடர்பு' },
];

export function Footer() {
  const { lang, t } = useLanguage();
  const { navigateTo } = useNavigation();
  const [logoFailed, setLogoFailed] = useState(false);
  const currentYear = new Date().getFullYear();

  const handlePageLink = (e: MouseEvent<HTMLAnchorElement>, page: PageId) => {
    e.preventDefault();
    navigateTo(page);
  };

  return (
    <footer className="border-t border-slate-200 bg-slate-900 text-slate-100 dark:border-slate-800 dark:bg-[#070B14]">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand & Motto Column */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-12 shrink-0 items-center justify-center">
                {!logoFailed ? (
                  <img
                    src={CHURCH_LOGO.src}
                    alt={CHURCH_LOGO.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setLogoFailed(true)}
                    className="h-full w-auto object-contain"
                  />
                ) : (
                  <span className="font-display text-sm font-bold text-[#38BDF8]">HC</span>
                )}
              </span>
              <div>
                <p className="font-brand text-[15px] font-bold tracking-[0.055em] text-white">
                  {CHURCH_INFO.name}
                </p>
                <p className="font-tamil text-xs text-[#38BDF8]">
                  {t('Nungambakkam · Chennai', 'நுங்கம்பாக்கம் · சென்னை')}
                </p>
              </div>
            </div>

            <blockquote className="mt-4 font-tamil font-display text-sm leading-relaxed font-medium text-slate-200">
              “{lang === 'ta' ? CHURCH_INFO.mottoTa : CHURCH_INFO.motto}”
              <footer className="mt-1 font-tamil text-xs font-semibold tracking-wider text-[#38BDF8] uppercase not-italic">
                {lang === 'ta' ? CHURCH_INFO.mottoReferenceTa : CHURCH_INFO.mottoReference}
              </footer>
            </blockquote>

            <div className="mt-5">
              <a
                href="#prayer-request"
                onClick={(e) => handlePageLink(e, 'prayer-request')}
                className="inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#154D99] px-5 py-2 font-tamil text-xs font-semibold text-white transition-all duration-200 ease-editorial hover:bg-[#0F3A75] active:scale-[0.98]"
              >
                {t('Submit Prayer Request', 'ஜெப விண்ணப்பம் சமர்ப்பிக்கவும்')}
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-tamil text-xs font-semibold tracking-[0.18em] text-[#38BDF8] uppercase">
              {t('Navigation', 'வழிசெலுத்தல்')}
            </h3>
            <ul className="mt-3.5 space-y-2 font-tamil text-xs">
              {FOOTER_NAV.map((item) => (
                <li key={item.page}>
                  <a
                    href={`#${item.page}`}
                    onClick={(e) => handlePageLink(e, item.page)}
                    className="text-slate-300 transition-colors duration-200 hover:text-white"
                  >
                    {lang === 'ta' ? item.ta : item.en}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Ministries Links Column */}
          <div className="lg:col-span-3">
            <h3 className="font-tamil text-xs font-semibold tracking-[0.18em] text-[#38BDF8] uppercase">
              {t('Ministries', 'ஊழியங்கள்')}
            </h3>
            <ul className="mt-3.5 space-y-2 font-tamil text-xs">
              {MINISTRIES.slice(0, 8).map((ministry) => (
                <li key={ministry.id}>
                  <a
                    href="#ministries"
                    onClick={(e) => handlePageLink(e, 'ministries')}
                    className="text-slate-300 transition-colors duration-200 hover:text-white"
                  >
                    {lang === 'ta' ? ministry.nameTa : ministry.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#ministries"
                  onClick={(e) => handlePageLink(e, 'ministries')}
                  className="font-semibold text-[#38BDF8] transition-colors duration-200 hover:text-white"
                >
                  {t('View all 14 ministries →', 'அனைத்து 14 ஊழியங்களையும் காண்க →')}
                </a>
              </li>
            </ul>
          </div>

          {/* Distinct Contact Details Column */}
          <div className="lg:col-span-3">
            <h3 className="font-tamil text-xs font-semibold tracking-[0.18em] text-[#38BDF8] uppercase">
              {t('Addresses & Contact', 'முகவரிகள் & தொடர்பு')}
            </h3>

            <div className="mt-3.5 space-y-4 font-tamil text-xs leading-relaxed text-slate-300">
              <div>
                <p className="font-semibold text-white">{CHURCH_INFO.address.name}</p>
                <p className="mt-1 flex items-start gap-2">
                  <MapPin
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38BDF8]"
                    aria-hidden="true"
                  />
                  <span>
                    {lang === 'ta'
                      ? CHURCH_INFO.address.linesTa.join(' ')
                      : CHURCH_INFO.address.fullSingleLine}
                  </span>
                </p>
                <p className="mt-1 flex items-center gap-2">
                  <Phone
                    className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]"
                    aria-hidden="true"
                  />
                  <a
                    href={CHURCH_INFO.address.phoneHref}
                    className="font-semibold tabular-nums text-white transition-colors hover:text-[#38BDF8]"
                  >
                    {CHURCH_INFO.address.phoneDisplay}
                  </a>
                </p>
              </div>

              <div className="border-t border-slate-800 pt-3.5">
                <p className="font-semibold text-white">
                  {lang === 'ta'
                    ? HEBRON_MINISTRIES_INFO.address.nameTa
                    : HEBRON_MINISTRIES_INFO.address.name}
                </p>
                <p className="mt-1">
                  {lang === 'ta'
                    ? HEBRON_MINISTRIES_INFO.address.linesTa.join(' ')
                    : HEBRON_MINISTRIES_INFO.address.lines.join(' ')}
                </p>
                <p className="mt-1 flex items-center gap-2">
                  <Phone
                    className="h-3.5 w-3.5 shrink-0 text-[#38BDF8]"
                    aria-hidden="true"
                  />
                  <a
                    href={HEBRON_MINISTRIES_INFO.address.phoneHref}
                    className="font-semibold tabular-nums text-white transition-colors hover:text-[#38BDF8]"
                  >
                    {HEBRON_MINISTRIES_INFO.address.phoneDisplay}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Official Channels Strip + Copyright */}
        <div className="mt-10 border-t border-slate-800 pt-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
              {SOCIAL_CHANNELS.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-tamil text-slate-300 transition-colors duration-200 hover:text-[#38BDF8]"
                >
                  <span>{lang === 'ta' ? channel.nameTa : channel.name}</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
            </div>
            <p className="font-tamil text-xs text-slate-400">
              © {currentYear}{' '}
              {t(
                'Hebron Castle Church, Chennai. All rights reserved.',
                'Hebron Castle Church, சென்னை. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.'
              )}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
