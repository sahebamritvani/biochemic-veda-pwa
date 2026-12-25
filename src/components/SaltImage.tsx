import React, { useState, useEffect } from 'react';
import { Language } from '../types';

interface SaltImageProps {
  src: string;
  alt: string;
  formula?: string;
  saltNumber?: number;
  themeColor?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  lang?: Language;
}

const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
const GURMUKHI_DIGITS = ['੦', '੧', '੨', '੩', '੪', '੫', '੬', '੭', '੮', '੯'];

function toLoc(val: string | number, lang?: Language): string {
  const s = String(val);
  if (lang === 'hi') return s.replace(/\d/g, (d) => DEVANAGARI_DIGITS[Number(d)] || d);
  if (lang === 'pa') return s.replace(/\d/g, (d) => GURMUKHI_DIGITS[Number(d)] || d);
  return s;
}

const PURE_BADGE_LOCALIZED: Record<number, { hiTitle: string; paTitle: string; hiSub: string; paSub: string }> = {
  1: { hiTitle: 'कैल्केरिया फ्लोरिका', paTitle: 'ਕੈਲਕੇਰੀਆ ਫ਼ਲੋਰਿਕਾ', hiSub: '✦ लचीलापन लवण ✦', paSub: '✦ ਲਚਕਦਾਰ ਲੂਣ ✦' },
  2: { hiTitle: 'कैल्केरिया फॉस्फोरिका', paTitle: 'ਕੈਲਕੇਰੀਆ ਫ਼ਾਸਫ਼ੋਰਿਕਾ', hiSub: '✦ अस्थि पोषक लवण ✦', paSub: '✦ ਹੱਡੀ ਪੋਸ਼ਕ ਲੂਣ ✦' },
  3: { hiTitle: 'कैल्केरिया सल्फ्यूरिका', paTitle: 'ਕੈਲਕੇਰੀਆ ਸਲਫ਼ਿਊਰਿਕਾ', hiSub: '✦ मवाद नाशक लवण ✦', paSub: '✦ ਪੀਕ ਨਾਸ਼ਕ ਲੂਣ ✦' },
  4: { hiTitle: 'फेरम फॉस्फोरिकम', paTitle: 'ਫ਼ੇਰਮ ਫ਼ਾਸਫ਼ੋਰਿਕਮ', hiSub: '✦ प्राण ऑक्सीजन लवण ✦', paSub: '✦ ਆਕਸੀਜਨ ਲੂਣ ✦' },
  5: { hiTitle: 'काली म्यूरिएटिकम', paTitle: 'ਕਾਲੀ ਮਿਊਰੀਏਟਿਕਮ', hiSub: '✦ कफ नाशक लवण ✦', paSub: '✦ ਰੇਸ਼ਾ ਨਾਸ਼ਕ ਲੂਣ ✦' },
  6: { hiTitle: 'काली फॉस्फोरिकम', paTitle: 'ਕਾਲੀ ਫ਼ਾਸਫ਼ੋਰਿਕਮ', hiSub: '✦ स्नायु शांति लवण ✦', paSub: '✦ ਨਸਾਂ ਦੀ ਸ਼ਾਂਤੀ ✦' },
  7: { hiTitle: 'काली सल्फ्यूरिकम', paTitle: 'ਕਾਲੀ ਸਲਫ਼ਿਊਰਿਕਮ', hiSub: '✦ त्वचा शोधक लवण ✦', paSub: '✦ ਚਮੜੀ ਸ਼ੋਧਕ ਲੂਣ ✦' },
  8: { hiTitle: 'मैग्नेशिया फॉस्फोरिका', paTitle: 'ਮੈਗਨੇਸ਼ੀਆ ਫ਼ਾਸਫ਼ੋਰਿਕਾ', hiSub: '✦ ऐंठन नाशक लवण ✦', paSub: '✦ ਕੜਵੱਲ ਨਾਸ਼ਕ ਲੂਣ ✦' },
  9: { hiTitle: 'नैट्रम म्यूरिएटिकम', paTitle: 'ਨੈਟ੍ਰਮ ਮਿਊਰੀਏਟਿਕਮ', hiSub: '✦ जल संतुलन लवण ✦', paSub: '✦ ਪਾਣੀ ਸੰਤੁਲਨ ਲੂਣ ✦' },
  10: { hiTitle: 'नैट्रम फॉस्फोरिकम', paTitle: 'ਨੈਟ੍ਰਮ ਫ਼ਾਸਫ਼ੋਰਿਕਾ', hiSub: '✦ अम्ल नाशक लवण ✦', paSub: '✦ ਤੇਜ਼ਾਬ ਨਾਸ਼ਕ ਲੂਣ ✦' },
  11: { hiTitle: 'नैट्रम सल्फ्यूरिकम', paTitle: 'ਨੈਟ੍ਰਮ ਸਲਫ਼ਿਊਰਿਕਮ', hiSub: '✦ यकृत शोधक लवण ✦', paSub: '✦ ਜਿਗਰ ਸ਼ੋਧਕ ਲੂਣ ✦' },
  12: { hiTitle: 'सिलीशिया', paTitle: 'ਸਿਲੀਸ਼ੀਆ', hiSub: '✦ फौलादी संबल लवण ✦', paSub: '✦ ਮਜ਼ਬੂਤੀ ਲੂਣ ✦' },
};

export const SaltImage: React.FC<SaltImageProps> = ({
  src,
  alt,
  formula,
  saltNumber,
  themeColor = '#004D40',
  className = 'w-full h-full object-contain',
  loading = 'eager',
  lang = 'en',
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src, lang]);

  if (lang === 'hi' || lang === 'pa' || hasError || !src) {
    const badgeInfo = saltNumber !== undefined ? PURE_BADGE_LOCALIZED[saltNumber] : undefined;
    const titleText = lang === 'hi' ? badgeInfo?.hiTitle : lang === 'pa' ? badgeInfo?.paTitle : alt;
    const subText = lang === 'hi' ? badgeInfo?.hiSub : lang === 'pa' ? badgeInfo?.paSub : '✦ Biochemic Salt ✦';
    const biochemicSaltLabel = lang === 'hi' ? 'जैव-चिकित्सा लवण' : lang === 'pa' ? 'ਜੈਵਿਕ ਲੂਣ' : 'BIOCHEMIC SALT';

    return (
      <div
        className="w-full h-full rounded-2xl flex flex-col items-center justify-center text-center p-3 border-2 border-amber-500/35 select-none relative overflow-hidden shadow-sm"
        style={{
          background: `radial-gradient(circle at 50% 40%, ${themeColor}18, var(--bg-card) 85%)`,
        }}
        role="img"
        aria-label={alt}
      >
        {saltNumber !== undefined && (
          <div className="absolute top-2.5 left-3 px-2 py-0.5 rounded-lg bg-amber-600 text-white font-mono text-xs font-black shadow-xs">
            #{toLoc(saltNumber, lang)}
          </div>
        )}

        <div
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl rotate-45 flex items-center justify-center my-3 shadow-md border-2 border-white/40"
          style={{ backgroundColor: themeColor }}
        >
          <span className="-rotate-45 font-serif text-lg sm:text-2xl font-black text-white tracking-wider">
            {formula || 'लवण'}
          </span>
        </div>

        <span
          className="text-[10px] font-bold tracking-widest uppercase opacity-85 mt-1"
          style={{ color: themeColor }}
        >
          {biochemicSaltLabel}
        </span>

        <div className="w-full mt-2.5 px-2 py-1.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] shadow-xs">
          <div className="text-xs sm:text-sm font-bold font-serif text-[var(--text-main)] truncate">
            {titleText || alt}
          </div>
          <div
            className="text-[10.5px] font-bold mt-0.5"
            style={{ color: themeColor }}
          >
            {subText}
          </div>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
