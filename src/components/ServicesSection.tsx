import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import {
  CORE_SERVICE_GROUPS,
  PortfolioFilter,
  VISUAL_CATEGORIES,
} from '../data/nowaehData';
import { DesignArtworkVisual } from './DesignArtworkVisual';
import { MotionAnchor, MotionButton } from './MotionButtons';
import { getGeneralInquiryWhatsAppUrl } from '../utils/whatsapp';

interface VisualCategoriesGridProps {
  onExploreCategory: (filter: PortfolioFilter) => void;
}

export const VisualCategoriesGrid: React.FC<VisualCategoriesGridProps> = ({
  onExploreCategory,
}) => {
  return (
    <section className="py-14 lg:py-20 border-t border-[#F1EAE4]/8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#B88C9A] mb-2">
              What We Create
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#F1EAE4]">
              Browse by visual category
            </h2>
          </div>
          <p className="text-sm text-[#B8AFB5] max-w-sm">
            Select a category to view sample works and customize your own version.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {VISUAL_CATEGORIES.map((cat, idx) => (
            <motion.button
              key={cat.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.42,
                delay: idx * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -4 }}
              whileTap={{ scale: 0.975 }}
              onClick={() => onExploreCategory(cat.portfolioFilter)}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-[#302B32] border border-[#F1EAE4]/10 hover:border-[#B88C9A]/55 transition-colors duration-300 text-left cursor-pointer shadow-md shadow-black/20"
            >
              <DesignArtworkVisual
                imageUrl={cat.imageUrl}
                graphicPlate={cat.graphicPlate}
                title={cat.title}
                className="transition-transform duration-500 ease-out group-hover:scale-[1.07]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#211F24]/92 via-[#211F24]/35 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-[11px] text-[#D9C9B8] truncate">{cat.caption}</p>
                  <h3 className="font-display text-xl font-medium text-[#F1EAE4] leading-tight mt-0.5">
                    {cat.title}
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#B88C9A] group-hover:text-[#F1EAE4] transition-colors whitespace-nowrap shrink-0">
                  <span>Explore Designs</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
};

interface ServicesPageProps {
  onExploreCategory: (filter: PortfolioFilter) => void;
  onOrderService: (serviceTitle: string) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onExploreCategory,
  onOrderService,
}) => {
  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-12"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-[#B88C9A] mb-2.5">
            Services
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#F1EAE4] leading-tight mb-4">
            Creative designs built around your exact need
          </h1>
          <p className="text-base text-[#B8AFB5] leading-relaxed">
            From personal celebrations to classroom charts and brand campaigns, every piece is crafted with AI-assisted imagery and Canva customization.
          </p>
        </motion.div>

        <div className="space-y-8">
          {CORE_SERVICE_GROUPS.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.48, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-2xl bg-[#302B32] border border-[#F1EAE4]/10 hover:border-[#B88C9A]/40 transition-colors duration-300 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              {/* Artwork Side */}
              <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[280px] overflow-hidden bg-[#262329]">
                <DesignArtworkVisual
                  imageUrl={service.imageUrl}
                  graphicPlate={service.graphicPlate}
                  title={service.title}
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                />
              </div>

              {/* Content Side */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div>
                  <p className="text-xs text-[#D9C9B8] mb-1.5">
                    0{idx + 1}. {service.popularFor}
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#F1EAE4] mb-2.5">
                    {service.title}
                  </h2>
                  <p className="text-sm text-[#B8AFB5] leading-relaxed mb-5 max-w-xl">
                    {service.subtitle}
                  </p>

                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#F1EAE4]/90 border-t border-[#F1EAE4]/10 pt-4">
                    {service.deliverables.map((item) => (
                      <span key={item} className="inline-flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B88C9A]" aria-hidden="true" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <MotionButton
                    variant="primary"
                    size="md"
                    onClick={() => onOrderService(service.title)}
                  >
                    <span>Request Design</span>
                    <ArrowRight className="w-4 h-4" />
                  </MotionButton>

                  <MotionButton
                    variant="secondary"
                    size="md"
                    onClick={() => onExploreCategory(service.portfolioFilter)}
                  >
                    Explore Designs
                  </MotionButton>

                  <MotionAnchor
                    href={getGeneralInquiryWhatsAppUrl(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="whatsapp"
                    size="md"
                    tiltOnHover
                  >
                    <MessageCircle className="w-4 h-4 text-[#B88C9A]" />
                    <span>WhatsApp</span>
                  </MotionAnchor>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
