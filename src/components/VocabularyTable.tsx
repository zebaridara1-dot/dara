import { useState, useMemo, useEffect } from 'react';
import {
  Check,
  Bookmark,
  BookmarkCheck,
  ChevronLeft,
  ChevronRight,
  Gauge,
  MessageSquareText,
} from 'lucide-react';
import { VocabularyWord, CEFRLevel, KurdishDialect } from '../types/vocab';
import { DIALECT_UI, getWordMeaning } from '../data/dialects';
import { speechService } from '../services/speech';
import { soundService } from '../services/sound';
import { SentenceModal } from './SentenceModal';
import { SoundWave } from './SoundWave';

interface VocabularyTableProps {
  words: VocabularyWord[];
  selectedLevel: CEFRLevel | 'ALL';
  dialect: KurdishDialect;
  masteredIds: Set<string>;
  bookmarkedIds: Set<string>;
  selectedWordId: string | null;
  onSelectWordId: (id: string | null) => void;
  onToggleMastered: (id: string) => void;
  onToggleBookmarked: (id: string) => void;
}

const PAGE_SIZE = 24;

const levelColors: Record<CEFRLevel, string> = {
  A1: 'text-blue-600 dark:text-blue-300',
  A2: 'text-blue-700 dark:text-sky-300',
  B1: 'text-indigo-600 dark:text-indigo-300',
  B2: 'text-violet-700 dark:text-violet-300',
  C1: 'text-purple-700 dark:text-purple-300',
  C2: 'text-purple-800 dark:text-purple-200',
};

const levelTopStrips: Record<CEFRLevel, string> = {
  A1: 'from-sky-400 via-blue-500 to-indigo-500',
  A2: 'from-blue-500 via-indigo-500 to-blue-600',
  B1: 'from-blue-500 via-indigo-500 to-violet-500',
  B2: 'from-indigo-500 via-violet-500 to-purple-600',
  C1: 'from-violet-500 via-purple-500 to-indigo-600',
  C2: 'from-purple-600 via-indigo-600 to-blue-600',
};

const levelCardTints: Record<CEFRLevel, string> = {
  A1: 'bg-[#f8fbff] dark:bg-[#161c4a] hover:border-blue-400',
  A2: 'bg-[#f6f9ff] dark:bg-[#171b4a] hover:border-indigo-400',
  B1: 'bg-[#f7f7ff] dark:bg-[#191a4d] hover:border-violet-400',
  B2: 'bg-[#f9f6ff] dark:bg-[#1d1852] hover:border-purple-400',
  C1: 'bg-[#faf5ff] dark:bg-[#211856] hover:border-purple-500',
  C2: 'bg-[#f8f4ff] dark:bg-[#23175a] hover:border-purple-500',
};

export function VocabularyTable({
  words,
  selectedLevel,
  dialect,
  masteredIds,
  bookmarkedIds,
  selectedWordId,
  onSelectWordId,
  onToggleMastered,
  onToggleBookmarked,
}: VocabularyTableProps) {
  const ui = DIALECT_UI[dialect];
  const [playingWordId, setPlayingWordId] = useState<string | null>(null);
  const [celebratingId, setCelebratingId] = useState<string | null>(null);
  const [isSlowAudio, setIsSlowAudio] = useState(false);
  const [page, setPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(words.length / PAGE_SIZE));

  useEffect(() => {
    setPage(1);
  }, [words.length, selectedLevel]);

  const pageWords = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return words.slice(start, start + PAGE_SIZE);
  }, [words, page]);

  const activeWord = useMemo(() => {
    if (!selectedWordId) return null;
    return words.find((w) => w.id === selectedWordId) || null;
  }, [words, selectedWordId]);

  const handleSpeakWord = (id: string, text: string) => {
    setPlayingWordId(id);
    speechService.speak(text, isSlowAudio ? 0.72 : 0.95);
    setTimeout(() => setPlayingWordId(null), 1200);
  };

  const handleMasterCard = (id: string, currentlyMastered: boolean) => {
    if (!currentlyMastered) {
      setCelebratingId(id);
      soundService.playSuccess();
      setTimeout(() => setCelebratingId((prev) => (prev === id ? null : prev)), 740);
    } else {
      soundService.playClick();
    }
    onToggleMastered(id);
  };

  if (words.length === 0) {
    return (
      <div className="py-12 text-center bg-white dark:bg-[#141846] rounded-2xl border border-blue-200/85 dark:border-purple-400/25 shadow-xs p-5">
        <p className="text-blue-950 dark:text-white font-ku text-xs sm:text-sm">
          {ui.noWordsMatch}
        </p>
      </div>
    );
  }

  const startNum = (page - 1) * PAGE_SIZE + 1;
  const endNum = Math.min(words.length, page * PAGE_SIZE);

  const getVisiblePages = (): (number | 'dots')[] => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const items: (number | 'dots')[] = [1];
    if (page > 3) items.push('dots');
    const start = Math.max(2, page - 1);
    const end = Math.min(totalPages - 1, page + 1);
    for (let p = start; p <= end; p++) {
      items.push(p);
    }
    if (page < totalPages - 2) items.push('dots');
    items.push(totalPages);
    return items;
  };

  const renderPaginationControls = () => {
    if (totalPages <= 1) return null;
    return (
      <div className="flex items-center gap-1 sm:gap-1.5 flex-wrap">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page === 1}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl border border-blue-200 dark:border-purple-400/25 bg-blue-50/90 dark:bg-indigo-950/70 hover:bg-purple-600 hover:text-white text-blue-900 dark:text-white disabled:opacity-40 cursor-pointer flex items-center justify-center transition-colors duration-150"
          title={ui.prevPage}
        >
          {ui.dir === 'ltr' ? (
            <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          ) : (
            <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          )}
        </button>

        <div className="hidden sm:flex items-center gap-1">
          {getVisiblePages().map((item, i) =>
            item === 'dots' ? (
              <span key={`dots-${i}`} className="px-1 text-xs text-slate-400 dark:text-blue-200 font-mono">
                …
              </span>
            ) : (
              <button
                key={item}
                onClick={() => setPage(item)}
                className={`min-w-7 h-7 px-2 rounded-xl text-xs font-mono tabular-nums font-semibold transition-colors duration-150 cursor-pointer ${
                  item === page
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xs'
                    : 'bg-blue-50/90 dark:bg-indigo-950/70 border border-blue-200 dark:border-purple-400/25 text-blue-900 dark:text-blue-100 hover:border-purple-400 hover:text-purple-700 dark:hover:text-white'
                }`}
              >
                {item}
              </button>
            )
          )}
        </div>

        <select
          aria-label={ui.pageLabel}
          value={page}
          onChange={(e) => setPage(Number(e.target.value))}
          className="sm:hidden h-7 px-2 rounded-xl border border-blue-200 dark:border-purple-400/25 bg-blue-50 dark:bg-indigo-950 font-mono text-[11px] font-semibold text-blue-950 dark:text-white cursor-pointer"
        >
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <option key={p} value={p}>
              {p} / {totalPages}
            </option>
          ))}
        </select>

        <button
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          disabled={page === totalPages}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl border border-blue-200 dark:border-purple-400/25 bg-blue-50/90 dark:bg-indigo-950/70 hover:bg-purple-600 hover:text-white text-blue-900 dark:text-white disabled:opacity-40 cursor-pointer flex items-center justify-center transition-colors duration-150"
          title={ui.nextPage}
        >
          {ui.dir === 'ltr' ? (
            <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          ) : (
            <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          )}
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-2.5 sm:space-y-3">
      {/* Compact White-Blue-Purple Controls Bar */}
      <div className="flex items-center justify-between flex-wrap gap-2 text-[11px] sm:text-xs font-ku text-slate-700 dark:text-blue-100 bg-white dark:bg-[#141846] border border-blue-200/85 dark:border-purple-400/25 shadow-xs px-3 py-1.5 rounded-xl">
        <div>
          <span className="font-mono tabular-nums font-bold text-blue-950 dark:text-white">
            {startNum}–{endNum}
          </span>{' '}
          {ui.ofWords}{' '}
          <span className="font-mono tabular-nums font-bold text-purple-700 dark:text-purple-300">
            {words.length}
          </span>{' '}
          {ui.wordsUnit}
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
          <button
            onClick={() => setIsSlowAudio((v) => !v)}
            title={isSlowAudio ? ui.slowAudio : ui.normalAudio}
            className={`px-2 py-1 sm:px-2.5 sm:py-1 rounded-xl border text-[11px] sm:text-xs font-semibold transition-colors duration-150 cursor-pointer flex items-center gap-1 whitespace-nowrap ${
              isSlowAudio
                ? 'bg-gradient-to-r from-purple-600 to-indigo-600 border-purple-500 text-white shadow-xs'
                : 'bg-blue-50/90 dark:bg-indigo-950/70 border-blue-200 dark:border-purple-400/25 text-blue-900 dark:text-white hover:border-purple-400'
            }`}
          >
            <Gauge className="w-3.5 h-3.5" />
            <span>{isSlowAudio ? ui.slowAudio : ui.normalAudio}</span>
          </button>

          {renderPaginationControls()}
        </div>
      </div>

      {/* White, Blue & Purple Cards Grid: 3 per row on mobile, 5 per row on desktop */}
      <div
        key={`${selectedLevel}-${page}`}
        className="grid grid-cols-3 md:grid-cols-5 gap-2 sm:gap-3 lg:gap-3.5"
      >
        {pageWords.map((w, idx) => {
          const isMastered = masteredIds.has(w.id);
          const isBookmarked = bookmarkedIds.has(w.id);
          const isPlayingWord = playingWordId === w.id;
          const isSelected = selectedWordId === w.id;
          const isCelebrating = celebratingId === w.id;

          return (
            <article
              key={w.id}
              onClick={() => onSelectWordId(w.id)}
              className={`perf-scroll-card group relative overflow-hidden rounded-xl sm:rounded-2xl ${levelCardTints[w.level]} border p-1.5 sm:p-2.5 lg:p-3 flex flex-col justify-between gap-1 sm:gap-2 cursor-pointer transition-colors duration-150 shadow-2xs min-w-0 select-none ${
                isSelected
                  ? 'border-purple-500 ring-2 ring-purple-400/45 shadow-sm'
                  : isMastered
                    ? 'border-blue-500/85 ring-1 ring-blue-400/35'
                    : 'border-blue-200/85 dark:border-purple-400/25'
              }`}
            >
              {/* Mastery celebration burst */}
              {isCelebrating && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl sm:rounded-2xl border-2 border-purple-500 bg-purple-500/15 animate-mastery-burst z-10"
                />
              )}

              {/* Subtle top jewel hairline */}
              <div
                className={`absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r ${levelTopStrips[w.level]} opacity-90`}
              />

              {/* Top Row: Level + Speak Button */}
              <div className="flex items-center justify-between gap-1 pt-0.5 relative">
                <div className="flex items-center gap-1 min-w-0">
                  <span className={`font-en font-extrabold text-[9px] sm:text-[11px] ${levelColors[w.level]}`}>
                    {w.level}
                  </span>
                  <span className="hidden sm:inline text-[10px] text-slate-500 dark:text-blue-200/70 truncate font-ku">
                    · {ui.partsOfSpeech[w.partOfSpeech] || w.partOfSpeech}
                  </span>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSpeakWord(w.id, w.word);
                  }}
                  aria-label={`${ui.listenWord} ${w.word}`}
                  title={ui.listenWord}
                  className={`p-0.5 sm:p-1 rounded-md sm:rounded-lg transition-colors duration-150 cursor-pointer shrink-0 ${
                    isPlayingWord
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                      : 'text-blue-600 dark:text-blue-300 hover:bg-purple-100 dark:hover:bg-purple-500/25 hover:text-purple-700 dark:hover:text-white'
                  }`}
                >
                  <SoundWave playing={isPlayingWord} className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </button>
              </div>

              {/* Word & Meaning Center */}
              <div className="min-w-0 space-y-0.5 relative">
                <h3
                  dir="ltr"
                  className="font-display font-bold text-[10.5px] sm:text-[14px] text-blue-950 dark:text-white truncate leading-tight text-left tracking-tight"
                >
                  {w.word}
                </h3>
                <p
                  dir="ltr"
                  className="hidden sm:block text-[10px] font-mono text-indigo-500 dark:text-blue-200/80 truncate text-left"
                >
                  {w.phonetic}
                </p>
                <p
                  dir={ui.dir}
                  className={`font-ku font-semibold text-[9.5px] sm:text-xs text-purple-700 dark:text-purple-200 line-clamp-1 sm:line-clamp-2 leading-snug ${
                    ui.dir === 'ltr' ? 'text-left' : 'text-right'
                  }`}
                >
                  {getWordMeaning(w, dialect)}
                </p>
              </div>

              {/* Bottom Micro Footer */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex items-center justify-between gap-0.5 pt-1 border-t border-blue-100 dark:border-white/10 relative"
              >
                <div className="flex items-center gap-0.5 sm:gap-1">
                  <button
                    onClick={() => handleMasterCard(w.id, isMastered)}
                    title={isMastered ? ui.unmarkMastered : ui.markMastered}
                    className={`p-0.5 sm:p-1 rounded-md transition-colors duration-150 cursor-pointer ${
                      isMastered
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                        : 'text-slate-400 dark:text-blue-200/70 hover:text-blue-700 dark:hover:text-white hover:bg-blue-50 dark:hover:bg-white/10'
                    }`}
                  >
                    <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 stroke-[2.6]" />
                  </button>

                  <button
                    onClick={() => {
                      soundService.playBookmark();
                      onToggleBookmarked(w.id);
                    }}
                    title={isBookmarked ? ui.bookmarkRemove : ui.bookmarkAdd}
                    className={`p-0.5 sm:p-1 rounded-md transition-colors duration-150 cursor-pointer ${
                      isBookmarked
                        ? 'bg-purple-100 dark:bg-purple-500/30 text-purple-700 dark:text-purple-200'
                        : 'text-slate-400 dark:text-blue-200/70 hover:text-purple-700 dark:hover:text-white hover:bg-purple-50 dark:hover:bg-white/10'
                    }`}
                  >
                    {isBookmarked ? (
                      <BookmarkCheck className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    ) : (
                      <Bookmark className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                    )}
                  </button>
                </div>

                <button
                  onClick={() => onSelectWordId(w.id)}
                  title={ui.sentencesBadge}
                  className="flex items-center gap-0.5 text-[9px] sm:text-[10.5px] font-semibold text-blue-600 dark:text-blue-300 hover:text-purple-700 dark:hover:text-white transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  <MessageSquareText className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0" />
                  <span className="sm:hidden font-mono tabular-nums">3</span>
                  <span className="hidden sm:inline">{ui.sentencesBadge}</span>
                </button>
              </div>

              <span className="sr-only">#{startNum + idx}</span>
            </article>
          );
        })}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between text-[11px] sm:text-xs font-ku text-slate-700 dark:text-blue-100 bg-white dark:bg-[#141846] border border-blue-200/85 dark:border-purple-400/25 shadow-xs px-3 py-1.5 rounded-xl">
          <span>
            {ui.pageLabel} <strong className="font-mono tabular-nums text-blue-950 dark:text-white">{page}</strong> {ui.ofLabel}{' '}
            <strong className="font-mono tabular-nums text-purple-700 dark:text-purple-300">{totalPages}</strong>
          </span>
          {renderPaginationControls()}
        </div>
      )}

      {/* Compact Calm-Animated Sentence Box */}
      <SentenceModal
        word={activeWord}
        dialect={dialect}
        isMastered={activeWord ? masteredIds.has(activeWord.id) : false}
        isBookmarked={activeWord ? bookmarkedIds.has(activeWord.id) : false}
        isSlowAudio={isSlowAudio}
        onToggleSlowAudio={() => setIsSlowAudio((v) => !v)}
        onToggleMastered={onToggleMastered}
        onToggleBookmarked={onToggleBookmarked}
        onClose={() => onSelectWordId(null)}
      />
    </div>
  );
}
