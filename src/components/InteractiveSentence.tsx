import React, { useMemo } from 'react';
import { Volume2, X } from 'lucide-react';
import { KurdishDialect, StoryVocabularyItem } from '../types/vocab';
import { DIALECT_UI } from '../data/dialects';
import {
  tokenizeEnglishText,
  translateClickedWord,
  WordTranslationResult,
} from '../services/wordTranslator';
import { speechService } from '../services/speech';
import { soundService } from '../services/sound';

export interface ActiveWordSelection {
  scopeId: string;
  tokenIndex: number;
  clickSeq: number;
  result: WordTranslationResult;
}

interface InteractiveTextProps {
  text: string;
  scopeId: string;
  dialect: KurdishDialect;
  activeSelection: ActiveWordSelection | null;
  onSelectWord: (selection: ActiveWordSelection | null) => void;
  highlightTarget?: string;
  keyWords?: StoryVocabularyItem[];
  contextTranslation?: string;
  audioRate?: number;
  className?: string;
}

function matchesTargetWord(tokenText: string, target?: string): boolean {
  if (!target) return false;
  const cleanToken = tokenText.toLowerCase().replace(/[^a-z]/g, '');
  const cleanTarget = target.toLowerCase().replace(/[^a-z]/g, '');
  if (!cleanToken || !cleanTarget) return false;
  if (cleanToken === cleanTarget) return true;
  const prefixLen = Math.min(4, cleanTarget.length);
  return cleanToken.startsWith(cleanTarget.slice(0, prefixLen)) && cleanToken.length >= cleanTarget.length - 1;
}

export function InteractiveText({
  text,
  scopeId,
  dialect,
  activeSelection,
  onSelectWord,
  highlightTarget,
  keyWords,
  contextTranslation,
  audioRate = 0.92,
  className = '',
}: InteractiveTextProps) {
  const tokens = useMemo(() => tokenizeEnglishText(text), [text]);

  const keyWordSet = useMemo(() => {
    if (!keyWords || keyWords.length === 0) return null;
    return new Set(keyWords.map((k) => k.word.toLowerCase()));
  }, [keyWords]);

  const handleClick = (e: React.MouseEvent, wordText: string, tokenIndex: number) => {
    e.stopPropagation();
    soundService.playClick();

    const isSameToken =
      activeSelection?.scopeId === scopeId &&
      activeSelection?.tokenIndex === tokenIndex;

    if (isSameToken) {
      onSelectWord(null);
      return;
    }

    const result = translateClickedWord(wordText, dialect, keyWords, contextTranslation);
    speechService.speak(result.word, Math.min(audioRate, 0.92));

    onSelectWord({
      scopeId,
      tokenIndex,
      clickSeq: Date.now(),
      result,
    });
  };

  return (
    <span className={className}>
      {tokens.map((token, idx) => {
        if (!token.isWord) {
          return <React.Fragment key={idx}>{token.text}</React.Fragment>;
        }

        const isSelected =
          activeSelection?.scopeId === scopeId && activeSelection?.tokenIndex === idx;
        const isKeyTerm = keyWordSet ? keyWordSet.has(token.text.toLowerCase()) : false;
        const isTarget = matchesTargetWord(token.text, highlightTarget);

        let tokenStyle =
          'inline rounded px-0.5 -mx-0.5 transition-all duration-150 cursor-pointer hover:bg-blue-100/85 dark:hover:bg-purple-500/25 hover:text-blue-700 dark:hover:text-purple-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400';

        if (isSelected) {
          tokenStyle =
            'inline-block rounded-md px-1 py-0.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow-xs transition-all duration-150 scale-[1.03] cursor-pointer focus-visible:outline-none';
        } else if (isKeyTerm) {
          tokenStyle =
            'inline rounded px-0.5 font-semibold text-blue-700 dark:text-blue-300 underline decoration-purple-400/75 decoration-2 underline-offset-4 hover:bg-blue-100/85 dark:hover:bg-purple-500/25 hover:text-purple-700 dark:hover:text-purple-200 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400';
        } else if (isTarget) {
          tokenStyle =
            'inline rounded-md px-1 py-0.5 font-bold bg-purple-100/90 dark:bg-purple-500/25 text-purple-800 dark:text-purple-200 border border-purple-300/80 dark:border-purple-400/40 hover:bg-purple-200/85 dark:hover:bg-purple-500/40 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400';
        }

        return (
          <button
            key={`${idx}-${token.text}`}
            type="button"
            onClick={(e) => handleClick(e, token.text, idx)}
            className={tokenStyle}
          >
            {token.text}
          </button>
        );
      })}
    </span>
  );
}

interface WordTranslationPocketProps {
  selection: ActiveWordSelection;
  dialect: KurdishDialect;
  audioRate?: number;
  compact?: boolean;
  onClose: () => void;
}

export function WordTranslationPocket({
  selection,
  dialect,
  audioRate = 0.92,
  compact = false,
  onClose,
}: WordTranslationPocketProps) {
  const ui = DIALECT_UI[dialect];
  const { result, clickSeq, tokenIndex } = selection;

  return (
    <div
      key={`${result.word}-${tokenIndex}-${clickSeq}`}
      dir={ui.dir}
      onClick={(e) => e.stopPropagation()}
      className={`animate-word-translate-in rounded-xl bg-gradient-to-r from-blue-50/95 via-indigo-50/80 to-purple-50/95 dark:from-indigo-950/95 dark:via-[#1b1a56]/95 dark:to-purple-950/95 border border-blue-200/90 dark:border-purple-400/35 shadow-xs flex flex-wrap items-center justify-between gap-2 ${
        compact ? 'px-2.5 py-1.5 mt-1.5' : 'px-3.5 py-2 mt-2'
      }`}
    >
      <div className="flex items-center gap-2 flex-wrap min-w-0">
        <span
          dir="ltr"
          className={`font-en font-extrabold text-blue-950 dark:text-white ${
            compact ? 'text-xs sm:text-[13px]' : 'text-sm'
          }`}
        >
          {result.word}
        </span>

        {result.baseWord && (
          <span
            dir="ltr"
            className="font-en text-[11px] font-semibold text-indigo-600 dark:text-blue-200/80"
          >
            → {result.baseWord}
          </span>
        )}

        {result.phonetic && (
          <span
            dir="ltr"
            className="font-en font-mono text-[11px] text-blue-600 dark:text-blue-300"
          >
            {result.phonetic}
          </span>
        )}

        <span aria-hidden="true" className="text-blue-300 dark:text-purple-400/60">
          ·
        </span>

        {result.isContextFallback && (
          <span className="text-[10px] font-ku font-semibold text-slate-500 dark:text-blue-200/75">
            {ui.wordContextFallbackLabel}:
          </span>
        )}

        <span
          className={`font-ku font-extrabold text-purple-700 dark:text-purple-300 ${
            compact ? 'text-xs sm:text-[13px]' : 'text-sm sm:text-[15px]'
          }`}
        >
          {result.meaning}
        </span>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            speechService.speak(result.word, Math.min(audioRate, 0.92));
          }}
          aria-label={result.word}
          title={ui.listenWord}
          className={`${
            compact ? 'w-6 h-6 rounded-lg' : 'w-7 h-7 rounded-lg'
          } bg-gradient-to-br from-blue-600 to-purple-600 text-white flex items-center justify-center shadow-xs hover:opacity-95 transition-opacity cursor-pointer`}
        >
          <Volume2 className={compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label={ui.closeLabel}
          title={ui.closeLabel}
          className={`${
            compact ? 'w-6 h-6 rounded-lg' : 'w-7 h-7 rounded-lg'
          } bg-white/80 dark:bg-white/10 border border-blue-200/80 dark:border-purple-400/30 text-slate-500 dark:text-blue-200 hover:text-purple-700 dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer`}
        >
          <X className={compact ? 'w-3 h-3' : 'w-3.5 h-3.5'} />
        </button>
      </div>
    </div>
  );
}
