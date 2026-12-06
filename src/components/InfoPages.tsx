import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Clock, Mail, MessageCircle, Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/nowaehData';
import { MotionAnchor, MotionButton } from './MotionButtons';
import { WHATSAPP_DISPLAY, buildWhatsAppUrl, getGeneralInquiryWhatsAppUrl } from '../utils/whatsapp';

export const ReviewsPage: React.FC<{ onStartOrder: () => void }> = ({ onStartOrder }) => {
  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mb-10"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-[#B88C9A] mb-2">
            Client Feedback &amp; Transparency
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#F1EAE4] mb-3">
            Honest craftsmanship, verified in conversation
          </h1>
          <p className="text-sm sm:text-base text-[#B8AFB5] leading-relaxed">
            We believe in complete honesty—no fabricated testimonials. Verified client reviews are added here only with direct permission after project delivery.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="rounded-2xl bg-[#302B32] border border-[#F1EAE4]/10 p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#D9C9B8] mb-2">
                Studio Promise
              </p>
              <h2 className="font-display text-2xl text-[#F1EAE4] mb-3">
                Review drafts before final delivery
              </h2>
              <p className="text-sm text-[#B8AFB5] leading-relaxed">
                Every design passes through collaborative WhatsApp previews and manual Canva refinements so you approve the typography, layout, and colors before final files are sent.
              </p>
            </div>
            <div className="pt-6">
              <MotionButton variant="primary" size="md" onClick={onStartOrder}>
                Start Your Design
              </MotionButton>
            </div>
          </div>

          <div className="rounded-2xl bg-[#302B32] border border-[#B88C9A]/35 p-7 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#B88C9A] mb-2">
                Worked With Nōwæh?
              </p>
              <h2 className="font-display text-2xl text-[#F1EAE4] mb-3">
                Share your genuine review
              </h2>
              <p className="text-sm text-[#B8AFB5] leading-relaxed">
                Ordered an invitation, poster, educational chart, or business creative? Send us a quick note on WhatsApp and let us know if we may feature your feedback.
              </p>
            </div>
            <div className="pt-6">
              <MotionAnchor
                href={buildWhatsAppUrl('Hello Nōwæh! I would like to share feedback on my design.')}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="md"
                tiltOnHover
              >
                <MessageCircle className="w-4 h-4 text-[#B88C9A]" />
                <span>Send Review via WhatsApp</span>
              </MotionAnchor>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const FAQPage: React.FC<{ onStartOrder: () => void }> = ({ onStartOrder }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-10"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-[#B88C9A] mb-2">
            Frequently Asked Questions
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#F1EAE4] mb-3">
            Clear answers before you order
          </h1>
        </motion.div>

        <div className="space-y-3 mb-10">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-xl bg-[#302B32] border border-[#F1EAE4]/10 overflow-hidden transition-colors hover:border-[#B88C9A]/40"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display text-xl text-[#F1EAE4]">{item.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[#B88C9A] shrink-0"
                  >
                    <Plus className="w-5 h-5" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm text-[#B8AFB5] leading-relaxed border-t border-[#F1EAE4]/8 pt-3.5">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <MotionButton variant="primary" size="md" onClick={onStartOrder}>
            Create Your Design
          </MotionButton>
          <MotionAnchor
            href={getGeneralInquiryWhatsAppUrl('I have a question about a design')}
            target="_blank"
            rel="noopener noreferrer"
            variant="whatsapp"
            size="md"
            tiltOnHover
          >
            <MessageCircle className="w-4 h-4 text-[#B88C9A]" />
            <span>Ask on WhatsApp</span>
          </MotionAnchor>
        </div>
      </div>
    </section>
  );
};

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
  };

  const whatsappContactUrl = buildWhatsAppUrl(
    `Hello Nōwæh! My name is ${name || 'a visitor'}.${
      contactInfo ? ` Contact: ${contactInfo}.` : ''
    } Message: ${message || 'I would like to discuss a custom design.'}`
  );

  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mb-10"
        >
          <p className="text-xs uppercase tracking-[0.2em] text-[#B88C9A] mb-2">
            Contact Studio
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#F1EAE4] mb-3">
            Let&apos;s bring your next design to life
          </h1>
          <p className="text-sm sm:text-base text-[#B8AFB5]">
            Message us directly on WhatsApp for the fastest response, or send a note below.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl bg-[#302B32] border border-[#F1EAE4]/10 p-6 space-y-5">
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-[#D9C9B8] mb-1.5">
                  WhatsApp Direct
                </p>
                <p className="font-mono-tabular text-lg text-[#F1EAE4] mb-3">
                  {WHATSAPP_DISPLAY}
                </p>
                <MotionAnchor
                  href={getGeneralInquiryWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                  size="md"
                  tiltOnHover
                  className="w-full"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat on WhatsApp</span>
                </MotionAnchor>
              </div>

              <div className="pt-4 border-t border-[#F1EAE4]/10 space-y-3 text-sm text-[#B8AFB5]">
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#B88C9A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[#F1EAE4] font-medium">Business Hours</p>
                    <p className="text-xs mt-0.5">Monday – Saturday · 10:00 AM – 8:00 PM IST</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Mail className="w-4 h-4 text-[#B88C9A] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[#F1EAE4] font-medium">Social &amp; Updates</p>
                    <p className="text-xs mt-0.5">Instagram &amp; WhatsApp Catalog · @nowaeh.studio</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#302B32] border border-[#F1EAE4]/10 p-6 sm:p-8">
              {sent ? (
                <div className="space-y-4 py-4">
                  <div className="flex items-center gap-2.5 text-[#B88C9A]">
                    <CheckCircle2 className="w-6 h-6" />
                    <span className="font-display text-2xl text-[#F1EAE4]">
                      Message Ready to Send
                    </span>
                  </div>
                  <p className="text-sm text-[#B8AFB5]">
                    Continue directly in WhatsApp to deliver your inquiry immediately.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <MotionAnchor
                      href={whatsappContactUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="md"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Open in WhatsApp</span>
                    </MotionAnchor>
                    <MotionButton variant="secondary" size="md" onClick={() => setSent(false)}>
                      Send Another Note
                    </MotionButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs uppercase tracking-[0.14em] text-[#D9C9B8] mb-2">
                      Your Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-lg bg-[#211F24] border border-[#F1EAE4]/12 px-3.5 py-2.5 text-sm text-[#F1EAE4] focus:outline-none focus:border-[#B88C9A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-info" className="block text-xs uppercase tracking-[0.14em] text-[#D9C9B8] mb-2">
                      Email or WhatsApp
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="Your preferred reply contact"
                      className="w-full rounded-lg bg-[#211F24] border border-[#F1EAE4]/12 px-3.5 py-2.5 text-sm text-[#F1EAE4] focus:outline-none focus:border-[#B88C9A]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-msg" className="block text-xs uppercase tracking-[0.14em] text-[#D9C9B8] mb-2">
                      Message *
                    </label>
                    <textarea
                      id="contact-msg"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us about your project, timeline, or question..."
                      className="w-full rounded-lg bg-[#211F24] border border-[#F1EAE4]/12 px-3.5 py-2.5 text-sm text-[#F1EAE4] focus:outline-none focus:border-[#B88C9A]"
                    />
                  </div>
                  <MotionButton type="submit" variant="primary" size="md">
                    Send Message
                  </MotionButton>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const LegalPage: React.FC<{ type: 'terms' | 'privacy' }> = ({ type }) => {
  const isTerms = type === 'terms';
  return (
    <section className="py-12 lg:py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs uppercase tracking-[0.2em] text-[#B88C9A] mb-2">
          Nōwæh Studio Policies
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium text-[#F1EAE4] mb-8">
          {isTerms ? 'Terms of Service' : 'Privacy Policy'}
        </h1>

        <div className="rounded-2xl bg-[#302B32] border border-[#F1EAE4]/10 p-6 sm:p-9 space-y-6 text-sm text-[#B8AFB5] leading-relaxed">
          {isTerms ? (
            <>
              <div>
                <h2 className="font-display text-xl text-[#F1EAE4] mb-1.5">1. Custom Design Process</h2>
                <p>
                  Nōwæh creates custom educational and non-educational designs using AI-assisted tools and Canva, paired with manual customization and review. Work begins once project scope, timeline, and package terms are confirmed with the customer.
                </p>
              </div>
              <div>
                <h2 className="font-display text-xl text-[#F1EAE4] mb-1.5">2. Revisions &amp; Approval</h2>
                <p>
                  Included revisions depend on the selected package (Basic Design, Standard Design, or Premium Design Package). Previews are shared for review prior to final export.
                </p>
              </div>
              <div>
                <h2 className="font-display text-xl text-[#F1EAE4] mb-1.5">3. Customer-Provided Assets</h2>
                <p>
                  Clients confirm they hold rights or permission to use any logos, photos, or text submitted for inclusion in their custom design.
                </p>
              </div>
            </>
          ) : (
            <>
              <div>
                <h2 className="font-display text-xl text-[#F1EAE4] mb-1.5">1. Information Collected</h2>
                <p>
                  Details entered in our order or contact forms (name, WhatsApp number, email address, design preferences, and uploaded references) are used solely to communicate with you and fulfill your custom design request.
                </p>
              </div>
              <div>
                <h2 className="font-display text-xl text-[#F1EAE4] mb-1.5">2. Confidentiality of Files</h2>
                <p>
                  Uploaded logos, event details, and personal photos are kept private and are never shared or published publicly without your explicit consent.
                </p>
              </div>
              <div>
                <h2 className="font-display text-xl text-[#F1EAE4] mb-1.5">3. Direct Communication</h2>
                <p>
                  When you click a WhatsApp button, your prepared message opens directly in WhatsApp to connect with Nōwæh at {WHATSAPP_DISPLAY}.
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
