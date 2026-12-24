import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  DesignPortfolioItem,
  PORTFOLIO_FILTERS,
  PORTFOLIO_ITEMS,
  PortfolioFilter,
} from '../data/nowaehData';
import { DesignArtworkVisual } from './DesignArtworkVisual';
import { MotionButton } from './MotionButtons';

interface GallerySectionProps {
  mode: 'home-preview' | 'full-page';
  activeFilter: PortfolioFilter;
  onFilterChange: (filter: PortfolioFilter) => void;
  onSelectItem: (item: DesignPortfolioItem) => void;
  onViewAllPortfolio?: () => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  mode,
  activeFilter,
  onFilterChange,
  onSelectItem,
  onViewAllPortfolio,
}) => {
  const filteredItems =
    activeFilter === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);

  const displayedItems =
    mode === 'home-preview' && activeFilter === 'All'
      ? filteredItems.slice(0, 9)
      : filteredItems;

  return (
    <section
      className={
        mode === 'home-preview'
          ? 'pt-8 pb-12 sm:pt-9 lg:pt-10 lg:pb-14 border-t border-[#F1EAE4]/8'
          : 'py-12 lg:py-16'
      }
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#B88C9A] mb-2">
              {mode === 'home-preview' ? 'Curated Exhibition' : 'Portfolio Gallery'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#F1EAE4] leading-tight">
              {mode === 'home-preview' ? 'Designs shaped around real ideas' : 'Explore sample creations'}
            </h2>
          </div>

          {mode === 'home-preview' && onViewAllPortfolio && (
            <MotionButton
              variant="secondary"
              size="md"
              onClick={onViewAllPortfolio}
            >
              <span>Full Portfolio</span>
              <ArrowUpRight className="w-4 h-4 text-[#B88C9A]" />
            </MotionButton>
          )}
        </motion.div>

        {/* Interactive Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter designs by category"
          className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-6 border-b border-[#F1EAE4]/10"
        >
          {PORTFOLIO_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter;
            return (
              <motion.button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isSelected}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.16 }}
                onClick={() => onFilterChange(filter)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
                  isSelected
                    ? 'bg-[#B88C9A] text-[#211F24] font-semibold'
                    : 'bg-[#302B32]/70 text-[#B8AFB5] hover:text-[#F1EAE4] hover:bg-[#3A343C]'
                }`}
              >
                {filter}
              </motion.button>
            );
          })}
        </div>

        {/* Masonry Gallery Grid (Images take ~80%+ visual focus) */}
        {displayedItems.length === 0 ? (
          <div className="rounded-xl bg-[#302B32] border border-[#F1EAE4]/10 p-10 text-center">
            <p className="font-display text-2xl text-[#F1EAE4] mb-2">
              No sample designs in this filter yet
            </p>
            <p className="text-sm text-[#B8AFB5] mb-5">
              We craft custom designs for this category on request.
            </p>
            <MotionButton variant="primary" size="md" onClick={() => onFilterChange('All')}>
              View All Designs
            </MotionButton>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {displayedItems.map((item, idx) => {
              const aspectClass =
                item.aspect === 'portrait'
                  ? 'aspect-[3/4]'
                  : item.aspect === 'square'
                  ? 'aspect-square'
                  : 'aspect-[4/3]';

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.04, 0.24),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => onSelectItem(item)}
                  className="break-inside-avoid group rounded-xl overflow-hidden bg-[#302B32] border border-[#F1EAE4]/10 hover:border-[#B88C9A]/55 transition-colors duration-300 cursor-pointer shadow-lg shadow-black/20"
                >
                  {/* Contained Artwork Frame */}
                  <div className={`relative w-full overflow-hidden bg-[#262329] ${aspectClass}`}>
                    <DesignArtworkVisual
                      imageUrl={item.imageUrl}
                      graphicPlate={item.graphicPlate}
                      title={item.title}
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />

                    {/* Subtle hover scrim & Create Similar action reveal */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#211F24]/90 via-[#211F24]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-4">
                      <span className="text-xs text-[#D9C9B8] font-medium">
                        Preview &amp; Customize
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#B88C9A] text-[#211F24] text-xs font-semibold shadow-sm transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        <span>{mode === 'full-page' ? 'Request a Similar Design' : 'Create Similar'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Minimal Editorial Caption Strip */}
                  <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#B8AFB5] truncate">
                        <span className="text-[#D9C9B8]">{item.category}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{item.isSample ? 'Sample Design' : 'Custom Work'}</span>
                      </p>
                      <h3 className="font-display text-lg font-medium text-[#F1EAE4] truncate mt-0.5">
                        {item.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectItem(item);
                      }}
                      className="text-xs text-[#B88C9A] hover:text-[#F1EAE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Customize
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
