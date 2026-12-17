import { Volume2 } from 'lucide-react';

interface SoundWaveProps {
  playing: boolean;
  className?: string;
  barColorClass?: string;
}

export function SoundWave({
  playing,
  className = 'w-3.5 h-3.5',
  barColorClass = 'bg-current',
}: SoundWaveProps) {
  if (!playing) {
    return <Volume2 className={className} />;
  }

  return (
    <span
      className="inline-flex items-end justify-center gap-[2px] w-3.5 h-3.5"
      aria-hidden="true"
    >
      <span className={`w-[2px] h-full rounded-full ${barColorClass} animate-sound-bar-1 origin-bottom`} />
      <span className={`w-[2px] h-full rounded-full ${barColorClass} animate-sound-bar-2 origin-bottom`} />
      <span className={`w-[2px] h-full rounded-full ${barColorClass} animate-sound-bar-3 origin-bottom`} />
    </span>
  );
}
