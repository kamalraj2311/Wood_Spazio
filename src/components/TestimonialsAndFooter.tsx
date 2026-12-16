import { motion } from 'framer-motion';
import { Quote, ArrowUpRight, MapPin, Phone, Mail, Instagram } from 'lucide-react';
import { TESTIMONIALS, CATEGORIES } from '../data/catalog';

interface TestimonialsAndFooterProps {
  onOpenQuote: (category?: string) => void;
}

export default function TestimonialsAndFooter({ onOpenQuote }: TestimonialsAndFooterProps) {
  return (
    <>
      <section id="testimonials" className="py-16 sm:py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#6B4423] font-semibold mb-3">
                Client Voices
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1917] font-medium">
                Spaces Lived In &amp; Loved
              </h2>
            </div>
            <p className="text-sm text-[#1C1917]/65 max-w-sm">
              Trusted by homeowners, architects, and commercial founders for precision execution.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={t.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="p-7 rounded-2xl bg-white border border-[#1C1917]/10 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <Quote className="w-7 h-7 text-[#C89B54] mb-4" />
                  <p className="text-[#1C1917]/80 leading-relaxed italic font-serif text-lg">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#1C1917]/10">
                  <p className="font-semibold text-sm text-[#1C1917]">{t.author}</p>
                  <p className="text-xs text-[#6B4423] mt-0.5">{t.project}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 rounded-3xl bg-[#1C1917] text-[#FAF8F5] p-8 sm:p-12 lg:p-14 relative overflow-hidden flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          >
            <div className="pointer-events-none absolute -right-24 -bottom-24 w-80 h-80 rounded-full bg-[#C89B54]/20 blur-3xl" />
            <div className="relative z-10 max-w-2xl">
              <p className="text-xs uppercase tracking-[0.26em] text-[#DFBE82] font-semibold mb-3">
                Ready to Begin?
              </p>
              <h3 className="font-serif text-3xl sm:text-5xl font-medium leading-tight">
                Book a Free Site Visit &amp; 3D Design Consultation
              </h3>
              <p className="mt-3 text-sm sm:text-base text-white/70">
                Share your floor plan or project vision. Our senior interior architects will prepare
                a tailored material board and transparent turnkey estimate.
              </p>
            </div>

            <div className="relative z-10 shrink-0">
              <button
                onClick={() => onOpenQuote()}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#C89B54] hover:bg-[#DFBE82] text-[#141210] text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] transition-all shadow-lg shadow-[#C89B54]/25 cursor-pointer"
              >
                <span>Schedule Consultation</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      <footer id="contact" className="bg-[#141210] text-[#FAF8F5] border-t border-white/10 pt-14 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg border border-[#C89B54]/60 bg-[#1C1917] flex items-center justify-center">
                  <span className="font-serif text-lg font-semibold text-[#DFBE82]">WS</span>
                </div>
                <div>
                  <span className="block font-serif text-xl font-semibold tracking-wide">
                    WOOD SPAZIO
                  </span>
                  <span className="block text-[9px] uppercase tracking-[0.26em] text-[#DFBE82]/80">
                    Interiors &amp; Turnkey
                  </span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-white/60 leading-relaxed">
                Complete residential interior design, commercial interior design, and turnkey
                contracting crafted with architectural precision.
              </p>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#DFBE82] font-semibold mb-4">
                Collections (01–04)
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-white/70">
                {CATEGORIES.slice(0, 4).map((c) => (
                  <li key={c.id}>
                    <a href="#collections" className="hover:text-[#DFBE82] transition-colors">
                      {c.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#DFBE82] font-semibold mb-4">
                Collections (05–08)
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-white/70">
                {CATEGORIES.slice(4, 8).map((c) => (
                  <li key={c.id}>
                    <a href="#collections" className="hover:text-[#DFBE82] transition-colors">
                      {c.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs uppercase tracking-[0.2em] text-[#DFBE82] font-semibold mb-4">
                Experience Studio
              </h4>
              <ul className="space-y-3 text-xs sm:text-sm text-white/70">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C89B54] shrink-0 mt-0.5" />
                  <span>Design District &amp; Turnkey Studio &middot; India</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#C89B54] shrink-0" />
                  <a href="tel:+919791873569" className="hover:text-[#DFBE82] transition-colors">
                    +91 97918 73569
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#C89B54] shrink-0" />
                  <span>hello@woodspazio.com</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Instagram className="w-4 h-4 text-[#C89B54] shrink-0" />
                  <span>@woodspazio.interiors</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
            <p>&copy; {new Date().getFullYear()} Wood Spazio. All rights reserved.</p>
            <p>Residential &middot; Commercial &middot; Turnkey Contracting</p>
          </div>
        </div>
      </footer>
    </>
  );
}
