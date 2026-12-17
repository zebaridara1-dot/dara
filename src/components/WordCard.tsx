import { useState } from 'react';
import { Volume2, Bookmark, BookmarkCheck, Sparkles, Check } from 'lucide-react';
import { KurdishDialect, VocabularyWord } from '../types/vocab';
import { getSentenceTranslation } from '../data/dialects';
import { speechService } from '../services/speech';
import {
  ActiveWordSelection,
  InteractiveText,
  WordTranslationPocket,
} from './InteractiveSentence';

interface WordCardProps {
  word: VocabularyWord;
  dialect?: KurdishDialect;
  isMastered: boolean;
  isBookmarked: boolean;
  onToggleMastered: (id: string) => void;
  onToggleBookmarked: (id: string) => void;
}

export function WordCard({
  word,
  dialect = 'badini',
  isMastered,
  isBookmarked,
  onToggleMastered,
  onToggleBookmarked,
}: WordCardProps) {
  const [isPlayingWord, setIsPlayingWord] = useState(false);
  const [playingSentenceId, setPlayingSentenceId] = useState<string | null>(null);
  const [selectedWord, setSelectedWord] = useState<ActiveWordSelection | null>(null);

  const handleSpeakWord = () => {
    setIsPlayingWord(true);
    speechService.speak(word.word);
    setTimeout(() => setIsPlayingWord(false), 1400);
  };

  const handleSpeakSentence = (sentenceId: string, text: string) => {
    setPlayingSentenceId(sentenceId);
    speechService.speak(text);
    setTimeout(() => setPlayingSentenceId(null), 2800);
  };

  const partOfSpeechLabels: Record<string, string> = {
    noun: 'ناڤ (Noun)',
    verb: 'کردار (Verb)',
    adjective: 'ئاڤەڵناڤ (Adjective)',
    adverb: 'ئاڤەڵکردار (Adverb)',
    preposition: 'ئامرازێ پەیوەندیێ',
    conjunction: 'ئامرازێ گرێدانێ',
    phrase: 'دەستەواژە (Phrase)',
  };

  return (
    <div
      className={`rounded-3xl border transition-all duration-300 overflow-hidden flex flex-col justify-between ${
        isMastered
          ? 'bg-slate-50/70 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800/80 opacity-95'
          : 'bg-white dark:bg-slate-900 border-slate-200/90 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-emerald-500/40'
      }`}
    >
      {/* Top Card Header */}
      <div className="p-6 sm:p-7 border-b border-slate-100 dark:border-slate-800/80 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-3 flex-wrap">
              {/* English Word */}
              <h3 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white font-en tracking-tight">
                {word.word}
              </h3>

              {/* Audio Pronunciation Button */}
              <button
                onClick={handleSpeakWord}
                title="گوهدان ب دەنگێ پەیڤێ"
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                  isPlayingWord
                    ? 'bg-emerald-600 text-white border-emerald-600 scale-105 shadow-md shadow-emerald-600/30 ring-2 ring-emerald-500/40'
                    : 'bg-slate-50 dark:bg-slate-800/80 hover:bg-emerald-50 hover:border-emerald-300 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                }`}
              >
                <Volume2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span className="text-xs font-mono font-medium text-slate-600 dark:text-slate-300">
                  {word.phonetic}
                </span>
              </button>

              {/* Level Badge */}
              <span className="text-xs font-black px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-en">
                {word.level}
              </span>

              {/* Part of Speech */}
              <span className="text-xs font-medium px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-ku">
                {partOfSpeechLabels[word.partOfSpeech] || word.partOfSpeech}
              </span>
            </div>

            {/* Kurdish Badini Meaning */}
            <div className="pt-2 flex items-baseline gap-3 text-right">
              <span className="text-xs font-semibold text-slate-400 font-ku">واتا ب بادینی:</span>
              <span className="text-2xl sm:text-3xl font-extrabold text-emerald-700 dark:text-emerald-400 font-ku">
                {word.meaningKu}
              </span>
              {word.category && (
                <span className="text-xs text-slate-400 font-ku">
                  • {word.category}
                </span>
              )}
            </div>
          </div>

          {/* Action icons (Bookmark & Mastered) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => onToggleBookmarked(word.id)}
              title={isBookmarked ? 'لادان ژ نیشانکریان' : 'نیشانکرن بۆ پاشان'}
              className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                isBookmarked
                  ? 'bg-amber-50 dark:bg-amber-950/40 border-amber-300 dark:border-amber-800 text-amber-600 dark:text-amber-400'
                  : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
              }`}
            >
              {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            </button>

            <button
              onClick={() => onToggleMastered(word.id)}
              title={isMastered ? 'نیشانکرن وەک نەفێربووی' : 'نیشانکرن وەک فێربووی'}
              className={`px-3 py-2 rounded-xl border transition-all cursor-pointer flex items-center gap-1.5 text-xs font-bold font-ku ${
                isMastered
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-400 hover:text-emerald-600'
              }`}
            >
              <Check className="w-4 h-4" />
              <span>{isMastered ? 'فێربووم' : 'فێربوون'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3 Distinct Example Sentences Section */}
      <div className="p-6 bg-slate-50/50 dark:bg-slate-950/40 space-y-3.5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-300 font-ku">
            <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span>٣ ڕستێن نموونەیی یێن جودا دگەل دەنگ و واتایێ:</span>
          </div>
          <span className="text-[11px] font-mono text-slate-500 font-bold">
            3 Example Sentences
          </span>
        </div>

        <div className="space-y-3">
          {word.sentences.map((sentence, idx) => {
            const isPlayingThis = playingSentenceId === sentence.id;
            const scopeId = `wc-${word.id}-${sentence.id || idx}`;
            const translated = getSentenceTranslation(sentence, dialect);
            const activePocket = selectedWord?.scopeId === scopeId ? selectedWord : null;

            return (
              <div
                key={sentence.id || idx}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all shadow-2xs group space-y-2"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1.5 text-left w-full" dir="ltr">
                    {/* English sentence with every word clickable */}
                    <p className="text-sm sm:text-base text-slate-900 dark:text-slate-100 font-en font-medium leading-relaxed">
                      <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 font-mono mr-2 inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-50 dark:bg-emerald-950 border border-emerald-200 dark:border-emerald-800">
                        {idx + 1}
                      </span>
                      <InteractiveText
                        text={sentence.en}
                        scopeId={scopeId}
                        dialect={dialect}
                        activeSelection={selectedWord}
                        onSelectWord={setSelectedWord}
                        highlightTarget={word.word}
                        contextTranslation={translated}
                      />
                    </p>

                    {/* Kurdish translation */}
                    <p
                      className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-ku leading-normal text-right pt-2 border-t border-slate-100 dark:border-slate-800/60"
                      dir="rtl"
                    >
                      {translated}
                    </p>
                  </div>

                  {/* Play audio of sentence */}
                  <button
                    onClick={() => handleSpeakSentence(sentence.id, sentence.en)}
                    title="گوهدان ب ڕستەیێ"
                    className={`p-2 rounded-xl shrink-0 transition-all cursor-pointer mt-0.5 ${
                      isPlayingThis
                        ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50'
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
  );
}
