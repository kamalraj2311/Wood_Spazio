import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface HeroProps {
  onOpenQuote: (category?: string) => void;
}

const HERO_STATS = [
  { value: '8', label: 'Verified Categories' },
  { value: '35+', label: 'Custom Solutions' },
  { value: '100%', label: 'Turnkey Execution' },
  { value: '10 Yr', label: 'Craft Warranty' },
];

export default function Hero({ onOpenQuote }: HeroProps) {
  return (
    <section className="relative min-h-[94vh] md:min-h-screen flex items-center pt-28 pb-16 bg-[#141210] overflow-hidden">
      {/* Background Image with Slow Ken Burns Zoom */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0.7 }}
        animate={{ scale: 1.02, opacity: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src="/images/hero.jpg"
          alt="Wood Spazio Luxury Living & Modular Interior"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#14110E]/90 via-[#14110E]/70 to-[#14110E]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#14110E]/75 via-transparent to-transparent" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          {/* Top Pill Badge */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#C89B54]/40 bg-[#3A2D1F]/55 backdrop-blur-md text-[#DFBE82] text-[11px] uppercase tracking-[0.22em] mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#DFBE82] shadow-[0_0_10px_rgba(223,190,130,0.9)]" />
            <span>Residential &bull; Commercial &bull; Turnkey Contracting</span>
          </motion.div>

          {/* Editorial 2-Line Display Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl sm:text-6xl lg:text-[5rem] font-medium text-[#FAF8F5] leading-[1.03] tracking-tight"
          >
            Crafting Spaces of
            <br />
            <span className="italic font-normal shimmer-gold">Architectural</span> Warmth
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.38 }}
            className="mt-5 text-base sm:text-lg text-[#FAF8F5]/80 max-w-xl leading-relaxed font-light"
          >
            From precision-engineered modular kitchens and designer wardrobes to bespoke furniture,
            false ceilings, and end-to-end turnkey contracting—Wood Spazio transforms blueprints
            into living art.
          </motion.p>

          {/* Dual CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#collections"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#C89B54] hover:bg-[#DFBE82] text-[#141210] text-sm font-semibold tracking-wide transition-all duration-300 shadow-lg shadow-[#C89B54]/25 hover:-translate-y-0.5"
            >
              <span>Explore 8 Collections</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={() => onOpenQuote()}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-white/25 bg-white/10 hover:bg-white/15 hover:border-[#DFBE82] backdrop-blur-md text-[#FAF8F5] text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer hover:-translate-y-0.5"
            >
              <span>Get Project Estimate</span>
            </button>
          </motion.div>

          {/* 4-Column Bottom Glass Stats Bar */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.62 }}
            className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-5 px-6 py-5 rounded-2xl border border-white/15 bg-[#1C1814]/65 backdrop-blur-xl max-w-2xl"
          >
            {HERO_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <span className="font-serif text-2xl sm:text-3xl font-medium text-[#DFBE82] leading-none">
                  {stat.value}
                </span>
                <span className="text-xs text-[#FAF8F5]/75">{stat.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom-Right Vertical Scroll Cue */}
      <div className="hidden lg:flex flex-col items-center gap-3 absolute right-9 bottom-0 z-10 text-[#FAF8F5]/55 text-[10px] tracking-[0.28em]">
        <span>SCROLL</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#DFBE82]/65 to-transparent" />
      </div>
    </section>
  );
}
