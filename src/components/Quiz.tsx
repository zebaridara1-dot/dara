import { useState, useMemo } from 'react';
import { Award, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { VocabularyWord, KurdishDialect } from '../types/vocab';
import { DIALECT_UI, getSentenceTranslation, getWordMeaning } from '../data/dialects';
import { speechService } from '../services/speech';
import { SoundWave } from './SoundWave';
import {
  ActiveWordSelection,
  InteractiveText,
  WordTranslationPocket,
} from './InteractiveSentence';

interface QuizProps {
  words: VocabularyWord[];
  dialect: KurdishDialect;
}

export function Quiz({ words, dialect }: QuizProps) {
  const ui = DIALECT_UI[dialect];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizSeed, setQuizSeed] = useState(0);
  const [playingWord, setPlayingWord] = useState(false);
  const [selectedWord, setSelectedWord] = useState<ActiveWordSelection | null>(null);

  const quizQuestions = useMemo(() => {
    if (words.length < 4) return [];
    const shuffled = [...words].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, Math.min(10, shuffled.length));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words, quizSeed]);

  const currentQ = quizQuestions[currentIndex];

  const options = useMemo(() => {
    if (!currentQ) return [];
    const others = words.filter((w) => w.id !== currentQ.id);
    const shuffledOthers = [...others].sort(() => 0.5 - Math.random()).slice(0, 3);
    const combined = [currentQ, ...shuffledOthers].sort(() => 0.5 - Math.random());
    return combined.map((w) => ({
      text: getWordMeaning(w, dialect),
      isCorrect: w.id === currentQ.id,
    }));
  }, [currentQ, words, dialect]);

  if (words.length < 4) {
    return (
      <div className="text-center py-10 bg-white/95 dark:bg-[#141846]/95 rounded-2xl border border-blue-200/85 dark:border-purple-400/25 p-5 max-w-lg mx-auto shadow-sm">
        <p className="text-blue-950 dark:text-white font-ku text-xs sm:text-sm">
          {ui.quizMinWords}
        </p>
      </div>
    );
  }

  const handleSelectOption = (opt: { text: string; isCorrect: boolean }) => {
    if (selectedOption !== null) return;
    setSelectedOption(opt.text);
    if (opt.isCorrect) {
      setScore((s) => s + 1);
    }
  };

  const handleSpeakQuestion = (wordText: string) => {
    setPlayingWord(true);
    speechService.speak(wordText);
    setTimeout(() => setPlayingWord(false), 1200);
  };

  const handleNext = () => {
    setSelectedOption(null);
    setPlayingWord(false);
    setSelectedWord(null);
    if (currentIndex + 1 < quizQuestions.length) {
      setCurrentIndex((i) => i + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setPlayingWord(false);
    setSelectedWord(null);
    setScore(0);
    setQuizFinished(false);
    setQuizSeed((s) => s + 1);
  };

  if (quizFinished) {
    const percentage = Math.round((score / quizQuestions.length) * 100);
    return (
      <div className="relative overflow-hidden max-w-md mx-auto text-center bg-gradient-to-br from-white via-[#f5f8ff] to-[#f4eeff] dark:from-[#161b4b] dark:via-[#1b1a56] dark:to-[#24185c] border border-blue-200/90 dark:border-purple-400/30 rounded-3xl p-5 sm:p-6 space-y-4 shadow-lg animate-card-silk">
        <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600" />

        <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 text-white flex items-center justify-center mx-auto shadow-[0_6px_18px_rgba(79,70,229,0.4)]">
          <Award className="w-6 h-6" />
        </div>

        <div className="space-y-1">
          <h2 className="text-lg sm:text-xl font-bold text-blue-950 dark:text-white font-ku">
            {ui.quizResultTitle}
          </h2>
          <p className="text-slate-600 dark:text-blue-200 font-ku text-xs">
            {ui.quizResultSub}
          </p>
        </div>

        <div className="p-3.5 rounded-2xl bg-blue-50/90 dark:bg-indigo-950/70 border border-blue-200 dark:border-purple-400/25">
          <div className="text-2xl sm:text-3xl font-extrabold text-purple-700 dark:text-purple-300 font-mono tabular-nums">
            {score} / {quizQuestions.length}
          </div>
          <span className="text-xs font-semibold text-blue-900 dark:text-blue-100 font-ku mt-1 block">
            {ui.quizSuccessRate} {percentage}%
          </span>
        </div>

        <button
          onClick={handleRestart}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-95 text-white font-semibold font-ku text-xs sm:text-sm transition-colors duration-150 cursor-pointer shadow-[0_4px_16px_rgba(79,70,229,0.38)]"
        >
          <RotateCcw className="w-4 h-4" />
          <span>{ui.quizRestart}</span>
        </button>
      </div>
    );
  }

  if (!currentQ) return null;

  return (
    <div className="max-w-xl mx-auto space-y-3 sm:space-y-4">
      <div className="flex items-center justify-between text-[11px] sm:text-xs text-slate-700 dark:text-blue-100 font-ku bg-white/95 dark:bg-[#141846]/95 border border-blue-200/85 dark:border-purple-400/25 shadow-xs px-3 py-1.5 rounded-xl">
        <span className="flex items-center gap-1.5">
          <span>{ui.quizQuestionLabel}</span>
          <strong className="text-blue-700 dark:text-blue-300 font-mono tabular-nums font-bold">
            {currentIndex + 1}
          </strong>
          <span className="text-blue-300 dark:text-slate-500">/</span>
          <strong className="text-purple-700 dark:text-purple-300 font-mono tabular-nums font-bold">
            {quizQuestions.length}
          </strong>
        </span>
        <span className="font-mono tabular-nums text-purple-700 dark:text-purple-300 font-bold">
          {ui.quizScoreLabel} {score}
        </span>
      </div>

      <div
        key={currentQ.id}
        className="relative overflow-hidden animate-card-silk bg-gradient-to-br from-white via-[#f5f8ff] to-[#f4eeff] dark:from-[#161b4b] dark:via-[#1b1a56] dark:to-[#24185c] border border-blue-200/90 dark:border-purple-400/30 rounded-3xl shadow-lg p-4 sm:p-6 space-y-4 text-center"
      >
        <div className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600" />

        <div className="space-y-1.5">
          <div className="flex items-center justify-center gap-2 text-[11px] sm:text-xs text-slate-600 dark:text-blue-200 font-en">
            <span className="font-bold text-purple-700 dark:text-purple-300">{currentQ.level}</span>
            <span aria-hidden="true" className="text-blue-300 dark:text-slate-500">·</span>
            <span>{currentQ.partOfSpeech}</span>
          </div>

          <div className="pt-0.5 flex items-center justify-center gap-2">
            <h2 className="text-2xl sm:text-4xl font-bold text-blue-950 dark:text-white font-display tracking-tight">
              {currentQ.word}
            </h2>
            <button
              onClick={() => handleSpeakQuestion(currentQ.word)}
              className={`w-8 h-8 rounded-xl border flex items-center justify-center transition-colors duration-150 cursor-pointer shadow-xs ${
                playingWord
                  ? 'bg-gradient-to-br from-blue-600 to-purple-600 text-white border-purple-500'
                  : 'bg-blue-50 dark:bg-white/10 hover:bg-purple-100 dark:hover:bg-white/20 text-blue-700 dark:text-white border-blue-200 dark:border-white/20'
              }`}
              title="گوهدان ب پەیڤێ"
            >
              <SoundWave playing={playingWord} className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>

          <p className="text-[11px] sm:text-xs font-mono text-blue-600 dark:text-blue-300">
            {currentQ.phonetic}
          </p>
          <p className="text-xs sm:text-sm font-semibold text-blue-950 dark:text-white font-ku pt-1">
            {ui.quizPrompt}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {options.map((opt, i) => {
            const isChosen = selectedOption === opt.text;
            let btnStyle =
              'bg-white/95 dark:bg-indigo-950/60 hover:bg-blue-50 dark:hover:bg-white/15 text-blue-950 dark:text-white border-blue-200 dark:border-purple-400/25 shadow-xs';

            if (selectedOption !== null) {
              if (opt.isCorrect) {
                btnStyle =
                  'bg-blue-600 text-white border-blue-500 font-bold shadow-[0_4px_16px_rgba(37,99,235,0.38)]';
              } else if (isChosen && !opt.isCorrect) {
                btnStyle =
                  'bg-purple-100 dark:bg-purple-500/30 border-purple-500 text-purple-900 dark:text-purple-100 font-bold';
              } else {
                btnStyle = 'opacity-45 bg-white/60 dark:bg-white/5 border-blue-100 dark:border-white/10 text-slate-500';
              }
            }

            return (
              <button
                key={i}
                disabled={selectedOption !== null}
                onClick={() => handleSelectOption(opt)}
                className={`px-3 py-2.5 sm:px-3.5 sm:py-3 rounded-xl border transition-colors duration-150 flex items-center justify-between gap-2 cursor-pointer font-ku ${
                  ui.dir === 'ltr' ? 'text-left' : 'text-right'
                } ${btnStyle}`}
              >
                <span className="text-xs sm:text-sm font-medium">{opt.text}</span>
                {selectedOption !== null && opt.isCorrect && (
                  <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
                )}
                {selectedOption !== null && isChosen && !opt.isCorrect && (
                  <XCircle className="w-4 h-4 text-purple-700 dark:text-purple-200 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        <div
          className="p-2.5 sm:p-3 rounded-xl bg-blue-50/90 dark:bg-indigo-950/60 border border-blue-200/80 dark:border-purple-400/25 text-left text-[11px] sm:text-xs font-en text-slate-800 dark:text-blue-100"
          dir="ltr"
        >
          <span className="text-[10px] sm:text-[11px] text-purple-700 dark:text-purple-300 font-semibold block mb-0.5">
            {ui.quizContextLabel}
          </span>
          <InteractiveText
            text={currentQ.sentences[0].en}
            scopeId={`qz-${currentQ.id}`}
            dialect={dialect}
            activeSelection={selectedWord}
            onSelectWord={setSelectedWord}
            contextTranslation={getSentenceTranslation(currentQ.sentences[0], dialect)}
          />
          {selectedWord?.scopeId === `qz-${currentQ.id}` && (
            <WordTranslationPocket
              selection={selectedWord}
              dialect={dialect}
              compact
              onClose={() => setSelectedWord(null)}
            />
          )}
        </div>

        {selectedOption !== null && (
          <button
            onClick={handleNext}
            className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:opacity-95 text-white font-semibold font-ku text-xs sm:text-sm transition-colors duration-150 cursor-pointer shadow-[0_4px_16px_rgba(79,70,229,0.38)]"
          >
            {currentIndex + 1 < quizQuestions.length ? ui.quizNextQ : ui.quizSeeResult}
          </button>
        )}
      </div>
    </div>
  );
}
