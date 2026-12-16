import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';

interface QuoteModalProps {
  open: boolean;
  initialCategory?: string;
  onClose: () => void;
}

export default function QuoteModal({ open, initialCategory, onClose }: QuoteModalProps) {
  const [projectType, setProjectType] = useState<'Residential' | 'Commercial' | 'Turnkey'>(
    'Residential'
  );
  const [category, setCategory] = useState<string>(initialCategory || 'Modular Kitchen');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialCategory) {
      setCategory(initialCategory);
    }
    setSubmitted(false);
  }, [initialCategory, open]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl bg-[#FAF8F5] text-[#1C1917] border border-[#C89B54]/30 shadow-2xl overflow-hidden"
          >
            <div className="bg-[#141210] text-[#FAF8F5] px-6 py-5 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#DFBE82] font-semibold">
                  Wood Spazio Studio
                </p>
                <h3 className="font-serif text-2xl font-medium mt-0.5">
                  Book Free Design Consultation
                </h3>
              </div>
              <button
                onClick={onClose}
                aria-label="Close modal"
                className="p-2 rounded-full border border-white/15 text-white/75 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitted ? (
              <div className="p-8 text-center">
                <div className="w-14 h-14 rounded-full bg-[#C89B54]/15 border border-[#C89B54] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-7 h-7 text-[#6B4423]" />
                </div>
                <h4 className="font-serif text-3xl font-medium text-[#1C1917]">
                  Consultation Requested
                </h4>
                <p className="mt-2 text-sm text-[#1C1917]/70 max-w-sm mx-auto leading-relaxed">
                  Thank you, <span className="font-semibold text-[#1C1917]">{name || 'Guest'}</span>
                  . Our senior interior architect will contact you shortly regarding your{' '}
                  <span className="font-semibold text-[#6B4423]">{category}</span> ({projectType})
                  project.
                </p>
                <button
                  onClick={onClose}
                  className="mt-6 px-7 py-3 rounded-full bg-[#1C1917] text-[#FAF8F5] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#6B4423] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#6B4423] font-semibold mb-2">
                    Project Scope
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Residential', 'Commercial', 'Turnkey'] as const).map((type) => (
                      <button
                        type="button"
                        key={type}
                        onClick={() => setProjectType(type)}
                        className={`py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          projectType === type
                            ? 'bg-[#1C1917] text-[#FAF8F5] border-[#1C1917]'
                            : 'bg-white text-[#1C1917]/70 border-[#1C1917]/15 hover:border-[#C89B54]'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#6B4423] font-semibold mb-1.5">
                    Primary Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#1C1917]/15 text-sm focus:outline-none focus:border-[#C89B54]"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.title}>
                        {c.number} &middot; {c.title}
                      </option>
                    ))}
                    <option value="Complete Home / Turnkey Contracting">
                      Complete Home / Turnkey Contracting
                    </option>
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#6B4423] font-semibold mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Arjun Nair"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#1C1917]/15 text-sm focus:outline-none focus:border-[#C89B54]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-[#6B4423] font-semibold mb-1.5">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 97918 73569"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#1C1917]/15 text-sm focus:outline-none focus:border-[#C89B54]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-[#6B4423] font-semibold mb-1.5">
                    City / Location
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. Bengaluru, Kochi, Mumbai"
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#1C1917]/15 text-sm focus:outline-none focus:border-[#C89B54]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 py-3.5 rounded-full bg-[#C89B54] hover:bg-[#DFBE82] text-[#141210] text-xs font-bold uppercase tracking-[0.16em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Request Free Estimate</span>
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
