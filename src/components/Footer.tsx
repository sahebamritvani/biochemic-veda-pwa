import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { ShieldAlert, X } from 'lucide-react';
import { Language } from '../types';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const [showDisclaimer, setShowDisclaimer] = useState(false);

  const subtitle = {
    en: 'Health is Supreme Bliss ✦ Cellular Harmony by Natural Law',
    hi: 'आरोग्य ही परम सुख है ✦ प्राकृतिक नियमानुसार कोशिकीय संतुलन',
    pa: 'ਅਰੋਗਤਾ ਹੀ ਪਰਮ ਸੁੱਖ ਹੈ ✦ ਸਰੀਰਕ ਸੈੱਲਾਂ ਦੀ ਕੁਦਰਤੀ ਸਮਰੂਪਤਾ',
  }[lang];

  const disclaimerLabel = {
    en: 'Medical Disclaimer',
    hi: 'चिकित्सीय अस्वीकरण (Disclaimer)',
    pa: 'ਡਾਕਟਰੀ ਬੇਦਾਅਵਾ (Disclaimer)',
  }[lang];

  const disclaimerText = {
    en: "For educational and complementary wellness reference only. Not intended to diagnose, treat, cure, or replace professional medical advice. Always consult a qualified medical practitioner or homeopath.",
    hi: 'यह ऐप केवल शैक्षणिक और पूरक स्वास्थ्य संदर्भ के लिए है। इसका उद्देश्य किसी रोग का निदान, उपचार या चिकित्सा सलाह का स्थान लेना नहीं है। कृपया सदैव योग्य चिकित्सक या होम्योपैथ से परामर्श लें।',
    pa: 'ਇਹ ਐਪ ਸਿਰਫ਼ ਵਿਦਿਅਕ ਅਤੇ ਪੂਰਕ ਸਿਹਤ ਜਾਣਕਾਰੀ ਲਈ ਹੈ। ਇਹ ਕਿਸੇ ਬਿਮਾਰੀ ਦੇ ਇਲਾਜ ਜਾਂ ਡਾਕਟਰੀ ਸਲਾਹ ਦਾ ਬਦਲ ਨਹੀਂ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਹਮੇਸ਼ਾ ਯੋਗ ਡਾਕਟਰ ਜਾਂ ਹੋਮਿਓਪੈਥ ਦੀ ਸਲਾਹ ਲਓ।',
  }[lang];

  const disclaimerModal =
    showDisclaimer && typeof document !== 'undefined'
      ? createPortal(
          <div
            className="fixed inset-0 z-[100] bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowDisclaimer(false);
            }}
          >
            <div className="bg-[var(--bg-card)] border border-[var(--border-color)] max-w-md w-full rounded-2xl p-5 shadow-2xl space-y-3 relative">
              <button
                onClick={() => setShowDisclaimer(false)}
                className="absolute top-3 right-3 p-1 rounded-full text-[var(--text-muted)] hover:text-[var(--text-main)] hover:bg-[var(--bg-card-sub)] cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
                <ShieldAlert className="w-5 h-5 shrink-0" />
                <h3 className="font-serif font-black text-sm sm:text-base">
                  {lang === 'hi'
                    ? 'वैधानिक स्वास्थ्य अस्वीकरण'
                    : lang === 'pa'
                    ? 'ਕਾਨੂੰਨੀ ਸਿਹਤ ਬੇਦਾਅਵਾ'
                    : 'Statutory Health & Educational Disclaimer'}
                </h3>
              </div>
              <p className="text-xs text-[var(--text-main)] leading-relaxed">
                {disclaimerText}
              </p>
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setShowDisclaimer(false)}
                  className="px-4 py-1.5 text-xs font-bold rounded-xl bg-gradient-to-r from-amber-600 to-amber-700 text-white cursor-pointer shadow-xs"
                >
                  {lang === 'hi' ? 'स्वीकार है (Acknowledge)' : lang === 'pa' ? 'ਸਵੀਕਾਰ ਹੈ' : 'Acknowledge & Close'}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <footer className="mt-6 py-3 px-3 rounded-2xl bg-[var(--bg-card)]/80 border border-[var(--border-color)]/70 text-center">
        <div className="max-w-md mx-auto flex flex-col items-center justify-center gap-1">
          {/* Permanent Sacred Metallic Gold Anchor */}
          <div className="flex items-center justify-center gap-2">
            <span className="text-[#D4AF37] text-xs font-serif opacity-80">✦</span>
            <span className="text-xs sm:text-sm font-black font-serif tracking-widest text-[#D4AF37] drop-shadow-[0_1px_3px_rgba(212,175,55,0.35)]">
              {lang === 'hi'
                ? '।।आरोग्यं परमं सुखम्।।'
                : lang === 'pa'
                ? '।।ਅਰੋਗਤਾ ਹੀ ਪਰਮ ਸੁੱਖ ਹੈ।।'
                : 'Health is Supreme Bliss'}
            </span>
            <span className="text-[#D4AF37] text-xs font-serif opacity-80">✦</span>
          </div>
          <p className="text-[10px] text-[var(--text-muted)] leading-snug">
            {subtitle}
          </p>
          <button
            type="button"
            onClick={() => setShowDisclaimer(true)}
            className="mt-0.5 text-[10px] text-amber-700 dark:text-amber-400 font-bold hover:underline cursor-pointer inline-flex items-center gap-1"
          >
            <ShieldAlert className="w-3 h-3 inline" />
            <span>{disclaimerLabel}</span>
          </button>
        </div>
      </footer>

      {disclaimerModal}
    </>
  );
};
