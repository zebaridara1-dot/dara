import { useState } from 'react';
import { RotateCcw, ChevronRight, ChevronLeft, Check } from 'lucide-react';
import { VocabularyWord, KurdishDialect } from '../types/vocab';
import { DIALECT_UI, getSentenceTranslation, getWordMeaning } from '../data/dialects';
import { speechService } from '../services/speech';
import { SoundWave } from './SoundWave';
import {
  ActiveWordSelection,
  InteractiveText,
  WordTranslationPocket,
} from './InteractiveSentence';

interface FlashcardsProps {
  words: VocabularyWord[];
  onToggleMastered: (id: string) => void;
  masteredIds: Set<string>;
  dialect: KurdishDialect;
}

export function Flashcards({ words, onToggleMastered, masteredIds, dialect }: FlashcardsProps) {
  const ui = DIALECT_UI[dialect];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [playingWord, setPlayingWord] = useState(false);
  const [playingSentenceIdx, setPlayingSentenceIdx] = useState<number | null>(null);
  const [selectedWord, setSelectedWord] = useState<ActiveWordSelection | null>(null);
  const [justMastered, setJustMastered] = useState(false);

  if (words.length === 0) {
    return (
      <div className="text-center py-12 bg-white/95 dark:bg-[#141846]/95 rounded-2xl border border-blue-200/85 dark:border-purple-400/25 shadow-sm p-5">
        <p className="text-blue-950 dark:text-white font-ku text-xs sm:text-sm">
          {ui.noWordsInLevel}
        </p>
      </div>
    );
  }

  const safeIndex = currentIndex % words.length;
  const currentWord = words[safeIndex] || words[0];
  const isMastered = masteredIds.has(currentWord.id);

  const handleNext = () => {
    setIsFlipped(false);
    setPlayingWord(false);
    setPlayingSentenceIdx(null);
    setSelectedWord(null);
    setCurrentIndex((prev) => (prev + 1) % words.length);
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setPlayingWord(false);
    setPlayingSentenceIdx(null);
    setSelectedWord(null);
    setCurrentIndex((prev) => (prev - 1 + words.length) % words.length);
  };

  const handleSpeakWord = (e: React.MouseEvent) => {
    e.stopPropagation();
    setPlayingWord(true);
    speechService.speak(currentWord.word);
    setTimeout(() => setPlayingWord(false), 1200);
  };

  const handleSpeakSentence = (e: React.MouseEvent, text: string, idx: number) => {
    e.stopPropagation();
    setPlayingSentenceIdx(idx);
    speechService.speak(text);
    setTimeout(() => setPlayingSentenceIdx(null), 2400);
  };

  const handleToggleMasteredClick = () => {
    if (!isMastered) {
      setJustMastered(true);
      setTimeout(() => setJustMastered(false), 750);
    }
    onToggleMastered(currentWord.id);
  };

  return (
    <div className="max-w-xl mx-auto space-y-3 sm:space-y-4">
      <div className="flex items-center justify-between text-[11px] sm:text-xs text-slate-700 dark:text-blue-100 font-ku bg-white/95 dark:bg-[#141846]/95 border border-blue-200/85 dark:border-purple-400/25 shadow-xs px-3 py-1.5 rounded-xl">
        <div className="flex items-center gap-1.5">
          <span>{ui.flashcardLabel}</span>
          <strong className="text-blue-700 dark:text-blue-300 font-mono tabular-nums font-bold">
            {safeIndex + 1}
          </strong>
          <span className="text-blue-300 dark:text-slate-500">/</span>
          <strong className="text-purple-700 dark:text-purple-300 font-mono tabular-nums font-bold">
            {words.length}
          </strong>
        </div>

        <div className="flex items-center gap-2 font-en text-[11px] sm:text-xs">
          <span className="font-bold text-purple-700 dark:text-purple-300">
            {currentWord.level}
          </span>
          <span aria-hidden="true" className="text-blue-300 dark:text-slate-500">·</span>
          <span className="text-slate-600 dark:text-blue-200">{currentWord.partOfSpeech}</span>
        </div>
      </div>

      {/* True 3D Perspective Flip Container */}
      <div className="perspective-1200 relative">
        {justMastered && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-[28px] border-2 border-purple-500 bg-gradient-to-r from-blue-400/20 via-indigo-400/20 to-purple-500/25 animate-mastery-burst z-20"
          />
        )}

        <div
          onClick={() => {
            setIsFlipped(!isFlipped);
            setSelectedWord(null);
          }}
          className={`relative w-full min-h-[330px] sm:min-h-[370px] preserve-3d transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* Front Face */}
          <div className="absolute inset-0 backface-hidden overflow-hidden rounded-3xl bg-gradient-to-br from-white via-[#f5f8ff] to-[#f4eeff] dark:from-[#161b4b] dark:via-[#1b1a56] dark:to-[#24185c] border border-blue-200/90 dark:border-purple-400/30 hover:border-purple-400 shadow-lg p-4 sm:p-6 flex flex-col justify-between">
            <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600" />

            <div className="flex items-center justify-between">
              <span className="text-[11px] sm:text-xs text-slate-600 dark:text-blue-200 font-ku flex items-center gap-1.5">
                <RotateCcw className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-purple-600 dark:text-purple-300" />
                <span>{ui.flashcardFlipFront}</span>
              </span>

              <button
                onClick={handleSpeakWord}
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center transition-colors duration-150 cursor-pointer shadow-xs ${
                  playingWord
                    ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white border-purple-500'
                    : 'bg-blue-50 dark:bg-white/10 hover:bg-purple-100 dark:hover:bg-white/20 text-blue-700 dark:text-white border-blue-200 dark:border-white/20'
                }`}
                title={ui.listenWord}
              >
                <SoundWave playing={playingWord} className="w-4 h-4" />
              </button>
            </div>

            <div className="text-center space-y-2 my-auto py-3">
              <h2 className="text-3xl sm:text-5xl font-bold text-blue-950 dark:text-white tracking-tight font-display">
                {currentWord.word}
              </h2>
              <p className="text-blue-600 dark:text-blue-300 font-mono text-xs sm:text-sm">
                {currentWord.phonetic}
              </p>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-blue-200/80 font-ku pt-2">
                {ui.flashcardFrontHint}
              </p>
            </div>

            <div className="flex items-center justify-between pt-2.5 border-t border-blue-100 dark:border-white/12 text-[11px] sm:text-xs font-ku">
              <span
                className={
                  isMastered
                    ? 'text-purple-700 dark:text-purple-300 font-semibold'
                    : 'text-slate-500 dark:text-blue-200/75'
                }
              >
                {isMastered ? ui.flashcardMastered : ui.flashcardNotMastered}
              </span>
              <span className="text-blue-600 dark:text-blue-300 font-en text-[10px] sm:text-[11px] font-semibold">
                Flip
              </span>
            </div>
          </div>

          {/* Back Face */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 overflow-hidden rounded-3xl bg-gradient-to-br from-white via-[#f5f8ff] to-[#f4eeff] dark:from-[#161b4b] dark:via-[#1b1a56] dark:to-[#24185c] border border-blue-200/90 dark:border-purple-400/30 hover:border-purple-400 shadow-lg p-4 sm:p-6 flex flex-col justify-between">
            <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-purple-600 via-indigo-500 to-blue-500" />

            <div className="flex items-center justify-between">
              <span className="text-[11px] sm:text-xs text-slate-600 dark:text-blue-200 font-ku flex items-center gap-1.5">
                <RotateCcw className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-600 dark:text-blue-300" />
                <span>{ui.flashcardFlipBack}</span>
              </span>

              <button
                onClick={handleSpeakWord}
                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl border flex items-center justify-center transition-colors duration-150 cursor-pointer shadow-xs ${
                  playingWord
                    ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white border-purple-500'
                    : 'bg-blue-50 dark:bg-white/10 hover:bg-purple-100 dark:hover:bg-white/20 text-blue-700 dark:text-white border-blue-200 dark:border-white/20'
                }`}
                title={ui.listenWord}
              >
                <SoundWave playing={playingWord} className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2.5 my-auto py-1 overflow-y-auto">
              <div className="text-center pb-2 border-b border-blue-100 dark:border-white/10">
                <span className="text-[10px] sm:text-[11px] font-medium text-slate-500 dark:text-blue-200/80 font-ku">
                  {ui.flashcardMeaningTitle}
                </span>
                <h3 className="text-lg sm:text-2xl font-bold text-purple-700 dark:text-purple-300 font-ku mt-0.5">
                  {getWordMeaning(currentWord, dialect)}
                </h3>
              </div>

              <div className="divide-y divide-blue-100 dark:divide-white/10">
                {currentWord.sentences.map((s, idx) => {
                  const isSentencePlaying = playingSentenceIdx === idx;
                  const scopeId = `fc-${currentWord.id}-${idx}`;
                  const translated = getSentenceTranslation(s, dialect);
                  const activePocket = selectedWord?.scopeId === scopeId ? selectedWord : null;

                  return (
                    <div
                      key={idx}
                      className="py-1.5 sm:py-2 first:pt-0 last:pb-0 space-y-1"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="space-y-0.5 flex-1 min-w-0">
                          <p
                            className="text-[11.5px] sm:text-sm text-slate-900 dark:text-white font-en text-left font-medium leading-snug"
                            dir="ltr"
                          >
                            0{idx + 1}.{' '}
                            <InteractiveText
                              text={s.en}
                              scopeId={scopeId}
                              dialect={dialect}
                              activeSelection={selectedWord}
                              onSelectWord={setSelectedWord}
                              highlightTarget={currentWord.word}
                              contextTranslation={translated}
                            />
                          </p>
                          <p
                            dir={ui.dir}
                            className={`text-[11px] sm:text-xs text-blue-800 dark:text-blue-200 font-ku leading-snug ${
                              ui.dir === 'ltr' ? 'text-left' : 'text-right'
                            }`}
                          >
                            {translated}
                          </p>
                        </div>
                        <button
                          onClick={(e) => handleSpeakSentence(e, s.en, idx)}
                          className={`p-1.5 rounded-lg border shrink-0 cursor-pointer transition-colors duration-150 ${
                            isSentencePlaying
                              ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white border-purple-500'
                              : 'bg-blue-50 dark:bg-white/10 border-blue-200 dark:border-white/18 text-blue-700 dark:text-blue-200 hover:bg-purple-100 dark:hover:bg-white/20'
                          }`}
                          title={ui.listenSentence}
                        >
                          <SoundWave playing={isSentencePlaying} className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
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

            <div className="flex items-center justify-between pt-2 border-t border-blue-100 dark:border-white/10 text-[11px] sm:text-xs font-ku">
              <span
                className={
                  isMastered
                    ? 'text-purple-700 dark:text-purple-300 font-semibold'
                    : 'text-slate-500 dark:text-blue-200/75'
                }
              >
                {isMastered ? ui.flashcardMastered : ui.flashcardNotMastered}
              </span>
              <span className="text-blue-600 dark:text-blue-300 font-en text-[10px] sm:text-[11px] font-semibold">
                Front
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <button
          onClick={handlePrev}
          className="flex items-center gap-1 px-3.5 py-2 rounded-xl bg-white/92 dark:bg-[#161b4b]/90 hover:bg-blue-50 dark:hover:bg-white/15 border border-blue-200 dark:border-purple-400/25 text-blue-950 dark:text-white text-[11px] sm:text-xs font-semibold font-ku transition-colors duration-150 cursor-pointer whitespace-nowrap shadow-xs"
        >
          <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          <span>{ui.flashcardPrev}</span>
        </button>

        <button
          onClick={handleToggleMasteredClick}
          className={`px-4 py-2 rounded-xl text-[11px] sm:text-xs font-semibold font-ku transition-colors duration-150 flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
            isMastered
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-[0_4px_16px_rgba(79,70,229,0.38)]'
              : 'bg-white/92 dark:bg-[#161b4b]/90 border border-blue-200 dark:border-purple-400/25 text-blue-950 dark:text-white hover:border-purple-400 shadow-xs'
          }`}
        >
          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>{isMastered ? ui.flashcardMastered : ui.flashcardLearnedBtn}</span>
        </button>

        <button
          onClick={handleNext}
          className="flex items-center gap-1 px-3.5 py-2 rounded-xl bg-white/92 dark:bg-[#161b4b]/90 hover:bg-blue-50 dark:hover:bg-white/15 border border-blue-200 dark:border-purple-400/25 text-blue-950 dark:text-white text-[11px] sm:text-xs font-semibold font-ku transition-colors duration-150 cursor-pointer whitespace-nowrap shadow-xs"
        >
          <span>{ui.flashcardNext}</span>
          <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
        </button>
      </div>
    </div>
  );
}
