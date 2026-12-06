import React, { useState } from 'react';
import { Palette } from 'lucide-react';
import { GraphicPlateVariant } from '../data/nowaehData';

interface DesignArtworkVisualProps {
  imageUrl?: string;
  graphicPlate?: GraphicPlateVariant;
  title: string;
  className?: string;
}

const GraphicPlateArt: React.FC<{ variant: GraphicPlateVariant }> = ({ variant }) => {
  switch (variant) {
    case 'social-campaign':
      return (
        <div className="relative w-full h-full bg-[#2A252C] p-5 flex flex-col justify-between overflow-hidden select-none">
          <div className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-[#B88C9A]/18" />
          <div className="absolute -left-8 bottom-8 w-32 h-32 rounded-full bg-[#D9C9B8]/10" />
          <div className="relative flex items-center justify-between text-[10px] tracking-[0.18em] uppercase text-[#D9C9B8]">
            <span>Atelier Issue 04</span>
            <span>Carousel · 1080×1350</span>
          </div>
          <div className="relative my-auto grid grid-cols-2 gap-3 items-center py-4">
            <div className="aspect-[3/4] rounded-md bg-[#362F39] border border-[#F1EAE4]/12 p-3 flex flex-col justify-between">
              <div className="w-8 h-8 rounded-full border border-[#B88C9A]/50 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-[#B88C9A]" />
              </div>
              <div>
                <p className="font-display text-lg leading-tight text-[#F1EAE4]">
                  Autumn Velvet
                </p>
                <p className="text-[10px] text-[#B8AFB5] mt-1">New Capsule</p>
              </div>
            </div>
            <div className="aspect-[3/4] rounded-md bg-[#D9C9B8] text-[#211F24] p-3 flex flex-col justify-between translate-y-2 shadow-lg">
              <span className="text-[9px] uppercase tracking-widest text-[#302B32]">Lookbook</span>
              <div>
                <p className="font-display text-xl italic leading-none">Warmth</p>
                <p className="text-[9px] mt-1.5 text-[#302B32]/80">Swipe to preview</p>
              </div>
            </div>
          </div>
          <div className="relative flex items-center justify-between border-t border-[#F1EAE4]/10 pt-2.5 text-[10px] text-[#B8AFB5]">
            <span>Story + Feed Kit</span>
            <span className="text-[#B88C9A]">4 Slides</span>
          </div>
        </div>
      );

    case 'presentation-deck':
      return (
        <div className="relative w-full h-full bg-[#262329] p-5 flex flex-col justify-between overflow-hidden select-none">
          <div className="flex items-center justify-between text-[10px] text-[#B8AFB5]">
            <span>Presentation System · 16:9</span>
            <span className="text-[#D9C9B8]">14 Slides</span>
          </div>
          <div className="my-auto grid grid-cols-12 gap-2.5 items-stretch">
            <div className="col-span-8 rounded-md bg-[#302B32] border border-[#F1EAE4]/12 p-4 flex flex-col justify-between min-h-[145px]">
              <div className="flex items-center justify-between">
                <span className="text-[9px] uppercase tracking-[0.2em] text-[#B88C9A]">Chapter 01</span>
                <span className="text-[9px] text-[#B8AFB5]">2026</span>
              </div>
              <div className="my-2">
                <p className="font-display text-xl leading-tight text-[#F1EAE4]">
                  Architecture of Modern Craft
                </p>
                <div className="mt-2 h-px w-12 bg-[#B88C9A]" />
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                <div className="h-1.5 rounded-full bg-[#D9C9B8]/70" />
                <div className="h-1.5 rounded-full bg-[#B88C9A]/60" />
                <div className="h-1.5 rounded-full bg-[#F1EAE4]/20" />
              </div>
            </div>
            <div className="col-span-4 flex flex-col gap-2.5">
              <div className="flex-1 rounded-md bg-[#F1EAE4] text-[#211F24] p-2.5 flex flex-col justify-between">
                <span className="text-[8px] uppercase tracking-wider opacity-60">Slide 02</span>
                <p className="font-display text-sm leading-tight font-semibold">Key Metrics</p>
              </div>
              <div className="flex-1 rounded-md bg-[#3A343C] border border-[#B88C9A]/30 p-2.5 flex flex-col justify-between">
                <span className="text-[8px] uppercase tracking-wider text-[#B88C9A]">Slide 03</span>
                <p className="font-display text-sm leading-tight text-[#F1EAE4]">Visual Flow</p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between text-[10px] text-[#B8AFB5] border-t border-[#F1EAE4]/10 pt-2">
            <span>Canva + PDF Deck</span>
            <span>Master Grid</span>
          </div>
        </div>
      );

    case 'timeline-chart':
      return (
        <div className="relative w-full h-full bg-[#F1EAE4] text-[#211F24] p-5 flex flex-col justify-between overflow-hidden select-none">
          <div className="flex items-center justify-between border-b border-[#211F24]/15 pb-2">
            <p className="font-display text-base font-semibold tracking-tight">Chronological Project Roadmap</p>
            <span className="text-[9px] uppercase tracking-widest text-[#302B32]/70">Chart Plate</span>
          </div>
          <div className="my-auto py-3 space-y-3">
            {[
              { phase: 'Phase I · Discovery', bar: 'w-4/5', tone: 'bg-[#302B32]' },
              { phase: 'Phase II · Visual Direction', bar: 'w-3/5 ml-[18%]', tone: 'bg-[#B88C9A]' },
              { phase: 'Phase III · Refinement', bar: 'w-2/3 ml-[28%]', tone: 'bg-[#8D7B68]' },
              { phase: 'Phase IV · Final Print', bar: 'w-1/3 ml-[66%]', tone: 'bg-[#211F24]' },
            ].map((row) => (
              <div key={row.phase} className="space-y-1">
                <div className="flex justify-between text-[9px] font-medium text-[#302B32]">
                  <span>{row.phase}</span>
                </div>
                <div className="h-2.5 w-full rounded-sm bg-[#D9C9B8]/45 overflow-hidden">
                  <div className={`h-full rounded-sm ${row.bar} ${row.tone}`} />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[9px] text-[#302B32]/75 border-t border-[#211F24]/15 pt-2">
            <span>Q1 — Q4 Milestones</span>
            <span>Print &amp; Classroom Ready</span>
          </div>
        </div>
      );

    case 'greeting-card':
      return (
        <div className="relative w-full h-full bg-[#2C272E] p-5 flex flex-col items-center justify-center overflow-hidden select-none">
          <div className="w-full h-full rounded-md border border-[#D9C9B8]/35 bg-[#332D35] p-5 flex flex-col items-center justify-between text-center">
            <span className="text-[9px] uppercase tracking-[0.25em] text-[#B88C9A]">With Warmest Wishes</span>
            <div className="my-auto space-y-3">
              <svg viewBox="0 0 80 80" className="w-16 h-16 mx-auto text-[#D9C9B8]" fill="none" stroke="currentColor" strokeWidth="1.2">
                <circle cx="40" cy="40" r="28" strokeOpacity="0.4" />
                <path d="M40 16 C48 28, 48 52, 40 64 C32 52, 32 28, 40 16 Z" stroke="#B88C9A" strokeWidth="1.4" />
                <path d="M18 40 C30 32, 50 32, 62 40 C50 48, 30 48, 18 40 Z" strokeOpacity="0.7" />
              </svg>
              <p className="font-display text-2xl italic text-[#F1EAE4] leading-tight">
                Happy Milestone
              </p>
              <p className="text-[10px] text-[#B8AFB5] max-w-[160px] mx-auto leading-relaxed">
                A custom keepsake card crafted for celebrating life&apos;s quiet joys.
              </p>
            </div>
            <div className="w-10 h-px bg-[#B88C9A]/60" />
          </div>
        </div>
      );

    case 'business-menu':
      return (
        <div className="relative w-full h-full bg-[#D9C9B8] text-[#211F24] p-5 flex flex-col justify-between overflow-hidden select-none">
          <div className="text-center border-b border-[#211F24]/20 pb-2.5">
            <p className="text-[8px] uppercase tracking-[0.28em] text-[#302B32]">Maison Sorel</p>
            <p className="font-display text-2xl font-semibold tracking-tight mt-0.5">Seasonal Menu</p>
          </div>
          <div className="my-auto space-y-2.5 py-3 text-[10px]">
            {[
              ['Cardamom Velvet Latte', 'House Signature'],
              ['Rosewater Pistachio Tart', 'Artisan Bake'],
              ['Smoked Vanilla Cold Brew', 'Slow Steeped'],
              ['Warm Brioche & Fig', 'Morning Plate'],
            ].map(([item, note]) => (
              <div key={item} className="flex items-baseline justify-between border-b border-dotted border-[#211F24]/25 pb-1">
                <div>
                  <p className="font-medium text-[#211F24]">{item}</p>
                  <p className="text-[8px] text-[#302B32]/70">{note}</p>
                </div>
                <span className="font-mono-tabular text-[9px] text-[#302B32]">01</span>
              </div>
            ))}
          </div>
          <div className="text-center text-[8px] uppercase tracking-[0.22em] text-[#302B32]/80 border-t border-[#211F24]/20 pt-2">
            Print &amp; QR Digital Edition
          </div>
        </div>
      );

    case 'event-flyer':
      return (
        <div className="relative w-full h-full bg-[#242027] p-5 flex flex-col justify-between overflow-hidden select-none">
          <div className="absolute inset-x-0 top-0 h-24 bg-[#B88C9A]/15" />
          <div className="relative flex items-center justify-between text-[9px] uppercase tracking-[0.2em] text-[#D9C9B8]">
            <span>Weekend Pop-Up</span>
            <span>Open Studio</span>
          </div>
          <div className="relative my-auto py-4">
            <div className="w-20 h-20 rounded-full border border-[#B88C9A]/60 flex items-center justify-center mb-4">
              <div className="w-12 h-12 rounded-full bg-[#B88C9A]/25 border border-[#D9C9B8]/40" />
            </div>
            <p className="font-display text-3xl leading-[0.95] text-[#F1EAE4]">
              Ceramics &amp; Print Fair
            </p>
            <p className="text-[11px] text-[#B8AFB5] mt-2">
              Curated makers, botanical prints &amp; live sketching
            </p>
          </div>
          <div className="relative border-t border-[#F1EAE4]/12 pt-2.5 flex items-center justify-between text-[9px] text-[#D9C9B8]">
            <span>Saturday · 11 AM – 6 PM</span>
            <span>A4 Flyer + Story</span>
          </div>
        </div>
      );

    case 'certificate-plate':
    case 'timetable-grid':
    default:
      return (
        <div className="relative w-full h-full bg-[#302B32] p-5 flex flex-col justify-between overflow-hidden select-none">
          <div className="border border-[#D9C9B8]/30 h-full p-4 flex flex-col justify-between">
            <div className="text-center">
              <span className="text-[8px] uppercase tracking-[0.24em] text-[#B88C9A]">Certificate of Recognition</span>
              <p className="font-display text-xl text-[#F1EAE4] mt-1">Excellence in Design</p>
            </div>
            <div className="h-px w-full bg-[#F1EAE4]/15" />
            <div className="flex justify-between text-[9px] text-[#B8AFB5]">
              <span>Signature</span>
              <span>Date</span>
            </div>
          </div>
        </div>
      );
  }
};

export const DesignArtworkVisual: React.FC<DesignArtworkVisualProps> = ({
  imageUrl,
  graphicPlate,
  title,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (imageUrl && !hasError) {
    return (
      <img
        src={imageUrl}
        alt={title}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  if (graphicPlate) {
    return (
      <div className={`w-full h-full ${className}`}>
        <GraphicPlateArt variant={graphicPlate} />
      </div>
    );
  }

  // Zero-broken-image styled fallback container
  return (
    <div
      className={`w-full h-full bg-gradient-to-br from-[#302B32] via-[#28242B] to-[#211F24] flex flex-col items-center justify-center p-6 text-center ${className}`}
    >
      <Palette className="w-7 h-7 text-[#B88C9A] mb-2 opacity-80" />
      <p className="font-display text-lg text-[#F1EAE4]">{title}</p>
    </div>
  );
};
