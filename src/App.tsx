import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeStrip from './components/MarqueeStrip';
import CategoryShowcase from './components/CategoryShowcase';
import MaterialAtelier from './components/MaterialAtelier';
import TurnkeySection from './components/TurnkeySection';
import TestimonialsAndFooter from './components/TestimonialsAndFooter';
import QuoteModal from './components/QuoteModal';

export function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(true);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenQuote = (category?: string) => {
    setSelectedCategory(category);
    setQuoteOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1917] overflow-x-hidden">
      {/* Architectural Preloader Curtain */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ y: '-100%', transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
            className="fixed inset-0 z-50 bg-[#141210] flex flex-col items-center justify-center gap-4 text-[#FAF8F5]"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.45 }}
              className="w-18 h-18 rounded-2xl border border-[#C89B54] flex items-center justify-center font-serif text-3xl font-semibold text-[#DFBE82] tracking-wider"
            >
              WS
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xs tracking-[0.32em] uppercase text-[#DFBE82]"
            >
              Wood Spazio
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 inset-x-0 h-[3px] bg-gradient-to-r from-[#6B4423] via-[#C89B54] to-[#DFBE82] origin-left z-50"
      />

      <Navbar onOpenQuote={handleOpenQuote} />
      <main>
        <Hero onOpenQuote={handleOpenQuote} />
        <MarqueeStrip />
        <CategoryShowcase onOpenQuote={handleOpenQuote} />
        <MaterialAtelier onOpenQuote={handleOpenQuote} />
        <TurnkeySection onOpenQuote={handleOpenQuote} />
        <TestimonialsAndFooter onOpenQuote={handleOpenQuote} />
      </main>

      {/* Floating Quick Consultation Button */}
      <button
        onClick={() => handleOpenQuote()}
        className="fixed right-5 bottom-5 md:right-8 md:bottom-8 z-40 inline-flex items-center gap-2 px-5 py-3.5 rounded-full border border-[#DFBE82]/50 bg-[#141210] text-[#DFBE82] text-xs font-bold uppercase tracking-[0.12em] shadow-2xl pulse-ring cursor-pointer"
      >
        <Sparkles className="w-4 h-4" />
        <span>Free 3D Quote</span>
      </button>

      <QuoteModal
        open={quoteOpen}
        initialCategory={selectedCategory}
        onClose={() => setQuoteOpen(false)}
      />
    </div>
  );
}

export default App;
