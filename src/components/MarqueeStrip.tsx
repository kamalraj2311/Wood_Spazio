import { motion } from 'framer-motion';

const ITEMS = [
  'Modular Kitchens',
  'Designer Wardrobes',
  'TV Units & Wall Panels',
  'Gypsum & Acoustic False Ceilings',
  '3D & Botanical Wallpapers',
  'Custom Wooden Furniture',
  'Decorative & Cove Lighting',
  'Commercial & Retail Interiors',
  'Turnkey Contracting',
];

export default function MarqueeStrip() {
  return (
    <div className="bg-[#1C1917] border-y border-white/10 py-3.5 overflow-hidden select-none">
      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="flex items-center gap-8 whitespace-nowrap w-max"
      >
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <div key={idx} className="flex items-center gap-8">
            <span className="text-xs uppercase tracking-[0.24em] text-[#FAF8F5]/80 font-medium">
              {item}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C89B54]" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
