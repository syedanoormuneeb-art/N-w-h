import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../data/nowaehData';
import { MotionAnchor, MotionButton } from './MotionButtons';
import { getGeneralInquiryWhatsAppUrl } from '../utils/whatsapp';

interface HowItWorksSectionProps {
  compact?: boolean;
  onStartOrder: () => void;
}

export const HowItWorksSection: React.FC<HowItWorksSectionProps> = ({
  compact = false,
  onStartOrder,
}) => {
  return (
    <section className={compact ? 'py-12 lg:py-14 border-t border-[#F1EAE4]/8' : 'py-12 lg:py-16'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#B88C9A] mb-2">
              How It Works
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#F1EAE4] leading-tight">
              From your rough idea to final print-ready artwork
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MotionButton variant="primary" size="md" onClick={onStartOrder}>
              <span>Start Your Request</span>
              <ArrowRight className="w-4 h-4" />
            </MotionButton>
            <MotionAnchor
              href={getGeneralInquiryWhatsAppUrl('How it works inquiry')}
              target="_blank"
              rel="noopener noreferrer"
              variant="whatsapp"
              size="md"
              tiltOnHover
            >
              <MessageCircle className="w-4 h-4 text-[#B88C9A]" />
              <span>Chat on WhatsApp</span>
            </MotionAnchor>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {HOW_IT_WORKS_STEPS.map((item, idx) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.42, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className="rounded-xl bg-[#302B32] border border-[#F1EAE4]/10 hover:border-[#B88C9A]/45 transition-colors duration-250 p-5 flex flex-col justify-between"
            >
              <div>
                <span className="font-mono-tabular text-xs text-[#B88C9A] block mb-3">
                  {item.step}
                </span>
                <h3 className="font-display text-xl font-medium text-[#F1EAE4] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#B8AFB5] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
