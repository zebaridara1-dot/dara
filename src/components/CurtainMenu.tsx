import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  BookMarked,
  Layers,
  Trophy,
  X,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Languages,
} from 'lucide-react';
import { soundService } from '../services/sound';
import { KurdishDialect } from '../types/vocab';
import { DIALECT_OPTIONS, DIALECT_UI } from '../data/dialects';

const SITE_LOGO_URL =
  '/assets/aistudio/928265624_1688539062654837_7923212459910187459_n_a481c098.webp';

export type NavTabId = 'vocab' | 'stories' | 'flashcards' | 'quiz';

interface CurtainMenuProps {
  isOpen: boolean;
  onClose: () => void;
  currentTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
  dialect: KurdishDialect;
  onSelectDialect: (dialect: KurdishDialect) => void;
}

export function CurtainMenu({
  isOpen,
  onClose,
  currentTab,
  onSelectTab,
  dialect,
  onSelectDialect,
}: CurtainMenuProps) {
  const ui = DIALECT_UI[dialect];

  const menuItems: {
    id: NavTabId;
    title: string;
    subtitleEn: string;
    description: string;
    badge: string;
    icon: typeof BookOpen;
    accentGradient: string;
  }[] = [
    {
      id: 'vocab',
      title: ui.nav.vocab.title,
      subtitleEn: ui.nav.vocab.subtitleEn,
      description: ui.nav.vocab.description,
      badge: ui.nav.vocab.badge,
      icon: BookOpen,
      accentGradient: 'from-blue-600 via-indigo-600 to-purple-600',
    },
    {
      id: 'stories',
      title: ui.nav.stories.title,
      subtitleEn: ui.nav.stories.subtitleEn,
      description: ui.nav.stories.description,
      badge: ui.nav.stories.badge,
      icon: BookMarked,
      accentGradient: 'from-blue-600 via-purple-600 to-indigo-600',
    },
    {
      id: 'flashcards',
      title: ui.nav.flashcards.title,
      subtitleEn: ui.nav.flashcards.subtitleEn,
      description: ui.nav.flashcards.description,
      badge: ui.nav.flashcards.badge,
      icon: Layers,
      accentGradient: 'from-indigo-600 via-purple-600 to-blue-600',
    },
    {
      id: 'quiz',
      title: ui.nav.quiz.title,
      subtitleEn: ui.nav.quiz.subtitleEn,
      description: ui.nav.quiz.description,
      badge: ui.nav.quiz.badge,
      icon: Trophy,
      accentGradient: 'from-purple-600 via-indigo-600 to-blue-600',
    },
  ];

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        soundService.playClick();
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSelect = (tab: NavTabId) => {
    soundService.playClick();
    onSelectTab(tab);
    onClose();
  };

  const handleChooseDialect = (nextDialect: KurdishDialect) => {
    soundService.playClick();
    onClose();
    if (nextDialect !== dialect) {
      onSelectDialect(nextDialect);
    }
  };

  const handleCancel = () => {
    soundService.playClick();
    onClose();
  };

  if (typeof document === 'undefined') {
    return null;
  }

  const ActionArrow = ui.dir === 'ltr' ? ArrowRight : ArrowLeft;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="curtain-menu-portal"
          dir={ui.dir}
          role="dialog"
          aria-modal="true"
          aria-label={ui.menuLabel}
          className="fixed inset-0 w-screen h-dvh z-[100] font-ku overflow-hidden select-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, transition: { duration: 0.12 } }}
          exit={{ opacity: 0, transition: { duration: 0.14, delay: 0.18 } }}
        >
          {/* Full-Screen Zero-Blur White, Blue & Purple Stage */}
          <div className="relative w-full h-full flex flex-col overflow-hidden bg-gradient-to-br from-white via-[#eef4ff] to-[#f4ebff] dark:from-[#0f1340] dark:via-[#19185c] dark:to-[#29155e]">
            {/* Static Zero-Overhead Radial Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_14%,rgba(59,130,246,0.16),transparent_42%),radial-gradient(circle_at_14%_86%,rgba(147,51,234,0.16),transparent_44%)]"
            />

            {/* Top Living Pelmet / Curtain Valance */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative z-20 w-full h-2.5 sm:h-3 shrink-0 bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 shadow-xs"
            />

            {/* LEFT SILK CURTAIN DRAPE (Pure GPU Transform Open/Close Only) */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none fixed top-0 bottom-0 left-0 w-[51vw] z-30 transform-gpu"
              initial={{ x: '0%' }}
              animate={{
                x: '-93%',
                transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
              }}
              exit={{
                x: '0%',
                transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] },
              }}
            >
              <div className="relative w-full h-full overflow-hidden border-r-2 border-white/80 dark:border-purple-300/45 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700">
                <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.22)_0px,rgba(255,255,255,0.04)_18px,rgba(30,27,75,0.22)_38px,rgba(147,51,234,0.18)_56px)]" />
                <div className="absolute top-0 bottom-0 right-0 w-2.5 bg-gradient-to-l from-white/90 via-blue-200/75 to-transparent" />
              </div>
            </motion.div>

            {/* RIGHT SILK CURTAIN DRAPE (Pure GPU Transform Open/Close Only) */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none fixed top-0 bottom-0 right-0 w-[51vw] z-30 transform-gpu"
              initial={{ x: '0%' }}
              animate={{
                x: '93%',
                transition: { duration: 0.36, ease: [0.22, 1, 0.36, 1] },
              }}
              exit={{
                x: '0%',
                transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] },
              }}
            >
              <div className="relative w-full h-full overflow-hidden border-l-2 border-white/80 dark:border-blue-300/45 bg-gradient-to-bl from-purple-700 via-indigo-600 to-blue-600">
                <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.22)_0px,rgba(255,255,255,0.04)_18px,rgba(30,27,75,0.22)_38px,rgba(59,130,246,0.18)_56px)]" />
                <div className="absolute top-0 bottom-0 left-0 w-2.5 bg-gradient-to-r from-white/90 via-purple-200/75 to-transparent" />
              </div>
            </motion.div>

            {/* Full-Viewport Responsive Stage Content */}
            <div className="relative z-10 flex-1 min-h-0 max-w-6xl w-full mx-auto px-5 sm:px-14 lg:px-20 py-3 sm:py-5 flex flex-col justify-between gap-2.5 sm:gap-4">
              {/* Top Bar inside Curtain */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <div className="relative p-[2px] rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 shadow-sm">
                    <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-[13px] bg-white flex items-center justify-center p-1 overflow-hidden">
                      <img
                        src={SITE_LOGO_URL}
                        alt={ui.brandTitle}
                        width={40}
                        height={40}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div>
                    <div className="text-sm sm:text-base font-extrabold text-blue-950 dark:text-white leading-tight flex items-center gap-1.5">
                      <span>{ui.brandTitle}</span>
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 text-white font-en font-black text-[11px] shadow-xs ring-1 ring-white/50 select-none">
                        D
                      </span>
                    </div>
                    <div className="text-[11px] sm:text-xs font-semibold text-purple-700 dark:text-purple-300 flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-blue-600 dark:text-blue-300" />
                      <span>{ui.menuTitle}</span>
                    </div>
                  </div>
                </div>

                {/* Close Button */}
                <button
                  type="button"
                  onClick={handleCancel}
                  aria-label={ui.menuCloseBtn}
                  className="group relative flex items-center gap-2 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-2xl bg-white dark:bg-[#1b1f5e] border border-purple-200 dark:border-purple-400/35 text-blue-950 dark:text-white font-bold text-xs sm:text-sm shadow-sm hover:border-purple-500 active:scale-95 transition-colors duration-150 cursor-pointer"
                >
                  <span>{ui.menuCloseBtn}</span>
                  <span className="w-6 h-6 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white flex items-center justify-center">
                    <X className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>

              {/* Scrollable Center Column with Sleek Slim Blue-Purple Scrollbar */}
              <div className="flex-1 min-h-0 w-full max-w-lg mx-auto overflow-y-auto overflow-x-hidden overscroll-contain menu-slim-scroll px-1.5 sm:px-2 py-1 flex flex-col">
                <div className="w-full flex flex-col items-center justify-center gap-3 sm:gap-3.5 my-auto">
                  {/* Clean Logo Crest */}
                  <div className="flex flex-col items-center text-center gap-1.5">
                    <div className="relative flex items-center justify-center">
                      <div
                        aria-hidden="true"
                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-dashed border-blue-500/45 dark:border-blue-300/40"
                      />
                      <div className="absolute p-[2px] rounded-xl bg-gradient-to-br from-blue-600 via-indigo-500 to-purple-600 shadow-sm">
                        <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-[10px] bg-white flex items-center justify-center p-1 overflow-hidden">
                          <img
                            src={SITE_LOGO_URL}
                            alt={ui.brandTitle}
                            width={36}
                            height={36}
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <h2 className="text-base sm:text-xl font-black bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 dark:from-white dark:via-blue-200 dark:to-purple-300 bg-clip-text text-transparent">
                        {ui.menuChooseHeading}
                      </h2>
                      <p className="text-[11px] text-slate-600 dark:text-blue-100/80 font-medium">
                        {ui.menuChooseSub}
                      </p>
                    </div>
                  </div>

                  {/* Vertical Column of Sleek Compact Navigation Boxes */}
                  <div className="flex flex-col gap-2 w-full">
                    {menuItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = currentTab === item.id;

                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelect(item.id)}
                          className={`group relative overflow-hidden rounded-2xl px-3 py-2.5 sm:px-4 sm:py-3 transition-colors duration-150 cursor-pointer border flex items-center justify-between gap-3 active:scale-[0.99] ${
                            ui.dir === 'ltr' ? 'text-left' : 'text-right'
                          } ${
                            isActive
                              ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white border-white/65 shadow-md'
                              : 'bg-white dark:bg-[#191d5c] text-blue-950 dark:text-white border-blue-200/90 dark:border-purple-400/30 hover:border-purple-400 shadow-xs'
                          }`}
                        >
                          <div className="relative flex items-center gap-3 min-w-0 flex-1">
                            <div
                              className={`relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 ${
                                isActive
                                  ? 'bg-white/22 text-white ring-1 ring-white/50'
                                  : `bg-gradient-to-br ${item.accentGradient} text-white shadow-xs`
                              }`}
                            >
                              <Icon className="w-4.5 h-4.5 sm:w-5 sm:h-5" />
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h3 className="text-xs sm:text-sm font-extrabold tracking-tight truncate">
                                  {item.title}
                                </h3>
                                <span
                                  className={`font-en text-[9.5px] font-bold uppercase tracking-wide ${
                                    isActive ? 'text-blue-100' : 'text-blue-600 dark:text-blue-300'
                                  }`}
                                >
                                  {item.subtitleEn}
                                </span>
                              </div>
                              <p
                                className={`text-[10.5px] sm:text-xs truncate ${
                                  isActive ? 'text-white/90' : 'text-slate-600 dark:text-blue-100/80'
                                }`}
                              >
                                {item.description}
                              </p>
                            </div>
                          </div>

                          <div className="relative flex items-center gap-1.5 shrink-0">
                            {isActive ? (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white/20 border border-white/40 text-[10px] font-bold text-white">
                                <CheckCircle2 className="w-3 h-3" />
                                <span className="hidden sm:inline">{ui.menuActive}</span>
                              </span>
                            ) : (
                              <ActionArrow className="w-4 h-4 text-purple-600 dark:text-purple-300" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Compact Badini / Sorani / Kurmanji Dialect Switcher */}
                  <div className="w-full rounded-2xl bg-white/95 dark:bg-[#171b54] border border-blue-200/90 dark:border-purple-400/30 shadow-xs p-2.5 sm:p-3 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 text-[11px] sm:text-xs font-extrabold text-blue-950 dark:text-white">
                        <span className="w-6 h-6 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 text-white flex items-center justify-center">
                          <Languages className="w-3.5 h-3.5" />
                        </span>
                        <span>{ui.dialectSectionTitle}</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-1.5 sm:gap-2" role="group" aria-label={ui.dialectSectionTitle}>
                      {DIALECT_OPTIONS.map((opt) => {
                        const isSelected = dialect === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => handleChooseDialect(opt.id)}
                            aria-pressed={isSelected}
                            className={`relative overflow-hidden rounded-xl px-2 py-2 sm:px-3 sm:py-2 border text-center transition-colors duration-150 cursor-pointer flex flex-col items-center justify-center gap-0.5 active:scale-95 ${
                              isSelected
                                ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white border-white/60 shadow-sm'
                                : 'bg-blue-50/85 dark:bg-indigo-950/70 text-blue-950 dark:text-white border-blue-200/80 dark:border-purple-400/25 hover:border-purple-400 hover:bg-white dark:hover:bg-indigo-900/70'
                            }`}
                          >
                            <div className="flex items-center gap-1">
                              <span className="font-en text-[11px] sm:text-xs font-extrabold tracking-wide">
                                {opt.titleEn}
                              </span>
                              {isSelected && <CheckCircle2 className="w-3 h-3 text-white shrink-0" />}
                            </div>
                            <span
                              className={`text-[10px] sm:text-[11px] font-bold ${
                                isSelected ? 'text-blue-100' : 'text-purple-700 dark:text-purple-300'
                              }`}
                            >
                              {opt.nativeName}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Curtain Footer Hint */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-1.5 sm:gap-2 pt-2 sm:pt-2.5 border-t border-blue-200/70 dark:border-purple-400/20 text-[10.5px] sm:text-xs text-slate-600 dark:text-blue-200/75 text-center">
                <div className="flex items-center gap-2 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600" />
                  <span>3,000 {ui.wordsLabel} · 9,000 {ui.sentencesLabel} · A1 – C2</span>
                </div>
                <div className="font-medium">
                  {ui.menuFooterHintPrefix}{' '}
                  <span className="font-en font-bold text-purple-700 dark:text-purple-300">
                    {ui.menuFooterHintKey}
                  </span>{' '}
                  {ui.menuFooterHintSuffix}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
