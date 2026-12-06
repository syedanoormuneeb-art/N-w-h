import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, MessageCircle, X } from 'lucide-react';
import { PageRoute } from '../data/nowaehData';
import { MotionAnchor, MotionButton } from './MotionButtons';
import { WHATSAPP_DISPLAY, getGeneralInquiryWhatsAppUrl } from '../utils/whatsapp';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_LINKS: { label: string; page: PageRoute }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Services', page: 'services' },
  { label: 'Portfolio', page: 'portfolio' },
  { label: 'Pricing', page: 'pricing' },
  { label: 'How It Works', page: 'how-it-works' },
  { label: 'Contact', page: 'contact' },
];

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#211F24]/95 backdrop-blur-md border-b border-[#F1EAE4]/10 shadow-lg shadow-black/20'
          : 'bg-[#211F24]/75 backdrop-blur-sm border-b border-[#F1EAE4]/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <motion.button
          type="button"
          onClick={() => handleNavClick('home')}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 400, damping: 24 }}
          className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-[#F1EAE4] hover:text-[#D9C9B8] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88C9A] rounded px-1"
        >
          Nōwæh
        </motion.button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
        >
          {NAV_LINKS.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <motion.button
                key={item.page}
                type="button"
                onClick={() => handleNavClick(item.page)}
                data-active={isActive}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className={`nav-link-underline whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88C9A] rounded py-1 ${
                  isActive
                    ? 'text-[#D9C9B8]'
                    : 'text-[#B8AFB5] hover:text-[#B88C9A]'
                }`}
              >
                {item.label}
              </motion.button>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Compact WhatsApp Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <MotionAnchor
            href={getGeneralInquiryWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            variant="whatsapp"
            size="sm"
            tiltOnHover
            aria-label="Chat on WhatsApp"
            className="hidden sm:inline-flex"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#B88C9A]" />
            <span>WhatsApp</span>
          </MotionAnchor>

          <MotionButton
            variant="primary"
            size="sm"
            onClick={() => handleNavClick('order')}
            className="hidden sm:inline-flex"
          >
            Create Your Design
          </MotionButton>

          {/* Mobile Menu Toggle */}
          <motion.button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            whileTap={{ scale: 0.92, rotate: 4 }}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#302B32] border border-[#F1EAE4]/12 text-[#F1EAE4] hover:border-[#B88C9A]/50 transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </div>
      </div>

      {/* Smooth Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden bg-[#27232A] border-b border-[#F1EAE4]/10"
          >
            <div className="px-5 py-5 flex flex-col gap-1.5">
              {NAV_LINKS.map((item, idx) => {
                const isActive = currentPage === item.page;
                return (
                  <motion.button
                    key={item.page}
                    type="button"
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03, duration: 0.2 }}
                    onClick={() => handleNavClick(item.page)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#302B32] text-[#D9C9B8]'
                        : 'text-[#F1EAE4]/85 hover:bg-[#302B32]/70 hover:text-[#B88C9A]'
                    }`}
                  >
                    {item.label}
                  </motion.button>
                );
              })}

              <div className="mt-3 pt-3 border-t border-[#F1EAE4]/10 flex flex-col gap-2.5">
                <MotionButton
                  variant="primary"
                  size="md"
                  onClick={() => handleNavClick('order')}
                  className="w-full"
                >
                  Create Your Design
                </MotionButton>
                <MotionAnchor
                  href={getGeneralInquiryWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  size="md"
                  className="w-full"
                >
                  <MessageCircle className="w-4 h-4 text-[#B88C9A]" />
                  <span>WhatsApp · {WHATSAPP_DISPLAY}</span>
                </MotionAnchor>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
