import { useState } from 'react';
import { Sun, Moon } from 'lucide-react';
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
  const ui = DIALECT_UI[dialect];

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
            {/* Brand Logo & Title */}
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
              <span className="text-[12.5px] sm:text-base font-bold text-blue-950 dark:text-white tracking-tight font-ku whitespace-nowrap shrink-0">
                {ui.brandTitle}
              </span>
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
                className="w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-xl border border-purple-200 dark:border-purple-400/30 bg-purple-50/90 dark:bg-indigo-950/75 hover:bg-blue-600 hover:text-white hover:border-blue-500 text-purple-700 dark:text-purple-200 transition-colors duration-150 cursor-pointer shadow-xs"
              >
                {theme === 'dark' ? (
                  <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                ) : (
                  <Moon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                )}
              </button>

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
