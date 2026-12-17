import { useState, useEffect, useCallback } from 'react';
import {
  X,
  Check,
  Bookmark,
  BookmarkCheck,
  Gauge,
} from 'lucide-react';
import { VocabularyWord, CEFRLevel, KurdishDialect } from '../types/vocab';
import { DIALECT_UI, getSentenceTranslation, getWordMeaning } from '../data/dialects';
import { speechService } from '../services/speech';
import { SoundWave } from './SoundWave';
import {
  ActiveWordSelection,
  InteractiveText,
  WordTranslationPocket,
} from './InteractiveSentence';

interface SentenceModalProps {
  word: VocabularyWord | null;
  dialect: KurdishDialect;
  isMastered: boolean;
  isBookmarked: boolean;
  isSlowAudio: boolean;
  onToggleSlowAudio: () => void;
  onToggleMastered: (id: string) => void;
  onToggleBookmarked: (id: string) => void;
  onClose: () => void;
}

const levelColors: Record<CEFRLevel, string> = {
  A1: 'text-blue-600 dark:text-blue-300',
  A2: 'text-blue-700 dark:text-sky-300',
  B1: 'text-indigo-600 dark:text-indigo-300',
  B2: 'text-violet-700 dark:text-violet-300',
  C1: 'text-purple-700 dark:text-purple-300',
  C2: 'text-purple-800 dark:text-purple-200',
};

const partOfSpeechLabels: Record<string, string> = {
  noun: 'ناڤ',
  verb: 'کردار',
  adjective: 'ئاڤەڵناڤ',
  adverb: 'ئاڤەڵکردار',
  preposition: 'ئامراز',
  conjunction: 'گرێدەر',
  phrase: 'دەستەواژە',
};

export function SentenceModal({
  word,
  dialect,
  isMastered,
  isBookmarked,
  isSlowAudio,
  onToggleSlowAudio,
  onToggleMastered,
  onToggleBookmarked,
  onClose,
}: SentenceModalProps) {
  const ui = DIALECT_UI[dialect];
  const [isClosing, setIsClosing] = useState(false);
  const [playingWord, setPlayingWord] = useState(false);
  const [playingSentenceId, setPlayingSentenceId] = useState<string | null>(null);
  const [selectedWord, setSelectedWord] = useState<ActiveWordSelection | null>(null);
  const [accent, setAccent] = useState(() => speechService.getAccent());

  useEffect(() => {
    return speechService.subscribe((newAccent) => setAccent(newAccent));
  }, []);

  useEffect(() => {
    if (word) {
      setIsClosing(false);
      setPlayingWord(false);
      setPlayingSentenceId(null);
      setSelectedWord(null);
    }
  }, [word]);

  const handleCalmClose = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);
    setTimeout(() => {
      onClose();
    }, 185);
  }, [isClosing, onClose]);

  useEffect(() => {
    if (!word) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleCalmClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [word, handleCalmClose]);

  if (!word) return null;

  const handleSpeakWord = () => {
    setPlayingWord(true);
    speechService.speak(word.word, isSlowAudio ? 0.72 : 0.95);
    setTimeout(() => setPlayingWord(false), 1200);
  };

  const handleSpeakSentence = (id: string, text: string) => {
    setPlayingSentenceId(id);
    speechService.speak(text, isSlowAudio ? 0.75 : 0.95);
    setTimeout(() => setPlayingSentenceId(null), 2600);
  };

  return (
    <div
      dir={ui.dir}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby="sentence-modal-title"
    >
      {/* Calm Backdrop */}
      <div
        onClick={handleCalmClose}
        className={`fixed inset-0 bg-indigo-950/45 dark:bg-[#090924]/75 ${
          isClosing ? 'animate-calm-backdrop-out' : 'animate-calm-backdrop-in'
        }`}
      />

      {/* White, Blue & Purple Crystal Sentence Box */}
      <div
        className={`relative z-10 w-full max-w-[680px] bg-white dark:bg-[#151848] rounded-3xl border border-blue-200/90 dark:border-purple-400/30 shadow-2xl overflow-hidden ${
          isClosing ? 'animate-calm-box-out' : 'animate-calm-box-in'
        }`}
      >
        <div className="h-[3px] w-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600" />

        {/* Header */}
        <div className="px-4 py-3.5 sm:px-6 sm:py-4 border-b border-blue-100 dark:border-white/10 flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2 flex-wrap" dir="ltr">
              <h3
                id="sentence-modal-title"
                className="text-xl sm:text-2xl font-bold font-display text-blue-950 dark:text-white tracking-tight"
              >
                {word.word}
              </h3>
              <button
                onClick={handleSpeakWord}
                title={`${ui.listenWord} (${accent})`}
                className={`p-1.5 rounded-xl transition-colors duration-150 cursor-pointer flex items-center gap-1.5 ${
                  playingWord
                    ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-sm'
                    : 'bg-blue-50 dark:bg-white/10 text-blue-800 dark:text-blue-100 hover:bg-purple-100 dark:hover:bg-purple-500/25 hover:text-purple-700'
                }`}
              >
                <SoundWave playing={playingWord} className="w-3.5 h-3.5" />
                <span className="text-[10px] font-bold font-en px-1 py-0.2 rounded-sm bg-blue-600/15 dark:bg-black/25">
                  {accent === 'UK' ? '🇬🇧 UK' : '🇺🇸 US'}
                </span>
              </button>
              <span className="text-xs font-mono text-indigo-500 dark:text-blue-200/80">
                {word.phonetic}
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap text-xs sm:text-sm">
              <span className="font-semibold font-ku text-purple-700 dark:text-purple-300">
                {getWordMeaning(word, dialect)}
              </span>
              <span className="text-blue-300 dark:text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className={`font-en font-bold text-xs ${levelColors[word.level]}`}>
                {word.level}
              </span>
              <span className="text-blue-300 dark:text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className="text-xs text-slate-600 dark:text-blue-100 font-ku">
                {ui.partsOfSpeech[word.partOfSpeech] || word.partOfSpeech}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={onToggleSlowAudio}
              title={isSlowAudio ? ui.slowAudio : ui.normalAudio}
              className={`h-8 px-2 rounded-xl border text-[11px] font-semibold transition-colors duration-150 cursor-pointer flex items-center gap-1 ${
                isSlowAudio
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 border-purple-500 text-white'
                  : 'bg-blue-50 dark:bg-white/10 border-blue-200 dark:border-white/15 text-blue-900 dark:text-blue-100 hover:border-purple-400'
              }`}
            >
              <Gauge className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isSlowAudio ? ui.slowAudio : ui.normalAudio}</span>
            </button>

            <button
              onClick={() => onToggleMastered(word.id)}
              title={isMastered ? ui.unmarkMastered : ui.markMastered}
              className={`w-8 h-8 rounded-xl border transition-colors duration-150 cursor-pointer flex items-center justify-center ${
                isMastered
                  ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white border-blue-500'
                  : 'bg-blue-50 dark:bg-white/10 border-blue-200 dark:border-white/15 text-blue-700 dark:text-blue-200 hover:border-blue-500'
              }`}
            >
              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>

            <button
              onClick={() => onToggleBookmarked(word.id)}
              title={isBookmarked ? ui.bookmarkRemove : ui.bookmarkAdd}
              className={`w-8 h-8 rounded-xl border transition-colors duration-150 cursor-pointer flex items-center justify-center ${
                isBookmarked
                  ? 'bg-purple-100 dark:bg-purple-500/25 border-purple-400 text-purple-700 dark:text-purple-200'
                  : 'bg-blue-50 dark:bg-white/10 border-blue-200 dark:border-white/15 text-blue-700 dark:text-blue-200 hover:border-purple-400'
              }`}
            >
              {isBookmarked ? (
                <BookmarkCheck className="w-3.5 h-3.5" />
              ) : (
                <Bookmark className="w-3.5 h-3.5" />
              )}
            </button>

            <button
              onClick={handleCalmClose}
              title={ui.closeLabel}
              className="w-8 h-8 rounded-xl border border-blue-200 dark:border-white/15 bg-blue-50 dark:bg-white/10 text-blue-900 dark:text-blue-100 hover:bg-purple-600 hover:text-white hover:border-purple-500 transition-colors cursor-pointer flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Subtle Tap-Word Cue */}
        <div className="px-4 sm:px-6 pt-2.5 text-[11px] font-ku text-slate-500 dark:text-blue-200/75">
          {ui.tapAnyWordHint}
        </div>

        {/* 3 Clean Uncluttered Example Sentences with Calm Staggered Reveal */}
        <div className="px-4 sm:px-6 py-2 divide-y divide-blue-100 dark:divide-white/10">
          {word.sentences.map((sentence, idx) => {
            const scopeId = sentence.id || `${word.id}-${idx}`;
            const isPlaying = playingSentenceId === sentence.id;
            const translated = getSentenceTranslation(sentence, dialect);
            const fitsOneLineEn = sentence.en.length <= 82;
            const fitsOneLineKu = translated.length <= 76;
            const activePocket = selectedWord?.scopeId === scopeId ? selectedWord : null;

            return (
              <div
                key={`${word.id}-${sentence.id || idx}`}
                style={{ animationDelay: `${85 + idx * 80}ms` }}
                className="py-3 sm:py-3.5 space-y-1.5 animate-calm-sentence-in"
              >
                <div className="flex items-center justify-between gap-2.5 sm:gap-3.5">
                  <div className="min-w-0 flex-1 space-y-1">
                    <div
                      className={`font-en text-slate-900 dark:text-white flex items-baseline gap-2 text-left text-[12.5px] sm:text-[13.5px] leading-relaxed ${
                        fitsOneLineEn ? 'md:whitespace-nowrap' : ''
                      }`}
                      dir="ltr"
                    >
                      <span className="font-mono tabular-nums text-[11px] text-blue-600 dark:text-blue-300 shrink-0 font-semibold">
                        0{idx + 1}.
                      </span>
                      <span className="min-w-0 break-normal">
                        <InteractiveText
                          text={sentence.en}
                          scopeId={scopeId}
                          dialect={dialect}
                          activeSelection={selectedWord}
                          onSelectWord={setSelectedWord}
                          highlightTarget={word.word}
                          contextTranslation={translated}
                          audioRate={isSlowAudio ? 0.75 : 0.95}
                        />
                      </span>
                    </div>

                    <p
                      className={`font-ku text-blue-900/85 dark:text-blue-100/90 text-[12px] sm:text-[13px] leading-relaxed break-normal ${
                        ui.dir === 'ltr' ? 'text-left' : 'text-right'
                      } ${fitsOneLineKu ? 'md:whitespace-nowrap' : ''}`}
                      dir={ui.dir}
                    >
                      {translated}
                    </p>
                  </div>

                  <button
                    onClick={() => handleSpeakSentence(sentence.id, sentence.en)}
                    title={ui.listenSentence}
                    className={`w-8 h-8 rounded-xl border shrink-0 transition-colors duration-150 cursor-pointer flex items-center justify-center ${
                      isPlaying
                        ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white border-purple-500'
                        : 'bg-blue-50 dark:bg-white/10 text-blue-700 dark:text-blue-100 border-blue-200 dark:border-white/15 hover:border-purple-400 hover:bg-purple-50 dark:hover:bg-purple-500/20'
                    }`}
                  >
                    <SoundWave playing={isPlaying} className="w-3.5 h-3.5" />
                  </button>
                </div>

                {activePocket && (
                  <WordTranslationPocket
                    selection={activePocket}
                    dialect={dialect}
                    audioRate={isSlowAudio ? 0.75 : 0.95}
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
  );
}
