import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ShieldCheck, ArrowUpRight } from 'lucide-react';

interface MaterialSpec {
  id: string;
  name: string;
  origin: string;
  application: string;
  finish: string;
  description: string;
  swatchStyle: string;
}

const MATERIALS: MaterialSpec[] = [
  {
    id: 'walnut',
    name: 'American Walnut Veneer',
    origin: 'Kiln-Dried Grade A',
    application: 'Wardrobes, TV Wall Panels & Custom Beds',
    finish: 'Natural Matte PU Sealant',
    description:
      'Deep chocolate-umber timber grain with hand-rubbed matte polyurethane protection for warm, timeless architectural depth.',
    swatchStyle:
      'repeating-linear-gradient(92deg, #4b2f19 0px, #5d3b20 12px, #3f2614 22px, #684326 36px)',
  },
  {
    id: 'marble',
    name: 'Calacatta Gold Quartz',
    origin: 'Engineered Architectural Stone',
    application: 'Modular Kitchen Islands & Vanity Counters',
    finish: 'Honed Stain-Proof Polish',
    description:
      'Luminous alabaster stone surface threaded with warm honey-gold veining—non-porous, heat-resistant, and effortless to maintain.',
    swatchStyle:
      'linear-gradient(135deg, #f7f4ee 0%, #eae2d3 38%, #d7c39f 52%, #f9f7f3 72%, #e6dcc9 100%)',
  },
  {
    id: 'glass',
    name: 'Fluted Bronze Glass',
    origin: 'Tempered 8mm Architectural Glass',
    application: 'Walk-In Wardrobes & Display Cabinets',
    finish: 'Anodized Champagne Frame',
    description:
      'Vertical ribbed privacy glass that softly diffuses internal wardrobe LED lighting while adding refined linear rhythm.',
    swatchStyle:
      'repeating-linear-gradient(90deg, #3c3026 0px, #5c4938 5px, #2b221b 10px, #6c5642 15px)',
  },
  {
    id: 'brass',
    name: 'Brushed Champagne Brass',
    origin: 'PVD Coated Architectural Metal',
    application: 'Inlays, Lighting Fixtures & Handles',
    finish: 'Anti-Tarnish Satin Brushed',
    description:
      'Micro-brushed warm metallic accents that catch evening cove lighting without overpowering the natural timber palette.',
    swatchStyle:
      'linear-gradient(125deg, #9a7438 0%, #dfbe82 42%, #b58945 68%, #ebd2a0 100%)',
  },
  {
    id: 'charcoal',
    name: 'Matte Charcoal Acrylic',
    origin: 'Anti-Fingerprint European Laminate',
    application: 'Handleless Modular Kitchens & Offices',
    finish: 'Zero-Glare Velvet Touch',
    description:
      'Ultra-matte obsidian surface engineered to resist fingerprints, moisture, and daily kitchen wear with crisp Gola profiles.',
    swatchStyle: 'linear-gradient(145deg, #272422 0%, #171513 55%, #2d2926 100%)',
  },
];

interface MaterialAtelierProps {
  onOpenQuote: (category?: string) => void;
}

export default function MaterialAtelier({ onOpenQuote }: MaterialAtelierProps) {
  const [selectedId, setSelectedId] = useState<string>(MATERIALS[0].id);
  const active = MATERIALS.find((m) => m.id === selectedId) ?? MATERIALS[0];

  return (
    <section id="atelier" className="py-16 sm:py-24 bg-[#FAF8F5] border-t border-[#1C1917]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div>
            <p className="text-xs uppercase tracking-[0.26em] text-[#6B4423] font-semibold mb-3">
              Material Atelier
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1917] font-medium leading-[1.08]">
              Tactile <span className="italic text-[#6B4423]">Finishes</span> Built to Age
              Gracefully
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#1C1917]/70 max-w-md leading-relaxed">
            Tap any swatch to inspect the architectural materials, veneers, stones, and hardware we
            curate for every Wood Spazio project.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 lg:gap-9">
          <div className="lg:col-span-5 flex flex-col gap-3">
            {MATERIALS.map((mat) => {
              const isSelected = mat.id === active.id;
              return (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => setSelectedId(mat.id)}
                  className={`flex items-center gap-4 p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 cursor-pointer text-left ${
                    isSelected
                      ? 'bg-[#1C1917] border-[#1C1917] text-[#FAF8F5] shadow-lg shadow-[#1C1917]/10'
                      : 'bg-white border-[#1C1917]/10 text-[#1C1917] hover:border-[#C89B54] hover:translate-x-1'
                  }`}
                >
                  <span
                    className="w-12 h-12 rounded-xl border border-white/25 shadow-inner shrink-0"
                    style={{ background: mat.swatchStyle }}
                  />
                  <div>
                    <div className="font-semibold text-sm sm:text-base">{mat.name}</div>
                    <div
                      className={`text-xs mt-0.5 ${
                        isSelected ? 'text-[#DFBE82]/80' : 'text-[#1C1917]/60'
                      }`}
                    >
                      {mat.origin}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 rounded-3xl bg-white border border-[#1C1917]/10 shadow-xl shadow-[#1C1917]/5 overflow-hidden flex flex-col"
            >
              <div
                className="relative min-h-[190px] sm:min-h-[210px] flex items-end p-6 sm:p-8"
                style={{ background: active.swatchStyle }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/85 via-[#141210]/30 to-transparent" />
                <div className="relative z-10">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#C89B54] text-[#141210] text-[10px] font-bold uppercase tracking-[0.18em] mb-2">
                    {active.origin}
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#FAF8F5] font-medium">
                    {active.name}
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
                <p className="text-sm sm:text-base text-[#1C1917]/80 leading-relaxed">
                  {active.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-[#F2ECE4]">
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#6B4423] font-bold mb-1">
                      Primary Application
                    </span>
                    <p className="text-sm font-medium text-[#1C1917]">{active.application}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-[#F2ECE4]">
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#6B4423] font-bold mb-1">
                      Surface Treatment
                    </span>
                    <p className="text-sm font-medium text-[#1C1917]">{active.finish}</p>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#1C1917]/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-[#1C1917]/70">
                    <ShieldCheck className="w-4 h-4 text-[#6B4423]" />
                    <span>Physical sample box brought to your site visit</span>
                  </div>

                  <button
                    onClick={() => onOpenQuote('Complete Home / Turnkey Contracting')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C1917] hover:bg-[#6B4423] text-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#DFBE82]" />
                    <span>Request Material Box</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
