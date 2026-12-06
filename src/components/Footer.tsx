import React from 'react';
import { motion } from 'motion/react';
import { Mail, MessageCircle } from 'lucide-react';
import { PageRoute, PortfolioFilter } from '../data/nowaehData';
import { MotionAnchor } from './MotionButtons';
import { WHATSAPP_DISPLAY, getGeneralInquiryWhatsAppUrl } from '../utils/whatsapp';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onExplorePortfolioCategory: (filter: PortfolioFilter) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onExplorePortfolioCategory,
}) => {
  const linkClass =
    'text-sm text-[#B8AFB5] hover:text-[#D9C9B8] transition-colors duration-200 cursor-pointer text-left inline-block';

  return (
    <footer className="bg-[#1B191E] border-t border-[#F1EAE4]/10 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#F1EAE4]/10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-3.5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-3xl font-semibold text-[#F1EAE4] hover:text-[#D9C9B8] transition-colors cursor-pointer"
            >
              Nōwæh
            </button>
            <p className="text-sm text-[#B8AFB5] leading-relaxed max-w-xs">
              Bring your idea. We create a design around it—crafting bespoke posters, invitations, educational charts, and digital visuals.
            </p>
            <div className="pt-1">
              <MotionAnchor
                href={getGeneralInquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="sm"
                tiltOnHover
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#B88C9A]" />
                <span>WhatsApp · {WHATSAPP_DISPLAY}</span>
              </MotionAnchor>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[#D9C9B8]">Explore</p>
            <ul className="space-y-2">
              {[
                { label: 'Home', page: 'home' as PageRoute },
                { label: 'Portfolio', page: 'portfolio' as PageRoute },
                { label: 'Pricing', page: 'pricing' as PageRoute },
                { label: 'How It Works', page: 'how-it-works' as PageRoute },
                { label: 'Reviews', page: 'reviews' as PageRoute },
                { label: 'FAQ', page: 'faq' as PageRoute },
              ].map((item) => (
                <li key={item.page}>
                  <motion.button
                    type="button"
                    whileHover={{ x: 3 }}
                    transition={{ duration: 0.15 }}
                    onClick={() => onNavigate(item.page)}
                    className={linkClass}
                  >
                    {item.label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[#D9C9B8]">Services</p>
            <ul className="space-y-2">
              {[
                { label: 'Invitations & Cards', filter: 'Invitations' as PortfolioFilter },
                { label: 'Posters & Flyers', filter: 'Posters' as PortfolioFilter },
                { label: 'Education Designs', filter: 'Education' as PortfolioFilter },
                { label: 'Business & Social Media', filter: 'Business' as PortfolioFilter },
                { label: 'Presentations & Timelines', filter: 'Presentations' as PortfolioFilter },
              ].map((srv) => (
                <li key={srv.label}>
                  <motion.button
                    type="button"
                    whileHover={{ x: 3 }}
                    transition={{ duration: 0.15 }}
                    onClick={() => onExplorePortfolioCategory(srv.filter)}
                    className={linkClass}
                  >
                    {srv.label}
                  </motion.button>
                </li>
              ))}
              <li>
                <motion.button
                  type="button"
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.15 }}
                  onClick={() => onNavigate('services')}
                  className="text-sm text-[#B88C9A] hover:text-[#F1EAE4] transition-colors cursor-pointer"
                >
                  All Services →
                </motion.button>
              </li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[#D9C9B8]">Contact &amp; Legal</p>
            <ul className="space-y-2">
              <li>
                <motion.button
                  type="button"
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.15 }}
                  onClick={() => onNavigate('order')}
                  className={linkClass}
                >
                  Create Your Design
                </motion.button>
              </li>
              <li>
                <motion.button
                  type="button"
                  whileHover={{ x: 3 }}
                  transition={{ duration: 0.15 }}
                  onClick={() => onNavigate('contact')}
                  className={linkClass}
                >
                  Contact Studio
                </motion.button>
              </li>
              <li className="pt-1">
                <a
                  href={getGeneralInquiryWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm text-[#B8AFB5] hover:text-[#B88C9A] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Direct Inquiry</span>
                </a>
              </li>
              <li className="pt-2 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('terms')}
                  className="text-xs text-[#B8AFB5]/80 hover:text-[#F1EAE4] transition-colors cursor-pointer"
                >
                  Terms of Service
                </button>
                <span aria-hidden="true" className="text-[#F1EAE4]/20">·</span>
                <button
                  type="button"
                  onClick={() => onNavigate('privacy')}
                  className="text-xs text-[#B8AFB5]/80 hover:text-[#F1EAE4] transition-colors cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Transparency & Copyright Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#B8AFB5]/80">
          <p>
            Designs are created using AI-assisted tools and Canva, with manual customization and review.
          </p>
          <p className="whitespace-nowrap shrink-0 text-[#B8AFB5]">
            © Nōwæh. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
