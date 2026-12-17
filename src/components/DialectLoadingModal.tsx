import { AnimatePresence, motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { KurdishDialect } from '../types/vocab';
import { DIALECT_OPTIONS, DIALECT_UI } from '../data/dialects';

const SITE_LOGO_URL =
  '/assets/aistudio/928265624_1688539062654837_7923212459910187459_n_a481c098.webp';

interface DialectLoadingModalProps {
  targetDialect: KurdishDialect | null;
}

export function DialectLoadingModal({ targetDialect }: DialectLoadingModalProps) {
  const ui = targetDialect ? DIALECT_UI[targetDialect] : null;
  const option = targetDialect
    ? DIALECT_OPTIONS.find((o) => o.id === targetDialect)
    : null;

  return (
    <AnimatePresence>
      {targetDialect && ui && option && (
        <motion.div
          key="dialect-loading-overlay"
          dir={ui.dir}
          role="status"
          aria-live="polite"
          aria-label={ui.loadingSwitchingTo}
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 font-ku select-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.16 } }}
          exit={{ opacity: 0, transition: { duration: 0.2 } }}
        >
          {/* Scrim */}
          <div className="fixed inset-0 bg-blue-950/35 dark:bg-[#080a24]/75" />

          {/* Centered White, Blue & Purple Loading Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={{
              opacity: 1,
              scale: 1,
              y: 0,
              transition: { type: 'spring', stiffness: 320, damping: 24 },
            }}
            exit={{
              opacity: 0,
              scale: 0.92,
              y: -8,
              transition: { duration: 0.18 },
            }}
            className="relative z-10 w-full max-w-xs sm:max-w-sm rounded-3xl bg-white dark:bg-[#151848] border border-blue-200/90 dark:border-purple-400/35 shadow-2xl overflow-hidden p-6 sm:p-7 flex flex-col items-center text-center gap-4"
          >
            {/* Top Blue-to-Purple Accent Bar */}
            <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600" />

            {/* Dual Spinning Orbital Rings + Custom Logo */}
            <div className="relative flex items-center justify-center my-1">
              <motion.div
                aria-hidden="true"
                className="w-22 h-22 sm:w-24 sm:h-24 rounded-full border-2 border-dashed border-blue-500/70 dark:border-blue-300/60 transform-gpu"
                animate={{ rotate: 360 }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                aria-hidden="true"
                className="absolute w-18 h-18 sm:w-20 sm:h-20 rounded-full border-2 border-purple-500/60 dark:border-purple-300/55 border-t-transparent border-l-transparent transform-gpu"
                animate={{ rotate: -360 }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'linear' }}
              />
              <div className="absolute p-[2.5px] rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-500 to-purple-600 shadow-lg">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-[13px] bg-white flex items-center justify-center p-1.5 overflow-hidden">
                  <img
                    src={SITE_LOGO_URL}
                    alt={ui.brandTitle}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Dialect Pair Pill */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-500/20 dark:to-purple-500/20 border border-blue-200/80 dark:border-purple-400/30 text-xs font-bold text-purple-700 dark:text-purple-200">
              <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-300" />
              <span className="font-en">{option.titleEn}</span>
              <span>·</span>
              <span>{option.nativeName}</span>
            </div>

            {/* Loading Text */}
            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-extrabold text-blue-950 dark:text-white">
                {ui.loadingSwitchingTo}
              </h3>
              <p className="text-xs text-slate-600 dark:text-blue-100/80 leading-relaxed">
                {ui.loadingSub}
              </p>
            </div>

            {/* Smooth Blue-to-Purple Progress Bar */}
            <div className="w-full h-2 rounded-full bg-blue-100 dark:bg-indigo-950/80 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 origin-left transform-gpu"
                initial={{ scaleX: 0.08 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
