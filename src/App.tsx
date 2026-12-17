import { useState, useEffect, useMemo, useRef, useDeferredValue } from 'react';
import {
  Search,
  Bookmark,
  CheckCircle2,
  X,
} from 'lucide-react';
import { VocabularyWord, CEFRLevel, KurdishDialect } from './types/vocab';
import { DIALECT_UI, getSentenceTranslation, getWordMeaning } from './data/dialects';
import {
  loadAllVocabulary,
  loadMasteredIds,
  saveMasteredIds,
  loadBookmarkedIds,
  saveBookmarkedIds,
  calculateLevelStats,
} from './services/storage';
import { Header } from './components/Header';
import { NavTabId } from './components/CurtainMenu';
import { LevelSelector } from './components/LevelSelector';
import { VocabularyTable } from './components/VocabularyTable';
import { StoriesView } from './components/StoriesView';
import { Flashcards } from './components/Flashcards';
import { Quiz } from './components/Quiz';
import { NightCosmicAtmosphere } from './components/NightCosmicAtmosphere';
import { DialectLoadingModal } from './components/DialectLoadingModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { speechService, SpeechAccent } from './services/speech';
import { soundService } from './services/sound';

const DIALECT_STORAGE_KEY = 'app_dialect_v1';

export default function App() {
  const [words, setWords] = useState<VocabularyWord[]>([]);
  const [masteredIds, setMasteredIds] = useState<Set<string>>(new Set());
  const [bookmarkedIds, setBookmarkedIds] = useState<Set<string>>(new Set());
  const [selectedLevel, setSelectedLevel] = useState<CEFRLevel | 'ALL'>('ALL');
  const [currentTab, setCurrentTab] = useState<NavTabId>('vocab');
  const [searchQuery, setSearchQuery] = useState('');
  const deferredSearchQuery = useDeferredValue(searchQuery);
  const [filterMode, setFilterMode] = useState<'all' | 'bookmarked' | 'mastered' | 'unmastered'>('all');
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);
  const [accent, setAccent] = useState<SpeechAccent>(() => speechService.getAccent());
  const [switchingToDialect, setSwitchingToDialect] = useState<KurdishDialect | null>(null);
  const switchTimerRef = useRef<number | null>(null);

  const [dialect, setDialect] = useState<KurdishDialect>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(DIALECT_STORAGE_KEY);
        if (saved === 'badini' || saved === 'sorani' || saved === 'kurmanji') {
          return saved;
        }
      } catch {
        // Ignore storage read errors
      }
    }
    return 'badini';
  });

  const ui = DIALECT_UI[dialect];

  useEffect(() => {
    document.documentElement.dir = ui.dir;
    document.documentElement.lang = ui.htmlLang;
    document.title = ui.brandTitle;
    try {
      localStorage.setItem(DIALECT_STORAGE_KEY, dialect);
    } catch {
      // Ignore storage write errors
    }
  }, [dialect, ui.dir, ui.htmlLang, ui.brandTitle]);

  useEffect(() => {
    return () => {
      if (switchTimerRef.current) {
        window.clearTimeout(switchTimerRef.current);
      }
    };
  }, []);

  const handleSelectDialect = (nextDialect: KurdishDialect) => {
    if (nextDialect === dialect) return;
    soundService.playClick();
    if (switchTimerRef.current) {
      window.clearTimeout(switchTimerRef.current);
    }
    setSwitchingToDialect(nextDialect);
    switchTimerRef.current = window.setTimeout(() => {
      setDialect(nextDialect);
      switchTimerRef.current = window.setTimeout(() => {
        setSwitchingToDialect(null);
      }, 150);
    }, 760);
  };

  useEffect(() => {
    return speechService.subscribe((newAccent) => {
      setAccent(newAccent);
    });
  }, []);

  const handleSelectAccent = (newAccent: SpeechAccent) => {
    speechService.setAccent(newAccent, true);
  };

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('app_theme_v3');
        if (saved === 'dark' || saved === 'light') return saved;
      } catch {
        // Ignore storage read errors
      }
      return 'light';
    }
    return 'light';
  });

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem('app_theme_v3', theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  useEffect(() => {
    const loadedWords = loadAllVocabulary();
    setWords(loadedWords);
    setMasteredIds(loadMasteredIds());
    setBookmarkedIds(loadBookmarkedIds());
  }, []);

  const levelStats = useMemo(() => {
    return calculateLevelStats(words, masteredIds);
  }, [words, masteredIds]);

  const searchIndex = useMemo(() => {
    const map = new Map<string, string>();
    for (const w of words) {
      const sentenceBlob = w.sentences
        .map((s) => `${s.en}\n${getSentenceTranslation(s, dialect)}`)
        .join('\n');
      map.set(
        w.id,
        `${w.word}\n${getWordMeaning(w, dialect)}\n${w.meaningKu}\n${sentenceBlob}`.toLowerCase()
      );
    }
    return map;
  }, [words, dialect]);

  const filteredWords = useMemo(() => {
    const q = deferredSearchQuery.toLowerCase().trim();
    return words.filter((w) => {
      if (selectedLevel !== 'ALL' && w.level !== selectedLevel) {
        return false;
      }
      if (q) {
        const blob = searchIndex.get(w.id);
        if (!blob || !blob.includes(q)) {
          return false;
        }
      }
      if (filterMode === 'bookmarked' && !bookmarkedIds.has(w.id)) return false;
      if (filterMode === 'mastered' && !masteredIds.has(w.id)) return false;
      if (filterMode === 'unmastered' && masteredIds.has(w.id)) return false;

      return true;
    });
  }, [words, selectedLevel, deferredSearchQuery, filterMode, bookmarkedIds, masteredIds, searchIndex]);

  const handleToggleMastered = (id: string) => {
    setMasteredIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      saveMasteredIds(next);
      return next;
    });
  };

  const handleToggleBookmarked = (id: string) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      saveBookmarkedIds(next);
      return next;
    });
  };

  const totalMasteredCount = useMemo(() => {
    return words.filter((w) => masteredIds.has(w.id)).length;
  }, [words, masteredIds]);

  const masteryPct = words.length > 0 ? Math.round((totalMasteredCount / words.length) * 100) : 0;
  const ringRadius = 18;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference - (masteryPct / 100) * ringCircumference;

  return (
    <div
      className="min-h-screen text-blue-950 dark:text-white flex flex-col font-ku selection:bg-purple-600 selection:text-white overflow-x-clip relative"
      dir={ui.dir}
    >
      {/* White, Blue & Purple Luminous Atmosphere */}
      <NightCosmicAtmosphere selectedLevel={selectedLevel} />

      <div className="relative z-10 flex flex-col min-h-screen pt-12 sm:pt-14">
        <Header
          currentTab={currentTab}
          onSelectTab={setCurrentTab}
          theme={theme}
          onToggleTheme={toggleTheme}
          accent={accent}
          onSelectAccent={handleSelectAccent}
          dialect={dialect}
          onSelectDialect={handleSelectDialect}
        />

        <main className="flex-1 max-w-7xl w-full mx-auto px-2.5 sm:px-6 lg:px-8 py-2.5 sm:py-4 space-y-2.5 sm:space-y-3.5">
          {/* Sleek White-Blue-Purple Hero */}
          {currentTab === 'vocab' && (
            <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white/95 dark:bg-[#141846]/95 border border-blue-200/85 dark:border-purple-400/25 shadow-sm px-4 py-3 sm:px-6 sm:py-3.5">
              {/* Luminous Blue-to-Purple Border Accent */}
              <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 opacity-95" />

              <div className="flex items-center justify-between gap-3 sm:gap-4">
                {/* Decorated Royal Logo Crest + Editorial Title & Mastery Progress */}
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <div className="relative shrink-0 hidden sm:flex">
                    <div className="relative p-[2.5px] rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 shadow-md">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-[13.5px] bg-white flex items-center justify-center p-1.5 overflow-hidden shadow-inner ring-1 ring-blue-100">
                        <img
                          src="/assets/aistudio/928265624_1688539062654837_7923212459910187459_n_a481c098.webp"
                          alt={ui.brandTitle}
                          width={56}
                          height={56}
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1 min-w-0">
                    <h1 className="text-sm sm:text-xl font-extrabold text-blue-950 dark:text-white tracking-tight font-ku text-balance">
                      {ui.heroTitle}
                    </h1>
                    <p className="text-[11px] sm:text-xs text-slate-600 dark:text-blue-100/85 font-ku flex items-center gap-1.5 flex-wrap">
                      <span className="font-mono tabular-nums font-bold text-blue-600 dark:text-blue-300">
                        {words.length.toLocaleString()}
                      </span>
                      <span>{ui.wordsLabel}</span>
                      <span aria-hidden="true" className="text-blue-300 dark:text-purple-400/60">·</span>
                      <span className="font-mono tabular-nums font-bold text-purple-600 dark:text-purple-300">
                        {(words.length * 3).toLocaleString()}
                      </span>
                      <span>{ui.sentencesLabel}</span>
                      <span aria-hidden="true" className="text-blue-300 dark:text-purple-400/60">·</span>
                      <span className="font-en font-semibold text-indigo-700 dark:text-indigo-300">
                        Beginner – Mastery · A1 – C2
                      </span>
                      <span aria-hidden="true" className="text-blue-300 dark:text-purple-400/60">·</span>
                      <span
                        className={`text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-lg border flex items-center gap-1 transition-colors duration-150 ${
                          accent === 'UK'
                            ? 'bg-blue-50 dark:bg-blue-500/20 border-blue-200 dark:border-blue-400/40 text-blue-800 dark:text-blue-200'
                            : 'bg-purple-50 dark:bg-purple-500/20 border-purple-200 dark:border-purple-400/40 text-purple-800 dark:text-purple-200'
                        }`}
                      >
                        <span>{accent === 'UK' ? '🇬🇧' : '🇺🇸'}</span>
                        <span className="font-ku">{accent === 'UK' ? ui.ukVoice : ui.usVoice}</span>
                      </span>
                    </p>
                  </div>
                </div>

                {/* Crisp SVG Mastery Ring in Blue & Purple */}
                <div className="flex items-center gap-2.5 shrink-0 bg-gradient-to-br from-blue-50/90 to-purple-50/90 dark:from-indigo-950/80 dark:to-purple-950/80 border border-blue-200/80 dark:border-purple-400/25 rounded-2xl px-3 py-1.5 shadow-xs">
                  <div className="relative w-10 h-10 flex items-center justify-center">
                    <svg className="w-10 h-10 -rotate-90" viewBox="0 0 44 44">
                      <circle
                        cx="22"
                        cy="22"
                        r={ringRadius}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        className="text-blue-200/70 dark:text-white/15"
                      />
                      <circle
                        cx="22"
                        cy="22"
                        r={ringRadius}
                        fill="none"
                        stroke="url(#masteryGrad)"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringOffset}
                        className="transition-[stroke-dashoffset] duration-500"
                      />
                      <defs>
                        <linearGradient id="masteryGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#2563eb" />
                          <stop offset="100%" stopColor="#9333ea" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <span className="absolute text-[9.5px] font-mono tabular-nums font-bold text-blue-950 dark:text-white">
                      {masteryPct}%
                    </span>
                  </div>
                  <div className={`hidden sm:block leading-tight ${ui.dir === 'ltr' ? 'text-left' : 'text-right'}`}>
                    <div className="text-[11px] font-bold text-blue-950 dark:text-white font-mono tabular-nums">
                      {totalMasteredCount} / {words.length}
                    </div>
                    <div className="text-[10px] text-purple-700 dark:text-purple-200 font-ku">
                      {ui.masteredWordsCountLabel}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Unified Streamlined White-Blue-Purple Command Dock */}
          {currentTab !== 'stories' && (
            <div className="bg-white/95 dark:bg-[#141846]/95 border border-blue-200/85 dark:border-purple-400/25 p-2 sm:p-3 rounded-2xl shadow-sm space-y-2.5">
              <LevelSelector
                selectedLevel={selectedLevel}
                onSelectLevel={setSelectedLevel}
                levelStats={levelStats}
                dialect={dialect}
              />

            {currentTab === 'vocab' && (
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 pt-1.5 border-t border-blue-100 dark:border-purple-400/20">
                <div className="relative flex-1 sm:max-w-md">
                  <Search
                    className={`w-3.5 h-3.5 text-blue-600 dark:text-purple-300 absolute top-1/2 -translate-y-1/2 ${
                      ui.dir === 'ltr' ? 'left-2.5' : 'right-2.5'
                    }`}
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={ui.searchPlaceholder}
                    className={`w-full py-1.5 rounded-xl bg-blue-50/80 dark:bg-indigo-950/60 border border-blue-200 dark:border-purple-400/25 text-xs sm:text-[13px] text-blue-950 dark:text-white placeholder-slate-400 dark:placeholder-blue-200/50 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-400/25 font-ku transition-colors duration-150 ${
                      ui.dir === 'ltr' ? 'pl-8 pr-7' : 'pl-7 pr-8'
                    }`}
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      aria-label={ui.clearSearch}
                      className={`absolute top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-purple-700 dark:hover:text-white cursor-pointer ${
                        ui.dir === 'ltr' ? 'right-2' : 'left-2'
                      }`}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Interactive Status Filters */}
                <div className="grid grid-cols-3 sm:flex items-center gap-1 bg-blue-50/90 dark:bg-indigo-950/70 p-1 rounded-xl border border-blue-200/80 dark:border-purple-400/20 shrink-0">
                  <button
                    onClick={() => setFilterMode('all')}
                    className={`px-2 sm:px-2.5 py-1 rounded-lg text-[10.5px] sm:text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap text-center ${
                      filterMode === 'all'
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-[0_3px_12px_rgba(79,70,229,0.4)]'
                        : 'text-blue-900 dark:text-blue-100 hover:bg-white dark:hover:bg-white/10'
                    }`}
                  >
                    {ui.filterAll} (<span className="font-mono tabular-nums">{words.length}</span>)
                  </button>

                  <button
                    onClick={() => setFilterMode('bookmarked')}
                    className={`px-2 sm:px-2.5 py-1 rounded-lg text-[10.5px] sm:text-xs font-semibold transition-colors duration-150 cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap ${
                      filterMode === 'bookmarked'
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-[0_3px_12px_rgba(124,58,237,0.4)]'
                        : 'text-blue-900 dark:text-blue-100 hover:bg-white dark:hover:bg-white/10'
                    }`}
                  >
                    <Bookmark className="w-3 h-3 shrink-0" />
                    <span>
                      {ui.filterBookmarked} (<span className="font-mono tabular-nums">{bookmarkedIds.size}</span>)
                    </span>
                  </button>

                  <button
                    onClick={() => setFilterMode('mastered')}
                    className={`px-2 sm:px-2.5 py-1 rounded-lg text-[10.5px] sm:text-xs font-semibold transition-colors duration-150 cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap ${
                      filterMode === 'mastered'
                        ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_3px_12px_rgba(37,99,235,0.4)]'
                        : 'text-blue-900 dark:text-blue-100 hover:bg-white dark:hover:bg-white/10'
                    }`}
                  >
                    <CheckCircle2 className="w-3 h-3 shrink-0" />
                    <span>
                      {ui.filterMastered} (<span className="font-mono tabular-nums">{totalMasteredCount}</span>)
                    </span>
                  </button>
                </div>
              </div>
            )}
            </div>
          )}

          {/* Vocab Tab */}
          {currentTab === 'vocab' && (
            <VocabularyTable
              words={filteredWords}
              selectedLevel={selectedLevel}
              dialect={dialect}
              masteredIds={masteredIds}
              bookmarkedIds={bookmarkedIds}
              selectedWordId={selectedWordId}
              onSelectWordId={setSelectedWordId}
              onToggleMastered={handleToggleMastered}
              onToggleBookmarked={handleToggleBookmarked}
            />
          )}

          {currentTab === 'stories' && <StoriesView dialect={dialect} />}

          {currentTab === 'flashcards' && (
            <div key={`fc-${selectedLevel}-${dialect}`} className="animate-calm-level-reveal">
              <Flashcards
                words={filteredWords}
                onToggleMastered={handleToggleMastered}
                masteredIds={masteredIds}
                dialect={dialect}
              />
            </div>
          )}

          {currentTab === 'quiz' && (
            <div key={`qz-${selectedLevel}-${dialect}`} className="animate-calm-level-reveal">
              <Quiz words={filteredWords} dialect={dialect} />
            </div>
          )}
        </main>
      </div>

      {/* Centered Beautiful Dialect Loading Transition */}
      <DialectLoadingModal targetDialect={switchingToDialect} />

      {/* Clean Offline Status Banner when disconnected */}
      <OfflineIndicator dialect={dialect} />
    </div>
  );
}
