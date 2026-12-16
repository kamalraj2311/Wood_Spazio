import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, Phone } from 'lucide-react';

interface NavbarProps {
  onOpenQuote: (category?: string) => void;
}

const NAV_LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'Turnkey Services', href: '#turnkey' },
  { label: 'Craft & Finishes', href: '#atelier' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenQuote }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#141210]/92 backdrop-blur-md border-b border-white/10 py-3.5 shadow-lg shadow-black/25'
            : 'bg-gradient-to-b from-black/75 via-black/35 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-lg border border-[#C89B54]/60 bg-[#1C1917]/85 flex items-center justify-center group-hover:border-[#DFBE82] group-hover:-rotate-3 transition-all">
              <span className="font-serif text-xl font-semibold text-[#DFBE82] tracking-wider">
                WS
              </span>
            </div>
            <div className="leading-none">
              <span className="block font-serif text-xl sm:text-2xl font-semibold tracking-wide text-[#FAF8F5]">
                WOOD SPAZIO
              </span>
              <span className="block text-[10px] uppercase tracking-[0.26em] text-[#DFBE82]/90 mt-1">
                Interiors &amp; Turnkey
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs uppercase tracking-[0.14em] text-[#FAF8F5]/85 hover:text-[#DFBE82] transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:+919791873569"
              className="hidden xl:inline-flex items-center gap-2 text-xs text-[#FAF8F5]/85 hover:text-[#DFBE82] transition-colors mr-1"
            >
              <Phone className="w-3.5 h-3.5 text-[#C89B54]" />
              <span>+91 97918 73569</span>
            </a>

            <button
              onClick={() => onOpenQuote()}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C89B54] hover:bg-[#DFBE82] text-[#141210] text-xs font-semibold tracking-wide transition-all duration-300 shadow-lg shadow-[#C89B54]/25 cursor-pointer"
            >
              <span>Book Free Consultation</span>
            </button>

            <button
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 rounded-lg border border-white/15 bg-white/5 text-[#FAF8F5] hover:border-[#C89B54] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden bg-black/75 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 w-full max-w-xs bg-[#141210] border-l border-white/10 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-white/10">
                  <div>
                    <span className="font-serif text-xl font-semibold text-[#FAF8F5] tracking-wide">
                      WOOD SPAZIO
                    </span>
                    <p className="text-[10px] uppercase tracking-[0.24em] text-[#C89B54]">
                      Studio Menu
                    </p>
                  </div>
                  <button
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close menu"
                    className="p-2 rounded-lg border border-white/10 text-[#FAF8F5]/80 hover:text-white cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col gap-5">
                  {NAV_LINKS.map((link, idx) => (
                    <motion.a
                      key={link.href}
                      href={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * idx }}
                      onClick={() => setMobileOpen(false)}
                      className="font-serif text-2xl text-[#FAF8F5] hover:text-[#DFBE82] transition-colors flex items-center justify-between"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#C89B54]" />
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-white/10 space-y-3">
                <a
                  href="tel:+919791873569"
                  className="flex items-center justify-center gap-2 text-xs text-[#DFBE82]"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>+91 97918 73569</span>
                </a>
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuote();
                  }}
                  className="w-full py-3.5 rounded-full bg-[#C89B54] hover:bg-[#DFBE82] text-[#141210] text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
                >
                  Book Free Consultation
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
