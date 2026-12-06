import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Clock, MessageCircle, Upload, X } from 'lucide-react';
import { DesignPortfolioItem } from '../data/nowaehData';
import { DesignArtworkVisual } from './DesignArtworkVisual';
import { MotionAnchor, MotionButton } from './MotionButtons';
import { buildWhatsAppUrl } from '../utils/whatsapp';

interface DesignDetailModalProps {
  item: DesignPortfolioItem | null;
  onClose: () => void;
  onCustomizeInOrderForm: (prefill: {
    designType: string;
    colorPreference: string;
    details: string;
    packageChoice: 'Basic Design' | 'Standard Design' | 'Premium Design Package';
    referenceFileName?: string;
  }) => void;
}

export const DesignDetailModal: React.FC<DesignDetailModalProps> = ({
  item,
  onClose,
  onCustomizeInOrderForm,
}) => {
  const [selectedVariationIdx, setSelectedVariationIdx] = useState(0);
  const [customIdea, setCustomIdea] = useState('');
  const [refFileName, setRefFileName] = useState('');

  useEffect(() => {
    setSelectedVariationIdx(0);
    setCustomIdea('');
    setRefFileName('');
  }, [item]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (item) {
      window.addEventListener('keydown', handleEsc);
    }
    return () => window.removeEventListener('keydown', handleEsc);
  }, [item, onClose]);

  const activeVariation = item?.styleVariations[selectedVariationIdx] ?? item?.styleVariations[0];

  const handleOpenOrderForm = () => {
    if (!item) return;
    onCustomizeInOrderForm({
      designType: `${item.category} — Inspired by "${item.title}"`,
      colorPreference: activeVariation ? activeVariation.name : '',
      details: customIdea,
      packageChoice: item.recommendedPackage,
      referenceFileName: refFileName || undefined,
    });
  };

  const whatsappDirectUrl = item
    ? buildWhatsAppUrl(
        `Hello Nōwæh! I love the "${item.title}" (${item.category}) sample design.${
          activeVariation ? ` Preferred style: ${activeVariation.name}.` : ''
        }${customIdea ? ` My idea/details: ${customIdea}.` : ''} Can we customize something similar?`
      )
    : '#';

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#141216]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
        >
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-2xl bg-[#302B32] border border-[#F1EAE4]/12 shadow-2xl shadow-black/50 overflow-hidden my-auto"
          >
            {/* Top right close control */}
            <motion.button
              type="button"
              onClick={onClose}
              whileHover={{ scale: 1.08, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.2 }}
              aria-label="Close design preview"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#211F24]/85 border border-[#F1EAE4]/15 text-[#F1EAE4] hover:border-[#B88C9A] hover:text-[#B88C9A] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </motion.button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              {/* Large Artwork Preview */}
              <div className="md:col-span-6 bg-[#211F24] p-5 sm:p-7 flex items-center justify-center">
                <div
                  className={`w-full overflow-hidden rounded-xl border border-[#F1EAE4]/10 shadow-xl ${
                    item.aspect === 'portrait'
                      ? 'aspect-[3/4] max-w-[330px]'
                      : item.aspect === 'square'
                      ? 'aspect-square max-w-[360px]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  <DesignArtworkVisual
                    imageUrl={item.imageUrl}
                    graphicPlate={item.graphicPlate}
                    title={item.title}
                  />
                </div>
              </div>

              {/* Quick Customization & Order Panel */}
              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#B8AFB5] mb-2">
                    <span className="text-[#D9C9B8]">{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.isSample ? 'Sample Design' : 'Studio Work'}</span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-[#F1EAE4] leading-tight">
                    {item.title}
                  </h2>

                  <p className="text-sm text-[#B8AFB5] mt-2.5 leading-relaxed">
                    {item.shortCaption}
                  </p>

                  {/* Style Variations */}
                  {item.styleVariations.length > 0 && (
                    <div className="mt-5">
                      <p className="text-xs uppercase tracking-[0.16em] text-[#B8AFB5] mb-2.5">
                        Style Variations
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {item.styleVariations.map((variant, idx) => {
                          const selected = idx === selectedVariationIdx;
                          return (
                            <motion.button
                              key={variant.name}
                              type="button"
                              whileTap={{ scale: 0.96 }}
                              onClick={() => setSelectedVariationIdx(idx)}
                              className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer border ${
                                selected
                                  ? 'bg-[#211F24] border-[#B88C9A] text-[#F1EAE4]'
                                  : 'bg-[#211F24]/50 border-[#F1EAE4]/10 text-[#B8AFB5] hover:border-[#F1EAE4]/25'
                              }`}
                            >
                              <span className="flex -space-x-1">
                                {variant.palette.map((hex) => (
                                  <span
                                    key={hex}
                                    className="w-2.5 h-2.5 rounded-full border border-[#211F24]"
                                    style={{ backgroundColor: hex }}
                                  />
                                ))}
                              </span>
                              <span>{variant.name}</span>
                            </motion.button>
                          );
                        })}
                      </div>
                      {activeVariation && (
                        <p className="text-xs text-[#D9C9B8]/85 mt-1.5">{activeVariation.note}</p>
                      )}
                    </div>
                  )}

                  {/* Quick Customization Note */}
                  <div className="mt-5 space-y-3">
                    <div>
                      <label
                        htmlFor="quick-idea"
                        className="block text-xs uppercase tracking-[0.16em] text-[#B8AFB5] mb-1.5"
                      >
                        Describe your idea or occasion
                      </label>
                      <textarea
                        id="quick-idea"
                        rows={2}
                        value={customIdea}
                        onChange={(e) => setCustomIdea(e.target.value)}
                        placeholder="Title, names, dates, colors, or size needed..."
                        className="w-full rounded-lg bg-[#211F24] border border-[#F1EAE4]/12 px-3.5 py-2.5 text-sm text-[#F1EAE4] placeholder:text-[#B8AFB5]/50 focus:outline-none focus:border-[#B88C9A]"
                      />
                    </div>

                    <div>
                      <label className="inline-flex items-center gap-2 text-xs text-[#D9C9B8] hover:text-[#F1EAE4] cursor-pointer transition-colors">
                        <Upload className="w-3.5 h-3.5 text-[#B88C9A]" />
                        <span>
                          {refFileName
                            ? `Reference selected: ${refFileName}`
                            : 'Attach reference image or logo (optional)'}
                        </span>
                        <input
                          type="file"
                          accept="image/*,.pdf"
                          className="sr-only"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) setRefFileName(f.name);
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                {/* Delivery & Place Order CTA */}
                <div className="pt-4 border-t border-[#F1EAE4]/10 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#B8AFB5]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#B88C9A]" />
                      Estimated delivery: <strong className="text-[#F1EAE4] font-medium">{item.deliveryEstimate}</strong>
                    </span>
                    <span>Suggested: {item.recommendedPackage}</span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <MotionButton
                      variant="primary"
                      size="md"
                      onClick={handleOpenOrderForm}
                      className="flex-1"
                    >
                      <span>Place Order</span>
                      <ArrowRight className="w-4 h-4" />
                    </MotionButton>

                    <MotionAnchor
                      href={whatsappDirectUrl}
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
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
