import { memo } from 'react';
import { CEFRLevel } from '../types/vocab';

interface NightCosmicAtmosphereProps {
  selectedLevel: CEFRLevel | 'ALL';
}

const levelBgMap: Record<CEFRLevel | 'ALL', string> = {
  ALL: 'from-[#f4f8ff] via-white to-[#f3eaff] dark:from-[#0c1334] dark:via-[#15123e] dark:to-[#1e1148]',
  A1: 'from-[#eff7ff] via-white to-[#eef1ff] dark:from-[#0b173c] dark:via-[#121640] dark:to-[#1c134a]',
  A2: 'from-[#eef4ff] via-white to-[#f1edff] dark:from-[#0c153a] dark:via-[#151544] dark:to-[#20124d]',
  B1: 'from-[#eff2ff] via-white to-[#f4ebff] dark:from-[#0e143a] dark:via-[#161444] dark:to-[#22124e]',
  B2: 'from-[#f0f3ff] via-[#f9f8ff] to-[#f2e8ff] dark:from-[#10143c] dark:via-[#191347] dark:to-[#241150]',
  C1: 'from-[#f5f0ff] via-white to-[#eef4ff] dark:from-[#14123e] dark:via-[#1b1249] dark:to-[#1a1548]',
  C2: 'from-[#f4ecff] via-white to-[#eef3ff] dark:from-[#171142] dark:via-[#1a1348] dark:to-[#141645]',
};

export const NightCosmicAtmosphere = memo(function NightCosmicAtmosphere({
  selectedLevel,
}: NightCosmicAtmosphereProps) {
  const bgClass = levelBgMap[selectedLevel] || levelBgMap.ALL;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 pointer-events-none z-0 overflow-hidden bg-gradient-to-br ${bgClass} select-none transform-gpu [backface-visibility:hidden] [contain:strict]`}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_85%_12%,rgba(59,130,246,0.14),transparent_44%),radial-gradient(circle_at_12%_86%,rgba(147,51,234,0.14),transparent_46%)] dark:bg-[radial-gradient(circle_at_85%_12%,rgba(59,130,246,0.2),transparent_44%),radial-gradient(circle_at_12%_86%,rgba(147,51,234,0.22),transparent_46%)]" />
    </div>
  );
});
