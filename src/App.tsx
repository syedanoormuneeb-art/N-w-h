/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  DesignPortfolioItem,
  PageRoute,
  PortfolioFilter,
  PricingTier,
} from './data/nowaehData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { GallerySection } from './components/GallerySection';
import { ServicesPage, VisualCategoriesGrid } from './components/ServicesSection';
import { PricingSection } from './components/PricingSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { OrderPrefill, OrderSection } from './components/OrderSection';
import { ContactPage, FAQPage, LegalPage, ReviewsPage } from './components/InfoPages';
import { DesignDetailModal } from './components/DesignDetailModal';
import { Footer } from './components/Footer';

const VALID_PAGES: PageRoute[] = [
  'home',
  'services',
  'portfolio',
  'pricing',
  'how-it-works',
  'order',
  'reviews',
  'faq',
  'contact',
  'terms',
  'privacy',
];

function getInitialPage(): PageRoute {
  const hash = window.location.hash.replace('#', '') as PageRoute;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialPage);
  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioFilter>('All');
  const [selectedArtwork, setSelectedArtwork] = useState<DesignPortfolioItem | null>(null);
  const [orderPrefill, setOrderPrefill] = useState<OrderPrefill | null>(null);
  const homeGalleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialPage();
      setCurrentPage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleExplorePortfolioCategory = (filter: PortfolioFilter) => {
    setPortfolioFilter(filter);
    navigateTo('portfolio');
  };

  const handleSelectPackage = (pkg: PricingTier['name']) => {
    setOrderPrefill((prev) => ({ ...prev, packageChoice: pkg }));
    navigateTo('order');
  };

  const handleOrderService = (serviceTitle: string) => {
    setOrderPrefill({ designType: serviceTitle });
    navigateTo('order');
  };

  const handleCustomizeFromModal = (prefill: {
    designType: string;
    colorPreference: string;
    details: string;
    packageChoice: PricingTier['name'];
    referenceFileName?: string;
  }) => {
    setSelectedArtwork(null);
    setOrderPrefill(prefill);
    navigateTo('order');
  };

  const handleHeroExploreGallery = () => {
    if (currentPage === 'home' && homeGalleryRef.current) {
      homeGalleryRef.current.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigateTo('portfolio');
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#211F24] text-[#F1EAE4]">
        <Header currentPage={currentPage} onNavigate={navigateTo} />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              {currentPage === 'home' && (
                <>
                  <HeroSection
                    onCreateDesign={() => navigateTo('order')}
                    onExploreGallery={handleHeroExploreGallery}
                    onInspectItem={(item) => setSelectedArtwork(item)}
                  />

                  <div ref={homeGalleryRef}>
                    <GallerySection
                      mode="home-preview"
                      activeFilter={portfolioFilter}
                      onFilterChange={setPortfolioFilter}
                      onSelectItem={(item) => setSelectedArtwork(item)}
                      onViewAllPortfolio={() => navigateTo('portfolio')}
                    />
                  </div>

                  <VisualCategoriesGrid onExploreCategory={handleExplorePortfolioCategory} />

                  <HowItWorksSection
                    compact
                    onStartOrder={() => navigateTo('order')}
                  />

                  <PricingSection
                    compact
                    onSelectPackage={handleSelectPackage}
                  />
                </>
              )}

              {currentPage === 'services' && (
                <ServicesPage
                  onExploreCategory={handleExplorePortfolioCategory}
                  onOrderService={handleOrderService}
                />
              )}

              {currentPage === 'portfolio' && (
                <GallerySection
                  mode="full-page"
                  activeFilter={portfolioFilter}
                  onFilterChange={setPortfolioFilter}
                  onSelectItem={(item) => setSelectedArtwork(item)}
                />
              )}

              {currentPage === 'pricing' && (
                <PricingSection onSelectPackage={handleSelectPackage} />
              )}

              {currentPage === 'how-it-works' && (
                <HowItWorksSection onStartOrder={() => navigateTo('order')} />
              )}

              {currentPage === 'order' && <OrderSection prefill={orderPrefill} />}

              {currentPage === 'reviews' && (
                <ReviewsPage onStartOrder={() => navigateTo('order')} />
              )}

              {currentPage === 'faq' && <FAQPage onStartOrder={() => navigateTo('order')} />}

              {currentPage === 'contact' && <ContactPage />}

              {currentPage === 'terms' && <LegalPage type="terms" />}

              {currentPage === 'privacy' && <LegalPage type="privacy" />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer
          onNavigate={navigateTo}
          onExplorePortfolioCategory={handleExplorePortfolioCategory}
        />

        <DesignDetailModal
          item={selectedArtwork}
          onClose={() => setSelectedArtwork(null)}
          onCustomizeInOrderForm={handleCustomizeFromModal}
        />
      </div>
    </MotionConfig>
  );
}
