import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { PRICING_TIERS, PricingTier } from '../data/nowaehData';
import { MotionAnchor, MotionButton } from './MotionButtons';
import { getGeneralInquiryWhatsAppUrl } from '../utils/whatsapp';

interface PricingSectionProps {
  compact?: boolean;
  onSelectPackage: (pkg: PricingTier['name']) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  compact = false,
  onSelectPackage,
}) => {
  return (
    <section className={compact ? 'py-12 lg:py-16 border-t border-[#F1EAE4]/8' : 'py-12 lg:py-16'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-10"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-[#B88C9A] mb-2">
            Packages
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#F1EAE4] leading-tight mb-3">
            Simple tiers tailored to your design scope
          </h2>
          <p className="text-sm sm:text-base text-[#B8AFB5]">
            Choose a package that matches your format and revision needs. Final quote is confirmed on WhatsApp before we begin.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier, idx) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -4 }}
              className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300 ${
                tier.recommended
                  ? 'bg-[#363039] border border-[#B88C9A]/55 shadow-xl shadow-black/25'
                  : 'bg-[#302B32] border border-[#F1EAE4]/10 hover:border-[#F1EAE4]/25'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs uppercase tracking-[0.18em] text-[#D9C9B8]">
                    {tier.recommended ? 'Most Popular' : `Tier 0${idx + 1}`}
                  </span>
                  <span className="text-xs text-[#B8AFB5] font-mono-tabular">
                    {tier.turnaround}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#F1EAE4]">
                  {tier.name}
                </h3>

                <div className="mt-4 pb-5 border-b border-[#F1EAE4]/10">
                  <p className="font-display text-2xl text-[#B88C9A] font-semibold">
                    {tier.priceLabel}
                  </p>
                  <p className="text-xs text-[#B8AFB5] mt-1">{tier.priceSubtext}</p>
                </div>

                <p className="text-sm text-[#B8AFB5] leading-relaxed mt-5 mb-5">
                  {tier.summary}
                </p>

                <ul className="space-y-3 mb-7">
                  {tier.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-[#F1EAE4]/90">
                      <Check className="w-4 h-4 text-[#B88C9A] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#F1EAE4]/10 space-y-2.5">
                <p className="text-xs text-[#B8AFB5] mb-3">
                  Best for: <span className="text-[#D9C9B8]">{tier.bestFor}</span>
                </p>

                <MotionButton
                  variant={tier.recommended ? 'primary' : 'beige'}
                  size="md"
                  onClick={() => onSelectPackage(tier.name)}
                  className="w-full"
                >
                  <span>Select {tier.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </MotionButton>

                <MotionAnchor
                  href={getGeneralInquiryWhatsAppUrl(`${tier.name} inquiry`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  size="sm"
                  tiltOnHover
                  className="w-full"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#B88C9A]" />
                  <span>Ask Quote on WhatsApp</span>
                </MotionAnchor>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
