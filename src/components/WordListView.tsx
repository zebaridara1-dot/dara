import { useState } from 'react';
import { Volume2, Check, Bookmark, BookmarkCheck, Sparkles, ChevronLeft } from 'lucide-react';
import { KurdishDialect, VocabularyWord } from '../types/vocab';
import { getSentenceTranslation } from '../data/dialects';
import { speechService } from '../services/speech';
import {
  ActiveWordSelection,
  InteractiveText,
  WordTranslationPocket,
} from './InteractiveSentence';

interface WordListViewProps {
  words: VocabularyWord[];
  selectedWordId: string | null;
  dialect?: KurdishDialect;
  onSelectWord: (id: string) => void;
  masteredIds: Set<string>;
  bookmarkedIds: Set<string>;
  onToggleMastered: (id: string) => void;
  onToggleBookmarked: (id: string) => void;
}

export function WordListView({
  words,
  selectedWordId,
  dialect = 'badini',
  onSelectWord,
  masteredIds,
  bookmarkedIds,
  onToggleMastered,
  onToggleBookmarked,
}: WordListViewProps) {
  // If no word selected or selected word not in filtered list, pick the first one
  const activeWord = words.find((w) => w.id === selectedWordId) || words[0] || null;

  const [playingSentenceId, setPlayingSentenceId] = useState<string | null>(null);
  const [isPlayingMainWord, setIsPlayingMainWord] = useState(false);
  const [selectedWord, setSelectedWord] = useState<ActiveWordSelection | null>(null);

  const handleSpeak = (text: string) => {
    setIsPlayingMainWord(true);
    speechService.speak(text);
    setTimeout(() => setIsPlayingMainWord(false), 1200);
  };

  const handleSpeakSentence = (id: string, text: string) => {
    setPlayingSentenceId(id);
    speechService.speak(text);
    setTimeout(() => setPlayingSentenceId(null), 2800);
  };

  if (words.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-slate-500 dark:text-slate-400 font-ku text-base">
          چ پەیڤ دگەل ڤان فلتەران نەهاتنە دیتن.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Column (Desktop 5 cols): Clean, Calm Word Directory List */}
      <div className="lg:col-span-5 bg-white dark:bg-slate-900/90 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col max-h-[780px]">
        {/* Directory Header */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-800/80 flex items-center justify-between bg-slate-50/50 dark:bg-slate-950/40">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 font-ku">
              لیستا پەیڤان
            </span>
            <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
              ({words.length})
            </span>
          </div>
          <span className="text-[11px] text-slate-400 font-ku">
            کلیک بکە بۆ دیتنا ڕستان
          </span>
        </div>

        {/* Scrollable list of words without chunky cards */}
        <div className="overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/60 flex-1">
          {words.map((w, index) => {
            const isSelected = activeWord?.id === w.id;
            const isMastered = masteredIds.has(w.id);
            const isBookmarked = bookmarkedIds.has(w.id);

            return (
              <div
                key={w.id}
                onClick={() => onSelectWord(w.id)}
                className={`p-3.5 sm:p-4 transition-all duration-150 cursor-pointer flex items-center justify-between gap-3 ${
                  isSelected
                    ? 'bg-emerald-50/90 dark:bg-emerald-950/40 text-emerald-950 dark:text-white border-r-4 border-emerald-600 dark:border-emerald-500'
                    : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/40 text-slate-800 dark:text-slate-200'
                }`}
              >
                {/* Word & Kurdish meaning */}
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-xs font-mono text-slate-400 w-6 text-left shrink-0">
                    {index + 1}.
                  </span>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-base sm:text-lg font-en tracking-tight truncate">
                        {w.word}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">
                        {w.phonetic}
                      </span>
                      <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-en">
                        {w.level}
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400 font-ku truncate mt-0.5">
                      {w.meaningKu}
                    </div>
                  </div>
                </div>

                {/* Status indicator & Quick Audio */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSpeak(w.word);
                    }}
                    title="گوهدان ب دەنگێ پەیڤێ"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-white dark:hover:bg-slate-800 transition"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>

                  {isMastered && (
                    <span
                      title="فێربووی"
                      className="w-5 h-5 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center text-[10px]"
                    >
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  )}

                  {isBookmarked && (
                    <span
                      title="نیشانکری"
                      className="text-amber-500"
                    >
                      <BookmarkCheck className="w-4 h-4 fill-amber-500/20" />
                    </span>
                  )}

                  <ChevronLeft
                    className={`w-4 h-4 transition-transform ${
                      isSelected
                        ? 'text-emerald-600 dark:text-emerald-400 -translate-x-1'
                        : 'text-slate-300 dark:text-slate-700'
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right Column (Desktop 7 cols): Serene, Spacious Sentence & Word Showcase */}
      {activeWord ? (
        <div className="lg:col-span-7 bg-white dark:bg-slate-900/90 rounded-3xl border border-slate-200/90 dark:border-slate-800 shadow-sm p-6 sm:p-8 space-y-6">
          {/* Main Word Stage */}
          <div className="space-y-4 pb-6 border-b border-slate-100 dark:border-slate-800/80">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="flex items-center gap-3 flex-wrap">
                  <h3 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-en tracking-tight">
                    {activeWord.word}
                  </h3>

                  <button
                    onClick={() => handleSpeak(activeWord.word)}
                    title="گوهدان ب پەیڤێ"
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl border transition-all cursor-pointer ${
                      isPlayingMainWord
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/30 ring-2 ring-emerald-500/30'
                        : 'bg-emerald-50 dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 border-emerald-200/80 dark:border-slate-700 hover:bg-emerald-100'
                    }`}
                  >
                    <Volume2 className="w-5 h-5" />
                    <span className="text-xs sm:text-sm font-mono font-semibold">
                      {activeWord.phonetic}
                    </span>
                  </button>
                </div>

                {/* Kurdish meaning */}
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-xs font-semibold text-slate-400 font-ku">
                    واتا ب بادینی:
                  </span>
                  <span className="text-2xl sm:text-3xl font-black text-emerald-700 dark:text-emerald-400 font-ku">
                    {activeWord.meaningKu}
                  </span>
                </div>

                {/* Metadata in clean unboxed typography */}
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mt-2 font-ku">
                  <span>ئاستێ {activeWord.level}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeWord.partOfSpeech}</span>
                  {activeWord.category && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{activeWord.category}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Action Buttons: Mastery & Bookmark */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onToggleBookmarked(activeWord.id)}
                  title={bookmarkedIds.has(activeWord.id) ? 'لادان ژ نیشانکریان' : 'نیشانکرن بۆ پاشان'}
                  className={`p-3 rounded-2xl border transition cursor-pointer ${
                    bookmarkedIds.has(activeWord.id)
                      ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-600 dark:text-amber-400'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                  }`}
                >
                  <Bookmark className="w-5 h-5" />
                </button>

                <button
                  onClick={() => onToggleMastered(activeWord.id)}
                  className={`px-4 py-3 rounded-2xl border transition font-ku text-xs sm:text-sm font-bold flex items-center gap-2 cursor-pointer shadow-xs ${
                    masteredIds.has(activeWord.id)
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-600/25'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-emerald-400 hover:text-emerald-600'
                  }`}
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>
                    {masteredIds.has(activeWord.id) ? 'فێربووم (تەمام)' : 'نیشانکرن وەک فێربوو'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* The 3 Sentences Showcase */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-extrabold text-slate-800 dark:text-slate-200 font-ku flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>٣ ڕستێن نموونەیی یێن جودا دگەل دەنگ و شڕۆڤەکرنێ:</span>
              </h4>
              <span className="text-xs font-mono font-bold text-slate-400">
                3 Unique Sentences
              </span>
            </div>

            <div className="space-y-3.5">
              {activeWord.sentences.map((sentence, index) => {
                const isPlaying = playingSentenceId === sentence.id;
                const scopeId = `wlv-${activeWord.id}-${sentence.id || index}`;
                const translated = getSentenceTranslation(sentence, dialect);
                const activePocket = selectedWord?.scopeId === scopeId ? selectedWord : null;

                return (
                  <div
                    key={sentence.id || index}
                    className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700 transition space-y-2"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-2 text-left w-full" dir="ltr">
                        {/* English Sentence */}
                        <div className="text-base sm:text-lg text-slate-900 dark:text-slate-100 font-en font-medium leading-relaxed flex items-start gap-3">
                          <span className="w-6 h-6 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-emerald-600 dark:text-emerald-400 font-mono font-bold text-xs flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                            {index + 1}
                          </span>
                          <span>
                            <InteractiveText
                              text={sentence.en}
                              scopeId={scopeId}
                              dialect={dialect}
                              activeSelection={selectedWord}
                              onSelectWord={setSelectedWord}
                              highlightTarget={activeWord.word}
                              contextTranslation={translated}
                            />
                          </span>
                        </div>

                        {/* Kurdish Translation */}
                        <p
                          className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-ku leading-relaxed text-right pt-2 border-t border-slate-200/60 dark:border-slate-800/60 pr-9"
                          dir="rtl"
                        >
                          {translated}
                        </p>
                      </div>

                      {/* Sentence Audio Play Button */}
                      <button
                        onClick={() => handleSpeakSentence(sentence.id, sentence.en)}
                        title="گوهدان ب ڕستەیێ"
                        className={`p-2.5 rounded-xl shrink-0 transition-all cursor-pointer mt-1 ${
                          isPlaying
                            ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                            : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700'
                        }`}
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    {activePocket && (
                      <WordTranslationPocket
                        selection={activePocket}
                        dialect={dialect}
                        compact
                        onClose={() => setSelectedWord(null)}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
