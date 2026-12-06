import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { DesignPortfolioItem, PORTFOLIO_ITEMS } from '../data/nowaehData';
import { DesignArtworkVisual } from './DesignArtworkVisual';
import { MotionAnchor, MotionButton } from './MotionButtons';
import { WHATSAPP_DISPLAY, getGeneralInquiryWhatsAppUrl } from '../utils/whatsapp';

interface HeroSectionProps {
  onCreateDesign: () => void;
  onExploreGallery: () => void;
  onInspectItem: (item: DesignPortfolioItem) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onCreateDesign,
  onExploreGallery,
  onInspectItem,
}) => {
  // Curated 5-piece editorial collage showcasing diversity of Nōwæh designs
  const posterPiece = PORTFOLIO_ITEMS[0]; // Aurore Poster (3:4)
  const weddingPiece = PORTFOLIO_ITEMS[1]; // Wedding Suite (4:3)
  const eventPiece = PORTFOLIO_ITEMS[2]; // Synaesthesia Event Poster (3:4)
  const productPiece = PORTFOLIO_ITEMS[3]; // Skincare Ad (4:3)
  const eduPiece = PORTFOLIO_ITEMS[5]; // Botanical Study Plate (4:3)
  const aiArtPiece = PORTFOLIO_ITEMS[4]; // Solstice AI Art (3:4)

  return (
    <section className="relative pt-8 pb-16 lg:pt-12 lg:pb-24 overflow-hidden">
      {/* Calm atmospheric studio warmth — zero harsh neon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#B88C9A]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-[440px] h-[440px] rounded-full bg-[#D9C9B8]/5 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Typographic Focal Zone */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-start"
          >
            <p className="text-xs uppercase tracking-[0.22em] text-[#B88C9A] mb-4">
              Bring your idea · We create a design around it
            </p>

            <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.75rem] font-medium leading-[1.06] tracking-[-0.015em] text-[#F1EAE4] mb-5">
              Your ideas, beautifully imagined.
            </h1>

            <p className="text-base sm:text-lg text-[#B8AFB5] leading-relaxed max-w-md mb-8">
              Custom designs for your ideas, occasions, and creative projects.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <MotionButton
                variant="primary"
                size="lg"
                onClick={onCreateDesign}
              >
                <span>Create Your Design</span>
                <ArrowRight className="w-4 h-4" />
              </MotionButton>

              <MotionButton
                variant="secondary"
                size="lg"
                onClick={onExploreGallery}
              >
                Explore Gallery
              </MotionButton>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 border-t border-[#F1EAE4]/10 w-full max-w-md">
              <MotionAnchor
                href={getGeneralInquiryWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="sm"
                tiltOnHover
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#B88C9A]" />
                <span>Order on WhatsApp · {WHATSAPP_DISPLAY}</span>
              </MotionAnchor>

              <span className="font-display italic text-[15px] tracking-[0.02em] text-[#D9C9B8]/90">
                AI-powered creativity. Thoughtfully designed.
              </span>
            </div>
          </motion.div>

          {/* Right Picture-First Exhibition Collage */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-3.5 sm:gap-4 items-stretch">
            {/* Column A: Tall Editorial Poster + Educational Plate */}
            <div className="col-span-6 sm:col-span-5 flex flex-col gap-3.5 sm:gap-4">
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onInspectItem(posterPiece)}
                className="group relative aspect-[3/4] rounded-xl overflow-hidden bg-[#302B32] border border-[#F1EAE4]/10 hover:border-[#B88C9A]/50 transition-colors duration-300 text-left cursor-pointer shadow-xl shadow-black/25"
              >
                <DesignArtworkVisual
                  imageUrl={posterPiece.imageUrl}
                  graphicPlate={posterPiece.graphicPlate}
                  title={posterPiece.title}
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#211F24]/90 via-[#211F24]/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />
                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                  <div>
                    <p className="text-[11px] text-[#D9C9B8]">Posters · Sample Design</p>
                    <p className="font-display text-base text-[#F1EAE4] leading-snug">
                      {posterPiece.title}
                    </p>
                  </div>
                </div>
              </motion.button>

              <motion.button
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onInspectItem(eduPiece)}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-[#302B32] border border-[#F1EAE4]/10 hover:border-[#B88C9A]/50 transition-colors duration-300 text-left cursor-pointer shadow-lg shadow-black/20"
              >
                <DesignArtworkVisual
                  imageUrl={eduPiece.imageUrl}
                  graphicPlate={eduPiece.graphicPlate}
                  title={eduPiece.title}
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#211F24]/85 via-transparent to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3">
                  <p className="text-[11px] text-[#D9C9B8]">Education · Sample Design</p>
                  <p className="font-display text-sm text-[#F1EAE4]">Botanical Study Plate</p>
                </div>
              </motion.button>
            </div>

            {/* Column B: Wedding Suite + Event Poster + Product/AI Art Duo */}
            <div className="col-span-6 sm:col-span-7 flex flex-col gap-3.5 sm:gap-4">
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onInspectItem(weddingPiece)}
                className="group relative aspect-[4/3] rounded-xl overflow-hidden bg-[#302B32] border border-[#F1EAE4]/10 hover:border-[#B88C9A]/50 transition-colors duration-300 text-left cursor-pointer shadow-xl shadow-black/25"
              >
                <DesignArtworkVisual
                  imageUrl={weddingPiece.imageUrl}
                  graphicPlate={weddingPiece.graphicPlate}
                  title={weddingPiece.title}
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#211F24]/90 via-[#211F24]/10 to-transparent" />
                <div className="absolute bottom-3 left-3.5 right-3.5 flex items-end justify-between">
                  <div>
                    <p className="text-[11px] text-[#D9C9B8]">Invitations · Sample Design</p>
                    <p className="font-display text-base sm:text-lg text-[#F1EAE4] leading-snug">
                      {weddingPiece.title}
                    </p>
                  </div>
                </div>
              </motion.button>

              <div className="grid grid-cols-2 gap-3.5 sm:gap-4 flex-1">
                <motion.button
                  type="button"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onInspectItem(eventPiece)}
                  className="group relative aspect-[3/4] rounded-xl overflow-hidden bg-[#302B32] border border-[#F1EAE4]/10 hover:border-[#B88C9A]/50 transition-colors duration-300 text-left cursor-pointer shadow-lg shadow-black/20"
                >
                  <DesignArtworkVisual
                    imageUrl={eventPiece.imageUrl}
                    graphicPlate={eventPiece.graphicPlate}
                    title={eventPiece.title}
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#211F24]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <p className="text-[10px] text-[#D9C9B8]">Event · Sample</p>
                    <p className="font-display text-sm text-[#F1EAE4] leading-tight truncate">
                      {eventPiece.title}
                    </p>
                  </div>
                </motion.button>

                <div className="flex flex-col gap-3.5 sm:gap-4">
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onInspectItem(productPiece)}
                    className="group relative flex-1 min-h-[100px] rounded-xl overflow-hidden bg-[#302B32] border border-[#F1EAE4]/10 hover:border-[#B88C9A]/50 transition-colors duration-300 text-left cursor-pointer"
                  >
                    <DesignArtworkVisual
                      imageUrl={productPiece.imageUrl}
                      graphicPlate={productPiece.graphicPlate}
                      title={productPiece.title}
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#211F24]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-2 left-2.5 right-2.5">
                      <p className="text-[10px] text-[#D9C9B8] truncate">Product Creative</p>
                    </div>
                  </motion.button>

                  <motion.button
                    type="button"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onInspectItem(aiArtPiece)}
                    className="group relative flex-1 min-h-[100px] rounded-xl overflow-hidden bg-[#302B32] border border-[#F1EAE4]/10 hover:border-[#B88C9A]/50 transition-colors duration-300 text-left cursor-pointer"
                  >
                    <DesignArtworkVisual
                      imageUrl={aiArtPiece.imageUrl}
                      graphicPlate={aiArtPiece.graphicPlate}
                      title={aiArtPiece.title}
                      className="transition-transform duration-500 ease-out group-hover:scale-[1.06]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#211F24]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-2 left-2.5 right-2.5">
                      <p className="text-[10px] text-[#D9C9B8] truncate">Custom AI Art</p>
                    </div>
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
