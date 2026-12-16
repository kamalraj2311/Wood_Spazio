import { motion } from 'framer-motion';
import { Home, Building2, Compass, ArrowUpRight, Check } from 'lucide-react';
import { TURNKEY_PILLARS, PROCESS_STEPS } from '../data/catalog';

interface TurnkeySectionProps {
  onOpenQuote: (category?: string) => void;
}

const PILLAR_ICONS = [Home, Building2, Compass];

export default function TurnkeySection({ onOpenQuote }: TurnkeySectionProps) {
  return (
    <section
      id="turnkey"
      className="py-16 sm:py-24 bg-[#141210] text-[#FAF8F5] relative overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-40 right-0 w-[520px] h-[520px] rounded-full bg-[#C89B54]/10 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#DFBE82] font-semibold mb-3">
              End-to-End Execution
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.08]">
              Complete Residential, Commercial &amp;{' '}
              <span className="italic shimmer-gold">Turnkey Contracting</span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-white/70 max-w-md leading-relaxed">
            One unified studio from concept sketches and civil modifications to modular
            installation, lighting, and final handover.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {TURNKEY_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx] ?? Compass;
            return (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="rounded-2xl border border-white/10 bg-[#1C1917]/80 p-6 sm:p-8 flex flex-col justify-between hover:border-[#C89B54]/50 hover:-translate-y-1 transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-xl bg-[#C89B54]/15 border border-[#C89B54]/30 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#DFBE82]" />
                    </div>
                    <span className="font-serif text-3xl text-white/20 font-semibold">
                      {pillar.number}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl text-[#FAF8F5] font-medium mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-white/70 leading-relaxed mb-6">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-5 border-t border-white/10 space-y-2.5">
                  {pillar.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2.5 text-xs text-white/85">
                      <Check className="w-3.5 h-3.5 text-[#DFBE82] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <div id="process" className="pt-12 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#DFBE82] font-semibold mb-2">
                How We Deliver
              </p>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium">
                From Blueprint to Handover
              </h3>
            </div>
            <button
              onClick={() => onOpenQuote('Turnkey Contracting')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#C89B54]/60 text-[#DFBE82] hover:bg-[#C89B54] hover:text-[#141210] text-xs font-semibold uppercase tracking-[0.14em] transition-all cursor-pointer self-start sm:self-auto"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="p-6 rounded-2xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] hover:border-[#C89B54]/40 transition-colors"
              >
                <span className="inline-block font-serif text-4xl text-[#C89B54] font-semibold mb-3">
                  {item.step}
                </span>
                <h4 className="font-serif text-xl text-[#FAF8F5] font-medium mb-2">
                  {item.title}
                </h4>
                <p className="text-xs sm:text-sm text-white/65 leading-relaxed">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
