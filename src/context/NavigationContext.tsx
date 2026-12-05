import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { prefersReducedMotion, refreshScrollTriggers } from '../lib/gsapConfig';

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'sermons'
  | 'songs'
  | 'gallery'
  | 'ministries'
  | 'publications'
  | 'membership'
  | 'testimonies'
  | 'prayer-request'
  | 'contact';

const HASH_TO_PAGE: Record<string, PageId> = {
  home: 'home',
  about: 'about',
  services: 'services',
  sermons: 'sermons',
  songs: 'songs',
  gallery: 'gallery',
  ministries: 'ministries',
  publications: 'publications',
  membership: 'membership',
  branches: 'membership',
  testimonies: 'testimonies',
  'prayer-request': 'prayer-request',
  contact: 'contact',
  connect: 'contact',
  'motto-banner': 'home',
};

function resolvePageFromHash(): PageId {
  if (typeof window === 'undefined') return 'home';
  const rawHash = window.location.hash.replace(/^#/, '').toLowerCase();
  return HASH_TO_PAGE[rawHash] ?? 'home';
}

interface NavigationContextValue {
  currentPage: PageId;
  navigateTo: (page: PageId | string) => void;
}

const NavigationContext = createContext<NavigationContextValue | undefined>(undefined);

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [currentPage, setCurrentPage] = useState<PageId>(resolvePageFromHash);

  useEffect(() => {
    const onHashChange = () => {
      const next = resolvePageFromHash();
      setCurrentPage(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
      window.setTimeout(() => refreshScrollTriggers(), 80);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback((target: PageId | string) => {
    const clean = target.replace(/^#/, '').toLowerCase();
    const resolved = HASH_TO_PAGE[clean] ?? 'home';

    setCurrentPage(resolved);

    const nextHash = resolved === 'home' ? '#home' : `#${resolved}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    if (clean === 'motto-banner') {
      window.setTimeout(() => {
        const el = document.getElementById('motto-banner');
        el?.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'start',
        });
      }, 60);
    } else if (clean === 'branches') {
      window.setTimeout(() => {
        const el = document.getElementById('branches');
        if (el) {
          el.scrollIntoView({
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
            block: 'start',
          });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      }, 80);
    } else {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    }

    window.setTimeout(() => refreshScrollTriggers(), 230);
    window.setTimeout(() => refreshScrollTriggers(), 450);
  }, []);

  return (
    <NavigationContext.Provider value={{ currentPage, navigateTo }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error('useNavigation must be used within a NavigationProvider');
  }
  return context;
}
