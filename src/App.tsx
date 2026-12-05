import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HomeExploreSection } from './components/HomeExploreSection';
import { MembershipAndBranchesSection } from './components/MembershipAndBranchesSection';
import { MinistriesSection } from './components/MinistriesSection';
import { PrayerRequestSection } from './components/PrayerRequestSection';
import { PublicationsSection } from './components/PublicationsSection';
import { SermonsSection } from './components/SermonsSection';
import { ServicesSection } from './components/ServicesSection';
import { SocialMediaSection } from './components/SocialMediaSection';
import { SongsSection } from './components/SongsSection';
import { SubPageBar } from './components/SubPageBar';
import { TestimoniesSection } from './components/TestimoniesSection';
import { VideoModal, type ActiveVideo } from './components/VideoModal';
import { VisitModal } from './components/VisitModal';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { NavigationProvider, useNavigation } from './context/NavigationContext';
import { ThemeProvider } from './context/ThemeContext';
import { prefersReducedMotion, refreshScrollTriggers } from './lib/gsapConfig';

function ChurchAppContent() {
  const { t } = useLanguage();
  const { currentPage } = useNavigation();
  const [activeVideo, setActiveVideo] = useState<ActiveVideo | null>(null);
  const [visitModalOpen, setVisitModalOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        refreshScrollTriggers();
      });
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 560);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  const renderPageContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero onOpenVisitModal={() => setVisitModalOpen(true)} />
            <HomeExploreSection />
            <GallerySection compact />
          </>
        );
      case 'about':
        return <AboutSection />;
      case 'services':
        return <ServicesSection />;
      case 'sermons':
        return <SermonsSection onSelectVideo={setActiveVideo} />;
      case 'songs':
        return <SongsSection onSelectVideo={setActiveVideo} />;
      case 'gallery':
        return <GallerySection />;
      case 'ministries':
        return <MinistriesSection />;
      case 'publications':
        return <PublicationsSection />;
      case 'membership':
        return <MembershipAndBranchesSection />;
      case 'testimonies':
        return <TestimoniesSection />;
      case 'prayer-request':
        return <PrayerRequestSection />;
      case 'contact':
        return (
          <>
            <ContactSection />
            <SocialMediaSection />
          </>
        );
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col overflow-x-hidden bg-white text-slate-900 transition-colors duration-200 dark:bg-[#0B1120] dark:text-slate-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#154D99] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          {t('Skip to main content', 'முதன்மை உள்ளடக்கத்திற்குச் செல்லவும்')}
        </a>

        <Header />
        <SubPageBar />

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            >
              {renderPageContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />

        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              onClick={scrollToTop}
              aria-label={t('Back to top', 'மேலே செல்லவும்')}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              className="fixed right-5 bottom-5 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800 shadow-lg transition-colors hover:border-[#154D99] hover:bg-[#154D99] hover:text-white dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-[#38BDF8] dark:hover:bg-[#154D99]"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </motion.button>
          )}
        </AnimatePresence>

        <VisitModal open={visitModalOpen} onClose={() => setVisitModalOpen(false)} />
        <VideoModal
          video={activeVideo}
          onClose={() => setActiveVideo(null)}
          onSelectVideo={setActiveVideo}
        />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <NavigationProvider>
          <ChurchAppContent />
        </NavigationProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
