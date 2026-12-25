import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, MessageCircle, Volume2, VolumeX } from 'lucide-react';
import { MotionAnchor, MotionButton } from './MotionButtons';
import { WHATSAPP_DISPLAY, getGeneralInquiryWhatsAppUrl } from '../utils/whatsapp';

interface HeroSectionProps {
  onCreateDesign: () => void;
  onExploreGallery: () => void;
}

const HERO_SHOWCASE_VIDEO_SRC = '/videos/Nowaeh_brand_design_advertisement_71938ffd.mp4';

export const HeroSection: React.FC<HeroSectionProps> = ({
  onCreateDesign,
  onExploreGallery,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = true;
    }
  }, []);

  const toggleSound = () => {
    const video = videoRef.current;
    const nextMuted = !isMuted;
    if (video) {
      video.muted = nextMuted;
      if (!nextMuted && video.paused) {
        video.play().catch(() => {});
      }
    }
    setIsMuted(nextMuted);
  };

  return (
    <section className="relative pt-7 pb-8 sm:pt-8 sm:pb-9 lg:pt-10 lg:pb-10 overflow-hidden">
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

          {/* Right Single Cinematic Showcase Video */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 w-full"
          >
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-[#211F24] border border-[#F1EAE4]/12 ring-1 ring-[#B88C9A]/20 shadow-2xl shadow-black/40">
              <video
                ref={videoRef}
                src={HERO_SHOWCASE_VIDEO_SRC}
                autoPlay
                muted={isMuted}
                loop
                playsInline
                preload="auto"
                aria-label="Nōwæh brand design advertisement video"
                className="block w-full h-full object-contain"
              />
              <motion.button
                type="button"
                onClick={toggleSound}
                aria-label={isMuted ? 'Unmute video sound' : 'Mute video sound'}
                aria-pressed={!isMuted}
                title={isMuted ? 'Unmute sound' : 'Mute sound'}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-3 left-3 sm:bottom-3.5 sm:left-3.5 z-10 w-9 h-9 rounded-full flex items-center justify-center bg-[#211F24]/75 backdrop-blur-md border border-[#F1EAE4]/18 hover:border-[#B88C9A]/65 hover:bg-[#302B32]/85 text-[#F1EAE4] hover:text-[#D9C9B8] shadow-lg shadow-black/30 cursor-pointer transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B88C9A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#211F24]"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Volume2 className="w-4 h-4 text-[#B88C9A]" aria-hidden="true" />
                )}
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
