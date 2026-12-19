import { useState, useRef, useEffect } from 'react';
import { Sun, Moon, Download, X } from 'lucide-react';
import { SpeechAccent } from '../services/speech';
import { soundService } from '../services/sound';
import { KurdishDialect } from '../types/vocab';
import { DIALECT_UI } from '../data/dialects';
import { CurtainMenu, NavTabId } from './CurtainMenu';

const SITE_LOGO_URL =
  '/assets/aistudio/928265624_1688539062654837_7923212459910187459_n_a481c098.webp';

interface HeaderProps {
  currentTab: NavTabId;
  onSelectTab: (tab: NavTabId) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  accent: SpeechAccent;
  onSelectAccent: (accent: SpeechAccent) => void;
  dialect: KurdishDialect;
  onSelectDialect: (dialect: KurdishDialect) => void;
}

export function Header({
  currentTab,
  onSelectTab,
  theme,
  onToggleTheme,
  accent,
  onSelectAccent,
  dialect,
  onSelectDialect,
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDMenuOpen, setIsDMenuOpen] = useState(false);
  const dMenuRef = useRef<HTMLDivElement>(null);
  const ui = DIALECT_UI[dialect];

  useEffect(() => {
    if (!isDMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (dMenuRef.current && !dMenuRef.current.contains(e.target as Node)) {
        setIsDMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isDMenuOpen]);

  const handleToggleMenu = () => {
    soundService.playClick();
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-40 bg-white/98 dark:bg-[#131742]/98 border-b border-blue-200/80 dark:border-purple-400/20 shadow-sm transform-gpu [backface-visibility:hidden] [contain:layout_style]">
        {/* Top Luminous Blue-to-Purple Gradient Line */}
        <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 opacity-95" />

        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 sm:gap-4 h-12 sm:h-14">
            {/* Brand Logo & Title with D Letter Emblem */}
            <div className="group flex items-center gap-2 sm:gap-2.5 shrink-0">
              <div className="relative p-[2px] rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 shadow-sm">
                <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-[10px] sm:rounded-[14px] bg-white flex items-center justify-center overflow-hidden p-0.5">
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
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="text-[12.5px] sm:text-base font-bold text-blue-950 dark:text-white tracking-tight font-ku whitespace-nowrap">
                  {ui.brandTitle}
                </span>
                <span
                  title="D · Dara"
                  className="inline-flex items-center justify-center w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 text-white font-en font-black text-[11px] sm:text-xs shadow-xs ring-1 ring-white/50 shrink-0 select-none"
                >
                  D
                </span>
              </div>
            </div>

            {/* UK/US Accent Flags, Day/Night Icon & Icon-Only Menu Trigger */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              <div
                className="flex items-center p-0.5 sm:p-1 rounded-xl bg-blue-50/95 dark:bg-indigo-950/75 border border-blue-200/90 dark:border-purple-400/25 shadow-xs"
                role="group"
                aria-label={`${ui.ukVoice} / ${ui.usVoice}`}
              >
                {/* British English (UK) Flag Button */}
                <button
                  type="button"
                  onClick={() => onSelectAccent('UK')}
                  aria-pressed={accent === 'UK'}
                  aria-label={ui.ukVoice}
                  title={ui.ukVoice}
                  className={`flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1 rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer select-none ${
                    accent === 'UK'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xs'
                      : 'text-blue-900 dark:text-blue-100 hover:bg-white/80 dark:hover:bg-white/10 opacity-80 hover:opacity-100'
                  }`}
                >
                  <svg
                    className="w-4 h-2.5 sm:w-5 sm:h-3.5 rounded-[2px] shrink-0 overflow-hidden"
                    viewBox="0 0 60 30"
                    aria-hidden="true"
                  >
                    <rect width="60" height="30" fill="#012169" />
                    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#ffffff" strokeWidth="6" />
                    <path d="M0,0 L60,30 M60,0 L0,30" stroke="#C8102E" strokeWidth="2" />
                    <path d="M30,0 V30 M0,15 H60" stroke="#ffffff" strokeWidth="10" />
                    <path d="M30,0 V30 M0,15 H60" stroke="#C8102E" strokeWidth="6" />
                  </svg>
                  <span className="font-en text-[11px] sm:text-xs font-bold tracking-wider">UK</span>
                </button>

                {/* American English (US) Flag Button */}
                <button
                  type="button"
                  onClick={() => onSelectAccent('US')}
                  aria-pressed={accent === 'US'}
                  aria-label={ui.usVoice}
                  title={ui.usVoice}
                  className={`flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1 rounded-lg text-xs font-semibold transition-colors duration-150 cursor-pointer select-none ${
                    accent === 'US'
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xs'
                      : 'text-blue-900 dark:text-blue-100 hover:bg-white/80 dark:hover:bg-white/10 opacity-80 hover:opacity-100'
                  }`}
                >
                  <svg
                    className="w-4 h-2.5 sm:w-5 sm:h-3.5 rounded-[2px] shrink-0 overflow-hidden"
                    viewBox="0 0 60 30"
                    aria-hidden="true"
                  >
                    <rect width="60" height="30" fill="#B22234" />
                    <path
                      d="M0,2.3 H60 M0,6.9 H60 M0,11.5 H60 M0,16.1 H60 M0,20.7 H60 M0,25.3 H60"
                      stroke="#ffffff"
                      strokeWidth="2.3"
                    />
                    <rect width="25" height="16.1" fill="#3C3B6E" />
                    <circle cx="5" cy="4" r="1.1" fill="#ffffff" />
                    <circle cx="12.5" cy="4" r="1.1" fill="#ffffff" />
                    <circle cx="20" cy="4" r="1.1" fill="#ffffff" />
                    <circle cx="8.75" cy="8" r="1.1" fill="#ffffff" />
                    <circle cx="16.25" cy="8" r="1.1" fill="#ffffff" />
                    <circle cx="5" cy="12" r="1.1" fill="#ffffff" />
                    <circle cx="12.5" cy="12" r="1.1" fill="#ffffff" />
                    <circle cx="20" cy="12" r="1.1" fill="#ffffff" />
                  </svg>
                  <span className="font-en text-[11px] sm:text-xs font-bold tracking-wider">US</span>
                </button>
              </div>

              {/* Day / Night Theme Switcher */}
              <button
                type="button"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? ui.themeToggleLight : ui.themeToggleDark}
                title={theme === 'dark' ? ui.themeToggleLight : ui.themeToggleDark}
                className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-xl border border-purple-200 dark:border-purple-400/30 bg-purple-50/90 dark:bg-indigo-950/75 hover:bg-blue-600 hover:text-white hover:border-blue-500 text-purple-700 dark:text-purple-200 transition-colors duration-150 cursor-pointer shadow-xs shrink-0"
              >
                {theme === 'dark' ? (
                  <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                ) : (
                  <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                )}
              </button>

              {/* D Letter Navigation Bar Button & Creator Panel */}
              <div className="relative shrink-0" ref={dMenuRef}>
                <button
                  type="button"
                  onClick={() => {
                    soundService.playClick();
                    setIsDMenuOpen((prev) => !prev);
                  }}
                  aria-expanded={isDMenuOpen}
                  aria-haspopup="dialog"
                  aria-label="D · Dara"
                  title="D · Dara (دهۆک)"
                  className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white font-en font-black text-sm sm:text-base border border-white/60 shadow-xs hover:shadow-md hover:scale-105 active:scale-95 transition-all duration-150 cursor-pointer select-none"
                >
                  D
                </button>

                {isDMenuOpen && (
                  <div
                    dir={ui.dir}
                    className="absolute right-0 sm:right-auto sm:left-0 rtl:right-0 rtl:sm:right-0 mt-2 w-64 sm:w-72 rounded-2xl bg-white/98 dark:bg-[#141846]/98 border border-blue-200/90 dark:border-purple-400/35 shadow-xl p-3 z-50 animate-calm-box-in space-y-2.5"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-blue-100 dark:border-purple-400/20">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white font-en font-black text-xs flex items-center justify-center shadow-xs">
                          D
                        </span>
                        <div>
                          <div className="font-en font-black text-xs text-blue-950 dark:text-white">
                            Dara (D)
                          </div>
                          <div className="text-[10px] text-purple-700 dark:text-purple-300 font-ku">
                            دهۆک · پڕۆژێ ئینگلیزی
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsDMenuOpen(false)}
                        aria-label={ui.closeLabel}
                        className="w-6 h-6 rounded-lg text-slate-400 hover:text-purple-600 dark:hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-[11px] text-slate-600 dark:text-blue-100/80 font-ku leading-relaxed">
                      دەستپێشخەرییا فێربوونا ٣,٠٠٠ پەیڤ و ٩,٠٠٠ ڕستەیان ب دەنگ و وەرگێڕانا کوردی (بادینی، سۆرانی، کورمانجی).
                    </p>

                    <a
                      href="/english-badini-website.html"
                      download="english-badini-website.html"
                      onClick={() => {
                        soundService.playClick();
                        setIsDMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-95 text-white font-semibold font-ku text-xs shadow-xs transition-opacity cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>داونلۆدکرنا وێبسایتی (HTML ئۆفلاین)</span>
                    </a>
                  </div>
                )}
              </div>

              {/* Icon-Only Lightweight Menu Trigger */}
              <button
                type="button"
                onClick={handleToggleMenu}
                aria-expanded={isMenuOpen}
                aria-haspopup="dialog"
                aria-label={ui.menuTitle}
                title={ui.menuTitle}
                className="relative overflow-hidden w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white border border-white/50 shadow-sm active:scale-95 transition-transform duration-150 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="relative w-4 h-3.5 flex flex-col justify-between items-center"
                >
                  <span
                    className={`block h-[2px] w-4 rounded-full bg-white origin-center transition-transform duration-200 ${
                      isMenuOpen ? 'translate-y-[6px] rotate-45' : ''
                    }`}
                  />
                  <span
                    className={`block h-[2px] w-3 rounded-full bg-blue-100 origin-center transition-opacity duration-150 ${
                      isMenuOpen ? 'opacity-0' : 'opacity-100'
                    }`}
                  />
                  <span
                    className={`block h-[2px] w-4 rounded-full bg-white origin-center transition-transform duration-200 ${
                      isMenuOpen ? '-translate-y-[6px] -rotate-45' : ''
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <CurtainMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        currentTab={currentTab}
        onSelectTab={onSelectTab}
        dialect={dialect}
        onSelectDialect={onSelectDialect}
      />
    </>
  );
}
