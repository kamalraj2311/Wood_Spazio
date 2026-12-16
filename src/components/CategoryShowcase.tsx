import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Sparkles, ChevronRight } from 'lucide-react';
import { CATEGORIES, type CategoryItem } from '../data/catalog';

interface CategoryShowcaseProps {
  onOpenQuote: (category?: string) => void;
}

export default function CategoryShowcase({ onOpenQuote }: CategoryShowcaseProps) {
  const [activeId, setActiveId] = useState<string>(CATEGORIES[0].id);
  const [selectedMaterial, setSelectedMaterial] = useState<string>(CATEGORIES[0].materials[0]);

  const activeCategory: CategoryItem =
    CATEGORIES.find((c) => c.id === activeId) ?? CATEGORIES[0];

  const handleSelectCategory = (id: string) => {
    const found = CATEGORIES.find((c) => c.id === id);
    setActiveId(id);
    if (found && found.materials.length > 0) {
      setSelectedMaterial(found.materials[0]);
    }
  };

  return (
    <>
      <section id="collections" className="py-16 sm:py-24 bg-[#FAF8F5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <div>
              <p className="text-xs uppercase tracking-[0.26em] text-[#6B4423] font-semibold mb-3">
                Curated Catalogue &middot; 08 Verticals
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1917] font-medium leading-[1.08]">
                Signature <span className="italic text-[#6B4423]">Products</span> &amp; Interior
                Systems
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#1C1917]/70 max-w-md leading-relaxed">
              Select any category below to inspect configurations, signature finishes, and
              tailored design options crafted for modern living and commercial spaces.
            </p>
          </div>

          {/* Animated Sliding-Pill Category Selector */}
          <div className="flex lg:flex-wrap gap-2.5 overflow-x-auto no-scrollbar pb-3 mb-8 sm:mb-10">
            {CATEGORIES.map((cat) => {
              const isActive = cat.id === activeId;
              return (
                <button
                  key={cat.id}
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`relative shrink-0 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-medium transition-colors duration-300 cursor-pointer border ${
                    isActive
                      ? 'text-[#FAF8F5] border-[#1C1917]'
                      : 'bg-white text-[#1C1917]/75 border-[#1C1917]/12 hover:border-[#C89B54] hover:text-[#1C1917]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeTabPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#1C1917] z-0"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <span
                      className={`text-[11px] font-semibold ${
                        isActive ? 'text-[#DFBE82]' : 'text-[#C89B54]'
                      }`}
                    >
                      {cat.number}
                    </span>
                    <span>{cat.title}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Category Spotlight */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory.id}
              initial={{ opacity: 0, y: 20, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.99 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-3xl bg-white border border-[#1C1917]/10 shadow-xl shadow-[#1C1917]/5 overflow-hidden"
            >
              <div className="grid lg:grid-cols-12">
                <div className="lg:col-span-5 relative min-h-[290px] sm:min-h-[380px] lg:min-h-[560px] bg-[#141210] overflow-hidden group">
                  <motion.img
                    key={activeCategory.image}
                    initial={{ scale: 1.08, opacity: 0.7 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                    src={activeCategory.image}
                    alt={activeCategory.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#141210]/90 via-[#141210]/20 to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#C89B54] text-[#141210] text-[10px] font-bold uppercase tracking-[0.2em] mb-2.5">
                      {activeCategory.number} &middot; {activeCategory.subtitle}
                    </span>
                    <h3 className="font-serif text-3xl sm:text-4xl text-[#FAF8F5] font-medium">
                      {activeCategory.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#FAF8F5]/80 mt-1.5">
                      {activeCategory.tagline}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
                  <div>
                    <div className="pb-5 border-b border-[#1C1917]/10">
                      <p className="text-sm sm:text-base text-[#1C1917]/80 leading-relaxed max-w-xl">
                        {activeCategory.description}
                      </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 py-5 border-b border-[#1C1917]/10">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B4423] font-semibold mb-2">
                          Key Standards
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {activeCategory.highlights.map((h) => (
                            <span
                              key={h}
                              className="inline-flex items-center gap-1.5 text-xs text-[#1C1917]/80 bg-[#F2ECE4] px-2.5 py-1 rounded-md"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#6B4423]" />
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B4423] font-semibold mb-2">
                          Signature Finishes &middot;{' '}
                          <span className="text-[#C89B54]">{selectedMaterial}</span>
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {activeCategory.materials.map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() => setSelectedMaterial(m)}
                              className={`text-xs px-2.5 py-1 rounded-md border transition-colors cursor-pointer ${
                                selectedMaterial === m
                                  ? 'bg-[#1C1917] text-[#DFBE82] border-[#1C1917]'
                                  : 'bg-[#FAF8F5] text-[#1C1917]/80 border-[#C89B54]/40 hover:border-[#1C1917]'
                              }`}
                            >
                              {m}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B4423] font-semibold mb-3.5">
                        Available Configurations ({activeCategory.subProducts.length})
                      </p>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {activeCategory.subProducts.map((sub, idx) => (
                          <motion.div
                            key={sub.name}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.05 * idx }}
                            className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#1C1917]/8 hover:border-[#C89B54]/60 hover:-translate-y-0.5 transition-all group"
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <h4 className="font-semibold text-sm text-[#1C1917] group-hover:text-[#6B4423] transition-colors">
                                {sub.name}
                              </h4>
                              <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#C89B54]/15 text-[#6B4423] font-semibold shrink-0">
                                {sub.tag}
                              </span>
                            </div>
                            <p className="text-xs text-[#1C1917]/65 leading-relaxed">
                              {sub.description}
                            </p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#1C1917]/10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs text-[#1C1917]/65">
                      <Sparkles className="w-4 h-4 text-[#C89B54]" />
                      <span>Custom 3D renders &amp; site measurements included</span>
                    </div>

                    <button
                      onClick={() => onOpenQuote(activeCategory.title)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1C1917] hover:bg-[#6B4423] text-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                    >
                      <span>Quote for {activeCategory.title}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#DFBE82]" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Complete 8-Category Directory */}
      <section id="all-categories" className="py-16 sm:py-24 bg-[#F2ECE4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <p className="text-xs uppercase tracking-[0.26em] text-[#6B4423] font-semibold mb-3">
              Complete Directory
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#1C1917] font-medium">
              Every Space. Every Detail.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#1C1917]/70">
              Browse all eight Wood Spazio product &amp; service verticals. Click any card to
              explore its full specifications above.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {CATEGORIES.map((cat, idx) => (
              <motion.article
                key={cat.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group rounded-2xl bg-white border border-[#1C1917]/10 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1.5 hover:border-[#C89B54]/60 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-48 overflow-hidden bg-[#141210]">
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                  <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-full bg-[#141210]/80 backdrop-blur-md text-[#DFBE82] text-[10px] font-semibold tracking-[0.18em]">
                    {cat.number}
                  </span>
                  <h3 className="absolute bottom-3.5 left-4 right-4 font-serif text-2xl text-[#FAF8F5] font-medium">
                    {cat.title}
                  </h3>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <ul className="space-y-1.5 mb-5">
                    {cat.subProducts.map((sub) => (
                      <li
                        key={sub.name}
                        className="flex items-center gap-2 text-xs text-[#1C1917]/75"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C89B54] shrink-0" />
                        <span>{sub.name}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3.5 border-t border-[#1C1917]/10 flex items-center justify-between">
                    <a
                      href="#collections"
                      onClick={() => handleSelectCategory(cat.id)}
                      className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#6B4423] hover:text-[#1C1917] transition-colors"
                    >
                      <span>Inspect</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </a>
                    <button
                      onClick={() => onOpenQuote(cat.title)}
                      className="text-xs font-medium text-[#1C1917]/65 hover:text-[#6B4423] transition-colors cursor-pointer"
                    >
                      Get Quote
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
