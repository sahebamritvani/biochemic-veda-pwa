import React, { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';
import { Language } from '../types';

interface OfflineIndicatorProps {
  lang: Language;
}

export const OfflineIndicator: React.FC<OfflineIndicatorProps> = ({ lang }) => {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  const msg = {
    en: 'Offline Vedic Mode Active — Local Vault is fully available',
    hi: 'ऑफ़लाइन वेद मोड सक्रिय — स्थानीय ग्रन्थालय पूर्णतः उपलब्ध है',
    pa: 'ਔਫ਼ਲਾਈਨ ਵੇਦ ਮੋਡ ਚਾਲੂ — ਲੋਕਲ ਗ੍ਰੰਥਾਲਿਆ ਪੂਰੀ ਤਰ੍ਹਾਂ ਉਪਲਬਧ ਹੈ',
  }[lang];

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-40 max-w-[92vw] flex items-center gap-2 rounded-full bg-amber-600/95 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold text-white shadow-xl backdrop-blur-xs border border-amber-300">
      <WifiOff className="w-3.5 h-3.5 animate-pulse text-amber-200 shrink-0" />
      <span className="truncate">{msg}</span>
    </div>
  );
};
