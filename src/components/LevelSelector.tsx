import { CEFRLevel, KurdishDialect } from '../types/vocab';
import { CEFR_LEVELS } from '../data/levels';
import { DIALECT_UI, LEVEL_LABELS_BY_DIALECT } from '../data/dialects';
import { soundService } from '../services/sound';

interface LevelSelectorProps {
  selectedLevel: CEFRLevel | 'ALL';
  onSelectLevel: (level: CEFRLevel | 'ALL') => void;
  levelStats: Record<CEFRLevel, { total: number; mastered: number }>;
  dialect: KurdishDialect;
}

interface LevelVisualStyle {
  strip: string;
  activeCard: string;
  idleCard: string;
  codeText: string;
  kuText: string;
  barFill: string;
}

const levelStyles: Record<CEFRLevel, LevelVisualStyle> = {
  A1: {
    strip: 'from-sky-400 via-blue-500 to-indigo-500',
    activeCard:
      'from-blue-600 via-blue-700 to-indigo-700 border-blue-400 ring-2 ring-blue-400/45 shadow-sm',
    idleCard:
      'from-white to-[#eef4ff] dark:from-[#171c4a] dark:to-[#1d1852] border-blue-200/90 dark:border-blue-400/25 hover:border-blue-400',
    codeText: 'text-blue-600 dark:text-blue-300',
    kuText: 'text-blue-700 dark:text-blue-200',
    barFill: 'from-sky-500 to-blue-600',
  },
  A2: {
    strip: 'from-blue-500 via-indigo-500 to-blue-600',
    activeCard:
      'from-blue-600 via-indigo-600 to-indigo-700 border-indigo-400 ring-2 ring-indigo-400/45 shadow-sm',
    idleCard:
      'from-white to-[#edefff] dark:from-[#171c4a] dark:to-[#201856] border-blue-200/90 dark:border-indigo-400/25 hover:border-indigo-400',
    codeText: 'text-indigo-600 dark:text-indigo-300',
    kuText: 'text-indigo-700 dark:text-indigo-200',
    barFill: 'from-blue-500 to-indigo-600',
  },
  B1: {
    strip: 'from-blue-500 via-indigo-500 to-violet-500',
    activeCard:
      'from-indigo-600 via-indigo-700 to-violet-700 border-indigo-400 ring-2 ring-violet-400/45 shadow-sm',
    idleCard:
      'from-white to-[#f1edff] dark:from-[#191a4c] dark:to-[#241858] border-indigo-200/90 dark:border-indigo-400/25 hover:border-violet-400',
    codeText: 'text-indigo-700 dark:text-violet-300',
    kuText: 'text-violet-700 dark:text-violet-200',
    barFill: 'from-indigo-500 to-violet-600',
  },
  B2: {
    strip: 'from-indigo-500 via-violet-500 to-purple-600',
    activeCard:
      'from-indigo-600 via-violet-600 to-purple-700 border-violet-400 ring-2 ring-purple-400/45 shadow-sm',
    idleCard:
      'from-white to-[#f3ebff] dark:from-[#1d1852] dark:to-[#291960] border-purple-200/90 dark:border-purple-400/25 hover:border-purple-400',
    codeText: 'text-violet-700 dark:text-purple-300',
    kuText: 'text-purple-700 dark:text-purple-200',
    barFill: 'from-violet-500 to-purple-600',
  },
  C1: {
    strip: 'from-violet-500 via-purple-500 to-blue-600',
    activeCard:
      'from-violet-600 via-purple-600 to-indigo-700 border-purple-400 ring-2 ring-purple-400/45 shadow-sm',
    idleCard:
      'from-white to-[#f3ebff] dark:from-[#201856] dark:to-[#2a1962] border-purple-200/90 dark:border-purple-400/25 hover:border-purple-500',
    codeText: 'text-purple-700 dark:text-purple-300',
    kuText: 'text-purple-800 dark:text-purple-200',
    barFill: 'from-purple-500 to-indigo-600',
  },
  C2: {
    strip: 'from-purple-600 via-indigo-600 to-blue-600',
    activeCard:
      'from-purple-700 via-indigo-700 to-blue-700 border-purple-300 ring-2 ring-purple-400/50 shadow-sm',
    idleCard:
      'from-white to-[#eef2ff] dark:from-[#23175a] dark:to-[#1d1c58] border-purple-300/80 dark:border-purple-400/30 hover:border-purple-500',
    codeText: 'text-purple-800 dark:text-purple-200',
    kuText: 'text-indigo-800 dark:text-blue-200',
    barFill: 'from-purple-600 to-blue-600',
  },
};

export function LevelSelector({
  selectedLevel,
  onSelectLevel,
  levelStats,
  dialect,
}: LevelSelectorProps) {
  const ui = DIALECT_UI[dialect];
  const lvlLabels = LEVEL_LABELS_BY_DIALECT[dialect];
  const totalAll = Object.values(levelStats).reduce((acc, curr) => acc + curr.total, 0);
  const totalMastered = Object.values(levelStats).reduce((acc, curr) => acc + curr.mastered, 0);
  const allPct = totalAll > 0 ? Math.round((totalMastered / totalAll) * 100) : 0;

  const handleSelect = (lvl: CEFRLevel | 'ALL') => {
    soundService.playClick();
    onSelectLevel(lvl);
  };

  const isAllSelected = selectedLevel === 'ALL';

  return (
    <div
      className="grid grid-cols-3 md:grid-cols-7 gap-1.5 sm:gap-2 w-full"
      role="tablist"
      aria-label="هەلبژارتنا ئاستێن ئینگلیزی"
    >
      {/* Compact Jewel Card: All Levels */}
      <button
        type="button"
        role="tab"
        aria-selected={isAllSelected}
        onClick={() => handleSelect('ALL')}
        className={`perf-card col-span-3 md:col-span-1 group relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-br border px-2.5 py-1.5 sm:p-2.5 text-right transition-colors duration-150 cursor-pointer select-none flex md:flex-col items-center md:items-stretch justify-between gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 ${
          isAllSelected
            ? 'from-blue-600 via-indigo-600 to-purple-600 border-purple-300 ring-2 ring-purple-400/45 shadow-sm'
            : 'from-white to-[#f5efff] dark:from-[#171c4a] dark:to-[#241858] border-blue-200/90 dark:border-purple-400/25 hover:border-purple-400 shadow-2xs'
        }`}
      >
        <div className="absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 opacity-95" />

        <div className="flex items-center justify-between gap-1.5 min-w-0 relative">
          <span
            className={`font-en font-extrabold text-[11px] sm:text-xs tracking-wide ${
              isAllSelected ? 'text-white' : 'text-blue-700 dark:text-blue-300'
            }`}
          >
            ALL
          </span>
          <span
            className={`font-mono tabular-nums text-[10px] font-semibold ${
              isAllSelected ? 'text-blue-100' : 'text-slate-500 dark:text-blue-200/80'
            }`}
          >
            {totalAll}
          </span>
        </div>

        <div className="flex md:flex-col items-center md:items-start gap-2 md:gap-0 min-w-0 relative">
          <span
            dir="ltr"
            className={`font-en font-bold text-[10.5px] sm:text-[11px] tracking-tight truncate ${
              isAllSelected ? 'text-white' : 'text-blue-950 dark:text-white'
            }`}
          >
            {ui.allLevelsTitle}
          </span>
          <span
            className={`font-ku font-semibold text-[10px] sm:text-[10.5px] truncate ${
              isAllSelected ? 'text-purple-100' : 'text-purple-700 dark:text-purple-200'
            }`}
          >
            {ui.allLevelsName}
          </span>
        </div>

        <div
          className={`hidden md:block w-full h-[2.5px] rounded-full overflow-hidden mt-0.5 relative ${
            isAllSelected ? 'bg-white/25' : 'bg-blue-100 dark:bg-white/10'
          }`}
        >
          <div
            className={`h-full rounded-full ${
              isAllSelected ? 'bg-white' : 'bg-gradient-to-r from-blue-500 to-purple-600'
            }`}
            style={{
              width: `${Math.max(isAllSelected ? 100 : allPct, 10)}%`,
              opacity: isAllSelected || allPct > 0 ? 1 : 0.45,
            }}
          />
        </div>
      </button>

      {/* 6 Small White, Blue & Purple Gemstone Cards: A1 Beginner -> C2 Mastery */}
      {CEFR_LEVELS.map((lvl) => {
        const stats = levelStats[lvl.code] || { total: 0, mastered: 0 };
        const isSelected = selectedLevel === lvl.code;
        const style = levelStyles[lvl.code];
        const localized = lvlLabels[lvl.code];
        const pct = stats.total > 0 ? Math.round((stats.mastered / stats.total) * 100) : 0;

        return (
          <button
            key={lvl.code}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => handleSelect(lvl.code)}
            title={`${lvl.code} · ${lvl.nameEn} (${localized.nameKu})`}
            className={`perf-card group relative overflow-hidden rounded-xl sm:rounded-2xl bg-gradient-to-br border p-2 sm:p-2.5 flex flex-col justify-between gap-1 text-right transition-colors duration-150 cursor-pointer select-none min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 shadow-2xs ${
              isSelected ? style.activeCard : style.idleCard
            }`}
          >
            {/* Top Jewel Rim */}
            <div
              className={`absolute top-0 inset-x-0 h-[2.5px] bg-gradient-to-r ${style.strip} ${
                isSelected ? 'opacity-100' : 'opacity-90'
              }`}
            />

            {/* Top Row: CEFR Code + Word Count */}
            <div className="flex items-center justify-between gap-1 w-full relative">
              <span
                className={`font-en font-extrabold text-[11px] sm:text-xs tracking-wide ${
                  isSelected ? 'text-white' : style.codeText
                }`}
              >
                {lvl.code}
              </span>
              <span
                className={`font-mono tabular-nums text-[9.5px] sm:text-[10px] font-semibold ${
                  isSelected ? 'text-blue-100' : 'text-slate-500 dark:text-blue-200/80'
                }`}
              >
                {stats.total}
              </span>
            </div>

            {/* Center: English Level Name + Kurdish Level Name */}
            <div className="min-w-0 w-full space-y-0.5 relative">
              <div
                dir="ltr"
                className={`font-en font-bold text-[9.5px] sm:text-[11px] leading-tight truncate text-left tracking-tight ${
                  isSelected ? 'text-white' : 'text-blue-950 dark:text-white'
                }`}
              >
                {lvl.nameEn}
              </div>
              <div
                dir={ui.dir}
                className={`font-ku font-semibold text-[9.5px] sm:text-[10.5px] leading-tight truncate ${
                  ui.dir === 'ltr' ? 'text-left' : 'text-right'
                } ${isSelected ? 'text-purple-100' : style.kuText}`}
              >
                {localized.nameKu}
              </div>
            </div>

            {/* Slim Mastery Progress Hairline */}
            <div
              className={`w-full h-[2.5px] rounded-full overflow-hidden mt-0.5 relative ${
                isSelected ? 'bg-white/25' : 'bg-blue-100 dark:bg-white/10'
              }`}
            >
              <div
                className={`h-full rounded-full ${
                  isSelected ? 'bg-white' : `bg-gradient-to-r ${style.barFill}`
                }`}
                style={{
                  width: `${Math.max(isSelected && pct === 0 ? 22 : pct, 8)}%`,
                  opacity: isSelected || pct > 0 ? 1 : 0.45,
                }}
              />
            </div>
          </button>
        );
      })}
    </div>
  );
}
