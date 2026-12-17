import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { KurdishDialect } from '../types/vocab';
import { DIALECT_UI } from '../data/dialects';

interface OfflineIndicatorProps {
  dialect: KurdishDialect;
}

export function OfflineIndicator({ dialect }: OfflineIndicatorProps) {
  const isOnline = useOnlineStatus();
  const ui = DIALECT_UI[dialect];

  if (isOnline) return null;

  return (
    <div
      dir={ui.dir}
      role="status"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3.5 py-2 text-xs font-ku font-semibold shadow-lg border border-white/30"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>{ui.pwaOfflineNotice}</span>
    </div>
  );
}
