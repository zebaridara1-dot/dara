import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Volume2,
  Square,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  Sparkles,
  Clock,
  Layers,
  Play,
  Award,
  BookMarked,
} from 'lucide-react';
import {
  CEFRLevel,
  KurdishDialect,
  LearningStory,
  StoryChapter,
} from '../types/vocab';
import { DIALECT_UI, LEVEL_LABELS_BY_DIALECT } from '../data/dialects';
import {
  STORIES,
  getChapterTitle,
  getParagraphTranslation,
  getStoryMoral,
  getStorySummary,
  getStoryTitle,
  getStoryWordMeaning,
} from '../data/stories';
import { ChapterSceneArt } from './ChapterSceneArt';
import {
  ActiveWordSelection,
  InteractiveText,
  WordTranslationPocket,
} from './InteractiveSentence';
import { speechService } from '../services/speech';
import { soundService } from '../services/sound';

const READ_STORIES_STORAGE_KEY = 'app_read_stories_v1';

interface StoriesViewProps {
  dialect: KurdishDialect;
}

const LEVEL_ACCENTS: Record<
  CEFRLevel,
  {
    badgeBg: string;
    cardGlow: string;
    accentLine: string;
  }
> = {
  A1: {
    badgeBg: 'from-blue-500 to-blue-600',
    cardGlow: 'border-blue-200/90 dark:border-blue-400/30',
    accentLine: 'from-blue-500 to-indigo-500',
  },
  A2: {
    badgeBg: 'from-blue-600 to-indigo-600',
    cardGlow: 'border-blue-200/90 dark:border-indigo-400/30',
    accentLine: 'from-blue-600 to-indigo-600',
  },
  B1: {
    badgeBg: 'from-indigo-500 to-indigo-600',
    cardGlow: 'border-indigo-200/90 dark:border-indigo-400/30',
    accentLine: 'from-indigo-500 to-purple-500',
  },
  B2: {
    badgeBg: 'from-indigo-600 to-purple-600',
    cardGlow: 'border-indigo-200/90 dark:border-purple-400/30',
    accentLine: 'from-indigo-600 to-purple-600',
  },
  C1: {
    badgeBg: 'from-purple-600 to-indigo-600',
    cardGlow: 'border-purple-200/90 dark:border-purple-400/30',
    accentLine: 'from-purple-600 to-indigo-600',
  },
  C2: {
    badgeBg: 'from-purple-600 to-blue-600',
    cardGlow: 'border-purple-300/90 dark:border-purple-400/35',
    accentLine: 'from-purple-600 via-indigo-600 to-blue-600',
  },
};

export function StoriesView({ dialect }: StoriesViewProps) {
  const ui = DIALECT_UI[dialect];
  const levelLabels = LEVEL_LABELS_BY_DIALECT[dialect];

  const [selectedLevelFilter, setSelectedLevelFilter] = useState<CEFRLevel | 'ALL'>('ALL');
  const [activeStoryId, setActiveStoryId] = useState<string | null>(null);
  const [activeChapterNumber, setActiveChapterNumber] = useState<number | 'ALL'>('ALL');
  const [showTranslation, setShowTranslation] = useState<boolean>(true);
  const [audioRate, setAudioRate] = useState<number>(0.92);
  const [playingParagraphId, setPlayingParagraphId] = useState<string | null>(null);
  const [playingChapterId, setPlayingChapterId] = useState<string | null>(null);
  const [isAutoPlayingFull, setIsAutoPlayingFull] = useState<boolean>(false);
  const [selectedWord, setSelectedWord] = useState<ActiveWordSelection | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [readStoryIds, setReadStoryIds] = useState<Set<string>>(() => {
    if (typeof window !== 'undefined') {
      try {
        const raw = localStorage.getItem(READ_STORIES_STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            return new Set(parsed.filter((item): item is string => typeof item === 'string'));
          }
        }
      } catch {
        // Ignore storage read errors
      }
    }
    return new Set();
  });

  const playbackSessionRef = useRef<number>(0);

  const stopAudio = () => {
    playbackSessionRef.current += 1;
    speechService.stop();
    setPlayingParagraphId(null);
    setPlayingChapterId(null);
    setIsAutoPlayingFull(false);
  };

  useEffect(() => {
    return () => {
      playbackSessionRef.current += 1;
      speechService.stop();
    };
  }, []);

  const persistReadStories = (next: Set<string>) => {
    try {
      localStorage.setItem(READ_STORIES_STORAGE_KEY, JSON.stringify(Array.from(next)));
    } catch {
      // Ignore storage write errors
    }
  };

  const toggleStoryCompleted = (storyId: string) => {
    soundService.playClick();
    setReadStoryIds((prev) => {
      const next = new Set(prev);
      if (next.has(storyId)) {
        next.delete(storyId);
      } else {
        next.add(storyId);
      }
      persistReadStories(next);
      return next;
    });
  };

  const activeStory: LearningStory | null = useMemo(() => {
    if (!activeStoryId) return null;
    return STORIES.find((s) => s.id === activeStoryId) || null;
  }, [activeStoryId]);

  const filteredStories = useMemo(() => {
    if (selectedLevelFilter === 'ALL') return STORIES;
    return STORIES.filter((s) => s.level === selectedLevelFilter);
  }, [selectedLevelFilter]);

  const handleOpenStory = (storyId: string) => {
    soundService.playClick();
    stopAudio();
    setActiveStoryId(storyId);
    setActiveChapterNumber('ALL');
    setSelectedWord(null);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBackToGallery = () => {
    soundService.playClick();
    stopAudio();
    setActiveStoryId(null);
    setSelectedWord(null);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const speakSequence = (
    items: { id: string; en: string }[],
    options: { fullStory: boolean; chapterId: string | null }
  ) => {
    if (items.length === 0) return;

    const sessionId = playbackSessionRef.current + 1;
    playbackSessionRef.current = sessionId;
    setIsAutoPlayingFull(options.fullStory);
    setPlayingChapterId(options.chapterId);

    const speakIndex = (index: number) => {
      if (playbackSessionRef.current !== sessionId) return;
      if (index >= items.length) {
        setIsAutoPlayingFull(false);
        setPlayingChapterId(null);
        setPlayingParagraphId(null);
        return;
      }

      const item = items[index];
      setPlayingParagraphId(item.id);

      const el = document.getElementById(`stanza-${item.id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      speechService.speak(
        item.en,
        audioRate,
        () => {
          if (playbackSessionRef.current === sessionId) {
            speakIndex(index + 1);
          }
        },
        () => {
          if (playbackSessionRef.current === sessionId) {
            setIsAutoPlayingFull(false);
            setPlayingChapterId(null);
            setPlayingParagraphId(null);
          }
        }
      );
    };

    speakIndex(0);
  };

  const handleSpeakSingleParagraph = (paragraphId: string, text: string) => {
    if (playingParagraphId === paragraphId && !isAutoPlayingFull && !playingChapterId) {
      stopAudio();
      return;
    }

    const sessionId = playbackSessionRef.current + 1;
    playbackSessionRef.current = sessionId;
    setIsAutoPlayingFull(false);
    setPlayingChapterId(null);
    setPlayingParagraphId(paragraphId);

    speechService.speak(
      text,
      audioRate,
      () => {
        if (playbackSessionRef.current === sessionId) {
          setPlayingParagraphId(null);
        }
      },
      () => {
        if (playbackSessionRef.current === sessionId) {
          setPlayingParagraphId(null);
        }
      }
    );
  };

  const handleSpeakChapter = (chapter: StoryChapter) => {
    if (playingChapterId === chapter.id) {
      stopAudio();
      return;
    }
    const queue = chapter.paragraphs.map((p) => ({ id: p.id, en: p.en }));
    speakSequence(queue, { fullStory: false, chapterId: chapter.id });
  };

  const visibleChapters = useMemo(() => {
    if (!activeStory) return [];
    if (activeChapterNumber === 'ALL') return activeStory.chapters;
    return activeStory.chapters.filter((ch) => ch.number === activeChapterNumber);
  }, [activeStory, activeChapterNumber]);

  const handlePlayAllVisible = () => {
    if (!activeStory) return;
    if (isAutoPlayingFull) {
      stopAudio();
      return;
    }

    const queue = visibleChapters.flatMap((ch) =>
      ch.paragraphs.map((p) => ({ id: p.id, en: p.en }))
    );
    speakSequence(queue, { fullStory: true, chapterId: null });
  };

  const handleSelectChapterView = (nextChapter: number | 'ALL') => {
    soundService.playClick();
    stopAudio();
    setSelectedWord(null);
    setActiveChapterNumber(nextChapter);
    if (typeof window !== 'undefined' && nextChapter !== 'ALL') {
      window.scrollTo({ top: 180, behavior: 'smooth' });
    }
  };

  const BackArrowIcon = ui.dir === 'ltr' ? ArrowLeft : ArrowRight;
  const ForwardArrowIcon = ui.dir === 'ltr' ? ArrowRight : ArrowLeft;

  const renderArtworkFallback = (story: LearningStory) => (
    <div className="w-full h-full bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 flex flex-col items-center justify-center p-6 text-white text-center">
      <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/30 flex items-center justify-center mb-2">
        <BookMarked className="w-6 h-6 text-white" />
      </div>
      <span className="font-en text-xs font-extrabold uppercase tracking-widest text-blue-100">
        {story.level} · {levelLabels[story.level].nameKu}
      </span>
      <span className="font-en text-sm font-bold mt-1">{story.titleEn}</span>
    </div>
  );

  // STORY READER VIEW
  if (activeStory) {
    const isCompleted = readStoryIds.has(activeStory.id);
    const activeIndex = STORIES.findIndex((s) => s.id === activeStory.id);
    const nextStory = activeIndex >= 0 && activeIndex < STORIES.length - 1 ? STORIES[activeIndex + 1] : null;
    const accentStyle = LEVEL_ACCENTS[activeStory.level];
    const totalParagraphs = activeStory.chapters.reduce((sum, ch) => sum + ch.paragraphs.length, 0);

    return (
      <div className="space-y-6 pb-10 animate-calm-level-reveal" dir={ui.dir}>
        {/* Top Reader Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={handleBackToGallery}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-[#171b54] border border-blue-200 dark:border-purple-400/30 text-blue-950 dark:text-white text-xs sm:text-sm font-bold shadow-xs hover:border-purple-500 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <BackArrowIcon className="w-4 h-4 text-blue-600 dark:text-purple-300" />
            <span>{ui.storiesBackBtn}</span>
          </button>

          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-1 bg-white/95 dark:bg-[#171b54]/95 border border-blue-200/80 dark:border-purple-400/25 rounded-xl p-1 shadow-xs">
              {STORIES.map((storyItem) => {
                const isCurrent = storyItem.id === activeStory.id;
                const done = readStoryIds.has(storyItem.id);
                return (
                  <button
                    key={storyItem.id}
                    type="button"
                    onClick={() => handleOpenStory(storyItem.id)}
                    className={`px-2.5 py-1 rounded-lg font-en text-xs font-extrabold transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap shrink-0 ${
                      isCurrent
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xs'
                        : 'text-blue-900 dark:text-blue-100 hover:bg-blue-50 dark:hover:bg-white/10'
                    }`}
                  >
                    <span>{storyItem.level}</span>
                    {done && (
                      <CheckCircle2
                        className={`w-3 h-3 ${isCurrent ? 'text-white' : 'text-blue-600 dark:text-purple-300'}`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => toggleStoryCompleted(activeStory.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors duration-150 cursor-pointer shadow-xs whitespace-nowrap shrink-0 ${
                isCompleted
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white border-white/50 shadow-md'
                  : 'bg-white dark:bg-[#171b54] text-blue-950 dark:text-white border-blue-200 dark:border-purple-400/30 hover:border-purple-500'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? ui.storiesCompletedBadge : ui.storiesMarkCompleted}</span>
            </button>
          </div>
        </div>

        {/* Storybook Master Cover & Reading Console */}
        <section className="relative overflow-hidden rounded-3xl bg-white/95 dark:bg-[#141846]/95 border border-blue-200/85 dark:border-purple-400/25 shadow-sm">
          <div className={`h-1 w-full bg-gradient-to-r ${accentStyle.accentLine}`} />

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 relative aspect-video lg:aspect-auto lg:min-h-[260px] bg-blue-50 dark:bg-indigo-950 overflow-hidden">
              {failedImages[activeStory.id] ? (
                renderArtworkFallback(activeStory)
              ) : (
                <img
                  src={activeStory.coverImage}
                  alt={activeStory.titleEn}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [activeStory.id]: true }))
                  }
                  className="w-full h-full lg:h-full object-cover"
                />
              )}
            </div>

            <div className="lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-semibold text-slate-600 dark:text-blue-200">
                  <span className="font-en font-extrabold text-blue-700 dark:text-blue-300">
                    {activeStory.level} · {levelLabels[activeStory.level].nameKu}
                  </span>
                  <span aria-hidden="true" className="text-blue-300 dark:text-purple-400/60">·</span>
                  <span className="font-mono tabular-nums">
                    {activeStory.chapters.length} {ui.storiesChaptersUnit}
                  </span>
                  <span aria-hidden="true" className="text-blue-300 dark:text-purple-400/60">·</span>
                  <span className="font-mono tabular-nums">
                    {totalParagraphs} {ui.storiesParagraphsUnit}
                  </span>
                  <span aria-hidden="true" className="text-blue-300 dark:text-purple-400/60">·</span>
                  <span className="inline-flex items-center gap-1 font-mono tabular-nums text-purple-700 dark:text-purple-300">
                    <Clock className="w-3.5 h-3.5" />
                    {activeStory.readingMinutes} {ui.storiesMinutesUnit}
                  </span>
                </div>

                <div className="space-y-1">
                  <h1
                    dir="ltr"
                    className={`font-en text-xl sm:text-2xl lg:text-[1.75rem] font-extrabold text-blue-950 dark:text-white tracking-tight leading-snug text-balance ${
                      ui.dir === 'rtl' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {activeStory.titleEn}
                  </h1>
                  <h2 className="text-base sm:text-lg font-extrabold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 dark:from-blue-300 dark:to-purple-300 bg-clip-text text-transparent">
                    {getStoryTitle(activeStory, dialect)}
                  </h2>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 dark:text-blue-100/90 leading-relaxed">
                  {getStorySummary(activeStory, dialect)}
                </p>
              </div>

              {/* Unified Story Audio & Display Bar */}
              <div className="pt-3 border-t border-blue-100 dark:border-purple-400/20 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handlePlayAllVisible}
                  className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-white shadow-sm transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                    isAutoPlayingFull
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-700 shadow-md'
                      : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:shadow-md'
                  }`}
                >
                  {isAutoPlayingFull ? (
                    <>
                      <Square className="w-3.5 h-3.5 fill-current" />
                      <span>{ui.storiesStopAudio}</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{ui.storiesListenFull}</span>
                    </>
                  )}
                </button>

                <div className="inline-flex items-center p-1 rounded-xl bg-blue-50 dark:bg-indigo-950/75 border border-blue-200/80 dark:border-purple-400/25">
                  <button
                    type="button"
                    onClick={() => {
                      soundService.playClick();
                      setAudioRate(0.72);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      audioRate < 0.85
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xs'
                        : 'text-blue-900 dark:text-blue-100 hover:bg-white/70 dark:hover:bg-white/10'
                    }`}
                  >
                    {ui.slowAudio}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      soundService.playClick();
                      setAudioRate(0.92);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      audioRate >= 0.85
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xs'
                        : 'text-blue-900 dark:text-blue-100 hover:bg-white/70 dark:hover:bg-white/10'
                    }`}
                  >
                    {ui.normalAudio}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    soundService.playClick();
                    setShowTranslation((prev) => !prev);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-400/30 text-purple-800 dark:text-purple-200 hover:border-purple-500 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {showTranslation ? (
                    <>
                      <EyeOff className="w-3.5 h-3.5" />
                      <span>{ui.storiesHideTranslation}</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3.5 h-3.5" />
                      <span>{ui.storiesShowTranslation}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Chapter Visual Stepper Tabs */}
        <div className="bg-white/95 dark:bg-[#141846]/95 border border-blue-200/85 dark:border-purple-400/25 rounded-2xl p-2 sm:p-2.5 shadow-xs">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => handleSelectChapterView('ALL')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                activeChapterNumber === 'ALL'
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm'
                  : 'bg-blue-50/90 dark:bg-indigo-950/65 text-blue-950 dark:text-blue-100 hover:bg-blue-100 dark:hover:bg-indigo-900/70'
              }`}
            >
              {ui.storiesAllChapters} ({activeStory.chapters.length})
            </button>

            {activeStory.chapters.map((chapter) => {
              const isSelectedChapter = activeChapterNumber === chapter.number;
              const numLabel = String(chapter.number).padStart(2, '0');
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => handleSelectChapterView(chapter.number)}
                  className={`px-3 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors duration-150 cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                    isSelectedChapter
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-sm'
                      : 'bg-blue-50/90 dark:bg-indigo-950/65 text-blue-950 dark:text-blue-100 hover:bg-blue-100 dark:hover:bg-indigo-900/70'
                  }`}
                >
                  <span className="font-mono tabular-nums text-[11px] opacity-85">{numLabel}.</span>
                  <span>{getChapterTitle(chapter, dialect)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Illustrated Storybook Chapter Spreads (Every Chapter Has Its Own Unique Scene Art!) */}
        <div className="space-y-8">
          {visibleChapters.map((chapter) => {
            const isPlayingThisChapter = playingChapterId === chapter.id;
            const flipArtworkSide = chapter.number % 2 === 0;
            const prevChapter = chapter.number > 1 ? chapter.number - 1 : null;
            const nextChapter =
              chapter.number < activeStory.chapters.length ? chapter.number + 1 : null;

            return (
              <section
                key={chapter.id}
                className="perf-story-chapter rounded-3xl bg-white/95 dark:bg-[#141846]/95 border border-blue-200/85 dark:border-purple-400/25 shadow-sm overflow-hidden"
              >
                {/* Chapter Illustrated Header Plate (Alternating Left/Right Book Spread) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch border-b border-blue-100 dark:border-purple-400/20 bg-gradient-to-br from-blue-50/70 via-white to-purple-50/70 dark:from-indigo-950/65 dark:via-[#141846] dark:to-purple-950/55">
                  {/* Dedicated Chapter Illustration (16:9 Painted Scene or Custom Vector Art) */}
                  <div
                    className={`lg:col-span-5 relative aspect-video lg:aspect-auto lg:min-h-[245px] bg-blue-100/70 dark:bg-indigo-950 overflow-hidden ${
                      flipArtworkSide ? 'lg:order-2' : 'lg:order-1'
                    }`}
                  >
                    {chapter.image && !failedImages[chapter.id] ? (
                      <img
                        src={chapter.image}
                        alt={chapter.titleEn}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [chapter.id]: true }))
                        }
                        className="w-full h-full lg:h-full object-cover"
                      />
                    ) : (
                      <ChapterSceneArt chapterId={chapter.id} />
                    )}
                  </div>

                  {/* Chapter Title, Progress & Listen Button */}
                  <div
                    className={`lg:col-span-7 p-5 sm:p-7 flex flex-col justify-between gap-4 ${
                      flipArtworkSide ? 'lg:order-1' : 'lg:order-2'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-purple-700 dark:text-purple-300">
                        <span className="font-mono tabular-nums text-blue-700 dark:text-blue-300 font-extrabold">
                          {String(chapter.number).padStart(2, '0')} / {String(activeStory.chapters.length).padStart(2, '0')}
                        </span>
                        <span aria-hidden="true" className="text-blue-300 dark:text-purple-400/60">·</span>
                        <span>
                          {ui.storiesChapterPrefix} {chapter.number}
                        </span>
                        <span aria-hidden="true" className="text-blue-300 dark:text-purple-400/60">·</span>
                        <span className="font-mono tabular-nums text-slate-500 dark:text-blue-200/75">
                          {chapter.paragraphs.length} {ui.storiesParagraphsUnit}
                        </span>
                      </div>

                      <div className="space-y-1">
                        <h3 className="text-lg sm:text-2xl font-extrabold text-blue-950 dark:text-white leading-snug">
                          {getChapterTitle(chapter, dialect)}
                        </h3>
                        <h4
                          dir="ltr"
                          className={`font-en text-sm sm:text-base font-bold text-blue-700 dark:text-blue-300 ${
                            ui.dir === 'rtl' ? 'text-right' : 'text-left'
                          }`}
                        >
                          {chapter.titleEn}
                        </h4>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-blue-200/60 dark:border-purple-400/20">
                      <button
                        type="button"
                        onClick={() => handleSpeakChapter(chapter)}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                          isPlayingThisChapter
                            ? 'bg-gradient-to-r from-purple-600 to-indigo-700 text-white shadow-md'
                            : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xs hover:shadow-md'
                        }`}
                      >
                        {isPlayingThisChapter ? (
                          <>
                            <Square className="w-3.5 h-3.5 fill-current" />
                            <span>{ui.storiesStopAudio}</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-4 h-4" />
                            <span>{ui.storiesListenChapter}</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Stanzas Inside Chapter: Crisp Side-by-Side Bilingual Spreads */}
                <div className="p-5 sm:p-7 space-y-6">
                  {chapter.paragraphs.map((paragraph, pIdx) => {
                    const isPlayingThis = playingParagraphId === paragraph.id;
                    const inlinePreview =
                      selectedWord?.scopeId === paragraph.id ? selectedWord : null;
                    const paragraphTranslation = getParagraphTranslation(paragraph, dialect);

                    return (
                      <article
                        key={paragraph.id}
                        id={`stanza-${paragraph.id}`}
                        className={`perf-card rounded-2xl p-4 sm:p-5 transition-colors duration-150 space-y-3.5 border ${
                          isPlayingThis
                            ? 'bg-gradient-to-br from-blue-50 via-indigo-50/75 to-purple-50 dark:from-indigo-900/50 dark:to-purple-900/45 border-purple-400 dark:border-purple-400/70 shadow-sm'
                            : 'bg-slate-50/55 dark:bg-[#191d5c]/45 border-blue-100/90 dark:border-purple-400/15 hover:border-blue-300/80 dark:hover:border-purple-400/35'
                        }`}
                      >
                        {/* Stanza Number & Audio Control */}
                        <div className="flex items-center justify-between gap-3 pb-2 border-b border-blue-100/80 dark:border-purple-400/15">
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono tabular-nums text-xs font-extrabold text-blue-600 dark:text-purple-300">
                              {String(chapter.number).padStart(2, '0')}.{String(pIdx + 1).padStart(2, '0')}
                            </span>
                            <span className="hidden sm:inline text-[11px] font-ku text-slate-400 dark:text-blue-200/65">
                              {ui.tapAnyWordHint}
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleSpeakSingleParagraph(paragraph.id, paragraph.en)}
                            aria-label={isPlayingThis ? ui.storiesStopAudio : ui.storiesListenParagraph}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                              isPlayingThis
                                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-xs'
                                : 'bg-white dark:bg-[#1b2066] border border-blue-200/85 dark:border-purple-400/25 text-blue-800 dark:text-blue-200 hover:border-purple-400'
                            }`}
                          >
                            {isPlayingThis ? (
                              <>
                                <Square className="w-3 h-3 fill-current" />
                                <span>{ui.storiesStopAudio}</span>
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-3.5 h-3.5" />
                                <span>{ui.storiesListenParagraph}</span>
                              </>
                            )}
                          </button>
                        </div>

                        {/* Side-by-Side Bilingual Spread on Desktop, Clean Stacked on Mobile */}
                        <div
                          className={`grid gap-4 sm:gap-5 items-stretch ${
                            showTranslation ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1'
                          }`}
                        >
                          <div
                            dir="ltr"
                            className={`${
                              showTranslation
                                ? 'lg:col-span-6'
                                : 'max-w-3xl mx-auto w-full'
                            } bg-white dark:bg-[#131742]/90 border border-blue-100 dark:border-purple-400/20 rounded-2xl p-4 sm:p-5 flex items-center`}
                          >
                            <p className="font-en text-[15.5px] sm:text-[16.5px] leading-[1.88] text-slate-900 dark:text-white text-left">
                              <InteractiveText
                                text={paragraph.en}
                                scopeId={paragraph.id}
                                dialect={dialect}
                                activeSelection={selectedWord}
                                onSelectWord={setSelectedWord}
                                keyWords={activeStory.keyWords}
                                contextTranslation={paragraphTranslation}
                                audioRate={audioRate}
                              />
                            </p>
                          </div>

                          {showTranslation && (
                            <div
                              dir={ui.dir}
                              className="lg:col-span-6 bg-blue-50/85 dark:bg-indigo-950/75 border border-blue-200/80 dark:border-purple-400/20 rounded-2xl p-4 sm:p-5 flex items-center"
                            >
                              <p className="text-[14.5px] sm:text-[15.5px] leading-[1.92] text-blue-950 dark:text-blue-100 font-medium">
                                {paragraphTranslation}
                              </p>
                            </div>
                          )}
                        </div>

                        {/* Animated Instant Tap-Word Pocket Card */}
                        {inlinePreview && (
                          <WordTranslationPocket
                            selection={inlinePreview}
                            dialect={dialect}
                            audioRate={audioRate}
                            onClose={() => setSelectedWord(null)}
                          />
                        )}
                      </article>
                    );
                  })}

                  {/* Single-Chapter Page Turn Controls */}
                  {activeChapterNumber !== 'ALL' && (
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-blue-100 dark:border-purple-400/20">
                      {prevChapter ? (
                        <button
                          type="button"
                          onClick={() => handleSelectChapterView(prevChapter)}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-50 dark:bg-indigo-950/75 border border-blue-200 dark:border-purple-400/30 text-blue-950 dark:text-white text-xs sm:text-sm font-bold hover:border-purple-400 transition-colors cursor-pointer"
                        >
                          <BackArrowIcon className="w-4 h-4 text-blue-600 dark:text-purple-300" />
                          <span>
                            {ui.storiesPrevChapter} ({String(prevChapter).padStart(2, '0')})
                          </span>
                        </button>
                      ) : (
                        <div />
                      )}

                      {nextChapter && (
                        <button
                          type="button"
                          onClick={() => handleSelectChapterView(nextChapter)}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs sm:text-sm font-bold shadow-xs hover:shadow-md transition-colors duration-150 cursor-pointer"
                        >
                          <span>
                            {ui.storiesNextChapter} ({String(nextChapter).padStart(2, '0')})
                          </span>
                          <ForwardArrowIcon className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </section>
            );
          })}
        </div>

        {/* Key Story Vocabulary Grid */}
        <section className="rounded-3xl bg-white/95 dark:bg-[#141846]/95 border border-blue-200/85 dark:border-purple-400/25 shadow-sm p-5 sm:p-7 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 text-white flex items-center justify-center shadow-xs">
              <Sparkles className="w-4.5 h-4.5" />
            </span>
            <h3 className="text-base sm:text-lg font-extrabold text-blue-950 dark:text-white">
              {ui.storiesKeyVocabTitle}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
            {activeStory.keyWords.map((kw) => (
              <button
                key={kw.word}
                type="button"
                onClick={() => {
                  soundService.playClick();
                  speechService.speak(kw.word, Math.min(audioRate, 0.9));
                }}
                className={`perf-card group rounded-2xl p-3.5 border border-blue-200/85 dark:border-purple-400/25 bg-blue-50/60 dark:bg-indigo-950/60 hover:border-purple-400 hover:bg-white dark:hover:bg-indigo-900/60 transition-colors duration-150 cursor-pointer flex items-start justify-between gap-2 ${
                  ui.dir === 'ltr' ? 'text-left' : 'text-right'
                }`}
              >
                <div className="min-w-0 space-y-0.5">
                  <div
                    dir="ltr"
                    className={`font-en text-sm font-extrabold text-blue-950 dark:text-white ${
                      ui.dir === 'rtl' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {kw.word}
                  </div>
                  <div
                    dir="ltr"
                    className={`font-en font-mono text-[11px] text-blue-600 dark:text-blue-300 ${
                      ui.dir === 'rtl' ? 'text-right' : 'text-left'
                    }`}
                  >
                    {kw.phonetic}
                  </div>
                  <div className="text-sm font-bold text-purple-700 dark:text-purple-300 pt-1">
                    {getStoryWordMeaning(kw, dialect)}
                  </div>
                </div>
                <span className="w-8 h-8 rounded-xl bg-white dark:bg-[#191d5c] border border-blue-200 dark:border-purple-400/30 text-blue-600 dark:text-purple-300 group-hover:bg-gradient-to-br group-hover:from-blue-600 group-hover:to-purple-600 group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                  <Volume2 className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Story Moral & Completion Footer */}
        <section className="rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 text-white p-5 sm:p-7 shadow-md space-y-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/30 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5 text-white" />
            </div>
            <div className="space-y-1.5 flex-1">
              <div className="text-xs font-extrabold uppercase tracking-wider text-blue-100">
                {ui.storiesMoralTitle}
              </div>
              <p className="text-base sm:text-lg font-extrabold leading-relaxed">
                {getStoryMoral(activeStory, dialect)}
              </p>
              <p
                dir="ltr"
                className={`font-en text-xs sm:text-sm text-blue-100/95 leading-relaxed ${
                  ui.dir === 'rtl' ? 'text-right' : 'text-left'
                }`}
              >
                <InteractiveText
                  text={activeStory.moralEn}
                  scopeId={`${activeStory.id}-moral`}
                  dialect={dialect}
                  activeSelection={selectedWord}
                  onSelectWord={setSelectedWord}
                  keyWords={activeStory.keyWords}
                  contextTranslation={getStoryMoral(activeStory, dialect)}
                  audioRate={audioRate}
                />
              </p>
              {selectedWord?.scopeId === `${activeStory.id}-moral` && (
                <WordTranslationPocket
                  selection={selectedWord}
                  dialect={dialect}
                  audioRate={audioRate}
                  compact
                  onClose={() => setSelectedWord(null)}
                />
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-3 border-t border-white/20">
            <button
              type="button"
              onClick={() => toggleStoryCompleted(activeStory.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
                isCompleted
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'bg-white/15 hover:bg-white/25 text-white border border-white/35'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isCompleted ? ui.storiesCompletedBadge : ui.storiesMarkCompleted}</span>
            </button>

            {nextStory && (
              <button
                type="button"
                onClick={() => handleOpenStory(nextStory.id)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-blue-950 hover:bg-blue-50 text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>
                  {ui.storiesNextStory} ({nextStory.level})
                </span>
                <ForwardArrowIcon className="w-4 h-4 text-purple-600" />
              </button>
            )}
          </div>
        </section>
      </div>
    );
  }

  // STORY GALLERY VIEW
  return (
    <div className="space-y-4 sm:space-y-5 pb-8 animate-calm-level-reveal" dir={ui.dir}>
      {/* Stories Hero & Filter Dock */}
      <section className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white/95 dark:bg-[#141846]/95 border border-blue-200/85 dark:border-purple-400/25 shadow-sm px-4 py-4 sm:px-6 sm:py-5 space-y-3.5">
        <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 opacity-95" />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white flex items-center justify-center shadow-md shrink-0">
              <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="space-y-1">
              <h1 className="text-base sm:text-xl font-extrabold text-blue-950 dark:text-white tracking-tight text-balance">
                {ui.storiesHeaderTitle}
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-blue-100/85">
                {ui.storiesHeaderSub}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 text-xs font-extrabold text-blue-950 dark:text-white bg-blue-50/90 dark:bg-indigo-950/75 border border-blue-200/80 dark:border-purple-400/25 px-3.5 py-2 rounded-2xl">
            <CheckCircle2 className="w-4 h-4 text-purple-600 dark:text-purple-300" />
            <span className="font-mono tabular-nums">
              {readStoryIds.size} / {STORIES.length}
            </span>
            <span>{ui.storiesCompletedBadge}</span>
          </div>
        </div>

        {/* CEFR Level Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2.5 border-t border-blue-100 dark:border-purple-400/20">
          <button
            type="button"
            onClick={() => {
              soundService.playClick();
              setSelectedLevelFilter('ALL');
            }}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 ${
              selectedLevelFilter === 'ALL'
                ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-sm'
                : 'bg-blue-50/85 dark:bg-indigo-950/65 text-blue-950 dark:text-blue-100 hover:bg-blue-100 dark:hover:bg-indigo-900/70'
            }`}
          >
            {ui.allLevelsName} (<span className="font-mono tabular-nums">{STORIES.length}</span>)
          </button>

          {STORIES.map((story) => {
            const isSelected = selectedLevelFilter === story.level;
            return (
              <button
                key={story.level}
                type="button"
                onClick={() => {
                  soundService.playClick();
                  setSelectedLevelFilter(story.level);
                }}
                className={`px-3 py-1.5 rounded-xl font-en text-xs font-extrabold transition-colors duration-150 cursor-pointer flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-sm'
                    : 'bg-blue-50/85 dark:bg-indigo-950/65 text-blue-950 dark:text-blue-100 hover:bg-blue-100 dark:hover:bg-indigo-900/70'
                }`}
              >
                <span>{story.level}</span>
                {readStoryIds.has(story.id) && (
                  <CheckCircle2
                    className={`w-3 h-3 ${isSelected ? 'text-white' : 'text-purple-600 dark:text-purple-300'}`}
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Illustrated Story Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {filteredStories.map((story) => {
          const isCompleted = readStoryIds.has(story.id);
          const accentStyle = LEVEL_ACCENTS[story.level];
          const paragraphCount = story.chapters.reduce((sum, ch) => sum + ch.paragraphs.length, 0);

          return (
            <article
              key={story.id}
              className={`perf-card group rounded-3xl bg-white/95 dark:bg-[#141846]/95 border ${accentStyle.cardGlow} shadow-sm hover:shadow-md transition-colors duration-150 overflow-hidden flex flex-col`}
            >
              <button
                type="button"
                onClick={() => handleOpenStory(story.id)}
                className="relative aspect-video w-full overflow-hidden bg-blue-50 dark:bg-indigo-950 cursor-pointer block"
              >
                {failedImages[story.id] ? (
                  renderArtworkFallback(story)
                ) : (
                  <img
                    src={story.coverImage}
                    alt={story.titleEn}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [story.id]: true }))
                    }
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-103"
                  />
                )}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/65 via-slate-950/20 to-transparent" />

                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span
                    className={`font-en px-2.5 py-1 rounded-xl bg-gradient-to-r ${accentStyle.badgeBg} text-white text-xs font-extrabold shadow-sm`}
                  >
                    {story.level} · {levelLabels[story.level].nameKu}
                  </span>

                  {isCompleted && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/95 text-indigo-700 text-[11px] font-extrabold shadow-sm">
                      <CheckCircle2 className="w-3.5 h-3.5 text-purple-600" />
                      <span>{ui.storiesCompletedBadge}</span>
                    </span>
                  )}
                </div>
              </button>

              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-blue-200/80">
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums text-blue-700 dark:text-blue-300">
                      <Layers className="w-3 h-3" />
                      {story.chapters.length} {ui.storiesChaptersUnit}
                    </span>
                    <span aria-hidden="true" className="text-blue-300 dark:text-purple-400/50">·</span>
                    <span className="font-mono tabular-nums">
                      {paragraphCount} {ui.storiesParagraphsUnit}
                    </span>
                    <span aria-hidden="true" className="text-blue-300 dark:text-purple-400/50">·</span>
                    <span className="inline-flex items-center gap-1 font-mono tabular-nums text-purple-700 dark:text-purple-300">
                      <Clock className="w-3 h-3" />
                      {story.readingMinutes} {ui.storiesMinutesUnit}
                    </span>
                  </div>

                  <div>
                    <h2
                      dir="ltr"
                      className={`font-en text-base sm:text-lg font-extrabold text-blue-950 dark:text-white leading-snug ${
                        ui.dir === 'rtl' ? 'text-right' : 'text-left'
                      }`}
                    >
                      {story.titleEn}
                    </h2>
                    <h3 className="text-sm sm:text-[15px] font-extrabold text-purple-700 dark:text-purple-300 mt-0.5">
                      {getStoryTitle(story, dialect)}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-[13px] text-slate-600 dark:text-blue-100/85 leading-relaxed line-clamp-3">
                    {getStorySummary(story, dialect)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenStory(story.id)}
                  className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white text-xs sm:text-sm font-extrabold shadow-sm hover:opacity-95 transition-opacity duration-150 cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{ui.storiesReadBtn}</span>
                  <ForwardArrowIcon className="w-4 h-4" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
